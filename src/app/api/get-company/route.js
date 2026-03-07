import { NextResponse } from "next/server";
import { unstable_cache } from "next/cache";
import { Scrapping_Data_Hutansawit as Location_Company } from "@/scrapper/fwi-hutansawit";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const urlNow = request.url;

  const pageView = searchParams.get("page") || "1";
  const locationView = searchParams.get("location");

  if (!pageView || !locationView) {
    return NextResponse.json(
      {
        message:
          'Adding your parameters "/?location=" with value "small" or "base"',
        url_redirect: new URL(
          `/api/get-company/?location=east%20kalimantan&page=1`,
          request.url,
        ).toString(),
      },
      { status: 400 },
    );
  }

  // Set Cacheing
  const getCacher = unstable_cache(
    async () => {
      const data = await Location_Company({
        location: String(locationView).trim(),
        page: parseInt(pageView),
      });
      return data;
    },
    [`location-data-${locationView}-${pageView}`],
    {
      tags: ["location", pageView, locationView],
      revalidate: 3600,
    },
  );

  const data = await getCacher();
  return NextResponse.json(data);
}
