import { forwardRef, useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { ArrowRight, Menu } from "lucide-react";
import profileImage from '@/assets/bukunmi.jpg'; 

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import { BRAND_NAME, CONTACT_PATH, NAV_LINKS } from "@/data/nav-links";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/80 focus-visible:ring-offset-2 focus-visible:ring-offset-black";

const Brand = forwardRef(function Brand({ className = "", ...props }, ref) {
  return (
    <Link
      ref={ref}
      to="/"
      aria-label={`${BRAND_NAME} – home`}
      className={`group inline-flex items-center gap-3 rounded-lg text-lg font-semibold tracking-tight text-white ${focusRing} ${className}`}
      {...props}
    > 
         <span
           aria-hidden="true"
           className="grid h-9 w-9 place-items-center rounded-full border border-blue-500/30 bg-[#0A1633] font-mono text-xs text-blue-400 shadow-[0_0_18px_rgba(59,130,246,0.45)] transition-shadow duration-300 group-hover:shadow-[0_0_28px_rgba(59,130,246,0.75)]"
         >
          <img src={'https://res.cloudinary.com/jkjwwa8p/image/upload/v1797099706/headshot1.jpg'} alt="Profile" className="h-8 w-8 rounded-full" />
         </span>
      {BRAND_NAME}
    </Link>
  );
});

const desktopLinkClass = ({ isActive }) =>
  [
    "rounded-full mx-1 px-4  py-1.5 text-sm font-medium transition-all duration-300",
    focusRing,
    isActive
      ? "bg-blue-600/20  text-blue-300 ring-1 ring-inset ring-blue-500/40 shadow-[0_0_20px_rgba(59,130,246,0.35)]"
      : "text-slate-300/70 hover:bg-white/5 hover:text-white",
  ].join(" ");

const mobileLinkClass = ({ isActive }) =>
  [
    "block rounded-xl px-4 py-3 text-base font-medium transition-all duration-300",
    focusRing,
    isActive
      ? "bg-blue-600/20 text-blue-300 ring-1 ring-inset ring-blue-500/40 shadow-[0_0_24px_rgba(59,130,246,0.3)]"
      : "text-slate-300/80 hover:bg-white/5 hover:text-white",
  ].join(" ");

const ctaClass =
  "bg-transparent "

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full  backdrop-blur-xl transition-all duration-300 ${
        scrolled
          ? "bg-transparent shadow-[0_10px_40px_-15px_rgba(37,99,235,0.45)]"
          : "bg-[#080D18]"
      }`}
    >
      {/* Soft navy glow behind the bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_120%_at_50%_0%,rgba(30,64,175,0.22),transparent)]"
      />
      {/* Glowing hairline border */}
      <div
        aria-hidden="true"
        className=" pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-blue-500/60 to-transparent"
      />

      <div className="relative mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Brand/>

        {/* Desktop navigation */}
        <nav aria-label="Main" className="hidden items-center gap-4 lg:flex">
          <ul className="flex border items-center gap-1 rounded-full py-2  border-white/10 bg-[#050B1F]/70 p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
            {NAV_LINKS.map(({ label, to }) => (
              <li key={to}>
                <NavLink to={to} end={to === "/"} className={desktopLinkClass}>
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <Button
          asChild
          size="sm"
          className="h-9 hidden lg:block rounded-full border-none bg-gradient-to-b from-blue-500 to-blue-700 px-4 text-sm font-semibold text-white ring-1 ring-inset ring-white/20 shadow-[0_0_12px_rgba(37,99,235,0.35)] transition-all duration-300 hover:brightness-110 hover:shadow-[0_0_20px_rgba(59,130,246,0.55)]"
        >
          <Link to="/contact" className="inline-flex items-center gap-1.5">
            <span>Let's Talk</span>
            {/* <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /> */}
          </Link>
        </Button>
        {/* Mobile / tablet navigation */}
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Open menu"
              className={`rounded-full border border-white/10 bg-[#050B1F]/70 text-white transition-all duration-300 hover:bg-[#0A1633] hover:text-white hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] lg:hidden ${focusRing}`}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </Button>
          </SheetTrigger>

          <SheetContent
            side="right"
            className="w-[85%] max-w-sm overflow-hidden border-l border-blue-900/50 bg-black p-0 text-white"
          >
            <SheetTitle className="sr-only">Navigation menu</SheetTitle>
            <SheetDescription className="sr-only">
              Links to the main sections of the site.
            </SheetDescription>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(70%_100%_at_50%_0%,rgba(30,64,175,0.35),transparent)]"
            />

            <div className="relative flex h-16 items-center border-b border-white/10 px-6">
              <SheetClose asChild>
                <Brand />
              </SheetClose>
            </div>

            <nav aria-label="Mobile" className="relative flex flex-col gap-6 p-4">
              <ul className="flex flex-col gap-1.5">
                {NAV_LINKS.map(({ label, to }) => (
                  <li key={to}>
                    <SheetClose asChild>
                      <NavLink to={to} end={to === "/"} className={mobileLinkClass}>
                        {label}
                      </NavLink>
                    </SheetClose>
                  </li>
                ))}
              </ul>
              <SheetClose asChild>
                <Button asChild size="lg" className={`w-full ${ctaClass}`}>
                  <Link to={CONTACT_PATH}>Let&apos;s Talk</Link>
                </Button>
              </SheetClose>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}