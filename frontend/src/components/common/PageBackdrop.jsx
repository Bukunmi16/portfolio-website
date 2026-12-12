// Subtle grid + navy glow used behind page headers. Parent needs `relative isolate overflow-hidden`.
export default function PageBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[40rem]">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.07)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]" />
      <div className="absolute left-1/2 top-[-12rem] h-[28rem] w-[48rem] max-w-full -translate-x-1/2 rounded-full bg-blue-700/25 blur-[120px]" />
    </div>
  );
}