"use client";

import { motion } from "framer-motion";

export default function ScanLine() {
  return (
    <motion.div
      initial={{
        x: "-120vw",
        opacity: 0,
      }}
      animate={{
        x: "120vw",
        opacity: [0, 1, 1, 0],
      }}
      transition={{
        delay: 0.45,
        duration: 1.35,
        ease: "easeInOut",
      }}
      className="pointer-events-none absolute left-0 top-1/2 z-20 w-screen -translate-y-1/2"
    >
      {/* Soft Outer Glow */}

      <div className="absolute left-0 top-1/2 h-8 w-40 -translate-y-1/2 rounded-full bg-cyan-300/15 blur-3xl" />

      {/* Main Glow */}

      <div className="absolute left-0 top-1/2 h-3 w-32 -translate-y-1/2 rounded-full bg-cyan-300/40 blur-xl" />

      {/* Laser Core */}

      <div className="absolute left-0 top-1/2 h-[2px] w-24 -translate-y-1/2 rounded-full bg-cyan-200 shadow-[0_0_30px_#00F5FF]" />

      {/* Bright Scanner Head */}

      <div className="absolute left-[90px] top-1/2 h-5 w-5 -translate-y-1/2 rounded-full bg-white blur-[1px] shadow-[0_0_45px_#00F5FF]" />
    </motion.div>
  );
}