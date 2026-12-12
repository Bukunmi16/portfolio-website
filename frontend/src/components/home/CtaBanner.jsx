import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Reveal from "../common/Reveal";

export default function CtaBanner({
  title = "Have a project in mind?",
  text = "I'm open to remote roles and freelance work. Let's talk about what you're building.",
}) {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6 lg:px-8">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl border border-blue-500/30 bg-gradient-to-br from-[#0A1633] to-black p-8 text-center shadow-[0_0_60px_-15px_rgba(37,99,235,0.6)] sm:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 h-48 w-96 -translate-x-1/2 rounded-full bg-blue-600/30 blur-[90px]"
          />
          <h2 className="relative text-2xl font-bold tracking-tight text-white sm:text-3xl">{title}</h2>
          <p className="relative mx-auto mt-3 max-w-xl text-slate-400">{text}</p>
          <Button
            asChild
            size="lg"
            className="relative border-none mt-8 rounded-full bg-gradient-to-b from-blue-500 to-blue-700 px-8 font-semibold text-white ring-1 ring-inset ring-white/20 shadow-[0_0_24px_rgba(37,99,235,0.55)] transition-all duration-300 hover:brightness-110 hover:shadow-[0_0_38px_rgba(59,130,246,0.8)]"
          >
            <Link to="/contact" className="inline-flex items-center gap-2">
            <span>Let&apos;s Talk</span>
              <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </Reveal>
    </section>
  );
}