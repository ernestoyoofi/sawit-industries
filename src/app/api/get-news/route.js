import { NextResponse } from "next/server";
import { unstable_cache } from "next/cache";
import { Scrapping_Data_Article as NewsList_SawitIndonesia } from "@/scrapper/sawitindonesia";
import { Scrapping_Data_Article as NewsList_InfoSawit } from "@/scrapper/infosawit";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const urlNow = request.url;
  const dateNow = new Date();
  const showView = searchParams.get("show-view");
  const show = showView === "small" ? 10 : showView === "base" ? 50 : 5;
  if (!["small", "base"].includes(showView)) {
    return NextResponse.json(
      {
        message:
          'Adding your parameters "/?show-view=" with value "small" or "base"',
        url_redirect: new URL(
          `/api/get-news/?show-view=small`,
          request.url,
        ).toString(),
      },
      { status: 400 },
    );
  }
  // Set Cacheing
  const getCacher = unstable_cache(
    async () => {
      const data = await Promise.allSettled([
        NewsList_InfoSawit({ show }),
        NewsList_SawitIndonesia({ show }),
      ]);
      const showingdata = data
        .filter((item) => item.status === "fulfilled")
        .flatMap((item) => item.value.data);
      const providerList = new Set();
      for (const item of showingdata) {
        if (!!item.from) {
          providerList.add(item.from);
        }
      }
      return {
        total: showingdata.length,
        fetch_date: dateNow.toISOString(),
        provider: showView === "base" ? [...providerList] : undefined,
        data: showingdata.map((a) => ({
          ori_image: a.image,
          ...a,
          image: new URL(
            `/api/image-proxy?${new URLSearchParams({ url: a.image }).toString()}`,
            urlNow,
          ).href,
        })),
      };
    },
    [`news-show-${show}`],
    {
      tags: ["news-data", `news-show-${show}`],
      revalidate: 86400, // 24 hours
    },
  );
  const data = await getCacher();
  return NextResponse.json(data);
}
