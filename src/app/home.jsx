import WaitingProject from "@/components/content/waiting-project";
import InfiniteMarquee from "@/components/meta/marquree-infinity";
import MapOfSawitDistribution from "@/components/section/map-of-sawit-distribution";

export default function Homepage_PortofolioSawit() {
  return (
    <>
      <WaitingProject />
      {/* Hero Section - CEO Sawit Indonesia */}
      <div className="w-full min-h-dvh h-[900px] flex items-center justify-center px-5">
        <div className="w-auto bg-neutral-200 p-3 px-3.5 font-mono">
          <p>PreloadContent: File ~/components/section/hero-section.jsx not ready!</p>
        </div>
      </div>
      {/* Text Roleing */}
      <>
        <div className="select-none w-full px-5 md:hidden">
          <p className="text-3xl font-bold">// Sawit Industries: Endfield Estate</p>
        </div>
        <div className="select-none w-full max-w-[3000px] m-auto overflow-hidden max-md:hidden">
          <InfiniteMarquee text="// Sawit Industries: Endfield Estate" />
        </div>
      </>
      {/* Lore Sawit Tree */}
      <div className="w-full min-h-dvh h-[900px] flex items-center justify-center px-5">
        <div className="w-auto bg-neutral-200 p-3 px-3.5 font-mono">
          <p>PreloadContent: File ~/components/section/lore-sawit-tree.jsx not ready!</p>
        </div>
      </div>
      {/* About Sawit */}
      <div className="w-full min-h-dvh h-[900px] flex items-center justify-center px-5">
        <div className="w-auto bg-neutral-200 p-3 px-3.5 font-mono">
          <p>PreloadContent: File ~/components/section/about-sawit.jsx not ready!</p>
        </div>
      </div>
      {/* Text Roleing */}
      <>
        <div className="select-none w-full px-5 md:hidden">
          <p className="text-3xl font-bold">// Sawit Industries: Endfield Estate</p>
        </div>
        <div className="select-none w-full max-w-[3000px] m-auto overflow-hidden max-md:hidden">
          <InfiniteMarquee text="// Sawit Industries: Endfield Estate" />
        </div>
      </>
      {/* Map Of Sawit Distribution */}
      <MapOfSawitDistribution />
      {/* News About Sawit */}
      <div className="w-full min-h-dvh h-[900px] flex items-center justify-center px-5">
        <div className="w-auto bg-neutral-200 p-3 px-3.5 font-mono">
          <p>PreloadContent: File ~/components/section/news.jsx not ready!</p>
        </div>
      </div>
    </>
  );
}
