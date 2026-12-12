export default function SectionHeading({ eyebrow, title, description, align = "left" }) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && (
        <p className="font-mono text-sm tracking-wide text-blue-400 [text-shadow:0_0_16px_rgba(96,165,250,0.7)]">
          {eyebrow}
        </p>
      )}
      <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">{title}</h2>
      {description && <p className="mt-4 leading-relaxed text-slate-400">{description}</p>}
    </div>
  );
}