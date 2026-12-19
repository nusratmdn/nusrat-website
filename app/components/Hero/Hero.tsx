
"use client";

import Link from "next/link";
import AnimatedName from "./AnimatedName";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pb-16 pt-32">
      {/* Holographic atmosphere */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[min(75vw,850px)] w-[min(75vw,850px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-300/[0.06]" />
        <div className="absolute left-1/2 top-1/2 h-[min(58vw,650px)] w-[min(58vw,650px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-300/[0.08]" />
        <div className="absolute left-1/2 top-1/2 h-[min(40vw,450px)] w-[min(40vw,450px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/[0.035] blur-[100px]" />
        <div className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-cyan-300/20 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl text-center">
        <div className="mb-10 flex items-center justify-center gap-4 font-mono text-[9px] tracking-[0.35em] text-cyan-200/70 sm:text-[10px]">
          <span className="h-px w-8 bg-cyan-300/50" />
          INNOVATION / ARTIFICIAL INTELLIGENCE / ROBOTICS
          <span className="h-px w-8 bg-cyan-300/50" />
        </div>

        <div className="relative">
          <AnimatedName />
        </div>

        <div className="mx-auto mt-10 max-w-2xl">
          <h2 className="text-xl font-medium leading-relaxed tracking-wide text-white sm:text-2xl md:text-3xl">
            Ideas are only the beginning.
            <span className="block text-cyan-200/80">
              Building is where they become real.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-slate-400 sm:text-base">
            Exploring AI, robotics and technology through experimentation,
            innovation and projects that aim to make a difference.
          </p>
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-8">
          <Link
            href="/projects"
            className="group relative px-1 py-3 font-mono text-[11px] tracking-[0.2em] text-cyan-200 transition-colors hover:text-white"
          >
            EXPLORE MY WORK
            <span className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-100 bg-cyan-300/60 transition-transform group-hover:scale-x-50" />
          </Link>

          <Link
            href="/about"
            className="group relative px-1 py-3 font-mono text-[11px] tracking-[0.2em] text-slate-400 transition-colors hover:text-white"
          >
            DISCOVER MY STORY
            <span className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-cyan-300/60 transition-transform group-hover:scale-x-100" />
          </Link>
        </div>

        <div className="mx-auto mt-20 flex max-w-3xl items-center justify-between border-t border-cyan-200/10 pt-5 font-mono text-[9px] tracking-[0.2em] text-slate-600">
          <span>NM / DIGITAL PORTFOLIO</span>
          <span className="hidden sm:block">CURIOUS BY NATURE. BUILDER BY CHOICE.</span>
          <span>EST. 2026</span>
        </div>
      </div>
    </section>
  );
}
