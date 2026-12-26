"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import BlinkingEffect from "../effect/blinking";
import ContureIcon from "@/icon/conture";
import { XIcon } from "lucide-react";
import GlitchEffect from "../effect/glitch";
import playingEffect from "@/lib/browser/effect";

export default function HeroSection() {
  const [titleReveal, setTitleReveal] = useState("Sawit Industries: Endfield Estate");
  const [showVideo, setShowVideo] = useState(false);
  const intervalTitle = useRef(null);

  function titleRevealContent() {
    const titleRandom = [
      "Sawit Industries: Endfield Estate",
      "#Sawitholic - All You Can Sawit",
      "#Nyawit - Nyawang Sawit (Lihat Sawit)",
      "Big revolution in the sawit industry",
      "Big Industrialization in the sawit industry",
      "Most Innovative in the sawit industry",
    ]
    setTitleReveal(String(titleRandom[Math.floor(Math.random() * titleRandom.length)]))
  }

  useEffect(() => {
    const onFocus = () => {
      setTimeout(() => {
        setTitleReveal("Sawit Industries: Endfield Estate")
      }, 100)
      intervalTitle.current = setInterval(() => {
        titleRevealContent()
      }, 3000)
    }
    const onBlur = () => {
      setTitleReveal("Sawit Industries - New Era of Sawit")
      clearInterval(intervalTitle.current)
    }
    onFocus();
    window.addEventListener("focus", onFocus)
    window.addEventListener("blur", onBlur)
    return () => {
      window.removeEventListener("focus", onFocus)
      window.removeEventListener("blur", onBlur)
    }
  }, [])

  return (
    // max-w-[1400px]
    <>
      <div className="select-none fixed top-0 left-0 w-full min-h-[490px] h-dvh duration-300 z-50" style={{ background: "rgba(0,0,0,0.5)", pointerEvents: showVideo ? "auto" : "none", opacity: showVideo ? "100%" : "0%" }}>
        <button className="fixed top-4 right-4 w-[40px] h-[40px] flex justify-center items-center bg-neutral-700 text-white cursor-pointer group" onClick={() => {
          setShowVideo(false);
          playingEffect("/assets/audio/clicked.mp3");
        }}>
          <span className="absolute h-auto -ml-[140px] w-auto py-1 px-3 text-nowrap text-sm bg-neutral-600 opacity-0 duration-200 group-hover:opacity-100 group-hover:-ml-[170px] pointer-events-none">Close Video</span>
          <XIcon className="pointer-events-none" />
        </button>
        <div className="w-full h-full flex items-center justify-center px-10">
          <div className="w-full h-[400px] max-w-3xl flex">
            <div className="w-[50px] h-full bg-[#fffa00] p-2.5">
              <p className="text-[10px] font-bold uppercase" style={{ writingMode: "vertical-rl" }}>Can Palm Oil Secure the Future of the Earth?</p>
            </div>
            <div className="w-full h-full bg-neutral-900">
              {showVideo && <iframe
                width="100%"
                height="100%"
                src="https://www.youtube-nocookie.com/embed/tBtqrLMwGYY?si=tEot5dJwSNx3USu7"
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />}
            </div>
          </div>
        </div>
      </div>
      <section id="hero" className="select-none relative w-full">
        <div className="w-full flex items-center justify-end overflow-hidden">
          <GlitchEffect className="w-full md:w-[65%] h-dvh pt-[40px] z-0" updateTrigger={titleReveal}>
            <Image
              src="/assets/landscape/lahan-sawit.jpg"
              alt="Hero Section"
              width={1400}
              height={1400}
              quality={90}
              loading="eager"
              className="w-full h-[calc(100dvh-40px)] object-cover masked-image-herosection"
            />
          </GlitchEffect>
          <div className="absolute w-full h-[70px] mt-[10%] bg-[#fffa00]" />
          <div className="absolute w-full h-full bg-linear-65 from-45% from-white to-transparent" />
          <div className="absolute w-full h-full bg-linear-to-t from-white to-transparent z-20" />
          <div className="absolute w-full h-full overflow-hidden">
            <div className="relative w-full flex justify-start items-center z-10 [mask-image:linear-gradient(65deg,black_2%,transparent)]">
              <ContureIcon className="max-md:hidden w-full h-full object-cover block opacity-40" stroke="#fffa00" />
            </div>
          </div>
          <div className="absolute w-full h-full p-20 max-md:px-10 flex flex-col items-center z-30">
            <div className="relative w-full max-w-[1600px] m-auto">
              <div className="w-full max-w-[840px]">
                <BlinkingEffect updateTrigger={titleReveal}>
                  <GlitchEffect updateTrigger={titleReveal}>
                    <h1 className="text-2xl sm:text-4xl md:text-6xl font-bold uppercase">{titleReveal}</h1>
                  </GlitchEffect>
                </BlinkingEffect>
                <p className="mt-2 text-base md:text-xl text-neutral-700">Sector-A1 Operational Disclosure: Downstream synthesis in optimal progress.</p>
                <div className="bg-[#fffa00] w-[120px] h-[6px] mt-4" />
                <small className="w-full mt-2 block text-neutral-600 text-sm uppercase">Can Palm Oil Secure the Future of the Earth?</small>
                <button className="mt-2 w-[120px] h-[37px] py-2 px-3.5 pl-2.5 text-nowrap text-sm bg-neutral-800 text-white cursor-pointer flex items-center duration-200 hover:bg-neutral-700 hover:rounded-md" onClick={() => {
                  setShowVideo(true);
                  playingEffect("/assets/audio/clicked.mp3");
                }}>
                  <span className="w-[4px] h-full bg-[#fffa00]"></span>
                  <span className="w-full font-semibold ml-2 text-center">Play Video</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}