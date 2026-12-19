import Image from "next/image";
import Link from "next/link";
import { getPublicImage } from "@/app/lib/public-image";

const achievements = [
  {
    number: "01",
    title: "World Robot Olympiad",
    result: "NATIONAL SECOND PLACE",
    category: "ROBOTICS",
    description:
      "A national-level result in the World Robot Olympiad, following hands-on preparation and robotics development.",
    imageName: "wro-robotics",
    alt: "World Robot Olympiad achievement photograph",
  },
  {
    number: "02",
    title: "BIC LPU 2026",
    result: "SHORTLISTED FOR THE FINALE",
    category: "INNOVATION",
    description:
      "ArtiLink was shortlisted for the BIC LPU 2026 finale, recognising the healthcare-assistance concept combining wearable technology and robotics.",
    imageName: "bic-lpu-2026",
    alt: "BIC LPU 2026 event or ArtiLink presentation photograph",
  },
];

export default function AchievementsPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#05070A] px-6 pb-28 pt-36 text-white sm:px-10 lg:px-20">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center justify-between border-b border-white/10 pb-5">
          <p className="font-mono text-[10px] tracking-[0.3em] text-cyan-300">
            RECORDS / ACHIEVEMENTS
          </p>
          <span className="font-mono text-[9px] text-slate-600">ARCHIVE 002</span>
        </div>

        <section className="grid gap-8 py-14 sm:grid-cols-[1fr_260px] sm:items-end">
          <h1 className="text-5xl font-medium tracking-tight sm:text-7xl">
            Milestones<span className="text-cyan-300">.</span>
          </h1>
          <p className="max-w-xs text-sm leading-7 text-slate-400">
            A record of competition results and ideas that have moved from
            experimentation towards recognition.
          </p>
        </section>

        <div className="space-y-16">
          {achievements.map((item, index) => {
            const image = getPublicImage("achievements", item.imageName);

            return (
              <article
                key={item.number}
                className="grid gap-7 border-t border-white/15 pt-7 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12"
              >
                <div className="relative min-h-[230px] overflow-hidden bg-[#09121a] sm:min-h-[330px]">
                  {image ? (
                    <Image
                      src={image}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover transition duration-700 hover:scale-[1.025]"
                      priority={index === 0}
                      unoptimized
                    />
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 border border-dashed border-white/15 bg-[radial-gradient(ellipse_at_center,rgba(0,245,255,0.08),transparent_65%)] px-6 text-center">
                      <span className="font-mono text-[10px] tracking-[0.25em] text-cyan-300/80">
                        IMAGE AWAITING UPLOAD
                      </span>
                      <span className="font-mono text-xs text-slate-500">
                        {item.imageName}.[jpg / png / webp / avif]
                      </span>
                    </div>
                  )}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05070A]/70 via-transparent to-transparent" />
                  <span className="absolute bottom-4 left-5 font-mono text-[8px] tracking-[0.2em] text-white/65">
                    {image ? "ORIGINAL ACHIEVEMENT IMAGE" : "PHOTO SLOT"}
                  </span>
                  <span className="absolute right-4 top-4 border border-white/20 bg-black/30 px-3 py-1.5 font-mono text-[9px] tracking-widest text-white/80 backdrop-blur">
                    {item.number} / 02
                  </span>
                </div>

                <div className="flex flex-col justify-center py-2">
                  <p className="font-mono text-[9px] tracking-[0.25em] text-cyan-300">
                    {item.category}
                  </p>
                  <h2 className="mt-5 text-3xl font-medium tracking-tight sm:text-4xl">
                    {item.title}
                  </h2>
                  <p className="mt-5 max-w-xl text-sm leading-8 text-slate-400">
                    {item.description}
                  </p>
                  <div className="mt-9 border-l border-cyan-300/50 pl-5">
                    <p className="font-mono text-[9px] tracking-[0.2em] text-slate-500">
                      RECOGNITION
                    </p>
                    <p className="mt-2 text-sm leading-6 text-cyan-200">
                      {item.result}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-20 flex flex-col justify-between gap-5 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
          <p className="max-w-md font-mono text-[9px] leading-6 tracking-widest text-slate-600">
            MORE RECORDS, CERTIFICATES AND ORIGINAL EVENT PHOTOGRAPHS WILL BE
            ADDED TO THIS ARCHIVE.
          </p>
          <Link
            href="/contact"
            className="group inline-flex items-center gap-4 font-mono text-[10px] tracking-[0.2em] text-slate-300 transition hover:text-cyan-300"
          >
            GET IN TOUCH
            <span className="transition-transform group-hover:translate-x-2">→</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
