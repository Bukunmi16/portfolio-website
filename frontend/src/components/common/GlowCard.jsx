import { cn } from "@/lib/utils";

// Navy glass card with a soft blue glow on hover. Use `as={Link}` for clickable cards.
export default function GlowCard({ as: Tag = "div", className, children, ...props }) {
  return (
    <Tag
      className={cn(
        "group relative rounded-2xl border border-white/10 bg-gradient-to-b from-[#0A1633]/70 to-[#050B1F]/70 transition-all duration-300",
        "hover:border-blue-500/40 hover:shadow-[0_0_40px_-8px_rgba(59,130,246,0.45)]",
        className
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}