import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { Button } from "@/components/ui/button";
import CtaBanner from "@/components/home/CtaBanner";
import GlowCard from "@/components/common/GlowCard";
import PageBackdrop from "@/components/common/PageBackdrop";
import { TECH } from "@/data/skills";
import { TechIcon } from "@/components/common/TechIcon";
import ProjectCover from "@/components/projects/ProjectCover";
import StatusBadge from "@/components/common/StatusBadge";
import { PROJECTS } from "@/data/projects";

const backLink =
  "inline-flex items-center gap-2 rounded-md text-sm text-slate-400 transition-colors hover:text-blue-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/80";

export default function ProjectDetail() {
  const { projectId } = useParams();
  const index = PROJECTS.findIndex((p) => p.slug === projectId);
  const project = PROJECTS[index];
  console.log(projectId, index, project);
  

  if (!project) {
    return (
      <section className="mx-auto max-w-2xl px-4 py-32 text-center">
        <h1 className="text-3xl font-bold text-white">Project not found</h1>
        <p className="mt-3 text-slate-400">That project doesn&apos;t exist or has been moved.</p>
        <Link to="/projects" className={`${backLink} mt-6`}>
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to projects
        </Link>
      </section>
    );
  }

  const next = PROJECTS[(index + 1) % PROJECTS.length];
  const { live, repo } = project.links;

  return (
    <>
      <article className="relative isolate overflow-hidden">
        <PageBackdrop />
        <div className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6 lg:px-8 lg:pt-14">
          <Link to="/projects" className={backLink}>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> All projects
          </Link>

          <header className="mt-8 max-w-3xl">
            <StatusBadge status={project.status} />
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">{project.title}</h1>
            <p className="mt-4 text-lg leading-relaxed text-slate-400">{project.tagline}</p>
            {(live || repo) && (
              <div className="mt-6 flex flex-wrap gap-3">
                {live && (
                  <Button asChild className=" border-none rounded-full bg-gradient-to-b from-blue-500 to-blue-700 px-6 text-white shadow-[0_0_24px_rgba(37,99,235,0.55)] hover:brightness-110">
                    <a href={live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2">
                      Live demo
                      <ExternalLink className="ml-1 h-4 w-4" aria-hidden="true" />
                    </a>
                  </Button>
                )}
                {repo && (
                  <Button asChild variant="outline" className="rounded-full border-white/15 bg-[#050B1F]/70 px-6 text-slate-200 hover:border-blue-500/50 hover:bg-[#0A1633] hover:text-white">
                    <a href={repo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2">
                      <FaGithub className="mr-2 h-4 w-4" aria-hidden="true" /> Source code
                    </a>
                  </Button>
                )}
              </div>
            )}
          </header>

          <ProjectCover
            project={project}
            className="mt-10 aspect-[16/8] w-full rounded-3xl border border-blue-500/30 shadow-[0_0_60px_-15px_rgba(37,99,235,0.6)]"
          />

          <div className="mt-12 grid gap-10 lg:grid-cols-3">
            {/* Main column */}
            <div className="space-y-12 lg:col-span-2">
              <section>
                <h2 className="text-2xl font-bold text-white">Overview</h2>
                <div className="mt-4 space-y-4 leading-relaxed text-slate-400">
                  {project.overview.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white">Key features</h2>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {project.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 rounded-xl border border-white/10 bg-[#050B1F]/70 p-4 text-sm text-slate-300">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-400 drop-shadow-[0_0_6px_rgba(96,165,250,0.8)]" aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>
              </section>

              {project.challenges.length > 0 && (
                <section>
                  <h2 className="text-2xl font-bold text-white">Challenges &amp; solutions</h2>
                  <ul className="mt-5 space-y-3">
                    {project.challenges.map((c) => (
                      <GlowCard as="li" key={c.title} className="p-5">
                        <h3 className="font-semibold text-white">{c.title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-slate-400">{c.text}</p>
                      </GlowCard>
                    ))}
                  </ul>
                </section>
              )}
            </div>

            {/* Sidebar */}
            <aside className="lg:sticky lg:top-24 lg:self-start">
              <GlowCard className="p-6">
                <h2 className="font-mono text-xs uppercase tracking-wider text-blue-400">Project info</h2>
                <dl className="mt-5 space-y-5 text-sm">
                  <div>
                    <dt className="text-slate-500">Status</dt>
                    <dd className="mt-1.5"><StatusBadge status={project.status} /></dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">My role</dt>
                    <dd className="mt-1 text-slate-200">{project.role}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Tech stack</dt>
                    <dd className="mt-3">
                      <ul className="space-y-2.5">
                        {project.stack.map((id) => (
                          <li key={id} className="flex items-center gap-3 text-slate-300">
                            <TechIcon id={id} className="h-5 w-5" />
                            {TECH[id]?.name}
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                </dl>
              </GlowCard>
            </aside>
          </div>

          {/* Next project */}
          {next.slug !== project.slug && (
            <Link
              to={`/projects/${next.slug}`}
              className="group mt-16 flex items-center justify-between rounded-2xl border border-white/10 bg-[#050B1F]/70 p-6 transition-all duration-300 hover:border-blue-500/40 hover:shadow-[0_0_40px_-8px_rgba(59,130,246,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/80"
            >
              <span>
                <span className="block font-mono text-xs text-blue-400">Next project</span>
                <span className="mt-1 block text-lg font-semibold text-white">{next.title}</span>
              </span>
              <ArrowRight className="h-5 w-5 text-blue-400 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          )}
        </div>
      </article>
      <CtaBanner />
    </>
  );
} 