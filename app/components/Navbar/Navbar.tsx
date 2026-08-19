"use client";

import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  return (
    <header className="fixed top-5 left-1/2 z-50 -translate-x-1/2">
      <nav className="flex items-center justify-between gap-10 rounded-full border border-white/10 bg-white/5 px-8 py-4 backdrop-blur-xl shadow-[0_0_40px_rgba(0,245,255,0.08)]">

        {/* Logo */}

        <Link
          href="/"
          className="text-lg font-semibold tracking-wide hover:text-cyan-300 transition"
        >
          <div className="flex items-center gap-3">

  <Image
    src="/icon.png"
    alt="Logo"
    width={34}
    height={34}
    priority
  />

  <span className="font-bold text-white">
    Nusrat Mohiuddin
  </span>

</div>
        </Link>

        {/* Navigation */}

        <div className="flex gap-8 text-sm text-gray-300">

          <Link href="/learn" className="hover:text-cyan-300 transition">
            Learn
          </Link>

          <Link href="/projects" className="hover:text-cyan-300 transition">
            Projects
          </Link>

          <Link href="/about" className="hover:text-cyan-300 transition">
            About
          </Link>

          <Link href="/contact" className="hover:text-cyan-300 transition">
            Contact
          </Link>

        </div>

      </nav>
    </header>
  );
}