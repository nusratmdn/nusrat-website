
import Link from "next/link";

const projects = [
  {
    slug: "artilink",
    number: "01",
    name: "ArtiLink",
    type: "INNOVATION",
    description:
      "An innovation project shortlisted for the BIC LPU 2026 finale.",
    image: "/images/projects/artilink.jpeg",
    status: "SHORTLISTED",
  },
  {
    slug: "iris",
    number: "02",
    name: "IRIS",
    type: "TECHNOLOGY",
    description:
      "A technology project exploring creative development and innovation.",
    image: "/images/projects/iris.png",
    status: "PROJECT",
  },
  {
    slug: "theres-no-planet-b",
    number: "03",
    name: "THERE'S NO PLANET B",
    type: "ENVIRONMENT",
    description:
      "An early-stage environmental initiative focused on protecting our planet.",
    image: "/images/projects/theres-no-planet-b.jpg",
    status: "EARLY STAGE",
  },
];

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-[#05070a] px-6 pb-24 pt-32 text-white sm:px-10 lg:px-20">
      <div className="mx-auto max-w-5xl">
        <p className="mb-5 font-mono text-xs tracking-[0.3em] text-cyan-400">
          PERSONAL ARCHIVE / 001
        </p>

        <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">
          Projects<span className="text-cyan-400">.</span>
        </h1>

        <p className="mt-5 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
          A collection of ideas, experiments and projects I have worked on.
        </p>

        <div className="mt-16 border-t border-white/10">
          {projects.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group flex flex-col gap-5 border-b border-white/10 py-7 transition hover:border-cyan-400/40 sm:flex-row sm:items-center"
            >
              <div className="h-24 w-full shrink-0 overflow-hidden rounded-md border border-white/10 bg-[#0b141c] sm:h-20 sm:w-28">
                <img
                  src={project.image}
                  alt={`${project.name} preview`}
                  className="h-full w-full object-cover opacity-70 transition duration-500 group-hover:scale-105 group-hover:opacity-100"
                />
              </div>

              <div className="min-w-0 flex-1">
                <div className="mb-2 flex flex-wrap items-center gap-3 font-mono text-[10px] tracking-widest text-slate-500">
                  <span>{project.number}</span>
                  <span className="text-cyan-500/70">{project.type}</span>
                  <span>{project.status}</span>
                </div>

                <h2 className="text-lg font-medium transition group-hover:text-cyan-300 sm:text-xl">
                  {project.name}
                </h2>

                <p className="mt-2 text-sm leading-6 text-slate-400">
                  {project.description}
                </p>
              </div>

              <span className="hidden font-mono text-sm text-cyan-400 transition group-hover:translate-x-1 sm:block">
                VIEW →
              </span>
            </Link>
          ))}
        </div>

        <p className="mt-8 font-mono text-[10px] tracking-widest text-slate-600">
          END OF PROJECT INDEX
        </p>
      </div>
    </main>
  );
}
