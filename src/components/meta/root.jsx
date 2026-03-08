import LoadingContent from "../content/loading";
import AdsBlockerDetector from "./ads-blocker-detected";
import { ReactLenis } from "lenis/react"
import FooterMeta from "./footer";

export default function Root({ children }) {
  return (
    <>
      <ReactLenis root />
      <AdsBlockerDetector />
      <LoadingContent />
      <div className="fixed top-0 left-0 w-[32px] h-dvh py-4 px-1.5 bg-[#fffa00] flex flex-col justify-between select-none text-nowrap">
        <p className="text-sm font-semibold" style={{ writingMode: "vertical-rl" }}>
          <span>Unfinish Design! (Patch 0.3) <span className="text-center inline-block h-[20px]">//</span> On Going</span>
        </p>
        <p className="text-sm font-semibold" style={{ writingMode: "vertical-rl" }}>
          <span>Sawit Industries <span className="text-center inline-block h-[20px]">//</span> Endfield Estate</span>
        </p>
      </div>
      {children}
      <FooterMeta />
    </>
  );
}
