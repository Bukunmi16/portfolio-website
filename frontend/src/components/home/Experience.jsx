import { Briefcase, GraduationCap } from "lucide-react";
import GlowCard from "@/components/common/GlowCard";
import Reveal from "@/components/common/Reveal";
import SectionHeading from "@/components/common/SectionHeading";
import { EXPERIENCE } from "@/data/experience";

export default function Experience() {
  return (
    <section id="experience" className="md:mx-auto  ml-2 max-w-6xl scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="// experience"
        title="Where I've worked and studied"
        description="Hands-on experience, self-driven projects and the education behind them."
      />

      <ol className="relative mt-12 space-y-8 border-l border-blue-500/25 pl-8 sm:pl-10">
        {EXPERIENCE.map((item, i) => {
          const Icon = item.type === "education" ? GraduationCap : Briefcase;
          return (
            <li key={item.title + item.org} className="relative">
              <span className="absolute -left-[3.15rem] top-5 grid h-9 w-9 place-items-center rounded-full border border-blue-500/40 bg-black text-blue-400 shadow-[0_0_20px_rgba(59,130,246,0.55)] sm:-left-[3.4rem]">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <Reveal delay={i * 80}>
                <GlowCard className="p-6">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                      <p className="text-sm text-blue-300">{item.org}</p>
                    </div>
                    <span className="rounded-full border border-white/10 bg-[#050B1F] px-3 py-1 font-mono text-xs text-slate-400">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">{item.description}</p>
                  {item.highlights.length > 0 && (
                    <ul className="mt-4 space-y-2 text-sm text-slate-300">
                      {item.highlights.map((h) => (
                        <li key={h} className="flex gap-2">
                          <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400 shadow-[0_0_8px_#60A5FA]" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  )}
                </GlowCard>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </section>
  );
}