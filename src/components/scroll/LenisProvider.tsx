import { useEffect } from "react";
import { useRouter, useRouterState } from "@tanstack/react-router";
import { gsap, ScrollTrigger, MQ } from "@/lib/motion";

type LenisLike = {
  raf: (t: number) => void;
  on: (e: string, cb: () => void) => void;
  destroy: () => void;
  resize: () => void;
  scrollTo: (target: number | string | HTMLElement, opts?: Record<string, unknown>) => void;
  stop?: () => void;
  start?: () => void;
};

declare global {
  interface Window {
    __lenis?: LenisLike;
  }
}

/**
 * Smooth scrolling on fine pointers only, driven by the GSAP ticker so that
 * ScrollTrigger scenes and Lenis share one clock. Disabled for touch devices
 * and reduced motion: native scrolling is kept there.
 */
export function LenisProvider({ children }: { children: React.ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const router = useRouter();
  // The admin is a working tool: native scrolling, so lists, dialogs and form
  // fields scroll exactly as the system does.
  const native = pathname.startsWith("/admin");

  useEffect(() => {
    if (native) return;
    const touch = window.matchMedia("(pointer: coarse)").matches;
    const reduced = window.matchMedia(MQ.reduced).matches;
    if (touch || reduced) return;

    let lenis: LenisLike | undefined;
    let cancelled = false;
    const tick = (time: number) => lenis?.raf(time * 1000);

    (async () => {
      const Lenis = (await import("lenis")).default;
      if (cancelled) return;
      lenis = new Lenis({
        duration: 1.0,
        easing: (t: number) => 1 - Math.pow(1 - t, 4),
        wheelMultiplier: 1,
        smoothWheel: true,
      }) as unknown as LenisLike;
      window.__lenis = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    })();

    return () => {
      cancelled = true;
      gsap.ticker.remove(tick);
      lenis?.destroy();
      window.__lenis = undefined;
    };
  }, [native]);

  // A click while the wheel is still gliding: without this, Lenis keeps easing
  // toward the old target and drags the new page down after the router has put
  // it at the top. Freeze the glide on navigation, then adopt the position the
  // router chose (top, hash or restored history position) once it has rendered.
  useEffect(() => {
    const settle = () => {
      const l = window.__lenis;
      if (l) l.scrollTo(window.scrollY, { immediate: true, force: true });
    };
    const offStart = router.subscribe("onBeforeNavigate", settle);
    const offDone = router.subscribe("onRendered", () => {
      settle();
      requestAnimationFrame(settle);
    });
    return () => {
      offStart();
      offDone();
    };
  }, [router]);

  // New page: recompute every trigger once the route has rendered
  useEffect(() => {
    const id = window.setTimeout(() => {
      window.__lenis?.resize();
      ScrollTrigger.refresh();
    }, 120);
    return () => window.clearTimeout(id);
  }, [pathname]);

  useEffect(() => {
    if (!("fonts" in document)) return;
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  }, []);

  return <>{children}</>;
}
