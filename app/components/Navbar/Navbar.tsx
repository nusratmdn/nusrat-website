"use client";

import Link from "next/link";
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
        <nav
          aria-label="Main navigation"
          className="mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-full border border-white/[0.09] bg-[#071018]/75 px-4 py-3 shadow-[0_8px_40px_rgba(0,0,0,0.28)] backdrop-blur-2xl sm:px-7"
        >
          <Link href="/" className="flex shrink-0 items-center gap-2.5" aria-label="Nusrat Mohiuddin home">
            <span className="grid h-7 w-7 place-items-center rounded-full border border-cyan-200/40 font-mono text-[10px] text-cyan-200 shadow-[0_0_16px_rgba(0,245,255,0.12)]">
              N
            </span>
            <span className="hidden text-xs font-medium tracking-[0.12em] text-white sm:block">
              NUSRAT MOHIUDDIN
            </span>
          </Link>

          <div className="hidden items-center gap-5 xl:flex">
            {links.map((link) => {
              const active =
                pathname === link.path ||
                (link.path !== "/" && pathname.startsWith(`${link.path}/`));
              return (
                <Link
                  key={link.path}
                  href={link.path}
                  aria-current={active ? "page" : undefined}
                  className={`relative py-2 text-[11px] tracking-wide transition-colors ${
                    active ? "text-cyan-100" : "text-slate-400 hover:text-white"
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

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open navigation command panel"
            className="font-mono text-[10px] tracking-widest text-slate-400 transition hover:text-cyan-200"
          >
            <span className="text-cyan-300">&gt;_</span>
            <span className="ml-2 hidden sm:inline">COMMAND</span>
            <span className="ml-2 hidden rounded border border-white/10 px-1.5 py-1 text-[8px] text-slate-600 sm:inline">CTRL K</span>
          </button>
        </nav>

        <div className="mx-auto mt-2 flex max-w-7xl gap-5 overflow-x-auto rounded-full border border-white/[0.06] bg-[#071018]/65 px-4 py-2.5 backdrop-blur-xl xl:hidden">
          {links.map((link) => {
            const active = pathname === link.path ||
              (link.path !== "/" && pathname.startsWith(`${link.path}/`));
            return (
              <Link
                key={link.path}
                href={link.path}
                aria-current={active ? "page" : undefined}
                className={`shrink-0 text-[10px] transition-colors ${
                  active ? "text-cyan-200" : "text-slate-400"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </div>
      </header>

      {open && (
        <div
          className="fixed inset-0 z-[200] flex items-start justify-center bg-black/70 px-4 pt-[18vh] backdrop-blur-lg"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setOpen(false);
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-label="Navigate website"
            className="w-full max-w-lg border border-cyan-200/20 bg-[#071018]/95 shadow-[0_0_70px_rgba(0,245,255,0.08)]"
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-5 py-4">
              <span className="font-mono text-cyan-300">&gt;_</span>
              <input
                ref={inputRef}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Escape") setOpen(false);
                }}
                placeholder="Navigate to..."
                aria-label="Search pages"
                className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-slate-600"
              />
              <button type="button" onClick={() => setOpen(false)} className="font-mono text-[10px] text-slate-500 hover:text-white">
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
                    <span className="mr-4 font-mono text-[10px] text-cyan-400/60">0{index + 1}</span>
                    {link.name}
                  </span>
                  <span className="font-mono text-[10px] text-cyan-300/60">↗</span>
                </Link>
              ))}
              {filtered.length === 0 && (
                <p className="p-5 text-center text-xs text-slate-500">No matching destination.</p>
              )}
            </div>
          </section>
        </div>
      )}
    </>
  );
}
