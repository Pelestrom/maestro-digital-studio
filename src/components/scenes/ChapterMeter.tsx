import { cn } from "@/lib/utils";
import { CHAPTERS } from "@/lib/selection";

/**
 * Progress marker for the selected-work chapters: "02 / 05" and five pixels,
 * the current one in the logo's yellow.
 */
export function ChapterMeter({
  current,
  label,
  surface = "papier",
  className,
}: {
  current: number;
  label?: string;
  surface?: "papier" | "royal" | "nuit" | "blanc";
  className?: string;
}) {
  const total = CHAPTERS.length;
  const dark = surface === "royal" || surface === "nuit";
  return (
    <div className={cn("flex items-center gap-4 eyebrow", className)}>
      <span className="tabular-nums">
        {String(current).padStart(2, "0")} / {String(total).padStart(2, "0")}
      </span>
      <span className="flex items-center gap-1.5" aria-hidden>
        {Array.from({ length: total }, (_, i) => (
          <i
            key={i}
            className="block h-2.5 w-2.5"
            style={{
              background:
                i + 1 === current
                  ? "var(--ms-jaune)"
                  : dark
                    ? "rgba(255,255,255,0.35)"
                    : "rgba(10,11,20,0.2)",
            }}
          />
        ))}
      </span>
      {label && <span className={dark ? "text-white/80" : "text-[var(--ms-ardoise)]"}>{label}</span>}
    </div>
  );
}
