import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";
import { Pixels } from "@/components/brand/Brand";
import { CategoryIcon } from "@/components/brand/Icons";
import { ficheOrigin, type Origin } from "@/lib/fiche-origin";
import { onIntroDone } from "@/lib/intro";
import { gsap } from "@/lib/motion";
import type { CategorySlug } from "@/lib/studio";

const MOTION = "(prefers-reduced-motion: no-preference)";
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

const insetOf = (o: Origin) =>
  `inset(${o.top}px ${Math.max(0, window.innerWidth - o.left - o.width)}px ${Math.max(0, window.innerHeight - o.top - o.height)}px ${o.left}px)`;
const FULL = "inset(0px 0px 0px 0px)";

/**
 * Opening a project.
 *
 * From a click on a cover: a royal curtain grows out of the clicked cover to
 * fill the screen (it also hides the loading), the category and title rise in
 * it, then it lifts and the poster and its information arrive one after the
 * other. On a direct visit there is no curtain, only the arrival.
 * Nothing moves with reduced motion: the fiche is authored in its final state.
 */
export function useFicheReveal(
  slug: string,
  info: { title: string; category: CategorySlug; label: string } | null,
  article: RefObject<HTMLElement | null>,
) {
  const curtain = useRef<HTMLDivElement>(null);
  const covered = useRef<Promise<void> | null>(null);
  const ready = info !== null;

  // 1. A click opened this fiche: the curtain starts on the clicked cover.
  // Read during render so the very first paint is already covered.
  const pick = () => (typeof window !== "undefined" && matchMedia(MOTION).matches ? ficheOrigin(slug) : null);
  const [state, setState] = useState(() => ({ slug, origin: pick() }));
  if (state.slug !== slug) setState({ slug, origin: pick() });
  const origin = state.slug === slug ? state.origin : null;
  const originRef = useRef(origin);
  originRef.current = origin;
  const lifted = () => {
    setState((s) => ({ ...s, origin: null }));
    // The header reads the surface under it: the curtain is gone
    requestAnimationFrame(() => window.dispatchEvent(new Event("ms:surface")));
  };

  useIsoLayoutEffect(() => {
    const el = curtain.current;
    if (!origin || !el) return;
    const tw = gsap.fromTo(el, { clipPath: insetOf(origin) }, { clipPath: FULL, duration: 0.7, ease: "expo.inOut" });
    covered.current = new Promise((resolve) => tw.eventCallback("onComplete", () => resolve()));
    return () => {
      tw.kill();
    };
  }, [origin]);

  // 2. Content ready: title in the curtain, lift, then the fiche arrives
  useIsoLayoutEffect(() => {
    const root = article.current;
    if (!ready || !root || !matchMedia(MOTION).matches) return;
    const q = gsap.utils.selector(root);
    const items = q("[data-rv]");
    const frame = q("[data-rv-frame]");
    const rule = q("[data-rv-rule]");
    gsap.set([...items, ...frame], { opacity: 0 });
    gsap.set(rule, { scaleX: 0, transformOrigin: "0% 50%" });

    let tl: gsap.core.Timeline | null = null;
    let cancelled = false;
    const arrive = (t: gsap.core.Timeline, at: number | string) => {
      t.fromTo(
        frame,
        { opacity: 0, y: 70, scale: 0.92, rotateX: 8, transformPerspective: 1200, transformOrigin: "50% 100%" },
        { opacity: 1, y: 0, scale: 1, rotateX: 0, duration: 1.1, ease: "expo.out", clearProps: "transform" },
        at,
      )
        .fromTo(items, { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.06, ease: "expo.out", clearProps: "transform" }, typeof at === "number" ? at + 0.15 : `${at}+=0.15`)
        .to(rule, { scaleX: 1, duration: 0.9, ease: "expo.inOut", clearProps: "transform" }, typeof at === "number" ? at + 0.25 : `${at}+=0.25`);
    };

    const run = async () => {
      const el = curtain.current;
      if (originRef.current && el && covered.current) {
        await covered.current;
        if (cancelled) return;
        const c = gsap.utils.selector(el);
        tl = gsap.timeline();
        tl.fromTo(c("[data-cl]"), { yPercent: 110 }, { yPercent: 0, duration: 0.7, stagger: 0.08, ease: "expo.out" })
          .fromTo(c("[data-cp] i"), { scale: 0 }, { scale: 1, duration: 0.5, stagger: 0.06, ease: "back.out(2)" }, 0.1)
          .addLabel("lift", 0.7)
          .to(c("[data-cl]"), { yPercent: -110, duration: 0.5, stagger: 0.04, ease: "power3.in" }, "lift")
          .to(el, { clipPath: "inset(0px 0px 100% 0px)", duration: 0.85, ease: "expo.inOut" }, "lift+=0.15")
          .add(lifted, "lift+=1");
        arrive(tl, "lift+=0.45");
      } else {
        tl = gsap.timeline();
        arrive(tl, 0.05);
      }
    };
    const stop = onIntroDone(() => void run());

    return () => {
      cancelled = true;
      stop();
      tl?.kill();
      gsap.set([...items, ...frame, ...rule], { clearProps: "opacity,transform" });
    };
    // The curtain state is read through originRef: its end must not replay the arrival
  }, [ready, slug]);

  const node = origin ? (
    <div
      ref={curtain}
      data-surface="royal"
      aria-hidden
      className="fiche-curtain fixed inset-0 z-[150] flex items-end bg-[var(--ms-royal)] text-white"
      style={{ clipPath: insetOf(origin) }}
    >
      <div className="container-x w-full pb-[12vh]">
        {info && (
          <>
            <div className="overflow-hidden">
              <p data-cl className="eyebrow flex items-center gap-2.5 text-white/80">
                <CategoryIcon slug={info.category} />
                {info.label}
              </p>
            </div>
            <div className="mt-5 overflow-hidden pb-[0.08em]">
              <p data-cl className="t-mega m-0 max-w-[16ch]" style={{ fontSize: "clamp(2.6rem, 7.5vw, 7rem)" }}>
                {info.title}
              </p>
            </div>
          </>
        )}
      </div>
      <span data-cp className="absolute right-[var(--gutter)] top-[calc(var(--header-h)+1.5rem)]">
        <Pixels size={18} />
      </span>
    </div>
  ) : null;

  return node;
}
