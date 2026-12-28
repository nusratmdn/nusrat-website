export const metadata = { title: "About | Nusrat Mohiuddin", description: "Meet Nusrat Mohiuddin — an AI, robotics and innovation enthusiast exploring technology through hands-on projects." };

import Reveal from "@/app/components/Reveal";


export default function AboutPage() {
  const interests = [
    "ARTIFICIAL INTELLIGENCE",
    "ROBOTICS",
    "PYTHON & SOFTWARE",
    "INNOVATION",
    "EXPERIMENTAL TECHNOLOGY",
  ];

  return (
    <main className="min-h-screen overflow-hidden bg-[#05070A] px-6 pb-28 pt-36 text-white sm:px-10 lg:px-20">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-[10px] tracking-[0.3em] text-cyan-300">
          PERSONAL PROFILE / 002
        </p>

        <Reveal><section className="relative mt-12 grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
          <div className="relative">
            <div className="absolute -left-12 top-0 h-52 w-52 rounded-full bg-cyan-400/10 blur-[100px]" />

            <p className="relative mb-6 font-mono text-[10px] tracking-[0.25em] text-slate-500">
              THE PERSON BEHIND THE PROJECTS
            </p>

            <h1 className="relative text-5xl font-medium leading-[1.08] tracking-tight sm:text-7xl">
              Curiosity
              <br />
              drives
              <br />
              <span className="text-cyan-300">creation.</span>
            </h1>

            <p className="relative mt-9 max-w-xl text-base leading-8 text-slate-300">
              I'm Nusrat Mohiuddin, an aspiring AI engineer and innovator
              interested in building technology that can make a meaningful
              difference.
            </p>

            <p className="relative mt-5 max-w-xl text-sm leading-8 text-slate-400">
              I enjoy exploring ideas, experimenting with technology and
              turning concepts into real projects. My interests span
              artificial intelligence, robotics and software development.
              I believe the best way to understand technology is to build
              with it.
            </p>
          </div>

          <div className="relative flex min-h-[350px] items-center justify-center overflow-hidden border-y border-white/10 py-12 lg:border-y-0 lg:border-l lg:pl-12">
            <div className="absolute h-64 w-64 rounded-full border border-cyan-300/10" />
            <div className="absolute h-48 w-48 rounded-full border border-cyan-300/15" />
            <div className="absolute h-32 w-32 rounded-full border border-cyan-300/20" />
            <div className="absolute h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_25px_8px_rgba(34,211,238,0.35)]" />

            <div className="relative text-center">
              <p className="font-mono text-[9px] tracking-[0.35em] text-slate-500">
                PROFILE IDENTIFIER
              </p>
              <p className="mt-4 text-6xl font-light tracking-[-0.08em] text-white">
                NM<span className="text-cyan-300">.</span>
              </p>
              <p className="mt-3 font-mono text-[9px] tracking-[0.2em] text-cyan-300/70">
                BUILD · EXPLORE · INNOVATE
              </p>
            </div>
          </div>
        </section></Reveal>

        <Reveal delay={0.08}><section className="mt-24 border-t border-white/10 pt-8">
          <div className="grid gap-8 sm:grid-cols-[220px_1fr]">
            <div>
              <p className="font-mono text-[10px] tracking-[0.25em] text-cyan-300">
                01 / INTERESTS
              </p>
              <h2 className="mt-4 text-2xl font-medium">Areas of exploration</h2>
            </div>

            <div>
              {interests.map((interest, index) => (
                <div
                  key={interest}
                  className="flex items-center justify-between border-b border-white/10 py-5"
                >
                  <span className="text-sm tracking-wide text-slate-200">
                    {interest}
                  </span>
                  <span className="font-mono text-[10px] text-slate-600">
                    0{index + 1}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section></Reveal>

        <Reveal delay={0.14}><section className="mt-20 border-t border-white/10 pt-8">
          <p className="font-mono text-[10px] tracking-[0.25em] text-cyan-300">
            02 / PHILOSOPHY
          </p>

          <p className="mt-7 max-w-4xl text-2xl font-light leading-relaxed tracking-tight text-slate-200 sm:text-4xl">
            "Don't just learn how technology works. Explore what you can
            create with it."
          </p>
        </section></Reveal>
      </div>
    </main>
  );
}
