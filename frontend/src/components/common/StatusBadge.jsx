const STYLES = {
  completed: { label: "Completed", cls: "border-blue-500/40 bg-blue-600/15 text-blue-300", dot: "bg-blue-400" },
  "in-progress": { label: "In progress", cls: "border-sky-400/40 bg-sky-500/10 text-sky-300", dot: "animate-pulse bg-sky-300" },
};

export default function StatusBadge({ status }) {
  const s = STYLES[status] ?? STYLES.completed;
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${s.cls}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />
      {s.label}
    </span>
  );
}