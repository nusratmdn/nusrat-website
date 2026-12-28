import Image from "next/image";
import Link from "next/link";
import Background from "./components/Background/Background";
import Hero from "./components/Hero/Hero";
import Reveal from "./components/Reveal";
import CountUp from "./components/CountUp";
import { getPublicImage } from "./lib/public-image";

const projects = [
  { slug: "artilink", name: "ArtiLink", type: "HEALTHCARE INNOVATION", image: getPublicImage("projects", "artilink"), note: "Wearable technology · Robotics · AI" },
  { slug: "iris", name: "IRIS", type: "IDENTITY TECHNOLOGY", image: getPublicImage("projects", "iris"), note: "Intelligent Risk Identity System" },
  { slug: "theres-no-planet-b", name: "THERE'S NO PLANET B", type: "ENVIRONMENT", image: getPublicImage("projects", "theres-no-planet-b"), note: "Ideas for a more sustainable future" },
];

const milestones = [
  { year: "WRO", title: "National Second Place", detail: "World Robot Olympiad — national-level robotics recognition." },
  { year: "CS50P", title: "Course completed", detail: "Completed Harvard's Introduction to Programming with Python." },
  { year: "BIC LPU", title: "Finale shortlisted", detail: "ArtiLink selected for the BIC LPU 2026 finale." },
];

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#05070A] text-white">
      <Background />
      <div className="relative z-10">
        <Hero />

        <section className="page-container border-t border-white/10 py-20 sm:py-28">
          <Reveal>
            <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
              <div>
                <p className="eyebrow">01 / THE MINDSET</p>
                <h2 className="section-heading mt-5">Curiosity is the <span>starting point.</span></h2>
              </div>
              <div className="max-w-2xl lg:pt-2">
                <p className="text-lg leading-8 text-slate-200 sm:text-xl sm:leading-9">I enjoy exploring how technology works, then pushing beyond the obvious to discover what else it can do.</p>
                <p className="mt-5 text-sm leading-8 text-slate-400">From artificial intelligence and robotics to software and experimental ideas, this portfolio follows the process of learning, building, testing and improving.</p>
                <Link href="/about" className="line-link mt-8 inline-flex">MORE ABOUT ME <span>↗</span></Link>
              </div>
            </div>
          </Reveal>
        </section>

        <section className="relative border-y border-white/10 bg-[#071018]/55 py-16 sm:py-20">
          <div className="page-container">
            <Reveal>
              <div className="mb-12 flex flex-wrap items-end justify-between gap-5">
                <div><p className="eyebrow">02 / AT A GLANCE</p><h2 className="mt-4 text-3xl font-medium sm:text-4xl">A few numbers. <span className="text-cyan-300">Many ideas.</span></h2></div>
                <p className="max-w-xs text-xs leading-6 text-slate-500">A snapshot of the work and milestones featured in this portfolio.</p>
              </div>
            </Reveal>
            <div className="grid gap-10 sm:grid-cols-3 sm:gap-6">
              <Reveal delay={0.02}><CountUp value={3} label="PROJECTS SHOWCASED" detail="Across healthcare, identity and environment." /></Reveal>
              <Reveal delay={0.12}><CountUp value={2} label="FEATURED RECOGNITIONS" detail="Robotics competition and innovation shortlist." /></Reveal>
              <Reveal delay={0.22}><CountUp value={1} label="PYTHON COURSE COMPLETED" detail="CS50P — Introduction to Programming with Python." /></Reveal>
            </div>
          </div>
        </section>

        <section className="page-container py-20 sm:py-28">
          <Reveal>
            <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
              <div><p className="eyebrow">03 / SELECTED WORK</p><h2 className="section-heading mt-5">Ideas in <span>motion.</span></h2></div>
              <Link href="/projects" className="line-link">VIEW ALL PROJECTS <span>↗</span></Link>
            </div>
          </Reveal>
          <div className="grid gap-5 md:grid-cols-3">
            {projects.map((project, index) => (
              <Reveal key={project.slug} delay={index * 0.1}>
                <Link href={`/projects/${project.slug}`} className="project-feature group block">
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#09131c]">
                    {project.image ? <Image src={project.image} alt={`${project.name} project visual`} fill sizes="(max-width: 768px) 100vw, 33vw" unoptimized className="object-cover transition duration-1000 ease-out group-hover:scale-110 group-hover:opacity-100" /> : <div className="absolute inset-0 grid place-items-center font-mono text-[9px] tracking-widest text-slate-600">VISUAL IN DEVELOPMENT</div>}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#05070A]/75 via-transparent to-transparent opacity-80 transition duration-500 group-hover:opacity-50" />
                    <span className="absolute left-4 top-4 font-mono text-[9px] tracking-[0.2em] text-white/70">0{index + 1} / 03</span>
                    <span className="absolute bottom-4 right-4 grid h-10 w-10 translate-y-3 place-items-center rounded-full border border-white/30 text-white opacity-0 backdrop-blur transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">↗</span>
                  </div>
                  <div className="border-b border-white/10 py-5 transition-colors duration-500 group-hover:border-cyan-300/60">
                    <p className="font-mono text-[8px] tracking-[0.2em] text-cyan-300">{project.type}</p>
                    <h3 className="mt-3 text-xl font-medium tracking-tight transition-colors group-hover:text-cyan-100">{project.name}</h3>
                    <p className="mt-2 text-xs text-slate-500">{project.note}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="border-y border-white/10 bg-[radial-gradient(ellipse_at_80%_20%,rgba(0,245,255,0.08),transparent_40%)] py-20 sm:py-28">
          <div className="page-container">
            <Reveal>
              <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
                <div><p className="eyebrow">04 / MILESTONES</p><h2 className="section-heading mt-5">Progress, <span>not just outcomes.</span></h2><p className="mt-6 max-w-sm text-sm leading-7 text-slate-500">A few points along the way that reflect learning, teamwork and experimentation.</p></div>
                <div className="border-t border-white/10">
                  {milestones.map((item, index) => (
                    <div key={item.year} className="milestone-row group grid gap-3 border-b border-white/10 py-6 sm:grid-cols-[100px_1fr] sm:gap-7">
                      <span className="font-mono text-[10px] tracking-[0.15em] text-cyan-300">{item.year}</span>
                      <div><h3 className="text-lg font-medium transition-colors group-hover:text-cyan-100">{item.title}</h3><p className="mt-2 text-xs leading-6 text-slate-500">{item.detail}</p></div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="page-container py-20 sm:py-28">
          <Reveal>
            <div className="grid gap-10 sm:grid-cols-[1fr_1fr] sm:items-end">
              <div><p className="eyebrow">05 / AREAS OF INTEREST</p><h2 className="section-heading mt-5">Where ideas <span>take shape.</span></h2></div>
              <div className="grid grid-cols-2 gap-x-8 gap-y-5 border-t border-white/10 pt-6 text-xs tracking-wide text-slate-300">
                {['Artificial Intelligence', 'Robotics', 'Python & Software', 'Creative Engineering', 'Human-centred technology', 'Innovation'].map((item, index) => <div key={item} className="flex items-center gap-3"><span className="font-mono text-[9px] text-cyan-400/70">0{index + 1}</span>{item}</div>)}
              </div>
            </div>
          </Reveal>
        </section>

        <section className="page-container pb-24 sm:pb-32">
          <Reveal>
            <div className="relative overflow-hidden border border-cyan-300/20 bg-[#071018]/70 px-7 py-12 sm:px-12 sm:py-16">
              <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full bg-cyan-300/[0.08] blur-[90px]" />
              <p className="eyebrow">NEXT / LET'S CONNECT</p>
              <div className="relative mt-5 flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
                <div><h2 className="max-w-2xl text-3xl font-medium leading-tight sm:text-5xl">Have an idea worth <span className="text-cyan-300">exploring?</span></h2><p className="mt-5 max-w-lg text-sm leading-7 text-slate-400">I'm always interested in exchanging ideas, learning from others and exploring meaningful projects.</p></div>
                <Link href="/contact" className="line-link shrink-0">GET IN TOUCH <span>↗</span></Link>
              </div>
            </div>
          </Reveal>
        </section>
      </div>
    </main>
  );
}
