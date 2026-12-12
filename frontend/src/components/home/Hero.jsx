import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Code, Download, MapPin, Server } from "lucide-react";
import { Button } from "@/components/ui/button";
import PageBackdrop from "@/components/common/PageBackdrop";
import { TechIcon } from "@/components/common/TechIcon";
import { PROFILE } from "@/data/profile";

const HERO_TECH = ["react", "node", "express", "mongodb", "tailwind", "shadcn"];

function Portrait() {
  const [failed, setFailed] = useState(false);
  const initials = PROFILE.name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("");

  return (
    <div className="relative mx-auto w-full max-w-sm lg:max-w-md">
      <div aria-hidden="true" className="absolute -inset-6 rounded-[2.5rem] bg-blue-600/30 blur-3xl" />
      <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-blue-500/30 bg-[#050B1F] p-2 shadow-[0_0_60px_-10px_rgba(37,99,235,0.6)]">
        <div className="relative h-full w-full overflow-hidden rounded-2xl bg-gradient-to-b from-[#0A1633] to-black">
          {failed ? (
            <div className="grid h-full w-full place-items-center">
              <span className="text-7xl font-bold text-blue-400/80 [text-shadow:0_0_40px_rgba(59,130,246,0.7)]">
                {initials}
              </span>
            </div>
          ) : (
            <img
              src={PROFILE.image}
              alt={`Portrait of ${PROFILE.name}`}
              onError={() => setFailed(true)}
              className="h-full w-full object-cover object-top"
            />
          )}
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/60 to-transparent" />
        </div>
      </div>

      {/* Floating glass badges */}
      <div className="absolute -left-3 top-10 flex items-center gap-2 rounded-xl border border-white/10 bg-black/70 px-3 py-2 text-sm text-slate-200 shadow-[0_0_24px_rgba(59,130,246,0.3)] backdrop-blur sm:-left-8">
        <Server className="h-4 w-4 text-blue-400" aria-hidden="true" />
        Backend-focused
      </div>
      <div className="absolute -right-3 bottom-12 flex items-center gap-2 rounded-xl border border-white/10 bg-black/70 px-3 py-2 text-sm text-slate-200 shadow-[0_0_24px_rgba(59,130,246,0.3)] backdrop-blur sm:-right-8">
        <span className="flex -space-x-1">
          {["mongodb", "express", "react", "node"].map((id) => (
            <TechIcon key={id} id={id} className="h-4 w-4" />
          ))}
        </span>
        MERN stack
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <PageBackdrop />
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-10 lg:px-8 lg:py-24">
        {/* Left: details */}
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-600/10 px-3 py-1 text-xs font-medium text-blue-300 shadow-[0_0_20px_rgba(59,130,246,0.25)]">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-blue-400 shadow-[0_0_8px_#60A5FA]" />
            {PROFILE.availability}
          </span>

          <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Hi, I&apos;m{" "}
            <span className="bg-gradient-to-r from-white via-blue-200 to-blue-500 bg-clip-text text-transparent">
              {PROFILE.firstName}
            </span>
          </h1>

          <p className="mt-4 flex items-center gap-2 font-mono text-lg text-blue-400 [text-shadow:0_0_18px_rgba(96,165,250,0.6)]">
            <Code className="h-5 w-5" aria-hidden="true" />
            {PROFILE.role}
          </p>

          <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-300">{PROFILE.headline}</p>
          <p className="mt-3 max-w-xl leading-relaxed text-slate-400">{PROFILE.summary}</p>

          <p className="mt-5 flex items-center gap-2 text-sm text-slate-500">
            <MapPin className="h-4 w-4" aria-hidden="true" />
            {PROFILE.location}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button
              asChild
              size="lg"
              className="rounded-full border-none bg-gradient-to-b from-blue-500 to-blue-700 px-7 font-semibold text-white ring-1 ring-inset ring-white/20 shadow-[0_0_24px_rgba(37,99,235,0.55)] transition-all duration-300 hover:brightness-110 hover:shadow-[0_0_38px_rgba(59,130,246,0.8)]"
            >
              <Link to="/projects" className="inline-flex items-center gap-2">
                <span> View my projects</span>
                <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-full border-white/15 bg-[#050B1F]/70 px-7 text-slate-200 transition-all duration-300 hover:border-blue-500/50 hover:bg-[#0A1633] hover:text-white hover:shadow-[0_0_24px_rgba(59,130,246,0.35)]"
            >
              <a href={PROFILE.resume} download className="inline-flex items-center gap-2">
                <Download className="mr-1 h-4 w-4" aria-hidden="true" /> Download CV
              </a>
            </Button>
          </div>

          <ul className="mt-8 flex flex-wrap gap-2" aria-label="Core technologies">
            {HERO_TECH.map((id) => (
              <li
                key={id}
                className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-[#050B1F]/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-500/40"
              >
                <TechIcon id={id} className="h-5 w-5" />
              </li>
            ))}
          </ul>

          <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
            {PROFILE.stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="text-2xl font-bold text-white [text-shadow:0_0_24px_rgba(59,130,246,0.5)] sm:text-3xl">
                  {s.value}
                </dd>
                <p className="mt-1 text-xs leading-snug text-slate-500">{s.label}</p>
              </div>
            ))}
          </dl>
        </div>

        {/* Right: image */}
        <Portrait />
      </div>
    </section>
  );
}