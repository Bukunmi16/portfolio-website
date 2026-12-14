import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import GlowCard from "@/components/common/GlowCard";
import { PROFILE } from "@/data/profile";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/80 focus-visible:ring-offset-2 focus-visible:ring-offset-black";

const METHODS = [
  { label: "Email", value: PROFILE.social.email.replace("mailto:", "bukunmiadigun@gmail.com"), href: PROFILE.social.email, icon: Mail },
  { label: "GitHub", value: PROFILE.social.github.replace("https://", "bukunmi16"), href: PROFILE.social.github, icon: FaGithub },
//   { label: "LinkedIn", value: PROFILE.social.linkedin.replace("https://www.", ""), href: PROFILE.social.linkedin, icon: FaLinkedinIn },
];

export default function ContactInfo() {
  return (
    <div className="space-y-4">
      <GlowCard className="p-6">
        <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-600/10 px-3 py-1 text-xs font-medium text-blue-300 shadow-[0_0_20px_rgba(59,130,246,0.25)]">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-blue-400 shadow-[0_0_8px_#60A5FA]" />
          Available for work
        </span>
        <p className="mt-4 text-sm leading-relaxed text-slate-400">{PROFILE.availability}. Tell me what you&apos;re working on and I&apos;ll get back to you.</p>
      </GlowCard>

      <ul className="space-y-4">
        {METHODS.map(({ label, value, href, icon: Icon }) => {
          const external = href.startsWith("http");
          return (
            <li key={label}>
              <GlowCard
                as="a"
                href={href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className={`flex items-center gap-4 p-5 ${focusRing}`}
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-blue-500/30 bg-blue-600/10 text-blue-400 shadow-[0_0_20px_rgba(59,130,246,0.35)]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-mono text-xs uppercase tracking-wider text-blue-400">{label}</span>
                  <span className="mt-0.5 block truncate text-sm text-slate-200">{value}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-500 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blue-300" aria-hidden="true" />
              </GlowCard>
            </li>
          );
        })}
        <li>
          <GlowCard className="flex items-center gap-4 p-5">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-blue-500/30 bg-blue-600/10 text-blue-400 shadow-[0_0_20px_rgba(59,130,246,0.35)]">
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </span>
            <span>
              <span className="block font-mono text-xs uppercase tracking-wider text-blue-400">Based in</span>
              <span className="mt-0.5 block text-sm text-slate-200">{PROFILE.location}</span>
            </span>
          </GlowCard>
        </li>
      </ul>
    </div>
  );
}