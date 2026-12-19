import { getPublicImage } from "@/app/lib/public-image";
import Image from "next/image";
import Link from "next/link";

const projects = [
  {
    slug: "artilink",
    number: "01",
    name: "ArtiLink",
    type: "INNOVATION",
    description:
      "A healthcare-assistance ecosystem shortlisted for the BIC LPU 2026 finale.",
    imageName: "artilink",
    status: "SHORTLISTED",
  },
  {
    slug: "iris",
    number: "02",
    name: "IRIS",
    type: "TECHNOLOGY",
    description:
      "Exploring identity systems that look beyond traditional passwords and PINs.",
    imageName: "iris",
    status: "IN DEVELOPMENT",
  },
  {
    slug: "theres-no-planet-b",
    number: "03",
    name: "THERE'S NO PLANET B",
    type: "ENVIRONMENT",
    description:
      "An early-stage initiative focused on environmental protection.",
    imageName: "theres-no-planet-b",
    status: "EARLY STAGE",
  },
];

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-[#05070A] px-6 pb-28 pt-36 text-white sm:px-10 lg:px-20">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center justify-between border-b border-white/10 pb-5">
          <p className="font-mono text-[10px] tracking-[0.3em] text-cyan-300">
            PORTFOLIO / PROJECT INDEX
          </p>
          <span className="font-mono text-[10px] text-slate-600">
            001 — 003
          </span>
        </div>

        <div className="grid gap-8 py-12 sm:grid-cols-[1fr_220px] sm:items-end">
          <div>
            <h1 className="text-5xl font-medium tracking-tight sm:text-7xl">
              Selected
              <br />
              <span className="text-cyan-300">work.</span>
            </h1>
          </div>
          <p className="max-w-xs text-sm leading-7 text-slate-400 sm:pb-2">
            Ideas, experiments and initiatives shaped through technology,
            creativity and hands-on development.
          </p>
        </div>

        <div className="border-t border-white/15">
          {projects.map((project) => {
            const image = getPublicImage("projects", project.imageName);

            return (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group relative grid gap-6 border-b border-white/10 py-8 transition-colors duration-300 hover:border-cyan-300/50 sm:grid-cols-[55px_150px_1fr_90px] sm:items-center sm:gap-8 sm:py-9"
            >
              <span className="font-mono text-xs text-slate-600 transition group-hover:text-cyan-300">
                {project.number}
              </span>

              <div className="relative h-28 overflow-hidden bg-[#0a1118] sm:h-24">
                {image ? (
                  <Image
                    src={image}
                    alt={`${project.name} project`}
                    fill
                    sizes="(max-width: 640px) 100vw, 150px"
                    unoptimized
                    className="object-cover opacity-65 transition duration-700 group-hover:scale-105 group-hover:opacity-100"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center font-mono text-[9px] tracking-widest text-slate-500">
                    IMAGE NOT ADDED
                  </div>
                )}
                <div className="absolute inset-0 border border-white/10" />
              </div>

              <div className="min-w-0">
                <div className="mb-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[9px] tracking-[0.2em] text-slate-500">
                  <span className="text-cyan-300/80">{project.type}</span>
                  <span>{project.status}</span>
                </div>

                <h2 className="text-xl font-medium tracking-tight transition group-hover:text-cyan-200 sm:text-2xl">
                  {project.name}
                </h2>

                <p className="mt-2 max-w-xl text-sm leading-6 text-slate-400">
                  {project.description}
                </p>
              </div>

              <span className="flex items-center gap-2 font-mono text-[10px] tracking-widest text-cyan-300 sm:justify-end">
                OPEN
                <span className="inline-block transition-transform duration-300 group-hover:translate-x-2">
                  →
                </span>
              </span>
            </Link>
            );
          })}
        </div>

        <div className="mt-8 flex justify-between font-mono text-[9px] tracking-[0.2em] text-slate-600">
          <span>END OF INDEX</span>
          <span>MORE IN DEVELOPMENT</span>
        </div>
      </div>
    </main>
  );
}
