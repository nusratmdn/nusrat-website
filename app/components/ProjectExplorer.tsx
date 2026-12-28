"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useMemo, useState } from "react";

type Project = { slug: string; number: string; name: string; type: string; description: string; image: string | null; status: string };
const filters = ["ALL", "INNOVATION", "TECHNOLOGY", "ENVIRONMENT"];

export default function ProjectExplorer({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState("ALL");
  const reduceMotion = useReducedMotion();
  const visible = useMemo(() => filter === "ALL" ? projects : projects.filter((project) => project.type === filter), [filter, projects]);

  return (
    <>
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
          {filters.map((item) => (
            <button key={item} type="button" onClick={() => setFilter(item)} aria-pressed={filter === item} className={`relative rounded-full px-3 py-2 font-mono text-[8px] tracking-[0.15em] transition-colors sm:text-[9px] ${filter === item ? "text-[#061016]" : "text-slate-500 hover:text-cyan-100"}`}>
              {filter === item && <motion.span layoutId="project-filter" className="absolute inset-0 rounded-full bg-cyan-300" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
              <span className="relative z-10">{item}</span>
            </button>
          ))}
        </div>
        <span className="font-mono text-[9px] tracking-widest text-slate-600">{String(visible.length).padStart(2, "0")} / {String(projects.length).padStart(2, "0")} SHOWN</span>
      </div>

      <motion.div layout className="border-t border-white/15">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((project) => (
            <motion.article
              layout
              key={project.slug}
              initial={reduceMotion ? false : { opacity: 0, y: 24, filter: "blur(5px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -12, filter: "blur(4px)" }}
              transition={{ duration: reduceMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link href={`/projects/${project.slug}`} className="group relative grid gap-5 border-b border-white/10 py-7 transition-colors duration-500 hover:border-cyan-300/45 sm:grid-cols-[42px_170px_1fr_90px] sm:items-center sm:gap-8 sm:py-9">
                <span className="font-mono text-xs text-slate-600 transition group-hover:text-cyan-300">{project.number}</span>
                <div className="relative h-36 overflow-hidden bg-[#0a1118] sm:h-28">
                  {project.image ? <Image src={project.image} alt={`${project.name} project`} fill sizes="(max-width: 640px) 100vw, 170px" unoptimized className="object-cover opacity-70 transition duration-1000 ease-out group-hover:scale-110 group-hover:opacity-100" /> : <div className="flex h-full items-center justify-center font-mono text-[9px] tracking-widest text-slate-500">IMAGE NOT ADDED</div>}
                  <div className="absolute inset-0 border border-white/10" />
                </div>
                <div className="min-w-0">
                  <div className="mb-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[9px] tracking-[0.2em] text-slate-500"><span className="text-cyan-300/80">{project.type}</span><span>{project.status}</span></div>
                  <h2 className="text-xl font-medium tracking-tight transition-colors group-hover:text-cyan-200 sm:text-2xl">{project.name}</h2>
                  <p className="mt-2 max-w-xl text-sm leading-6 text-slate-400">{project.description}</p>
                </div>
                <span className="flex items-center gap-2 font-mono text-[10px] tracking-widest text-cyan-300 sm:justify-end">OPEN <span className="inline-block transition-transform duration-500 group-hover:translate-x-2">→</span></span>
              </Link>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
