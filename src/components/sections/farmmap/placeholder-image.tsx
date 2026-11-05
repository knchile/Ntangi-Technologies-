import { cn } from "@/lib/utils";

/**
 * Explicit placeholder for real photography/output once available (field
 * photos, a sample farm plan, a sample NDVI map, a sample mineral target
 * map). Deliberately a neutral tasteful pattern, not a stock photo — swap
 * the whole <PlaceholderImage> element out for a real <Image> once the
 * asset exists.
 */
export function PlaceholderImage({
  label,
  aspect = "aspect-[4/3]",
  className,
}: {
  label: string;
  aspect?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative flex items-center justify-center overflow-hidden rounded-xl border border-dashed border-ink-300 bg-ink-50",
        aspect,
        className
      )}
    >
      <div
        className="absolute inset-0 opacity-[0.4]"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--color-ink-200) 1px, transparent 1px), linear-gradient(to bottom, var(--color-ink-200) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
      />
      <span className="relative px-4 text-center text-xs font-medium uppercase tracking-wide text-ink-400">
        Image placeholder — {label}
      </span>
    </div>
  );
}
