export const metadata = { title: "Projects | Nusrat Mohiuddin", description: "Explore ArtiLink, IRIS and There’s No Planet B — projects in healthcare innovation, identity technology and sustainability." };

import { getPublicImage } from "@/app/lib/public-image";
import ProjectExplorer from "@/app/components/ProjectExplorer";
import Reveal from "@/app/components/Reveal";

const sourceProjects = [
  { slug: "artilink", number: "01", name: "ArtiLink", type: "INNOVATION", description: "A healthcare-assistance ecosystem shortlisted for the BIC LPU 2026 finale.", imageName: "artilink", status: "SHORTLISTED" },
  { slug: "iris", number: "02", name: "IRIS", type: "TECHNOLOGY", description: "Exploring identity systems that look beyond traditional passwords and PINs.", imageName: "iris", status: "IN DEVELOPMENT" },
  { slug: "theres-no-planet-b", number: "03", name: "THERE'S NO PLANET B", type: "ENVIRONMENT", description: "An early-stage initiative focused on environmental protection.", imageName: "theres-no-planet-b", status: "EARLY STAGE" },
];

export default function ProjectsPage() {
  const projects = sourceProjects.map((project) => ({ ...project, image: getPublicImage("projects", project.imageName) }));
  return (
    <main className="min-h-screen bg-[#05070A] px-6 pb-28 pt-36 text-white sm:px-10 lg:px-20">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="flex items-center justify-between border-b border-white/10 pb-5"><p className="font-mono text-[10px] tracking-[0.3em] text-cyan-300">PORTFOLIO / PROJECT INDEX</p><span className="font-mono text-[10px] text-slate-600">001 — 003</span></div>
          <div className="grid gap-8 py-12 sm:grid-cols-[1fr_220px] sm:items-end"><div><h1 className="text-5xl font-medium tracking-tight sm:text-7xl">Selected<br /><span className="text-cyan-300">work.</span></h1></div><p className="max-w-xs text-sm leading-7 text-slate-400 sm:pb-2">Ideas, experiments and initiatives shaped through technology, creativity and hands-on development.</p></div>
        </Reveal>
        <Reveal delay={0.1}><ProjectExplorer projects={projects} /></Reveal>
        <div className="mt-8 flex justify-between font-mono text-[9px] tracking-[0.2em] text-slate-600"><span>END OF INDEX</span><span>MORE IN DEVELOPMENT</span></div>
      </div>
    </main>
  );
}
