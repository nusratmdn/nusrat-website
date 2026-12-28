import { getPublicImage } from "@/app/lib/public-image";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/app/components/Reveal";

const projectData = {
  artilink: {
    name: "ArtiLink",
    category: "HEALTHCARE INNOVATION",
    status: "SHORTLISTED — BIC LPU 2026",
    number: "01",
    tagline: "Technology designed around care.",
    description:
      "A healthcare-assistance ecosystem combining wearable technology, robotics and artificial intelligence.",
    overview:
      "ArtiLink is a dual medical-assistance platform designed to support people who need continuous care. It brings together a smart health-monitoring bracelet, a patient-following medical companion robot and an AI assistant. The aim is to create a connected ecosystem that can support patients and assist caregivers.",
    focus: [
      "Wearable health monitoring",
      "Robotic patient assistance",
      "AI-assisted healthcare support",
      "Medicine reminders and delivery",
    ],
    imageName: "artilink",
    imageAlt: "ArtiLink healthcare innovation project",
  },

  iris: {
    name: "IRIS",
    category: "IDENTITY TECHNOLOGY",
    status: "IN DEVELOPMENT",
    number: "02",
    tagline: "Identity beyond passwords.",
    description:
      "An exploration of identity systems that focus on who a person is, rather than what they remember.",
    overview:
      "IRIS stands for Intelligent Risk Identity System. The concept explores a different approach to digital identity: instead of relying only on passwords or PINs, it aims to establish identity through characteristics associated with the individual. The project explores how identity and risk assessment could be approached through technology.",
    focus: [
      "Digital identity",
      "Identity verification concepts",
      "Risk-aware systems",
      "Web application development",
    ],
    imageName: "iris",
    imageAlt: "IRIS identity technology project",
  },

  "theres-no-planet-b": {
    name: "THERE'S NO PLANET B",
    category: "ENVIRONMENT",
    status: "EARLY STAGE",
    number: "03",
    tagline: "There is no replacement for our planet.",
    description:
      "An early-stage initiative exploring ways technology and collective action can contribute to environmental protection.",
    overview:
      "THERE'S NO PLANET B is an environmental initiative focused on reducing carbon footprints and protecting ecosystems. It is an idea in its early stages, with an interest in bringing together people who care about environmental challenges and want to contribute meaningful ideas.",
    focus: [
      "Environmental awareness",
      "Reducing carbon footprints",
      "Ecosystem protection",
      "Technology for sustainability",
    ],
    imageName: "theres-no-planet-b",
    imageAlt: "There's No Planet B environmental initiative",
  },
};

type ProjectSlug = keyof typeof projectData;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!(slug in projectData)) return { title: "Project not found" };
  const project = projectData[slug as ProjectSlug];
  return { title: `${project.name} | Project`, description: project.description };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (!(slug in projectData)) {
    notFound();
  }

  const project = projectData[slug as ProjectSlug];
  const projectImage = getPublicImage("projects", project.imageName);

  return (
    <main className="min-h-screen overflow-hidden bg-[#05070A] px-6 pb-28 pt-36 text-white sm:px-10 lg:px-20">
      <article className="mx-auto max-w-6xl">
        <Link
          href="/projects"
          className="inline-flex items-center gap-3 font-mono text-[10px] tracking-[0.2em] text-slate-500 transition hover:text-cyan-300"
        >
          <span>←</span>
          ALL PROJECTS
        </Link>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
          <p className="font-mono text-[10px] tracking-[0.25em] text-cyan-300">
            PROJECT DOSSIER / {project.number}
          </p>
          <p className="font-mono text-[9px] tracking-widest text-slate-500">
            {project.category}
          </p>
        </div>

        <Reveal><section className="relative py-14 sm:py-20">
          <div className="absolute right-0 top-10 h-64 w-64 rounded-full bg-cyan-400/[0.05] blur-[110px]" />

          <div className="relative flex flex-wrap items-center gap-3">
            <span className="font-mono text-[9px] tracking-[0.2em] text-cyan-300">
              {project.status}
            </span>
          </div>

          <h1 className="relative mt-7 max-w-5xl text-5xl font-medium leading-[1.08] tracking-tight sm:text-7xl">
            {project.name}
            <span className="text-cyan-300">.</span>
          </h1>

          <p className="relative mt-6 text-xl font-light text-slate-300 sm:text-2xl">
            {project.tagline}
          </p>

          <p className="relative mt-6 max-w-2xl text-sm leading-8 text-slate-400 sm:text-base">
            {project.description}
          </p>
        </section></Reveal>

        <Reveal delay={0.08}><section className="relative overflow-hidden border border-white/10 bg-[#080E14]">
          <div className="absolute left-0 top-0 z-10 h-px w-1/3 bg-cyan-300/70" />

          {projectImage ? (
            <div className="relative min-h-[240px] w-full">
              <Image
                src={projectImage}
                alt={project.imageAlt}
                width={1600}
                height={900}
                unoptimized
                className="max-h-[560px] min-h-[240px] w-full object-cover"
              />
            </div>
          ) : (
            <div className="flex min-h-[240px] items-center justify-center font-mono text-[10px] tracking-widest text-slate-500">
              PROJECT IMAGE NOT ADDED
            </div>
          )}

          <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#05070A]/50 to-transparent" />
        </section></Reveal>

        <Reveal delay={0.12}><section className="mt-20 grid gap-12 border-b border-white/10 pb-16 sm:grid-cols-[180px_1fr] sm:gap-16">
          <div>
            <p className="font-mono text-[10px] tracking-[0.25em] text-cyan-300">
              01 / OVERVIEW
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-medium sm:text-3xl">
              About the project
            </h2>

            <p className="mt-7 max-w-3xl text-sm leading-8 text-slate-400 sm:text-base">
              {project.overview}
            </p>
          </div>
        </section></Reveal>

        <Reveal delay={0.16}><section className="mt-16 grid gap-12 sm:grid-cols-[180px_1fr] sm:gap-16">
          <div>
            <p className="font-mono text-[10px] tracking-[0.25em] text-cyan-300">
              02 / FOCUS AREAS
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-medium sm:text-3xl">
              Key areas
            </h2>

            <div className="mt-7">
              {project.focus.map((item, index) => (
                <div
                  key={item}
                  className="flex items-center justify-between gap-5 border-t border-white/10 py-5"
                >
                  <span className="text-sm text-slate-300">
                    {item}
                  </span>

                  <span className="font-mono text-[10px] text-slate-600">
                    0{index + 1}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section></Reveal>

        <Reveal delay={0.12}><section className="mt-20 border-y border-cyan-300/20 py-10 sm:py-12">
          <p className="font-mono text-[9px] tracking-[0.25em] text-cyan-300">
            PROJECT STATUS
          </p>

          <p className="mt-4 text-xl font-light text-white sm:text-2xl">
            {project.status}
          </p>
        </section></Reveal>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-6">
          <Link
            href="/projects"
            className="font-mono text-[10px] tracking-[0.2em] text-slate-400 transition hover:text-cyan-300"
          >
            ← RETURN TO PROJECT INDEX
          </Link>

          <Link
            href="/contact"
            className="group inline-flex items-center gap-4 font-mono text-[10px] tracking-[0.2em] text-cyan-300 transition hover:text-white"
          >
            DISCUSS A PROJECT
            <span className="transition-transform group-hover:translate-x-2">
              →
            </span>
          </Link>
        </div>
      </article>
    </main>
  );
}
