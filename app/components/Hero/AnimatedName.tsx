"use client";

import { motion } from "framer-motion";
import AnimatedLetter from "./AnimatedLetter";

const NAME = "Nusrat Mohiuddin";

export default function AnimatedName() {
  return (
    <div className="flex flex-col items-center">

      {/* Reserved space so the layout never shifts */}
      <div className="h-32 md:h-40 flex items-center justify-center">

        <div className="relative inline-block">

          <motion.div
            initial={{
              x: "-10%",
              opacity: 0,
            }}

            animate={{
              x: "110%",
              opacity: [0, 1, 1, 0],
            }}

            transition={{
              delay: 0.55,
              duration: 1.7,
              ease: "easeInOut",
            }}

            className="
              pointer-events-none
              absolute
              inset-y-0
              z-30
              w-16
              overflow-hidden
            "
          >
            {/* Outer Glow */}

            <div className="absolute inset-0 bg-cyan-300/10 blur-2xl" />

            {/* Scanner */}

            <div className="absolute left-1/2 top-0 h-full w-[2px] -translate-x-1/2 bg-cyan-200 shadow-[0_0_25px_#00F5FF]" />

            {/* Bright Core */}

            <div className="absolute left-1/2 top-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white blur-[2px] opacity-80" />

          </motion.div>

          <h1 className="relative z-20 text-6xl md:text-8xl font-extrabold tracking-[0.03em] text-white">

          {[...NAME].map((letter, index) => (
            <AnimatedLetter
              key={index}
              letter={letter}
              index={index}
            />
          ))}

        </h1>
        </div>

      </div>

      {/* Underline */}

      <motion.div
        initial={{
          width: 0,
          opacity: 0,
        }}
        animate={{
          width: "78%",
          opacity: 1,
        }}
        transition={{
          delay: 2.2,
          duration: 0.8,
          ease: "easeInOut",
        }}
        className="mt-2 h-[2px] rounded-full bg-cyan-400 shadow-[0_0_18px_rgba(34,211,238,0.8)]"
      />

    </div>
  );
}