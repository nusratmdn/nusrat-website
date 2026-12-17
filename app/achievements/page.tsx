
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
    <main className="min-h-screen bg-[#05070A] px-5 pb-24 pt-36 text-white sm:px-8 lg:px-12">
      <div className="mx-auto max-w-5xl">
        <div className="border-b border-white/10 pb-8">
          <p className="font-mono text-[10px] tracking-[0.25em] text-cyan-300">
            ARCHIVE / MISSION RECORDS
          </p>
          <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-6xl">
            Achievements<span className="text-cyan-300">.</span>
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-7 text-slate-400">
            Competitions, recognitions and milestones from my journey
            in innovation and technology.
          </p>
        </div>

        <div className="mt-10">
          {records.map((record) => (
            <article
              key={record.id}
              className="grid gap-4 border-b border-white/10 py-8 sm:grid-cols-[100px_1fr_190px] sm:items-start"
            >
              <span className="font-mono text-[10px] tracking-widest text-cyan-400">
                {record.id}
              </span>

              <div>
                <p className="font-mono text-[9px] tracking-[0.2em] text-slate-600">
                  {record.category}
                </p>
                <h2 className="mt-2 text-xl font-medium text-white">
                  {record.title}
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-7 text-slate-400">
                  {record.description}
                </p>
              </div>

              <div className="font-mono text-[10px] leading-6 tracking-widest text-cyan-300 sm:text-right">
                {record.result}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 border-t border-white/10 pt-5">
          <p className="font-mono text-[9px] tracking-widest text-slate-600">
            ADDITIONAL RECORDS, CERTIFICATES AND EVENT DOCUMENTATION
            WILL BE ADDED.
          </p>
        </div>

        <Link
          href="/contact"
          className="mt-9 inline-flex border border-white/15 px-5 py-3 font-mono text-[10px] tracking-widest text-slate-300 transition hover:border-cyan-300 hover:text-cyan-200"
        >
          GET IN TOUCH ↗
        </Link>
      </div>
    </main>
  );
}
