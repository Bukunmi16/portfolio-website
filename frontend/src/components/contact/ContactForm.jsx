import { useState } from "react";
import { CircleCheck, LoaderCircle, Send, TriangleAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { sendMessage } from "@/data/contact";
import { PROFILE } from "@/data/profile";

const TYPES = ["Job opportunity", "Freelance project", "Business website or app", "Something else"];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const INITIAL = { name: "", email: "", type: TYPES[1], message: "", company: "" };

const fieldClass =
  "rounded-xl border-white/10 bg-[#050B1F]/80 text-slate-200 placeholder:text-slate-500 transition-all duration-300 " +
  "focus-visible:border-blue-500/60 focus-visible:ring-blue-500/30 focus-visible:shadow-[0_0_20px_rgba(59,130,246,0.25)] " +
  "aria-[invalid=true]:border-red-400/60";

function Field({ id, label, error, children }) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id} className="text-slate-300">
        {label}
      </Label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-xs text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}

function validate(v) {
  const e = {};
  if (!v.name.trim()) e.name = "Please enter your name.";
  if (!v.email.trim()) e.email = "Please enter your email address.";
  else if (!EMAIL_RE.test(v.email.trim())) e.email = "That email address doesn't look right.";
  if (v.message.trim().length < 10) e.message = "Please write at least a few words (10+ characters).";
  return e;
}

export default function ContactForm() {
  const [values, setValues] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [usedFallback, setUsedFallback] = useState(false);

  const set = (key) => (e) => {
    setValues((v) => ({ ...v, [key]: e.target.value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  async function handleSubmit(e) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById(Object.keys(found)[0])?.focus();
      return;
    }
    // Honeypot: bots fill the hidden field. Pretend success and do nothing.
    if (values.company) {
      setStatus("success");
      return;
    }
    setStatus("sending");
    try {
      const { company, ...payload } = values;
      const result = await sendMessage(payload);
      setUsedFallback(result.fallback);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  function reset() {
    setValues(INITIAL);
    setErrors({});
    setStatus("idle");
  }

  const shell =
    "relative overflow-hidden rounded-3xl border border-blue-500/30 bg-gradient-to-b from-[#0A1633]/80 to-black p-6 shadow-[0_0_60px_-15px_rgba(37,99,235,0.6)] sm:p-8";
  const glow = (
    <div aria-hidden="true" className="pointer-events-none absolute -top-24 left-1/2 h-48 w-96 -translate-x-1/2 rounded-full bg-blue-600/25 blur-[90px]" />
  );

  if (status === "success") {
    return (
      <div className={shell} role="status">
        {glow}
        <div className="relative py-10 text-center">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl border border-blue-500/40 bg-blue-600/10 text-blue-300 shadow-[0_0_40px_rgba(59,130,246,0.6)]">
            <CircleCheck className="h-8 w-8" aria-hidden="true" />
          </span>
          <h2 className="mt-6 text-2xl font-bold text-white">{usedFallback ? "Almost there" : "Message sent"}</h2>
          <p className="mx-auto mt-3 max-w-sm text-slate-400">
            {usedFallback
              ? "Your email app should have opened with the message ready. Press send there to finish."
              : "Thanks for reaching out. I'll get back to you as soon as I can."}
          </p>
          <Button
            type="button"
            variant="outline"
            onClick={reset}
            className="mt-8 rounded-full border-white/15 bg-[#050B1F]/70 px-6 text-slate-200 hover:border-blue-500/50 hover:bg-[#0A1633] hover:text-white hover:shadow-[0_0_24px_rgba(59,130,246,0.35)]"
          >
            Send another message
          </Button>
        </div>
      </div>
    );
  }

  const sending = status === "sending";

  return (
    <form onSubmit={handleSubmit} noValidate className={shell} aria-busy={sending}>
      {glow}
      <div className="relative space-y-6">
        <div>
          <h2 className="text-xl font-semibold text-white">Send me a message</h2>
          <p className="mt-1 text-sm text-slate-400">All fields are required.</p>
        </div>

        <fieldset className="space-y-3">
          <legend className="text-sm font-medium text-slate-300">What is this about?</legend>
          <div className="flex flex-wrap gap-2">
            {TYPES.map((t) => (
              <label key={t} className="cursor-pointer">
                <input
                  type="radio"
                  name="type"
                  value={t}
                  checked={values.type === t}
                  onChange={set("type")}
                  className="peer sr-only"
                />
                <span className="inline-block rounded-full border border-white/10 bg-[#050B1F]/80 px-4 py-2 text-sm text-slate-400 transition-all duration-300 hover:border-white/25 hover:text-slate-200 peer-checked:border-blue-500/60 peer-checked:bg-blue-600/20 peer-checked:text-blue-200 peer-checked:shadow-[0_0_20px_rgba(59,130,246,0.35)] peer-focus-visible:ring-2 peer-focus-visible:ring-blue-400/80 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-black">
                  {t}
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="grid gap-6 sm:grid-cols-2">
          <Field id="name" label="Name" error={errors.name}>
            <Input
              id="name"
              name="name"
              autoComplete="name"
              placeholder="Your name"
              value={values.name}
              onChange={set("name")}
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? "name-error" : undefined}
              className={`h-11 ${fieldClass}`}
            />
          </Field>
          <Field id="email" label="Email" error={errors.email}>
            <Input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={values.email}
              onChange={set("email")}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "email-error" : undefined}
              className={`h-11 ${fieldClass}`}
            />
          </Field>
        </div>

        <Field id="message" label="Message" error={errors.message}>
          <Textarea
            id="message"
            name="message"
            rows={6}
            placeholder="Tell me a bit about what you need..."
            value={values.message}
            onChange={set("message")}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "message-error" : undefined}
            className={`resize-y ${fieldClass}`}
          />
        </Field>

        {/* Honeypot: hidden from people and screen readers */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label>
            Company
            <input type="text" name="company" tabIndex={-1} autoComplete="off" value={values.company} onChange={set("company")} />
          </label>
        </div>

        {status === "error" && (
          <p role="alert" className="flex items-start gap-2 rounded-xl border border-red-400/30 bg-red-500/10 p-4 text-sm text-red-300">
            <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              Something went wrong sending your message. Please try again, or email me directly at{" "}
              <a className="underline underline-offset-2" href={PROFILE.social.email}>
                {PROFILE.social.email.replace("mailto:", "")}
              </a>
              .
            </span>
          </p>
        )}

        <Button
          type="submit"
          size="lg"
          disabled={sending}
          className="w-full border-none rounded-full bg-gradient-to-b from-blue-500 to-blue-700 px-8 font-semibold text-white ring-1 ring-inset ring-white/20 shadow-[0_0_24px_rgba(37,99,235,0.55)] transition-all duration-300 hover:brightness-110 hover:shadow-[0_0_38px_rgba(59,130,246,0.8)] disabled:opacity-70 sm:w-auto"
        >
          {sending ? (
            <>
              <LoaderCircle className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" /> Sending...
            </>
          ) : (
            <>
              Send message <Send className="ml-2 h-4 w-4" aria-hidden="true" />
            </>
          )}
        </Button>
      </div>
    </form>
  );
}