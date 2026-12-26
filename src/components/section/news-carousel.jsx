"use client";

import { motion } from "framer-motion";
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import playingEffect from "@/lib/browser/effect";
import BlinkingEffect from "../effect/blinking";

export function playClickSound() {
  playingEffect("/assets/audio/clicked.mp3");
}

export const clipCorner = {
  clipPath: "polygon(0 0, calc(100% - 18px) 0, 100% 18px, 100% 100%, 0 100%)",
};
const clipCornerInner = {
  clipPath: "polygon(0 0, calc(100% - 17px) 0, 100% 17px, 100% 100%, 0 100%)",
};

export function BorderedClip({ children, className = "" }) {
  return (
    <div className={`bg-neutral-300 p-px ${className}`} style={clipCorner}>
      <div className="h-full" style={clipCornerInner}>
        {children}
      </div>
    </div>
  );
}

export default function NewsCarousel({ articles }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [mounted, setMounted] = useState(false);
  const total = articles.length;

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (paused || total <= 1) return;
    const id = setInterval(() => setActive((i) => (i + 1) % total), 4500);
    return () => clearInterval(id);
  }, [paused, total]);

  if (total === 0) return null;

  const goTo = (index) => {
    playClickSound();
    setActive(((index % total) + total) % total);
  };

  const handleBannerClick = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    playClickSound();
    const url = articles[active].url;
    setTimeout(() => {
      window.open(url, "_blank", "popup=yes,width=1100,height=800");
    }, 200);
  };

  const article = articles[active];
  const date = new Date(article.date);
  // UTC + fixed month names: locale/timezone formatting differed between
  // server and client and caused a hydration mismatch.
  const MONTHS = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  const dateFull = Number.isNaN(date.getTime())
    ? ""
    : `${String(date.getUTCDate()).padStart(2, "0")} ${MONTHS[date.getUTCMonth()]} ${date.getUTCFullYear()}`;

  return (
    <BorderedClip>
      {/* biome-ignore lint/a11y/noStaticElementInteractions: hover only pauses auto-rotate */}
      <div
        className="group relative bg-neutral-900 text-white"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <BlinkingEffect
          updateTrigger={active}
          className="relative bg-neutral-900"
        >
          <a
            href={article.url}
            target="_blank"
            rel="noreferrer"
            className="block"
            onClick={handleBannerClick}
          >
            <div className="relative h-64 overflow-hidden md:h-[420px]">
              {article.image && (
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 66vw"
                  className="object-cover opacity-90"
                  unoptimized
                />
              )}
              <div className="absolute inset-0 bg-linear-to-t from-neutral-900 via-neutral-900/35 to-transparent" />
              <span className="absolute top-0 left-0 bg-[#fffa00] px-3 py-1 font-mono text-xs font-bold text-neutral-900 uppercase">
                {`Latest ${active + 1}/${total} // ${article.from || article.provider}`}
              </span>
              <ArrowUpRightIcon className="absolute top-3 right-3 size-7 bg-neutral-900/70 p-1 text-[#fffa00]" />
            </div>
            <div className="relative min-h-[150px] p-5 md:p-7">
              <p className="font-mono text-xs text-neutral-400 uppercase">
                {dateFull} <span className="text-[#fffa00]">{"//"}</span> Sawit
                Industries Newsroom
              </p>
              <h3 className="mt-2 text-2xl leading-tight font-bold uppercase md:text-4xl">
                {article.title}
              </h3>
              {article.description && (
                <p className="mt-3 line-clamp-2 max-w-2xl text-sm text-neutral-300 md:text-base">
                  {article.description}
                </p>
              )}
            </div>
          </a>
        </BlinkingEffect>

        {mounted && (
          <motion.div
            key={active}
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="pointer-events-none absolute inset-0 z-20 bg-white"
          />
        )}

        <div className="relative z-30 flex items-stretch justify-between border-t border-neutral-700 bg-neutral-900">
          <div className="flex">
            <button
              type="button"
              aria-label="Previous news"
              onClick={() => goTo(active - 1)}
              className="cursor-pointer px-3 py-2 text-neutral-300 transition hover:bg-[#fffa00] hover:text-neutral-900"
            >
              <ArrowLeftIcon className="size-4" />
            </button>
            {articles.map((a, i) => (
              <button
                key={a.url}
                type="button"
                aria-label={`News ${i + 1}`}
                onClick={() => goTo(i)}
                className={`cursor-pointer px-3 py-2 font-mono text-xs font-bold transition ${
                  i === active
                    ? "bg-[#fffa00] text-neutral-900"
                    : "text-neutral-400 hover:bg-neutral-800 hover:text-white"
                }`}
              >
                {String(i + 1).padStart(2, "0")}
              </button>
            ))}
            <button
              type="button"
              aria-label="Next news"
              onClick={() => goTo(active + 1)}
              className="cursor-pointer px-3 py-2 text-neutral-300 transition hover:bg-[#fffa00] hover:text-neutral-900"
            >
              <ArrowRightIcon className="size-4" />
            </button>
          </div>
          <span className="hidden items-center pr-4 font-mono text-[11px] tracking-widest text-neutral-500 uppercase sm:flex">
            {paused ? "AUTO-ROTATE PAUSED" : "AUTO-ROTATE // 4.5S"}
          </span>
        </div>
      </div>
    </BorderedClip>
  );
}
