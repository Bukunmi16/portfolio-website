import CtaBanner from "@/components/home/CtaBanner";
import PageBackdrop from "@/components/common/PageBackdrop";
import Reveal from "@/components/common/Reveal";
import SectionHeading from "@/components/common/SectionHeading";
import ProjectCard from "@/components/projects/ProjectCard";
import Roadmap from "@/components/projects/Roadmap";
import { PROJECTS, ROADMAP } from "@/data/projects";
import { Link } from "react-router-dom";

export default function Projects() {
  const featured = PROJECTS.find((p) => p.featured) ?? PROJECTS[0];
  const rest = PROJECTS.filter((p) => p !== featured);
  const shipped = PROJECTS.filter((p) => p.status === "completed").length;

  const stats = [
    { value: PROJECTS.length, label: "Projects" },
    { value: shipped, label: "Deployed" },
    { value: ROADMAP.length, label: "Coming next" },
  ];

  // A lone remaining project gets the wide layout so it never looks stranded in a grid.
  const gridCols = rest.length >= 3 ? "md:grid-cols-2 lg:grid-cols-3" : "md:grid-cols-2";

  console.log(rest[1].slug);  

  return (
    <>
      <section className="relative isolate overflow-hidden">
        <PageBackdrop />
        <div className="mx-auto max-w-6xl px-4 pb-10 pt-16 sm:px-6 lg:px-8 lg:pt-24">
          <SectionHeading
            eyebrow="// projects"
            title="Things I've built"
            description="Full-stack applications built end to end, from the database to the interface. Select a project to see how it works."
          />
          <dl className="mt-8 flex flex-wrap gap-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className="min-w-28 rounded-xl border border-white/10 bg-[#050B1F]/70 px-5 py-3 shadow-[0_0_24px_-8px_rgba(59,130,246,0.4)]"
              >
                <dd className="text-2xl font-bold text-white [text-shadow:0_0_20px_rgba(59,130,246,0.6)]">{s.value}</dd>
                <dt className="text-xs text-slate-500">{s.label}</dt>
              </div>
            ))}
          </dl>
        </div>

        <div className="mx-auto max-w-6xl space-y-6 px-4 pb-8 sm:px-6 lg:px-8">
          <Reveal>
            <ProjectCard project={featured} variant="wide" />
          </Reveal>

          {rest.length === 1 && (
            <Reveal>
              <ProjectCard project={rest[0]} variant="wide" />
            </Reveal>
          )}
          {rest.length > 1 && (
            <div className={`grid gap-6 ${gridCols}`}>
              {rest.map((p, i) => (
              <Link to={p.slug} key={p.slug} className="group">
                <Reveal delay={i * 100}>  
                <ProjectCard project={p} />
                </Reveal>
              </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <Roadmap />
      <CtaBanner title="Want something like this built?" text="Tell me about your business and let's see what we can build together." />
    </>
  );
}