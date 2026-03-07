"use client";

import React from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useVelocity,
  useAnimationFrame
} from "framer-motion";
import { wrap } from "@motionone/utils";

export default function InfiniteMarquee({ text }) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);

  // x akan nge-loop antara -20% sampai -45%
  const x = useTransform(baseX, (v) => `${wrap(-20, -45, v)}%`);

  useAnimationFrame((t, delta) => {
    let velocity = scrollVelocity.get();

    /**
     * PENYESUAIAN BIAR GAK KENCANG:
     * 1. Kita bagi velocity dengan 1000 untuk mengecilkan skalanya.
     * 2. Kita kalikan dengan delta (waktu antar frame).
     * 3. Angka -5 di bawah adalah sensitivitas akhir. 
     * Kalau masih kencang, ganti -5 jadi -2 atau -1.
     */
    let moveBy = (velocity / 40000) * (delta) * -0.5;

    baseX.set(baseX.get() + moveBy);
  });

  return (
    <div className="overflow-hidden whitespace-nowrap flex flex-nowrap py-10 w-full">
      <motion.div
        className="flex flex-nowrap gap-10 text-[8rem] font-black uppercase tracking-tighter"
        style={{ x }}
      >
        <span>{text}</span>
        <span>{text}</span>
        <span>{text}</span>
        <span>{text}</span>
      </motion.div>
    </div>
  );
}