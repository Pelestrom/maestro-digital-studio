import type { CSSProperties, ReactNode } from "react";
import logoPapier from "@/assets/brand/logo-horizontal-papier.svg";
import logoNuit from "@/assets/brand/logo-horizontal-nuit.svg";
import logoRoyal from "@/assets/brand/logo-horizontal-royal.svg";
import iconePapier from "@/assets/brand/logo-icone-papier.svg";
import iconeNuit from "@/assets/brand/logo-icone-nuit.svg";
import iconeRoyal from "@/assets/brand/logo-icone-royal.svg";
import { mediaOf, type Row } from "@/lib/studio";
import { cn } from "@/lib/utils";

export type Surface = "papier" | "blanc" | "royal" | "nuit";

const HORIZONTAL: Record<Surface, string> = {
  papier: logoPapier,
  blanc: logoPapier,
  royal: logoRoyal,
  nuit: logoNuit,
};
const ICONE: Record<Surface, string> = {
  papier: iconePapier,
  blanc: iconePapier,
  royal: iconeRoyal,
  nuit: iconeNuit,
};

/** Official Maestro Studio logo, in the variant drawn for the given background. */
export function Logo({
  surface = "papier",
  variant = "horizontal",
  className,
  height = 32,
}: {
  surface?: Surface;
  variant?: "horizontal" | "icone";
  className?: string;
  height?: number;
}) {
  // Ratios of the cropped official artwork
  const ratio = variant === "horizontal" ? 1625.3 / 375.92 : 606.28 / 584.1;
  return (
    <img
      src={variant === "horizontal" ? HORIZONTAL[surface] : ICONE[surface]}
      alt="Maestro Studio"
      width={Math.round(height * ratio)}
      height={height}
      className={cn("block select-none", className)}
      style={{ height, width: "auto" }}
      draggable={false}
    />
  );
}

/** The yellow square and three descending pixels of the logo. */
export function Pixels({ size = 12, className, style }: { size?: number; className?: string; style?: CSSProperties }) {
  return (
    <span
      aria-hidden
      className={cn("ms-pixels", className)}
      style={{ ["--u" as string]: `${size}px`, ...style }}
    >
      <i />
      <i />
      <i />
      <i />
    </span>
  );
}

/** Eyebrow label framed by the double rule that surrounds STUDIO in the logo. */
export function SceneLabel({ index, children, className }: { index?: string; children: ReactNode; className?: string }) {
  return (
    <div className={cn("flex items-center gap-4 eyebrow", className)}>
      {index && <span className="tabular-nums">{index}</span>}
      <span className="ms-rule w-10 opacity-90" aria-hidden />
      <span>{children}</span>
    </div>
  );
}

/**
 * Project image with reserved dimensions and responsive sources.
 * `fit="contain"` keeps a poster's full composition.
 */
export function ProjectImage({
  project,
  sizes = "(min-width: 1024px) 40vw, 90vw",
  className,
  imgClassName,
  priority = false,
  fit = "contain",
  alt,
  style,
  transitionName,
}: {
  project: Row | undefined;
  sizes?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  fit?: "contain" | "cover";
  alt?: string;
  style?: CSSProperties;
  transitionName?: string;
}) {
  const m = mediaOf(project);
  if (!m) return <div className={cn("bg-[var(--ms-papier-2)]", className)} style={style} />;
  return (
    <img
      src={m.src}
      srcSet={m.srcSet}
      sizes={m.srcSet ? sizes : undefined}
      width={m.width}
      height={m.height}
      alt={alt ?? String(project?.title ?? "")}
      loading={priority ? "eager" : "lazy"}
      decoding={priority ? "sync" : "async"}
      fetchPriority={priority ? "high" : "auto"}
      className={cn("block", fit === "contain" ? "object-contain" : "object-cover", className, imgClassName)}
      style={{ ...(transitionName ? { viewTransitionName: transitionName } : {}), ...style }}
      draggable={false}
    />
  );
}

/** Stable, CSS-safe view-transition name for a project cover. */
export const coverTransitionName = (slug: string) => `cover-${slug.replace(/[^a-z0-9-]/gi, "")}`;

/**
 * Notch mark: the yellow square sitting in the cut corner of the logo block, and
 * the three descending pixels beside it. `n` is the depth of the notch in px.
 * Ratios come from the official SVG (notch 35.72, gap 10.5, pixels 29.25/19.89/13.53).
 * Place inside a `relative` element whose top-right corner is the notched corner.
 */
export function NotchMark({ n = 32, className, style }: { n?: number; className?: string; style?: CSSProperties }) {
  const sq = (left: number, top: number, size: number, bg: string) => (
    <i
      className="absolute block"
      style={{ left: left * n, top: top * n, width: size * n, height: size * n, background: bg }}
    />
  );
  return (
    <span aria-hidden className={cn("notch-mark pointer-events-none absolute right-0 top-0 h-0 w-0", className)} style={style}>
      {sq(-0.706, -0.706, 1.412, "var(--ms-jaune)")}
      {sq(1.095, -0.141, 0.819, "var(--ms-cyan)")}
      {sq(1.095, 0.906, 0.557, "var(--ms-ciel)")}
      {sq(1.095, 1.692, 0.379, "var(--ms-azur)")}
    </span>
  );
}
