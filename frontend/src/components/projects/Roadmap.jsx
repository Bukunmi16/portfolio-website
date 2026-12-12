import { Lock } from "lucide-react";
import Reveal from "@/components/common/Reveal";
import SectionHeading from "@/components/common/SectionHeading";
import { ROADMAP } from "@/data/projects";

export default function Roadmap() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="// up next"
        title="A growing series of industry-ready products"
        description="Each build is designed for a specific kind of business, so it can be set up and handed over quickly. These are next in line."
      />
      <ul className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
        {ROADMAP.map(({ name, icon: Icon }, i) => (
          <li key={name}>
            <Reveal delay={i * 50}>
              <div className="flex h-full flex-col items-center gap-3 rounded-2xl border border-dashed border-white/15 bg-[#050B1F]/50 p-6 text-center transition-all duration-300 hover:border-blue-500/40 hover:shadow-[0_0_30px_-8px_rgba(59,130,246,0.45)]">
                <span className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-black/60 text-blue-300">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="text-sm font-medium text-slate-200">{name}</span>
                <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-500">
                  <Lock className="h-3 w-3" aria-hidden="true" /> Coming soon
                </span>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}