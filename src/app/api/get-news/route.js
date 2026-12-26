import { unstable_cache } from "next/cache";
import { NextResponse } from "next/server";
import { Scrapping_Data_Article as NewsList_InfoSawit } from "@/scrapper/infosawit";
import { Scrapping_Data_Article as NewsList_SawitIndonesia } from "@/scrapper/sawitindonesia";

const REVALIDATE_SECONDS = 1800; // 30 menit
const SHOW_LIMIT = { small: 10, base: 50 };

const getNews = unstable_cache(
  async (show, showView) => {
    const results = await Promise.allSettled([
      NewsList_InfoSawit({ show }),
      NewsList_SawitIndonesia({ show }),
    ]);
    const merged = results
      .filter((item) => item.status === "fulfilled")
      .flatMap((item) => item.value.data || [])
      .filter((a) => a.title && a.url && a.image)
      .sort((a, b) => new Date(b.date) - new Date(a.date));

    const seen = new Set();
    const deduped = merged
      .filter((a) => {
        if (seen.has(a.url)) return false;
        seen.add(a.url);
        return true;
      })
      .slice(0, show);

    return {
      total: deduped.length,
      provider:
        showView === "base"
          ? [...new Set(deduped.map((a) => a.from).filter(Boolean))]
          : undefined,
      data: deduped.map((a) => ({
        ...a,
        date: a.date instanceof Date ? a.date.toISOString() : a.date,
        ori_image: a.image,
        // Path relatif: di-resolve browser terhadap origin yang sama,
        // tidak lagi mengunci host dari request yang pertama kali mengisi cache.
        image: `/api/image-proxy?${new URLSearchParams({ url: a.image }).toString()}`,
      })),
    };
  },
  ["news-data"],
  { tags: ["news-data"], revalidate: REVALIDATE_SECONDS },
);

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const showView = searchParams.get("show-view");
  if (!["small", "base"].includes(showView)) {
    return NextResponse.json(
      {
        message:
          'Adding your parameters "/?show-view=" with value "small" or "base"',
        url_redirect: new URL(
          "/api/get-news/?show-view=small",
          request.url,
        ).toString(),
      },
      { status: 400 },
    );
  }
  const data = await getNews(SHOW_LIMIT[showView], showView);
  return NextResponse.json(
    { ...data, fetch_date: new Date().toISOString() },
    {
      headers: {
        "Cache-Control": `public, s-maxage=${REVALIDATE_SECONDS}, stale-while-revalidate=${REVALIDATE_SECONDS}`,
      },
    },
  );
}
