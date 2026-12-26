"use client";

import { ArrowUpRightIcon } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import BlinkingEffect from "../effect/blinking";
import { BorderedClip, playClickSound } from "./news-carousel";

const MONTHS = [
  "JAN",
  "FEB",
  "MAR",
  "APR",
  "MAY",
  "JUN",
  "JUL",
  "AUG",
  "SEP",
  "OCT",
  "NOV",
  "DEC",
];

// Format in UTC so the server (UTC) and the browser (e.g. UTC+7) always
// render the same day/month — local-time getters caused a hydration mismatch.
function formatDate(value) {
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return { day: "--", month: "----" };
  return {
    day: String(d.getUTCDate()).padStart(2, "0"),
    month: MONTHS[d.getUTCMonth()],
  };
}

export default function NewsRow({ article, index }) {
  const date = formatDate(article.date);
  const [starting, setStarting] = useState(false);
  const [opening, setOpening] = useState(false);
  const [returning, setReturning] = useState(false);
  const timersRef = useRef([]);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((t) => {
        clearTimeout(t);
      });
    };
  }, []);

  const handleClick = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || opening || starting)
      return;
    e.preventDefault();
    playClickSound();
    // The whole card blinks right away for the initial 200ms transition,
    // then a floating popup window opens the article source
    // (this site stays open underneath), the white "News opened
    // successfully!" overlay shows for 4 seconds, then the card blinks back.
    setStarting(true);
    timersRef.current.push(
      setTimeout(() => {
        setStarting(false);
        window.open(article.url, "_blank", "popup=yes,width=1100,height=800");
        setOpening(true);
        timersRef.current.push(
          setTimeout(() => {
            setOpening(false);
            setReturning(true);
            timersRef.current.push(setTimeout(() => setReturning(false), 350));
          }, 4000),
        );
      }, 200),
    );
  };

  const cardContent = (
    <div className="flex h-full items-stretch gap-4 bg-white p-4 text-neutral-900 transition duration-0 group-hover:bg-neutral-900 group-hover:text-white">
      <div className="flex w-14 shrink-0 flex-col items-center justify-center border-r-2 border-dashed border-neutral-300 group-hover:border-[#fffa00]">
        <span className="text-3xl leading-none font-bold">{date.day}</span>
        <span className="mt-1 font-mono text-[11px] font-bold tracking-widest text-red-600 group-hover:text-[#fffa00]">
          {date.month}
        </span>
      </div>
      {article.image && (
        <div className="relative hidden w-28 shrink-0 self-stretch overflow-hidden sm:block">
          <Image
            src={article.image}
            alt={article.title}
            fill
            sizes="112px"
            unoptimized
            className="object-cover"
          />
        </div>
      )}
      <div className="min-w-0 flex-1">
        <p className="font-mono text-[11px] tracking-wider text-neutral-500 uppercase group-hover:text-neutral-400">
          {`N°${String(index + 1).padStart(2, "0")} // ${article.from || article.provider}`}
        </p>
        <h3 className="mt-1 line-clamp-2 leading-snug font-bold uppercase">
          {article.title}
        </h3>
        {article.description && (
          <p className="mt-1 line-clamp-2 text-sm text-neutral-600 group-hover:text-neutral-300">
            {article.description}
          </p>
        )}
      </div>
      <ArrowUpRightIcon className="mt-1 size-5 shrink-0 transition duration-0 group-hover:text-[#fffa00]" />
    </div>
  );

  return (
    <a
      href={article.url}
      target="_blank"
      rel="noreferrer"
      className="group block"
      onClick={handleClick}
    >
      <BorderedClip className="h-full transition duration-0 group-hover:bg-[#fffa00]">
        <div className="relative h-full overflow-hidden">
          {starting || returning ? (
            <BlinkingEffect
              updateTrigger={starting ? "start" : "return"}
              className="h-full"
            >
              {cardContent}
            </BlinkingEffect>
          ) : (
            cardContent
          )}
          {opening && (
            <div className="absolute inset-0 z-10 flex items-center justify-center bg-white">
              <p className="px-4 text-center font-mono text-lg font-bold tracking-[-0.12em] text-neutral-900 uppercase md:text-2xl">
                {"News opened successfully!"}
              </p>
            </div>
          )}
        </div>
      </BorderedClip>
    </a>
  );
}
