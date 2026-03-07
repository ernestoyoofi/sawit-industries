"use client";

import { motion } from "framer-motion";

export default function BlinkingEffect({
  className,
  children,
  updateTrigger = "default",
}) {
  return (
    <motion.div
      className={className}
      key={updateTrigger}
      animate={{
        opacity: [1, 0, 1, 0, 1, 0, 1],
        // filter: [
        //   "drop-shadow(0 0 0px #fff)",
        //   "drop-shadow(0 0 8px #fff)",
        //   "drop-shadow(0 0 0px #fff)"
        // ]
      }}
      transition={{
        duration: 0.2,
        ease: "linear",
        times: [0, 0.2, 0.4, 0.6, 0.8, 0.9, 1],
        repeat: 0,
      }}
    >
      {children}
    </motion.div>
  );
}
