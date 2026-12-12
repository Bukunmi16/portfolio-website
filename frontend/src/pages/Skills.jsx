import CtaBanner from "@/components/home/CtaBanner";
import GlowCard from "@/components/common/GlowCard";
import PageBackdrop from "@/components/common/PageBackdrop";
import Reveal from "@/components/common/Reveal";
import SectionHeading from "@/components/common/SectionHeading";
import { TechChip, TechIcon } from "@/components/common/TechIcon";
import { EXPLORED, SKILL_AREAS, TECH, TECH_GROUPS } from "@/data/skills";

function TechTile({ id }) {
  const tech = TECH[id];
  return (
    <li
      style={{ "--glow": tech.color }}
      className="group flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-[#050B1F]/70 p-5 text-center transition-all duration-300 hover:-translate-y-1 hover:border-white/25 hover:shadow-[0_0_30px_-6px_var(--glow)]"
    >
      <TechIcon id={id} className="h-9 w-9 transition-transform duration-300 group-hover:scale-110" />
      <span className="text-sm font-medium text-slate-300">{tech.name}</span>
    </li>
  );
}

export default function Skills() {
  return (
    <>
      <section className="relative isolate overflow-hidden">
        <PageBackdrop />
        <div className="mx-auto max-w-6xl px-4 pb-8 pt-16 sm:px-6 lg:px-8 lg:pt-24">
          <SectionHeading
            eyebrow="// skills"
            title="What I do and the tools I use"
            description="A backend-leaning fullstack toolkit centred on the MERN stack, plus the tooling that gets products shipped."
          />
        </div>

        {/* What I do */}
        <div className="mx-auto grid max-w-6xl gap-4 px-4 py-10 sm:px-6 md:grid-cols-2 lg:px-8">
          {SKILL_AREAS.map(({ title, icon: Icon, text, techs }, i) => (
            <Reveal key={title} delay={i * 80}>
              <GlowCard className="h-full p-6">
                <span className="grid h-12 w-12 place-items-center rounded-xl border border-blue-500/30 bg-blue-600/10 text-blue-400 shadow-[0_0_22px_rgba(59,130,246,0.4)]">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h2 className="mt-5 text-xl font-semibold text-white">{title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{text}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {techs.map((id) => (
                    <TechChip key={id} id={id} />
                  ))}
                </div>
              </GlowCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Technologies */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="// tech stack"
          title="Technologies"
          description="The languages, frameworks and tools I work with."
        />
        <div className="mt-12 space-y-12">
          {TECH_GROUPS.map((group) => (
            <Reveal key={group.title}>
              <h3 className="mb-5 flex items-center gap-3 text-lg font-semibold text-white">
                {group.title}
                <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-r from-blue-500/40 to-transparent" />
              </h3>
              <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                {group.items.map((id) => (
                  <TechTile key={id} id={id} />
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Explored */}
      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 lg:px-8">
        <Reveal>
          <GlowCard className="p-8">
            <h3 className="text-lg font-semibold text-white">Also explored</h3>
            <p className="mt-1 text-sm text-slate-400">
              Other stacks I&apos;ve studied, which helps me pick the right tool for a job.
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {EXPLORED.map((id) => (
                <li key={id}>
                  <TechChip id={id} />
                </li>
              ))}
            </ul>
          </GlowCard>
        </Reveal>
      </section>

      <CtaBanner />
    </>
  );
}