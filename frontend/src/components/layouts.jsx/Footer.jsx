import { Link } from "react-router-dom";
import { ArrowUp } from "lucide-react";
import profileImage from '@/assets/bukunmi.jpg';


import { BRAND_NAME, NAV_LINKS } from "@/data/nav-links";
import { GithubLogoIcon } from "../icons/radix-icons-github-logo";
import { GmailIcon } from "../icons/simple-icons-gmail";

// TODO: replace with your real profile links.
const SOCIAL_LINKS = [
  { label: "GitHub", href: "https://github.com/bukunmi16", icon: GithubLogoIcon },
  // { label: "LinkedIn", href: "https://www.linkedin.com/in/your-username", icon: Linkedin },
  { label: "Email", href: "mailto:bukunmiadigun14@gmail.com", icon: GmailIcon },
];

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/80 focus-visible:ring-offset-2 focus-visible:ring-offset-black";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative w-full overflow-hidden bg-black text-slate-200">
      {/* Glowing top hairline + navy light spilling down */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/60 to-transparent"
      />
      
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(50%_100%_at_50%_0%,rgba(30,64,175,0.3),transparent)]"
      />

      <div className="relative mx-auto max-w-6xl px-4 pt-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Brand + description */}
          <div className="md:col-span-5">
            <Link
              to="/"
              aria-label={`${BRAND_NAME} – home`}
              className={`group inline-flex items-center gap-3 rounded-lg text-lg font-semibold tracking-tight text-white ${focusRing}`}
            >
              <span
                aria-hidden="true"
                className="grid h-8 w-8 place-items-center rounded-xl border border-blue-500/30 bg-[#0A1633] font-mono text-xs text-blue-400 shadow-[0_0_18px_rgba(59,130,246,0.45)] transition-shadow duration-300 group-hover:shadow-[0_0_28px_rgba(59,130,246,0.75)]"
              >
          <img src={'https://res.cloudinary.com/jkjwwa8p/image/upload/v1797099706/headshot1.jpg'} alt="Profile" className="h-8 w-8 rounded-full" />
              </span>
              {BRAND_NAME}
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">
              Building practical digital solutions through software and technology.
            </p>
          </div>

          {/* Quick links */}
          <nav aria-label="Footer" className="md:col-span-3">
            <h2 className="text-sm font-semibold text-white">Quick links</h2>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 md:grid-cols-1">
              {NAV_LINKS.map(({ label, to }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className={`inline-block rounded-sm text-sm text-slate-400 transition-all duration-300 hover:translate-x-0.5 hover:text-blue-300 hover:[text-shadow:0_0_14px_rgba(96,165,250,0.7)] ${focusRing}`}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social */}
          <div className="md:col-span-4">
            <h2 className="text-sm font-semibold text-white">Connect</h2>
            <ul className="mt-5 flex items-center gap-3">
              {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => {
                const external = href.startsWith("http");
                return (
                  <li key={label}>
                    <a
                      href={href}
                      aria-label={label}
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className={`grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-[#050B1F] text-slate-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-500/60 hover:text-blue-300 hover:shadow-[0_0_24px_rgba(59,130,246,0.55)] ${focusRing}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col-reverse items-start justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
          <p className="text-sm text-slate-500">
            &copy; {year} {BRAND_NAME}. All rights reserved.
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className={`inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#050B1F] px-4 py-2 text-sm text-slate-300 transition-all duration-300 hover:border-blue-500/60 hover:text-blue-300 hover:shadow-[0_0_20px_rgba(59,130,246,0.45)] ${focusRing}`}
          >
            Back to top
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Oversized faded wordmark */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative mt-10 -mb-[0.16em] select-none text-center text-[clamp(4rem,19vw,16rem)] font-bold uppercase leading-none tracking-tighter"
      >
        <span className="bg-gradient-to-b from-blue-900/60 to-transparent bg-clip-text text-transparent">
          {BRAND_NAME}
        </span>
      </div>
    </footer>
  );
}