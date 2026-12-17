
"use client";

import Link from "next/link";
import { useState } from "react";

const modules = [
  {
    id: "projects",
    code: "MOD_01",
    name: "PROJECT ARCHIVE",
    subtitle: "Ideas engineered into reality",
    path: "/projects",
    description:
      "Explore my work in robotics, AI, technology and environmental innovation.",
  },
  {
    id: "achievements",
    code: "MOD_02",
    name: "MISSION RECORDS",
    subtitle: "Competitions and recognitions",
    path: "/achievements",
    description:
      "A record of competitions, awards, milestones and experiences.",
  },
  {
    id: "about",
    code: "MOD_03",
    name: "IDENTITY PROFILE",
    subtitle: "The person behind the projects",
    path: "/about",
    description:
      "Discover my interests, journey, ambitions and approach to innovation.",
  },
  {
    id: "learn",
    code: "MOD_04",
    name: "KNOWLEDGE SYSTEM",
    subtitle: "Learning and sharing",
    path: "/learn",
    description:
      "A separate space for learning resources and knowledge sharing.",
  },
  {
    id: "contact",
    code: "MOD_05",
    name: "COMMUNICATION",
    subtitle: "Start a conversation",
    path: "/contact",
    description:
      "Connect about projects, ideas, collaborations or technology.",
  },
];

export default function Hero() {
  const [selected, setSelected] = useState("projects");
  const active = modules.find((module) => module.id === selected)!;

  return (
    <section className="relative mx-auto flex min-h-screen w-full max-w-[1600px] flex-col justify-center px-5 pb-12 pt-32 sm:px-8 lg:px-12">
      <div className="mb-7 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4 font-mono text-[9px] tracking-[0.2em] text-slate-500 sm:text-[10px]">
        <span>PERSONAL INTELLIGENCE INTERFACE / NM-001</span>
        <span className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          SYSTEM OPERATIONAL
        </span>
      </div>

      <div className="grid flex-1 gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(340px,0.8fr)] lg:items-center lg:gap-16">
        {/* Identity display */}
        <div className="relative">
          <div className="mb-7 flex items-center gap-3 font-mono text-[10px] tracking-[0.24em] text-cyan-300">
            <span className="h-px w-8 bg-cyan-300" />
            IDENTITY RECOGNISED
          </div>

          <h1 className="max-w-4xl text-[clamp(3.2rem,8vw,7.5rem)] font-semibold leading-[0.88] tracking-[-0.075em] text-white">
            NUSRAT
            <br />
            <span className="text-cyan-300">MOHIUDDIN</span>
          </h1>

          <div className="mt-8 max-w-xl border-l border-cyan-300/50 pl-5">
            <p className="text-lg leading-8 text-slate-200 sm:text-xl">
              Exploring the intersection of AI, robotics and innovation.
            </p>
            <p className="mt-3 text-sm leading-7 text-slate-500">
              I enjoy turning ideas into projects, learning by building,
              experimenting with technology and sharing what I discover.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/projects"
              className="border border-cyan-300 bg-cyan-300 px-6 py-3 font-mono text-[10px] tracking-[0.16em] text-black transition hover:bg-transparent hover:text-cyan-200"
            >
              EXPLORE PROJECTS ↗
            </Link>
            <Link
              href="/contact"
              className="border border-white/20 px-6 py-3 font-mono text-[10px] tracking-[0.16em] text-slate-300 transition hover:border-cyan-300/60 hover:text-cyan-200"
            >
              ESTABLISH CONTACT
            </Link>
          </div>

          {/* Technical identity strip */}
          <div className="mt-14 grid max-w-xl grid-cols-3 border-y border-white/10 py-5">
            <div className="pr-3">
              <p className="font-mono text-[9px] tracking-widest text-slate-600">
                INTEREST
              </p>
              <p className="mt-2 text-xs text-slate-300">Artificial Intelligence</p>
            </div>
            <div className="border-x border-white/10 px-4">
              <p className="font-mono text-[9px] tracking-widest text-slate-600">
                DOMAIN
              </p>
              <p className="mt-2 text-xs text-slate-300">Robotics</p>
            </div>
            <div className="pl-4">
              <p className="font-mono text-[9px] tracking-widest text-slate-600">
                APPROACH
              </p>
              <p className="mt-2 text-xs text-slate-300">Learn by building</p>
            </div>
          </div>
        </div>

        {/* Interactive module selector */}
        <div className="relative">
          <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
            <span className="font-mono text-[10px] tracking-[0.2em] text-slate-400">
              INTERFACE MODULES
            </span>
            <span className="font-mono text-[9px] text-cyan-400">
              SELECT A MODULE
            </span>
          </div>

          <div className="border-y border-white/10">
            {modules.map((module, index) => {
              const isActive = selected === module.id;

              return (
                <button
                  key={module.id}
                  onClick={() => setSelected(module.id)}
                  onMouseEnter={() => setSelected(module.id)}
                  onFocus={() => setSelected(module.id)}
                  className={`group flex w-full items-center gap-4 border-b border-white/[0.07] px-3 py-5 text-left transition-colors last:border-b-0 sm:px-4 ${
                    isActive
                      ? "bg-cyan-300/[0.07]"
                      : "hover:bg-white/[0.025]"
                  }`}
                >
                  <span
                    className={`font-mono text-[10px] ${
                      isActive ? "text-cyan-300" : "text-slate-600"
                    }`}
                  >
                    0{index + 1}
                  </span>

                  <span
                    className={`h-7 w-[2px] transition-colors ${
                      isActive ? "bg-cyan-300" : "bg-white/10"
                    }`}
                  />

                  <span className="min-w-0 flex-1">
                    <span
                      className={`block text-xs font-medium tracking-[0.1em] sm:text-sm ${
                        isActive ? "text-white" : "text-slate-400"
                      }`}
                    >
                      {module.name}
                    </span>
                    <span className="mt-1 block text-[11px] text-slate-600">
                      {module.subtitle}
                    </span>
                  </span>

                  <span
                    className={`font-mono text-xs ${
                      isActive ? "text-cyan-300" : "text-slate-700"
                    }`}
                  >
                    {isActive ? "ACTIVE" : "OPEN"}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Selected module readout */}
          <div className="mt-5 min-h-[150px] border border-cyan-300/20 bg-[#081019] p-5 sm:p-6">
            <div className="flex items-center justify-between font-mono text-[9px] tracking-[0.18em] text-cyan-400">
              <span>{active.code} / MODULE PREVIEW</span>
              <span>READY</span>
            </div>

            <h2 className="mt-5 text-lg font-medium tracking-wide text-white">
              {active.name}
            </h2>

            <p className="mt-2 max-w-md text-xs leading-6 text-slate-400">
              {active.description}
            </p>

            <Link
              href={active.path}
              className="mt-5 inline-flex items-center gap-3 font-mono text-[10px] tracking-widest text-cyan-300 hover:text-white"
            >
              INITIALISE MODULE <span>↗</span>
            </Link>
          </div>

          <p className="mt-4 text-right font-mono text-[9px] tracking-widest text-slate-700">
            HOVER OR SELECT TO INSPECT
          </p>
        </div>
      </div>

      <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 font-mono text-[9px] tracking-widest text-slate-600">
        <span>NM / PERSONAL DIGITAL PORTFOLIO</span>
        <span>BUILT THROUGH CURIOSITY</span>
      </div>
    </section>
  );
}
