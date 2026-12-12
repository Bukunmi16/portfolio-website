import { TechIcon } from "@/components/common/TechIcon";

// Uses project.image when provided, otherwise a generated navy "blueprint" cover.
export default function ProjectCover({ project, className = "" }) {
  const Icon = project.icon;
  if (project.image) {
    return (
      <div className={`overflow-hidden ${className}`}>
        <img src={project.image} alt={`${project.title} preview`} className="h-full w-full object-cover" />
      </div>
    );
  }
  return (
    <div className={`relative isolate overflow-hidden bg-gradient-to-br from-[#0A1633] via-[#050B1F] to-black ${className}`}>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.08)_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
      />
      <div aria-hidden="true" className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/40 blur-3xl" />
      <div className="relative grid h-full min-h-48 place-items-center">
        <span className="grid h-20 w-20 place-items-center rounded-2xl border border-blue-500/40 bg-black/50 text-blue-300 shadow-[0_0_40px_rgba(59,130,246,0.6)] backdrop-blur transition-transform duration-500 group-hover:scale-105">
          <Icon className="h-9 w-9" aria-hidden="true" />
        </span>
      </div>
      <div className="absolute inset-x-0 bottom-0 flex items-center gap-2 p-4">
        {project.stack.slice(0, 5).map((id) => (
          <span key={id} className="grid h-8 w-8 place-items-center rounded-lg border border-white/10 bg-black/60 backdrop-blur">
            <TechIcon id={id} className="h-4 w-4" />
          </span>
        ))}
      </div>
    </div>
  );
}