import { Layers, Rocket, Handshake } from "lucide-react";
import GlowCard from "@/components/common/GlowCard";
import Reveal from "@/components/common/Reveal";
import SectionHeading from "@/components/common/SectionHeading";
import { PROFILE } from "@/data/profile";

const PILLAR_ICONS = [Layers, Rocket, Handshake];

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8">
      <div className="grid gap-12 lg:grid-cols-2">
        <Reveal>
          <SectionHeading eyebrow="// about me" title="Developer by craft, builder by habit" />
          <div className="mt-6 space-y-4 leading-relaxed text-slate-400">
            {PROFILE.bio.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Reveal>

        <Reveal delay={120}>
          <dl className="grid gap-4 sm:grid-cols-2">
            {PROFILE.facts.map((f) => (
              <GlowCard key={f.label} className="p-5">
                <dt className="font-mono text-xs uppercase tracking-wider text-blue-400">{f.label}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-slate-200">{f.value}</dd>
              </GlowCard>
            ))}
          </dl>
        </Reveal>
      </div>

      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {PROFILE.pillars.map((p, i) => {
          const Icon = PILLAR_ICONS[i];
          return (
            <Reveal key={p.title} delay={i * 100}>
              <GlowCard className="h-full p-6">
                <span className="grid h-11 w-11 place-items-center rounded-xl border border-blue-500/30 bg-blue-600/10 text-blue-400 shadow-[0_0_20px_rgba(59,130,246,0.35)]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-white">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{p.text}</p>
              </GlowCard>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}