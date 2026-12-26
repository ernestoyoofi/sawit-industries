"use client";

import { ReactLenis } from "lenis/react";
import { Volume2Icon, VolumeXIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import LoadingContent from "../content/loading";
import AdsBlockerDetector from "./ads-blocker-detected";
import FooterMeta from "./footer";

const SECTION_LINKS = [
  { label: "1", targetId: "hero" },
  { label: "2", targetId: "lore" },
  { label: "3", targetId: "map" },
  { label: "4", targetId: "news" },
];

export default function Root({ children }) {
  const audioBGM = useRef();
  const [musicOn, setMusicOn] = useState(true);
  const musicOnRef = useRef(true);

  const fadeTimerRef = useRef(null);
  const TARGET_VOLUME = 0.2;

  // Ramp the volume smoothly (600ms) instead of snapping instantly.
  const fadeVolumeTo = (target, pauseAtEnd = false) => {
    const audio = audioBGM.current;
    if (!audio) return;
    if (fadeTimerRef.current) clearInterval(fadeTimerRef.current);
    const start = audio.volume;
    const steps = 20;
    let step = 0;
    fadeTimerRef.current = setInterval(() => {
      step += 1;
      audio.volume = Math.min(
        1,
        Math.max(0, start + ((target - start) * step) / steps),
      );
      if (step >= steps) {
        clearInterval(fadeTimerRef.current);
        fadeTimerRef.current = null;
        if (pauseAtEnd) audio.pause();
      }
    }, 30);
  };

  const eventRunning = () => {
    if (!musicOnRef.current) return;
    const audio = audioBGM.current;
    if (audio?.paused) {
      audio.volume = 0;
      audio
        .play()
        .then(() => fadeVolumeTo(TARGET_VOLUME))
        .catch(() => {});
    }
  };

  const toggleMusic = () => {
    const next = !musicOnRef.current;
    musicOnRef.current = next;
    setMusicOn(next);
    const audio = audioBGM.current;
    if (!audio) return;
    if (next) {
      // Fade in from silence: 0 -> target volume.
      audio.volume = 0;
      audio
        .play()
        .then(() => fadeVolumeTo(TARGET_VOLUME))
        .catch(() => {});
    } else {
      // Fade out to silence, then pause.
      fadeVolumeTo(0, true);
    }
  };

  const scrollToSection = (targetId) => {
    document
      .getElementById(targetId)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  useEffect(() => {
    eventRunning();
    window.addEventListener("click", eventRunning);
    return () => {
      window.removeEventListener("click", eventRunning);
      if (fadeTimerRef.current) clearInterval(fadeTimerRef.current);
    };
  }, []);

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
      <div className="fixed top-0 left-0 w-[32px] h-dvh py-4 px-1.5 bg-[#fffa00] flex flex-col justify-between items-center select-none text-nowrap z-50">
        <div className="flex flex-col items-center">
          <button
            type="button"
            aria-label={musicOn ? "Mute music" : "Unmute music"}
            title={musicOn ? "Mute music" : "Unmute music"}
            onClick={toggleMusic}
            className="cursor-pointer text-neutral-900 transition hover:opacity-60"
          >
            {musicOn ? <Volume2Icon size={18} /> : <VolumeXIcon size={18} />}
          </button>
          <p
            className="mt-5 text-sm font-semibold"
            style={{ writingMode: "vertical-rl" }}
          >
            <span>{"// Sawit v1.5"}</span>
          </p>
        </div>
        <nav
          className="flex flex-1 flex-col items-center justify-center gap-3"
          aria-label="Sections"
        >
          {SECTION_LINKS.map((item) => (
            <button
              key={item.targetId}
              type="button"
              aria-label={`Go to section ${item.label}`}
              onClick={() => scrollToSection(item.targetId)}
              className="cursor-pointer font-mono text-sm font-bold text-neutral-900 transition hover:opacity-50"
            >
              {item.label}
            </button>
          ))}
        </nav>
        <p
          className="text-sm font-semibold"
          style={{ writingMode: "vertical-rl" }}
        >
          <span>
            Sawit Industries{" "}
            <span className="text-center inline-block h-[20px]">//</span>{" "}
            Endfield Estate
          </span>
        </p>
      </div>
      {children}
      <FooterMeta />
    </>
  );
}
