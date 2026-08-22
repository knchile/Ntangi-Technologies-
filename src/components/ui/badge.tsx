import { cn } from "@/lib/utils";

const variants = {
  green: "bg-green-50 text-green-700 border-green-200",
  gold: "bg-gold-50 text-gold-700 border-gold-200",
  ink: "bg-ink-100 text-ink-700 border-ink-200",
  "on-dark": "bg-white/10 text-white border-white/20",
};

export function Badge({
  children,
  variant = "green",
  className,
}: {
  children: React.ReactNode;
  variant?: keyof typeof variants;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wide",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
