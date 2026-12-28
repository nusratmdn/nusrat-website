"use client";

import { motion, useReducedMotion } from "framer-motion";
import AnimatedLetter from "./AnimatedLetter";

const NAME = "Nusrat Mohiuddin";

export default function AnimatedName() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="flex flex-col items-center">
      <div className="flex min-h-24 w-full items-center justify-center sm:min-h-32 md:min-h-40">
        <div className="relative inline-block max-w-full">
          {!reduceMotion && (
            <motion.div
              initial={{ x: "-10%", opacity: 0 }}
              animate={{ x: "110%", opacity: [0, 1, 1, 0] }}
              transition={{ delay: 0.55, duration: 1.7, ease: "easeInOut" }}
              className="pointer-events-none absolute inset-y-0 z-30 w-12 overflow-hidden sm:w-16"
            >
              <div className="absolute inset-0 bg-cyan-300/10 blur-2xl" />
              <div className="absolute left-1/2 top-0 h-full w-[2px] -translate-x-1/2 bg-cyan-200 shadow-[0_0_25px_#00F5FF]" />
            </motion.div>
          )}

          <h1 aria-label={NAME} className="relative z-20 whitespace-nowrap text-[clamp(1.65rem,7.1vw,6.8rem)] font-extrabold tracking-[-0.055em] text-white">
            {reduceMotion
              ? NAME
              : [...NAME].map((letter, index) => (
                  <AnimatedLetter key={`${letter}-${index}`} letter={letter} index={index} />
                ))}
          </h1>
        </div>
      </div>

      <motion.div
        initial={reduceMotion ? false : { width: 0, opacity: 0 }}
        animate={{ width: "78%", opacity: 1 }}
        transition={{ delay: reduceMotion ? 0 : 2.2, duration: 0.8, ease: "easeInOut" }}
        className="mt-2 h-[2px] max-w-[620px] rounded-full bg-cyan-400 shadow-[0_0_18px_rgba(34,211,238,0.8)]"
      />
    </div>
  );
}
