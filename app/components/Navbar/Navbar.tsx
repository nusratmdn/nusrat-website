
"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const links = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Projects", path: "/projects" },
  { name: "Achievements", path: "/achievements" },
  { name: "Learn", path: "/learn" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((current) => !current);
      }
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  useEffect(() => {
    if (open) inputRef.current?.focus();
    else setQuery("");
  }, [open]);

  const filtered = links.filter((link) =>
    link.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[100] px-3 pt-3 sm:px-6 sm:pt-5">
        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-full border border-white/[0.09] bg-[#071018]/65 px-4 py-3 shadow-[0_8px_40px_rgba(0,0,0,0.2)] backdrop-blur-2xl sm:px-7">
          <Link href="/" className="flex shrink-0 items-center gap-2.5">
            <Image src="/icon.png" alt="Logo" width={29} height={29} priority />
            <span className="hidden text-xs font-medium tracking-[0.12em] text-white sm:block">
              NUSRAT MOHIUDDIN
            </span>
          </Link>

          <div className="hidden items-center gap-5 xl:flex">
            {links.map((link) => {
              const active =
                pathname === link.path ||
                (link.path !== "/" && pathname.startsWith(link.path + "/"));

              return (
                <Link
                  key={link.path}
                  href={link.path}
                  className={`relative py-2 text-[11px] tracking-wide transition-colors ${
                    active ? "text-cyan-200" : "text-slate-400 hover:text-white"
                  }`}
                >
                  {link.name}
                  {active && (
                    <span className="absolute -bottom-1 left-0 h-px w-full bg-cyan-300 shadow-[0_0_8px_#00f5ff]" />
                  )}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden font-mono text-[9px] tracking-widest text-cyan-200/50 2xl:block">
              NM // ONLINE
            </span>
            <button
              onClick={() => setOpen(true)}
              className="font-mono text-[10px] tracking-widest text-slate-400 transition hover:text-cyan-200"
              aria-label="Open command interface"
            >
              <span className="text-cyan-300">&gt;_</span>
              <span className="ml-2 hidden sm:inline">COMMAND</span>
            </button>
            <button
              onClick={() => setOpen(true)}
              className="xl:hidden font-mono text-[10px] tracking-widest text-slate-400"
            >
              MENU
            </button>
          </div>
        </nav>

        <div className="mx-auto mt-2 flex max-w-7xl justify-center gap-5 overflow-x-auto rounded-full border border-white/[0.06] bg-[#071018]/55 px-4 py-2 backdrop-blur-xl xl:hidden">
          {links.map((link) => (
            <Link
              key={link.path}
              href={link.path}
              className={`shrink-0 text-[10px] ${
                pathname === link.path ? "text-cyan-200" : "text-slate-400"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>
      </header>

      {open && (
        <div
          className="fixed inset-0 z-[200] flex items-start justify-center bg-black/65 px-4 pt-[18vh] backdrop-blur-lg"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setOpen(false);
          }}
        >
          <div className="w-full max-w-lg border border-cyan-200/20 bg-[#071018]/95 shadow-[0_0_70px_rgba(0,245,255,0.08)]">
            <div className="flex items-center gap-3 border-b border-white/10 px-5 py-4">
              <span className="font-mono text-cyan-300">&gt;_</span>
              <input
                ref={inputRef}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Navigate to..."
                className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-slate-600"
              />
              <button
                onClick={() => setOpen(false)}
                className="font-mono text-[10px] text-slate-500"
              >
                ESC
              </button>
            </div>

            <div className="p-3">
              {filtered.map((link, index) => (
                <Link
                  key={link.path}
                  href={link.path}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between px-4 py-3 text-sm text-slate-300 transition hover:bg-cyan-300/[0.06] hover:text-cyan-100"
                >
                  <span>
                    <span className="mr-4 font-mono text-[10px] text-cyan-400/60">
                      0{index + 1}
                    </span>
                    {link.name}
                  </span>
                  <span className="font-mono text-[10px] text-cyan-300/60">↗</span>
                </Link>
              ))}
              {filtered.length === 0 && (
                <p className="p-5 text-center text-xs text-slate-500">
                  No matching destination.
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
