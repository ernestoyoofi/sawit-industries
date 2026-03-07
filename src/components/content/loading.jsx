"use client";

import { useState, useEffect } from "react";
import SawitIcon from "@/icon/sawit-icon";
import ContureIcon from "@/icon/conture";

export default function LoadingContent() {
  const SawitCoreQuoted = () => {
    const sawitQuoted = [
      "LONG LIVE JOKOWIII!!!",
      "Securing the Green Gold: National energy sovereignty starts from the estate.",
      "Sector-A1 Operational Disclosure: Downstream synthesis in optimal progress.",
      "The largest industrial backbone of the archipelago-redefined by technology.",
      "Precision Agriculture: Where biological assets meet industrial-grade engineering.",
      "Hilirisasi Tanpa Batas: Synchronizing nature with future-proof infrastructure.",
      "System Status: Operational. Monitoring the pulse of Indonesia's golden crop.",
      "Not just a plantation, but a high-performance resource extraction ecosystem.",
      "The future of Indonesian agriculture is here.",
    ];
    return String(sawitQuoted[Math.floor(Math.random() * sawitQuoted.length)]);
  };

  const [loading, setLoading] = useState({
    loading: true,
    flow: false,
    quoted: "Initializing System...",
  });

  useEffect(() => {
    setLoading((prev) => ({
      ...prev,
      flow: true,
      quoted: SawitCoreQuoted(),
    }));

    const handleLoad = () => {
      setTimeout(() => {
        console.log("[Loading Event]: Finish!");
        setLoading((prev) => ({
          ...prev,
          loading: false,
        }));
      }, 3000);
    };

    if (document.readyState === "complete") {
      console.log("[Loading Event]: Ready!");
      handleLoad();
    } else {
      console.log("[Loading Event]: Not ready!");
      window.addEventListener("load", handleLoad);
      return () => window.removeEventListener("load", handleLoad);
    }
  }, []);

  return (
    <div
      className="fixed top-0 left-0 w-full h-dvh z-100 flex items-center justify-center bg-neutral-900 text-white select-none duration-800 ease-in-out"
      style={{
        opacity: loading.loading ? 1 : 0,
        transitionDelay: "600ms",
        pointerEvents: loading.loading ? "auto" : "none",
      }}
    >
      <div
        className="fixed top-0 left-0 w-full h-0 z-110 bg-[#fffa00] duration-500 ease-in-out"
        style={{ height: loading.flow ? "100dvh" : "30px", width: loading.loading ? "5px" : "100%" }}
      />
      <div className="relative w-full flex justify-center items-center">
        <ContureIcon className="max-md:hidden w-full h-full object-cover block opacity-20" />
        <div className="absolute w-full h-full bg-linear-65 from-45% from-neutral-900 to-transparent" />
      </div>
      <div className="absolute px-3">
        <div className="flex flex-col items-center max-w-[380px] text-center">
          <SawitIcon width={170} height={170} />
          <h2 className="text-xl font-bold mt-4">{`SAWIT INDUSTRIES`}</h2>
          <p className="text-neutral-400 mt-2" suppressHydrationWarning>
            {loading.quoted}
          </p>
          <div className="mt-6 w-full max-w-[260px] h-[6px] bg-[#544600] overflow-hidden">
            <div className="h-[6px] w-full bg-[#fffa00] animate-loading-bar" />
          </div>
          <div className="flex items-center justify-start w-full max-w-[260px] gap-1 mt-1 text-[9px]">
            <div className="w-1.5 h-1.5 bg-neutral-200 animate-blinking-text" />
            <div
              className="w-1.5 h-1.5 bg-neutral-200 animate-blinking-text"
              style={{ animationDelay: "100ms" }}
            />
            <p className="text-neutral-400">Loading...</p>
          </div>
        </div>
      </div>
    </div>
  );
}
