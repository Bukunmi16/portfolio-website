import { TECH } from "@/data/skills";

// Coloured brand icon with a faint glow in its own colour.
export function TechIcon({ id, className = "h-6 w-6" }) {
  const tech = TECH[id];
  if (!tech) return null;
  const Icon = tech.icon;
  return (
    <Icon
      aria-hidden="true"
      className={className}
      style={{ color: tech.color, filter: `drop-shadow(0 0 6px ${tech.color}66)` }}
    />
  );
}

export function TechChip({ id }) {
  const tech = TECH[id];
  if (!tech) return null;
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#050B1F]/80 px-3 py-1.5 text-xs font-medium text-slate-300">
      <TechIcon id={id} className="h-4 w-4" />
      {tech.name}
    </span>
  );
}