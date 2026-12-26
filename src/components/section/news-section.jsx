import { headers } from "next/headers";
import LabelContent from "../content/label";
import NewsCarousel, { BorderedClip } from "./news-carousel";
import NewsRow from "./news-row";

async function getNews() {
  try {
    const h = await headers();
    const proto = h.get("x-forwarded-proto") || "http";
    const host = h.get("x-forwarded-host") || h.get("host");
    if (!host) return [];
    const res = await fetch(`${proto}://${host}/api/get-news?show-view=small`, {
      next: { revalidate: 1800, tags: ["news-data"] },
    });
    if (!res.ok) return [];
    const json = await res.json();
    return Array.isArray(json.data) ? json.data : [];
  } catch {
    return [];
  }
}

export default async function NewsSection() {
  const articles = await getNews();
  const topFive = articles.slice(0, 5);
  const rest = articles.slice(5);

  return (
    <section id="news" className="select-none w-full bg-neutral-100">
      <div className="mx-auto w-full max-w-[1400px] px-5 py-20 md:px-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <LabelContent title="News Dispatch" />
          <span className="font-mono text-sm text-neutral-500 uppercase">
            {"LOG: FIELD_REPORTS // UPDATES EVERY 30 MIN"}
          </span>
        </div>
        {articles.length === 0 ? (
          <BorderedClip className="mt-10">
            <div className="flex items-center justify-center bg-neutral-50 px-3.5 py-16 font-mono">
              <p className="text-red-500">{`// News feed unavailable — retry in a moment`}</p>
            </div>
          </BorderedClip>
        ) : (
          <>
            <div className="mt-10">
              <NewsCarousel articles={topFive} />
            </div>
            {rest.length > 0 && (
              <div className="mt-6 grid items-stretch gap-5 md:grid-cols-2">
                {rest.map((a, i) => (
                  <NewsRow key={a.url} article={a} index={i + 5} />
                ))}
              </div>
            )}
          </>
        )}

        {articles.length > 0 && (
          <p className="mt-8 text-right font-mono text-xs text-neutral-500 uppercase">
            {`// End of dispatch — ${articles.length} reports loaded`}
          </p>
        )}
      </div>
    </section>
  );
}
