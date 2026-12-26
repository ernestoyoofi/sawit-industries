import { NextResponse } from "next/server";
import Fetching from "@/scrapper/fetcher";

export const revalidate = 86400; // 24 hours

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const url = searchParams.get("url");
  if (!url) {
    return NextResponse.json(
      { error: "URL parameter is required" },
      { status: 400 },
    );
  }
  const response = await Fetching(url, {
    headers: {
      Accept:
        "image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8",
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/121.0.0.0 Safari/537.36",
    },
    responseType: "arraybuffer",
  });
  if (response.status !== 200) {
    return NextResponse.json(
      {
        error: "Failed to fetch image, status: " + response.status,
      },
      { status: response.status },
    );
  }
  return new NextResponse(Buffer.from(response.data), {
    headers: {
      "Content-Type":
        response.headers["content-type"] || "application/octet-stream",
      // Gambar artikel jarang berubah; cache 24 jam di CDN/browser.
      "Cache-Control": "public, max-age=86400, s-maxage=86400, immutable",
      ...Object.fromEntries(
        Object.entries(response.headers).map(([key, value]) => [
          `x-proxy-${key.toLowerCase()}`,
          value,
        ]),
      ),
    },
  });
}
