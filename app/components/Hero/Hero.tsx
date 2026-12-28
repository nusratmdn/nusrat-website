"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import AnimatedName from "./AnimatedName";

export default function Hero() {
  const reduceMotion = useReducedMotion();
  return (
    <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-5 pb-16 pt-36 sm:px-8 sm:pt-32">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div className="ambient-orb absolute left-1/2 top-[42%] h-[min(78vw,850px)] w-[min(78vw,850px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-300/[0.07]" animate={reduceMotion ? {} : { rotate: 360 }} transition={{ duration: 90, repeat: Infinity, ease: "linear" }} />
        <motion.div className="absolute left-1/2 top-[42%] h-[min(58vw,650px)] w-[min(58vw,650px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-300/[0.1]" animate={reduceMotion ? {} : { rotate: -360 }} transition={{ duration: 72, repeat: Infinity, ease: "linear" }} />
        <div className="absolute left-1/2 top-[42%] h-[min(45vw,500px)] w-[min(45vw,500px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/[0.045] blur-[110px]" />
        <div className="absolute inset-x-0 top-[42%] h-px bg-gradient-to-r from-transparent via-cyan-300/25 to-transparent" />
        <div className="cinematic-scanline absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-transparent via-cyan-200/[0.045] to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_25%,rgba(5,7,10,0.65)_100%)]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl text-center">
        <motion.div initial={reduceMotion ? false : { opacity: 0, y: 18, letterSpacing: "0.55em" }} animate={{ opacity: 1, y: 0, letterSpacing: "0.3em" }} transition={{ duration: 0.9, delay: 0.15 }} className="mb-9 flex items-center justify-center gap-3 font-mono text-[8px] text-cyan-200/75 sm:mb-12 sm:gap-4 sm:text-[10px]">
          <span className="h-px w-5 bg-cyan-300/50 sm:w-8" />
          INNOVATION / ARTIFICIAL INTELLIGENCE / ROBOTICS
          <span className="h-px w-5 bg-cyan-300/50 sm:w-8" />
        </motion.div>

        <motion.div initial={reduceMotion ? false : { opacity: 0, scale: 0.97, filter: "blur(12px)" }} animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }} transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}>
          <AnimatedName />
        </motion.div>

        <motion.div initial={reduceMotion ? false : { opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.85, delay: 1.45, ease: [0.22, 1, 0.36, 1] }} className="mx-auto mt-8 max-w-2xl sm:mt-10">
          <h2 className="text-lg font-medium leading-relaxed tracking-wide text-white sm:text-2xl md:text-3xl">
            Ideas are only the beginning.
            <span className="block text-cyan-200/85">Building is where they become real.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-xs leading-7 text-slate-400 sm:mt-6 sm:text-base sm:leading-8">
            Exploring AI, robotics and technology through experimentation, innovation and projects that aim to make a difference.
          </p>
        </motion.div>

        <motion.div initial={reduceMotion ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 1.75 }} className="mt-9 flex flex-wrap justify-center gap-x-8 gap-y-3 sm:mt-12">
          <Link href="/projects" className="line-link">EXPLORE MY WORK <span>↗</span></Link>
          <Link href="/about" className="line-link !text-slate-400 hover:!text-cyan-100">DISCOVER MY STORY <span>↗</span></Link>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.2, duration: 1 }} className="mx-auto mt-16 flex max-w-3xl items-center justify-between border-t border-cyan-200/10 pt-5 font-mono text-[8px] tracking-[0.15em] text-slate-600 sm:mt-20 sm:text-[9px] sm:tracking-[0.2em]">
          <span>NM / DIGITAL PORTFOLIO</span>
          <span className="hidden sm:block">CURIOUS BY NATURE. BUILDER BY CHOICE.</span>
          <span>EST. 2026</span>
        </motion.div>
      </div>

      <motion.div aria-hidden="true" initial={{ opacity: 0 }} animate={{ opacity: 1, y: [0, 7, 0] }} transition={{ opacity: { delay: 2.4 }, y: { duration: 2.2, repeat: Infinity, ease: "easeInOut" } }} className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[8px] tracking-[0.25em] text-slate-600 sm:flex">
        <span>SCROLL TO EXPLORE</span><span className="h-8 w-px bg-gradient-to-b from-cyan-300/60 to-transparent" />
      </motion.div>
    </section>
  );
}
