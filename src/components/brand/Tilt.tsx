import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

const POINTER = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";
const MOTION = "(prefers-reduced-motion: no-preference)";

/* One observer for every card: cards fold up into place as they scroll in. */
let io: IntersectionObserver | null = null;
function observe(el: HTMLElement) {
  if (!io) {
    io = new IntersectionObserver(
      (entries) => {
        let i = 0;
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const t = e.target as HTMLElement;
          t.style.setProperty("--tilt-delay", `${Math.min(i++, 6) * 70}ms`);
          t.classList.add("is-in");
          io?.unobserve(t);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
  }
  io.observe(el);
  return () => io?.unobserve(el);
}

/**
 * Poster card in 3D: it follows the pointer with a light rotation and a glare,
 * and folds up into place when it scrolls into view. Pointer tilt only with a
 * mouse, a press under the finger on touch screens; nothing moves with
 * reduced motion.
 */
export function Tilt({
  children,
  className,
  max = 6,
}: {
  children: ReactNode;
  className?: string;
  max?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const cleanups: Array<() => void> = [];

    if (matchMedia(MOTION).matches) {
      // Already on screen at mount: no fold, the page is already showing it
      const r = el.getBoundingClientRect();
      if (r.top > window.innerHeight * 0.92) {
        el.classList.add("tilt-reveal");
        cleanups.push(observe(el));
      }

      // Touch: the card gives under the finger, pressed in where it is touched.
      // A scroll starting from the card cancels the pointer and releases it.
      const press = (e: PointerEvent) => {
        if (e.pointerType === "mouse") return;
        const r = el.getBoundingClientRect();
        const px = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
        const py = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
        el.style.setProperty("--rx", `${((py - 0.5) * max * 1.6).toFixed(2)}deg`);
        el.style.setProperty("--ry", `${((0.5 - px) * max * 1.6).toFixed(2)}deg`);
        el.style.setProperty("--gx", `${(px * 100).toFixed(1)}%`);
        el.style.setProperty("--gy", `${(py * 100).toFixed(1)}%`);
        el.classList.add("is-pressed");
      };
      const release = () => {
        if (!el.classList.contains("is-pressed")) return;
        el.classList.remove("is-pressed");
        el.style.setProperty("--rx", "0deg");
        el.style.setProperty("--ry", "0deg");
      };
      el.addEventListener("pointerdown", press);
      for (const t of ["pointerup", "pointercancel", "pointerleave"] as const)
        el.addEventListener(t, release);
      cleanups.push(() => {
        el.removeEventListener("pointerdown", press);
        for (const t of ["pointerup", "pointercancel", "pointerleave"] as const)
          el.removeEventListener(t, release);
      });
    }

    if (matchMedia(POINTER).matches) {
      let raf = 0;
      const set = (rx: number, ry: number, gx: number, gy: number) => {
        el.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
        el.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
        el.style.setProperty("--gx", `${gx.toFixed(1)}%`);
        el.style.setProperty("--gy", `${gy.toFixed(1)}%`);
      };
      const move = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        const r = el.getBoundingClientRect();
        const px = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
        const py = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => {
          el.classList.add("is-tilting");
          set((0.5 - py) * max * 2, (px - 0.5) * max * 2, px * 100, py * 100);
        });
      };
      const leave = () => {
        cancelAnimationFrame(raf);
        el.classList.remove("is-tilting");
        set(0, 0, 50, 50);
      };
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      // Opening the fiche: the card must be flat when the curtain reads its rectangle
      el.addEventListener("click", leave, { capture: true });
      cleanups.push(() => {
        cancelAnimationFrame(raf);
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", leave);
        el.removeEventListener("click", leave, { capture: true });
      });
    }

    return () => cleanups.forEach((c) => c());
  }, [max]);

  return (
    <div ref={ref} className={cn("tilt", className)}>
      <div className="tilt-inner">
        {children}
        <span aria-hidden className="tilt-glare" />
      </div>
    </div>
  );
}
