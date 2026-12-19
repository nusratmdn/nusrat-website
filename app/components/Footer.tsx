"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/[0.08] bg-[#05070A] px-6 py-8 text-white sm:px-10 lg:px-20">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-mono text-[9px] tracking-[0.22em] text-slate-500">
            NUSRAT MOHIUDDIN / DIGITAL PORTFOLIO
          </p>
          <p className="mt-2 text-xs text-slate-600">
            Exploring ideas. Building what comes next.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-3 font-mono text-[9px] tracking-[0.16em] text-slate-500">
          <Link href="/projects" className="transition hover:text-cyan-200">PROJECTS</Link>
          <Link href="/achievements" className="transition hover:text-cyan-200">ACHIEVEMENTS</Link>
          <Link href="/contact" className="transition hover:text-cyan-200">CONTACT</Link>
          <span>© 2026</span>
        </div>
      </div>
    </footer>
  );
}
