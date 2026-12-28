"use client";

import { motion } from "framer-motion";

interface Props {
  letter: string;
  index: number;
}

export default function AnimatedLetter({
  letter,
  index,
}: Props) {
  return (
    <motion.span
      className="relative inline-block select-none"

      initial={{
        opacity: 0,
        scale: 0.72,
        y: 12,
        filter: "blur(14px)",
      }}

      animate={{
        opacity: 1,
        scale: 1,
        y: 0,
        filter: "blur(0px)",
      }}

      transition={{
        delay: 0.8 + index * 0.07,
        duration: 0.42,
      }}
    >
      {/* Cyan Glow Layer */}

      <motion.span
        aria-hidden="true"
        className="absolute inset-0 text-cyan-300"

        initial={{
          opacity: 0,
          scale: 1.25,
          filter: "blur(18px)",
        }}

        animate={{
          opacity: [0, 1, 0],
          scale: [1.25, 1.05, 1],
        }}

        transition={{
          delay: 0.8 + index * 0.07,
          duration: 0.55,
        }}
      >
        {letter === " " ? "\u00A0" : letter}
      </motion.span>

      {/* White Letter */}

      <span>
        {letter === " " ? "\u00A0" : letter}
      </span>

    </motion.span>
  );
}