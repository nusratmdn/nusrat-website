
"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const destinations = [
  { name: "Home", path: "/", code: "00" },
  { name: "About", path: "/about", code: "01" },
  { name: "Projects", path: "/projects", code: "02" },
  { name: "Achievements", path: "/achievements", code: "03" },
  { name: "Learn", path: "/learn", code: "04" },
  { name: "Contact", path: "/contact", code: "05" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function handleKeys(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((value) => !value);
      }

      if (event.key === "Escape") setOpen(false);
    }

    window.addEventListener("keydown", handleKeys);
    return () => window.removeEventListener("keydown", handleKeys);
  }, []);

  useEffect(() => {
    if (open) {
      const timer = window.setTimeout(() => inputRef.current?.focus(), 50);
      return () => window.clearTimeout(timer);
    }
    setQuery("");
  }, [open]);

  const filtered = destinations.filter((destination) =>
    destination.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[100] border-b border-white/[0.08] bg-[#05070a]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[68px] max-w-[1600px] items-center justify-between gap-4 px-4 sm:px-7 lg:px-10">
          <Link href="/" className="flex shrink-0 items-center gap-3">
            <Image
              src="/icon.png"
              alt="Nusrat Mohiuddin"
              width={34}
              height={34}
              priority
              className="rounded-sm"
            />
            <div className="hidden sm:block">
              <div className="text-sm font-semibold tracking-wide text-white">
                NUSRAT MOHIUDDIN
              </div>
              <div className="font-mono text-[9px] tracking-[0.22em] text-cyan-400/70">
                PERSONAL INTERFACE
              </div>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {destinations.map((item) => {
              const active =
                pathname === item.path ||
                (item.path !== "/" && pathname.startsWith(item.path + "/"));

              return (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`relative px-3 py-2 text-xs transition-colors ${
                    active
                      ? "text-cyan-300"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {item.name}
                  {active && (
                    <span className="absolute inset-x-3 -bottom-[14px] h-[2px] bg-cyan-300 shadow-[0_0_12px_#00f5ff]" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-3">
            <div className="hidden items-center gap-2 font-mono text-[9px] tracking-widest text-slate-500 xl:flex">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              INTERFACE READY
            </div>

            <button
              onClick={() => setOpen(true)}
              className="flex items-center gap-2 border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-slate-300 transition hover:border-cyan-400/50 hover:text-cyan-200"
              aria-label="Open command launcher"
            >
              <span className="text-cyan-300">&gt;_</span>
              <span className="hidden sm:inline">COMMAND</span>
              <kbd className="hidden border border-white/10 px-1.5 py-0.5 font-mono text-[9px] text-slate-500 sm:inline">
                CTRL K
              </kbd>
            </button>

            <button
              className="lg:hidden border border-white/10 px-3 py-2 text-xs text-slate-300"
              onClick={() => setOpen(true)}
              aria-label="Open navigation"
            >
              MENU
            </button>
          </div>
        </div>

        <div className="flex gap-1 overflow-x-auto border-t border-white/[0.06] px-3 py-2 lg:hidden">
          {destinations.map((item) => (
            <Link
              key={item.path}
              href={item.path}
              className={`shrink-0 px-3 py-1.5 text-[11px] ${
                pathname === item.path
                  ? "bg-cyan-400/10 text-cyan-200"
                  : "text-slate-400"
              }`}
            >
              {item.name}
            </Link>
          ))}
        </div>
      </header>

      {open && (
        <div
          className="fixed inset-0 z-[200] flex items-start justify-center bg-black/75 px-4 pt-[15vh] backdrop-blur-md"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setOpen(false);
          }}
        >
          <section className="w-full max-w-xl border border-cyan-300/30 bg-[#080e14] shadow-[0_20px_100px_rgba(0,0,0,0.7)]">
            <div className="flex items-center gap-3 border-b border-white/10 px-5 py-4">
              <span className="font-mono text-cyan-300">&gt;_</span>
              <input
                ref={inputRef}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Enter a destination..."
                className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-slate-600"
              />
              <button
                onClick={() => setOpen(false)}
                className="font-mono text-xs text-slate-500 hover:text-white"
              >
                ESC
              </button>
            </div>

            <div className="border-b border-white/[0.06] px-5 py-3 font-mono text-[9px] tracking-[0.2em] text-slate-600">
              NAVIGATION DIRECTORIES
            </div>

            <div className="p-2">
              {filtered.length > 0 ? (
                filtered.map((item) => (
                  <Link
                    key={item.path}
                    href={item.path}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between px-4 py-3 text-sm text-slate-300 transition hover:bg-cyan-400/[0.08] hover:text-cyan-200"
                  >
                    <span>
                      <span className="mr-4 font-mono text-[10px] text-cyan-500/60">
                        {item.code}
                      </span>
                      {item.name}
                    </span>
                    <span className="font-mono text-xs text-slate-600">
                      OPEN ↗
                    </span>
                  </Link>
                ))
              ) : (
                <p className="px-4 py-8 text-center text-xs text-slate-500">
                  NO MATCHING DESTINATION
                </p>
              )}
            </div>

            <div className="flex justify-between border-t border-white/10 px-5 py-3 font-mono text-[9px] tracking-widest text-slate-600">
              <span>PERSONAL INTERFACE</span>
              <span>ESC TO CLOSE</span>
            </div>
          </section>
        </div>
      )}
    </>
  );
}
