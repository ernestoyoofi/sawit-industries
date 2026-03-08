"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import BlinkingEffect from "../effect/blinking";

export default function HeroSection() {
  const [titleReveal, setTitleReveal] = useState("Sawit Industries: Endfield Estate");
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
      intervalTitle.current = setInterval(() => {
        titleRevealContent()
      }, 5000)
    }
    const onBlur = () => {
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
    <section className="relative w-full">
      <div className="w-full flex items-center justify-end">
        <div className="w-full md:w-[65%] h-dvh pt-[40px]">
          <Image
            src="/assets/landscape/lahan-sawit.jpg"
            alt="Hero Section"
            width={1400}
            height={1400}
            quality={90}
            loading="eager"
            className="w-full h-[calc(100dvh-40px)] object-cover masked-image-herosection"
          />
        </div>
        <div className="absolute w-full h-full bg-linear-to-t from-white to-transparent" />
        <div className="absolute w-full h-[40px] mt-[16%] bg-[#fffa00]" />
        <div className="absolute w-full h-full bg-linear-65 from-45% from-white to-transparent" />
        <div className="absolute w-full h-full max-w-[1700px] m-auto p-20 flex items-center">
          <div className="w-full max-w-[600px]">
            <BlinkingEffect updateTrigger={titleReveal}>
              <h1 className="text-2xl md:text-5xl font-bold uppercase">{titleReveal}</h1>
            </BlinkingEffect>
            <p className="mt-2 text-base md:text-xl text-neutral-700">Sector-A1 Operational Disclosure: Downstream synthesis in optimal progress.</p>
            <div className="bg-[#fffa00] w-[120px] h-[6px] mt-4" />
            <small className="text-neutral-600 text-sm uppercase">Sawit Endfield</small>
          </div>
        </div>
      </div>
    </section>
  )
}