export const metadata = { title: "Learning & Interests | Nusrat Mohiuddin", description: "Explore the areas of technology, robotics, AI and software that inspire Nusrat Mohiuddin." };

import Reveal from "@/app/components/Reveal";


const fields = [
  {
    number: "01",
    title: "Artificial Intelligence",
    detail:
      "Exploring intelligent systems, machine learning and the possibilities of AI.",
    tag: "INTELLIGENCE",
  },
  {
    number: "02",
    title: "Robotics",
    detail:
      "Understanding how software, electronics and mechanical systems work together.",
    tag: "AUTOMATION",
  },
  {
    number: "03",
    title: "Software Development",
    detail:
      "Building with Python and exploring how ideas become functional applications.",
    tag: "DEVELOPMENT",
  },
  {
    number: "04",
    title: "Creative Engineering",
    detail:
      "Experimenting, solving problems and combining different technologies to create something new.",
    tag: "EXPERIMENTATION",
  },
];

export default function LearnPage() {
  return (
    <main className="min-h-screen bg-[#05070A] px-6 pb-28 pt-36 text-white sm:px-10 lg:px-20">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
          <p className="font-mono text-[10px] tracking-[0.3em] text-cyan-300">
            EXPLORATION / 004
          </p>
          <p className="font-mono text-[9px] tracking-widest text-slate-600">
            ALWAYS LEARNING
          </p>
        </div>

        <Reveal><section className="relative py-16 sm:py-24">
          <div className="absolute right-0 top-16 h-56 w-56 rounded-full bg-cyan-400/[0.06] blur-[100px]" />

          <p className="font-mono text-[10px] tracking-[0.25em] text-slate-500">
            KNOWLEDGE IS A STARTING POINT
          </p>

          <h1 className="mt-7 text-5xl font-medium leading-[1.08] tracking-tight sm:text-7xl">
            Explore.
            <br />
            Experiment.
            <br />
            <span className="text-cyan-300">Understand.</span>
          </h1>

          <p className="mt-9 max-w-xl text-sm leading-8 text-slate-400 sm:text-base">
            Technology never stands still, and neither should curiosity.
            I enjoy learning by experimenting, building projects and
            understanding how things work beyond the surface.
          </p>
        </section></Reveal>

        <Reveal delay={0.08}><section className="border-t border-white/10 pt-8">
          <div className="mb-10 grid gap-4 sm:grid-cols-[1fr_220px]">
            <div>
              <p className="font-mono text-[10px] tracking-[0.25em] text-cyan-300">
                AREAS OF INTEREST
              </p>
              <h2 className="mt-3 text-2xl font-medium">
                What I'm exploring
              </h2>
            </div>
            <p className="text-xs leading-6 text-slate-500">
              A snapshot of the fields that inspire my work and experiments.
            </p>
          </div>

          {fields.map((field) => (
            <article
              key={field.number}
              className="group grid gap-4 border-t border-white/10 py-7 transition-colors hover:border-cyan-300/40 sm:grid-cols-[55px_1fr_180px] sm:items-start"
            >
              <span className="font-mono text-xs text-cyan-300">
                {field.number}
              </span>

              <div>
                <h3 className="text-xl font-medium transition group-hover:text-cyan-200">
                  {field.title}
                </h3>
                <p className="mt-3 max-w-xl text-sm leading-7 text-slate-400">
                  {field.detail}
                </p>
              </div>

              <span className="font-mono text-[9px] tracking-[0.2em] text-slate-600 sm:text-right">
                {field.tag}
              </span>
            </article>
          ))}
        </section></Reveal>

        <Reveal delay={0.14}><section className="mt-20 border-y border-cyan-300/20 py-10 sm:py-14">
          <p className="font-mono text-[10px] tracking-[0.25em] text-cyan-300">
            THE APPROACH
          </p>

          <div className="mt-7 grid gap-8 sm:grid-cols-3">
            <div>
              <p className="text-3xl font-light text-white">01</p>
              <h3 className="mt-4 text-lg">Learn</h3>
              <p className="mt-2 text-sm leading-7 text-slate-500">
                Understand the concepts and explore the possibilities.
              </p>
            </div>

            <div>
              <p className="text-3xl font-light text-white">02</p>
              <h3 className="mt-4 text-lg">Build</h3>
              <p className="mt-2 text-sm leading-7 text-slate-500">
                Apply ideas through practical experiments and projects.
              </p>
            </div>

            <div>
              <p className="text-3xl font-light text-white">03</p>
              <h3 className="mt-4 text-lg">Improve</h3>
              <p className="mt-2 text-sm leading-7 text-slate-500">
                Test, refine and keep discovering better possibilities.
              </p>
            </div>
          </div>
        </section></Reveal>
      </div>
    </main>
  );
}
