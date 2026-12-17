
import Link from "next/link";
import { notFound } from "next/navigation";

const projectData: Record<
  string,
  {
    name: string;
    category: string;
    status: string;
    description: string;
    overview: string;
    image: string;
  }
> = {
  artilink: {
    name: "ArtiLink",
    category: "INNOVATION",
    status: "SHORTLISTED",
    description:
      "An innovation project shortlisted for the BIC LPU 2026 finale.",
    overview:
      "ArtiLink is a dual medical-assistance platform designed for ppl who need 24/7 care. Artilink is not just one thing, but an ecosystem consisting of a smart health-monitoring bracelet, a medical assistant patient-following companion robot, an ai that can assist in many tasks related to healthcare, n we're stil adding more.\nThis project has won many accolades & we have represented our school & country at various competitions.",
    image: "/images/projects/artilink.jpeg",
  },
  iris: {
    name: "IRIS",
    category: "TECHNOLOGY",
    status: "PROJECT",
    description: "A technology project in my portfolio.",
    overview:
      "IRIS is a platform that gives u an identity based on who u r, n not the password/pin u remember.",
    image: "/images/projects/iris.png",
  },
  "theres-no-planet-b": {
    name: "THERE'S NO PLANET B",
    category: "ENVIRONMENT",
    status: "EARLY STAGE",
    description:
      "An environmental initiative focused on protecting our planet through tech.",
    overview:
      "THERE'S NO PLANET B is an early-stage initiative focused on reducing carbon footprints and protecting ecosystems. I am interested in connecting with people who care about the environment and want to contribute ideas to this cause.",
    image: "/images/projects/theres-no-planet-b.jpg",
  },
};

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projectData[slug];

  if (!project) notFound();

  return (
    <main className="min-h-screen bg-[#05070a] px-6 pb-24 pt-32 text-white sm:px-10 lg:px-20">
      <article className="mx-auto max-w-4xl">
        <Link
          href="/projects"
          className="font-mono text-xs tracking-widest text-cyan-400 transition hover:text-white"
        >
          ← BACK TO PROJECTS
        </Link>

        <p className="mb-5 mt-14 font-mono text-xs tracking-[0.3em] text-cyan-400">
          PROJECT FILE / {project.category}
        </p>

        <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">
          {project.name}<span className="text-cyan-400">.</span>
        </h1>

        <p className="mt-5 font-mono text-xs tracking-widest text-slate-500">
          STATUS: {project.status}
        </p>

        <div className="mt-12 overflow-hidden rounded-lg border border-white/10 bg-[#0b141c]">
          <img
            src={project.image}
            alt={`${project.name} project`}
            className="max-h-[420px] w-full object-cover opacity-80"
          />
        </div>

        <section className="mt-12 max-w-3xl">
          <p className="font-mono text-xs tracking-[0.25em] text-cyan-400">
            OVERVIEW
          </p>
          <p className="mt-5 text-lg leading-9 text-slate-300">
            {project.description}
          </p>
          <p className="mt-6 leading-8 text-slate-400">
            {project.overview}
          </p>
        </section>

        <div className="mt-16 border-t border-white/10 pt-6">
          <p className="font-mono text-[10px] tracking-widest text-slate-600">
            ADDITIONAL PROJECT INFORMATION WILL BE DOCUMENTED HERE.
          </p>
        </div>
      </article>
    </main>
  );
}
