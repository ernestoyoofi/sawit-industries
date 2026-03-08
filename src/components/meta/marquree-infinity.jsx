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

  const x = useTransform(baseX, (v) => `${wrap(-20, -45, v)}%`);

  useAnimationFrame((t, delta) => {
    let velocity = scrollVelocity.get();

    let moveBy = (velocity / 40000) * (delta) * -0.5;

    baseX.set(baseX.get() + moveBy);
  });

  return (
    <div className="overflow-hidden whitespace-nowrap flex flex-nowrap py-10 w-full">
      <motion.div
        className="flex flex-nowrap gap-10 text-[6rem] font-black uppercase tracking-tighter"
        style={{ x }}
      >
        <span className="pl-15">{text}</span>
        <span className="pl-15">{text}</span>
        <span className="pl-15">{text}</span>
        <span className="pl-15">{text}</span>
      </motion.div>
    </div>
  );
}