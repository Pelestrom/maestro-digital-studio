import { useLayoutEffect, useEffect, type RefObject } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  gsap.defaults({ ease: "expo.out" });
  // Phones: the address bar showing or hiding resizes the viewport on every
  // scroll direction change; recomputing all triggers then would make
  // scrubbed scenes jump.
  ScrollTrigger.config({ ignoreMobileResize: true });
}

export { gsap, ScrollTrigger };

/** Shared motion tokens (mirrors the CSS custom properties in styles.css). */
export const DUR = { micro: 0.18, swap: 0.32, reveal: 0.7, page: 0.45 } as const;
export const EASE = { out: "expo.out", inOut: "power3.inOut", none: "none" } as const;
export const STAGGER = 0.07;

/** Breakpoints used by every scroll scene. */
export const MQ = {
  desktop: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
  mobile: "(max-width: 1023.98px) and (prefers-reduced-motion: no-preference)",
  reduced: "(prefers-reduced-motion: reduce)",
} as const;

export type SceneConditions = { desktop: boolean; mobile: boolean; reduced: boolean };

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * Build a scroll scene inside a gsap.matchMedia context scoped to `scope`.
 *
 * - Content is authored in its final state; `build` only sets start states when
 *   motion is allowed, so a failed animation leaves everything readable.
 * - matchMedia reverts and rebuilds on breakpoint or motion-preference change,
 *   and everything is reverted on unmount (route change).
 * - An exception inside `build` is caught and the scene is reverted to its
 *   authored final state.
 */
export function useScene(
  scope: RefObject<HTMLElement | null>,
  build: (c: SceneConditions, root: HTMLElement) => void | (() => void),
  deps: unknown[] = [],
) {
  useIsoLayoutEffect(() => {
    const root = scope.current;
    if (!root) return;
    const mm = gsap.matchMedia(root);
    mm.add(MQ, (ctx) => {
      const c = ctx.conditions as unknown as SceneConditions;
      try {
        return build(c, root);
      } catch (err) {
        console.error("[motion] scene failed, showing final state", err);
        ctx.revert();
      }
    });
    // Late layout changes (fonts, images) must not leave stale trigger positions
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 60);
    // Keyboard focus landing on content that is still faded out: move the
    // scene to its resting state so the focused element is visible.
    const onFocus = (e: FocusEvent) => {
      if (!isFaded(e.target as HTMLElement, root)) return;
      const st = ScrollTrigger.getAll().find(
        (t) => t.trigger === root && t.animation && t.vars.scrub,
      );
      if (!st) return;
      const y = Math.max(0, st.end - 2);
      if (Math.abs(window.scrollY - y) < 4) return;
      if (window.__lenis) window.__lenis.scrollTo(y, { immediate: true, force: true });
      else window.scrollTo(0, y);
    };
    root.addEventListener("focusin", onFocus);
    return () => {
      window.clearTimeout(id);
      root.removeEventListener("focusin", onFocus);
      mm.revert();
    };
  }, deps);
}

/** True when `el` is drawn at less than half opacity inside `root`. */
function isFaded(el: HTMLElement | null, root: HTMLElement) {
  let o = 1;
  for (let n: HTMLElement | null = el; n && n !== root.parentElement; n = n.parentElement) {
    o *= parseFloat(getComputedStyle(n).opacity || "1");
    if (o < 0.5) return true;
  }
  return false;
}

/** clip-path polygon for a rectangle with the logo's notched top-right corner. */
export function notchedRect(x: number, y: number, w: number, h: number, notch: number) {
  const r = x + w;
  const b = y + h;
  const n = Math.max(0, notch);
  return `polygon(${x}px ${y}px, ${r - n}px ${y}px, ${r - n}px ${y + n}px, ${r}px ${y + n}px, ${r}px ${b}px, ${x}px ${b}px)`;
}

/** Rect of `el` relative to `parent`. */
export function relRect(el: Element, parent: Element) {
  const a = el.getBoundingClientRect();
  const p = parent.getBoundingClientRect();
  return { x: a.left - p.left, y: a.top - p.top, w: a.width, h: a.height };
}

export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia(MQ.reduced).matches;
}
