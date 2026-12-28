"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[250] h-[2px] origin-left bg-cyan-300 shadow-[0_0_12px_rgba(0,245,255,0.85)]"
      style={{ scaleX }}
    />
  );
}
