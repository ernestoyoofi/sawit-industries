import WaitingProject from "@/components/content/waiting-project";
import InfiniteMarquee from "@/components/meta/marquree-infinity";
import MapOfSawitDistribution from "@/components/section/map-of-sawit-distribution";
import HeroSection from "@/components/section/hero-section";
import LoreSawit from "@/components/section/lore-sawit";
import AboutSawit from "@/components/section/about-sawit";
import BlockedIcon from "@/icon/blocked-icon";

export default function Homepage_PortofolioSawit() {
  return (
    <>
      {/* <WaitingProject /> */}
      {/* Hero Section - CEO Sawit Indonesia */}
      <HeroSection />
      {/* Text Roleing */}
      <>
        <div className="select-none w-full px-5 py-15 md:hidden">
          <p className="text-3xl font-bold">// Sawit Industries: Endfield Estate</p>
        </div>
        <div className="select-none w-full max-w-[3000px] m-auto overflow-hidden max-md:hidden">
          <InfiniteMarquee text="// Sawit Industries: Endfield Estate" />
        </div>
      </>
      <div className="bg-neutral-900">
        {/* Lore Sawit */}
        <LoreSawit />
        {/* Sparator */}
        <div className="select-none w-full max-w-[1400px] px-12 m-auto">
          <div className="bg-red-600 px-3.5 py-2 flex items-center justify-center">
            <BlockedIcon width={15} height={15} />
            <p className="mx-3.5 text-center text-neutral-100 font-mono text-sm uppercase">Industri gw tersumbat njir</p>
            <BlockedIcon width={15} height={15} />
          </div>
        </div>
        {/* About Sawit */}
        <AboutSawit />
      </div>
      {/* Text Roleing */}
      <>
        <div className="select-none w-full px-5 py-15 md:hidden">
          <p className="text-3xl font-bold">// Sawit Industries: Endfield Estate</p>
        </div>
        <div className="select-none w-full max-w-[3000px] m-auto overflow-hidden max-md:hidden">
          <InfiniteMarquee text="// Sawit Industries: Endfield Estate" />
        </div>
      </>
      {/* Map Of Sawit Distribution */}
      <MapOfSawitDistribution />
      {/* News */}
      <div className="w-full min-h-dvh h-[900px] flex items-center justify-center px-5">
        <div className="w-auto bg-neutral-50 p-2 px-3.5 font-mono">
          <p className="text-red-500">{`// News Content Not Ready Now!`}</p>
        </div>
      </div>
      {/* Text Roleing */}
      <>
        <div className="select-none w-full px-5 py-15 md:hidden">
          <p className="text-3xl font-bold">// Sawit Industries: Endfield Estate</p>
        </div>
        <div className="select-none w-full max-w-[3000px] m-auto overflow-hidden max-md:hidden">
          <InfiniteMarquee text="// Sawit Industries: Endfield Estate" />
        </div>
      </>
    </>
  );
}
