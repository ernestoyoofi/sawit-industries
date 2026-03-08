"use client";

import LoadingContent from "../content/loading";
import AdsBlockerDetector from "./ads-blocker-detected";
import { ReactLenis } from "lenis/react"
import FooterMeta from "./footer";
import { useEffect, useRef } from "react";

export default function Root({ children }) {
  const audioBGM = useRef();

  const eventRunning = () => {
    console.log("Run...")
    if (audioBGM.current) {
      audioBGM.current.volume = 0.2
      audioBGM.current.play().catch(console.log)
    }
  }

  useEffect(() => {
    eventRunning()
    window.addEventListener("click", eventRunning)
    return () => {
      window.removeEventListener("click", eventRunning)
    }
  }, [])

  return (
    <>
      <ReactLenis root />
      <AdsBlockerDetector />
      <LoadingContent />
      <audio
        ref={audioBGM}
        src="https://raw.githubusercontent.com/ernestoyoofi/data/refs/heads/main/assets/audio/bgm-arknights-endfield.mp3"
        // src="/assets/bgm-arknights-endfield.mp3"
        loop
      />
      <div className="fixed top-0 left-0 w-[32px] h-dvh py-4 px-1.5 bg-[#fffa00] flex flex-col justify-between select-none text-nowrap">
        <p className="text-sm font-semibold" style={{ writingMode: "vertical-rl" }}>
          <span><span className="text-center inline-block h-[20px]">//</span> Unfinish Design! (Patch 0.35)</span>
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
