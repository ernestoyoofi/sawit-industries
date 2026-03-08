"use client";

import { motion, AnimatePresence } from "framer-motion";

export default function GlitchEffect({ children, updateTrigger, className = "" }) {
  // Durasi total 200ms (0.2s)
  const duration = 0.2;

  const glitchAnimation = {
    initial: { opacity: 0, x: 0, y: 0, clipPath: "inset(0% 0 0% 0)" },
    animate: {
      opacity: [0.8, 1, 0.9, 0], // Muncul sebentar lalu hilang
      x: [0, -10, 10, -5, 5, 0],
      y: [0, 5, -5, 2, -2, 0],
      clipPath: [
        "inset(10% 0 80% 0)",
        "inset(80% 0 10% 0)",
        "inset(40% 0 40% 0)",
        "inset(0% 0 0% 0)",
      ],
      transition: {
        duration: duration,
        ease: "easeInOut",
      },
    },
  };

  return (
    <div className={`relative inline-block ${className}`}>
      {/* Konten Utama (Static) */}
      <div className="relative z-10">
        {children}
      </div>

      {/* Layer Efek yang re-render saat updateTrigger berubah */}
      <AnimatePresence mode="popLayout">
        <motion.div
          key={updateTrigger} // Kunci pemicu re-render animasi
          variants={glitchAnimation}
          initial="initial"
          animate="animate"
          className="absolute top-0 left-0 w-full h-full z-0 pointer-events-none"
          style={{ 
            color: "#ff0000", 
            mixBlendMode: "screen",
            filter: "drop-shadow(-2px 0 #0ff)" 
          }}
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}