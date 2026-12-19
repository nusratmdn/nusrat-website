
import Link from "next/link";

const records = [
  {
    id: "REC-001",
    title: "World Robot Olympiad",
    result: "NATIONAL SECOND PLACE",
    category: "ROBOTICS",
    description:
      "Recognised at the national level in the World Robot Olympiad.",
  },
  {
    id: "REC-002",
    title: "BIC LPU 2026",
    result: "SHORTLISTED FOR THE FINALE",
    category: "INNOVATION",
    description:
      "ArtiLink was shortlisted for the BIC LPU 2026 finale.",
  },
];

export default function AchievementsPage() {
  return (
    <main className="min-h-screen bg-[#05070A] px-6 pb-28 pt-36 text-white sm:px-10 lg:px-20">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center justify-between border-b border-white/10 pb-5">
          <p className="font-mono text-[10px] tracking-[0.3em] text-cyan-300">
            RECORDS / ACHIEVEMENTS
          </p>
          <span className="font-mono text-[9px] text-slate-600">
            ARCHIVE 003
          </span>
        </div>

        <section className="grid gap-8 py-14 sm:grid-cols-[1fr_240px] sm:items-end">
          <h1 className="text-5xl font-medium tracking-tight sm:text-7xl">
            Milestones<span className="text-cyan-300">.</span>
          </h1>

          <p className="max-w-xs text-sm leading-7 text-slate-400">
            A record of competitions, recognitions and moments along the
            journey of building and innovating.
          </p>
        </section>

        <section className="border-t border-white/15">
          <div className="grid grid-cols-[1fr_auto] py-4 font-mono text-[9px] tracking-[0.2em] text-slate-600 sm:grid-cols-[120px_1fr_220px]">
            <span>REFERENCE</span>
            <span>RECORD</span>
            <span className="hidden sm:block sm:text-right">RESULT</span>
          </div>

          {records.map((record) => (
            <article
              key={record.id}
              className="grid gap-5 border-t border-white/10 py-8 transition-colors hover:border-cyan-300/40 sm:grid-cols-[120px_1fr_220px] sm:items-center"
            >
              <span className="font-mono text-[10px] tracking-widest text-cyan-300">
                {record.id}
              </span>

              <div>
                <p className="font-mono text-[9px] tracking-[0.2em] text-slate-600">
                  {record.category}
                </p>
                <h2 className="mt-3 text-xl font-medium sm:text-2xl">
                  {record.title}
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-7 text-slate-400">
                  {record.description}
                </p>
                <p className="mt-4 font-mono text-[9px] tracking-widest text-cyan-300 sm:hidden">
                  {record.result}
                </p>
              </div>

              <div className="hidden font-mono text-[10px] leading-6 tracking-widest text-cyan-300 sm:block sm:text-right">
                {record.result}
              </div>
            </article>
          ))}
        </section>

        <div className="mt-10 flex flex-col justify-between gap-5 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
          <p className="max-w-md font-mono text-[9px] leading-6 tracking-widest text-slate-600">
            MORE RECORDS, CERTIFICATES AND EVENT DOCUMENTATION WILL BE
            ADDED TO THIS ARCHIVE.
          </p>

          <Link
            href="/contact"
            className="group inline-flex items-center gap-4 font-mono text-[10px] tracking-[0.2em] text-slate-300 transition hover:text-cyan-300"
          >
            GET IN TOUCH
            <span className="transition-transform group-hover:translate-x-2">
              →
            </span>
          </Link>
        </div>
      </div>
    </main>
  );
}
