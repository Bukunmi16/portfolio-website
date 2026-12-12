import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import GlowCard from "@/components/common/GlowCard";
import { TechChip } from "@/components/common/TechIcon";
import ProjectCover from "./ProjectCover";
import StatusBadge from "../common/StatusBadge";

// variant="wide": large horizontal card (featured / lone project). Default: stacked grid card.
export default function ProjectCard({ project, variant = "default" }) {
  const wide = variant === "wide";
  return (
    <GlowCard
      as={Link}
      to={`/projects/${project.slug}`}
      aria-label={`${project.title} – view details`}
      className={`flex overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/80 ${
        wide ? "flex-col lg:flex-row" : "h-full flex-col"
      }`}
    >
      <ProjectCover project={project} className={wide ? "min-h-56 lg:w-1/2" : "h-48 w-full"} />
      <div className={`flex flex-1 flex-col p-6 ${wide ? "lg:w-1/2 lg:justify-center lg:p-10" : ""}`}>
        <div className="flex items-center gap-3">
          <StatusBadge status={project.status} />
          {project.featured && <span className="font-mono text-xs text-blue-400">Featured</span>}
        </div>
        <h3 className={`mt-4 font-bold tracking-tight text-white ${wide ? "text-2xl sm:text-3xl" : "text-xl"}`}>
          {project.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-400">{project.summary}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.stack.slice(0, wide ? 6 : 4).map((id) => (
            <TechChip key={id} id={id} />
          ))}
        </div>
        <span className="mt-6 inline-flex items-center gap-1 pt-2 text-sm font-medium text-blue-400 transition-all duration-300 group-hover:gap-2 group-hover:text-blue-300">
          View project <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>
    </GlowCard>
  );
}