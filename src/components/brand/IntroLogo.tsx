import { useLayoutEffect, useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/motion";
import { INTRO_KEY, finishIntro } from "@/lib/intro";
import { MAESTRO_GLYPHS, STUDIO_GLYPHS } from "./logo-glyphs";

declare global {
  interface Window {
    __msIntroStarted?: boolean;
  }
}

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

// Geometry of the official horizontal logo (see logo-glyphs.ts)
const VB = "387.35 294.18 1625.3 375.92";
const BLOCK = { x: 387.35, y: 329.9, w: 949.81, h: 340.2 };
const STUDIO_BOX = { x: 1437.96, y: 340.4, w: 574.69, h: 319.2 };

/**
 * First-load logo intro.
 *
 * 1. The yellow square beats while the page loads, then the three pixels drop beside it.
 * 2. The royal block slides out from under the notch, MAESTRO rises inside it.
 * 3. The STUDIO rules draw, STUDIO rises between them.
 * 4. The logo flies to its place in the header while the screen lifts away in two
 *    bands (papier then royal), and the opening scene takes over.
 *
 * Shown only when the head gate set <html data-intro="play">; any click, key or
 * scroll speeds it up. Decorative: hidden from assistive technology.
 */
export function IntroLogo() {
  const root = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);

  useIsoLayoutEffect(() => {
    const html = document.documentElement;
    const el = root.current;
    if (html.dataset.intro !== "play" || !el) {
      setGone(true);
      return;
    }
    window.__msIntroStarted = true;
    try {
      sessionStorage.setItem(INTRO_KEY, "1");
    } catch {
      /* private mode: the intro may play again, nothing breaks */
    }

    const q = gsap.utils.selector(el);
    const wrap = q("[data-logo]")[0] as HTMLElement;
    const yellow = q("[data-i='jaune']");
    const pixels = q("[data-i='px']");
    const grow = q("[data-i='bloc']");
    const maestro = q("[data-i='m']");
    const rules = q("[data-i='filet']");
    const studio = q("[data-i='s']");
    const caption = q("[data-caption]");

    window.__lenis?.stop?.();
    html.style.overflow = "hidden";
    const release = () => {
      html.style.overflow = "";
      window.__lenis?.start?.();
    };

    // Landing spot: the header logo (same artwork, same crop)
    let flight: { x: number; y: number; s: number } | null = null;
    const target = () => {
      if (flight) return flight;
      const from = wrap.getBoundingClientRect();
      const to = document.querySelector<HTMLElement>("[data-header-logo]")?.getBoundingClientRect();
      flight = to && from.width
        ? { x: to.left - from.left, y: to.top - from.top, s: to.width / from.width }
        : { x: 0, y: -40, s: 0.9 };
      return flight;
    };

    const ctx = gsap.context(() => {
      yellow.forEach((n) => (n.style.animation = "none"));
      gsap.set(yellow, { transformOrigin: "50% 50%" });
      gsap.set(grow, { scaleX: 0, svgOrigin: `${BLOCK.x + BLOCK.w} ${BLOCK.y}` });
      gsap.set(maestro, { y: 380 });
      gsap.set(rules, { scaleX: 0, transformOrigin: "0% 50%" });
      gsap.set(studio, { y: 360 });
      gsap.set(pixels, { y: -90, opacity: 0 });
      gsap.set(q("[data-hide]"), { opacity: 1 });

      const tl = gsap.timeline({
        onComplete: () => {
          delete html.dataset.intro;
          release();
          setGone(true);
          window.dispatchEvent(new Event("ms:surface"));
        },
      });
      tl.to(yellow, { scale: 1.3, duration: 0.22, ease: "power2.out" })
        .to(yellow, { scale: 1, duration: 0.7, ease: "elastic.out(1, 0.45)" })
        .to(pixels, { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: "back.out(2.2)" }, 0.15)
        .to(grow, { scaleX: 1, duration: 0.9, ease: "expo.inOut" }, 0.5)
        .to(maestro, { y: 0, duration: 0.8, stagger: { each: 0.045, from: "end" }, ease: "expo.out" }, 0.95)
        .to(rules, { scaleX: 1, duration: 0.8, stagger: 0.08, ease: "expo.inOut" }, 0.95)
        .to(studio, { y: 0, duration: 0.75, stagger: 0.045, ease: "expo.out" }, 1.2)
        .fromTo(caption, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.6, ease: "expo.out" }, 1.5)
        .addLabel("exit", 2.35)
        .to(caption, { opacity: 0, y: -8, duration: 0.3, ease: "power2.in" }, "exit")
        .to(
          wrap,
          {
            x: () => target().x,
            y: () => target().y,
            scale: () => target().s,
            transformOrigin: "0 0",
            duration: 1.05,
            ease: "expo.inOut",
          },
          "exit",
        )
        .to(q("[data-layer='papier']"), { clipPath: "inset(0% 0% 100% 0%)", duration: 0.95, ease: "expo.inOut" }, "exit+=0.05")
        .to(q("[data-layer='royal']"), { clipPath: "inset(0% 0% 100% 0%)", duration: 0.95, ease: "expo.inOut" }, "exit+=0.2")
        .add(() => {
          release();
          finishIntro();
        }, "exit+=0.6");

      // Anyone in a hurry: play the rest faster
      const hurry = () => {
        tl.timeScale(3.5);
        off();
      };
      const evts = ["pointerdown", "keydown", "wheel", "touchstart"] as const;
      const off = () => evts.forEach((e) => window.removeEventListener(e, hurry));
      evts.forEach((e) => window.addEventListener(e, hurry, { passive: true }));
      return off;
    }, el);

    return () => {
      ctx.revert();
      release();
    };
  }, []);

  if (gone) return null;

  return (
    <div ref={root} className="ms-intro" aria-hidden>
      <div data-layer="royal" className="absolute inset-0 bg-[var(--ms-royal)]" />
      <div data-layer="papier" className="absolute inset-0 bg-[var(--ms-papier)]" />
      <div className="absolute inset-0 flex flex-col items-center justify-center px-[var(--gutter)]">
        <div data-logo className="ms-intro-logo">
          <svg viewBox={VB} className="block h-auto w-full overflow-visible">
            <defs>
              <clipPath id="ms-intro-clip-bloc">
                <rect data-i="bloc" x={BLOCK.x} y={BLOCK.y} width={BLOCK.w} height={BLOCK.h} />
              </clipPath>
              <clipPath id="ms-intro-clip-studio">
                <rect x={STUDIO_BOX.x} y={STUDIO_BOX.y} width={STUDIO_BOX.w} height={STUDIO_BOX.h} />
              </clipPath>
            </defs>
            <rect data-i="bloc" data-hide x={BLOCK.x} y={BLOCK.y} width={BLOCK.w} height={BLOCK.h} fill="#2B4BFF" />
            <g clipPath="url(#ms-intro-clip-bloc)" fill="#FFFFFF">
              {MAESTRO_GLYPHS.map((g) => (
                <g key={g.t} data-i="m" data-hide>
                  <path transform={g.t} d={g.d} />
                </g>
              ))}
            </g>
            <rect data-i="filet" data-hide x="1437.96" y="329.90" width="574.69" height="10.50" fill="#0A0B14" />
            <rect data-i="filet" data-hide x="1437.96" y="659.60" width="574.69" height="10.50" fill="#0A0B14" />
            <g clipPath="url(#ms-intro-clip-studio)" fill="#0A0B14">
              {STUDIO_GLYPHS.map((g) => (
                <g key={g.t} data-i="s" data-hide>
                  <path transform={g.t} d={g.d} />
                </g>
              ))}
            </g>
            {/* Notch: the background cut in the block's corner, then the pixels */}
            <rect x="1301.44" y="294.18" width="71.44" height="71.44" fill="#F7F7F4" />
            <rect data-i="jaune" className="ms-intro-beat" x="1311.94" y="304.68" width="50.44" height="50.44" fill="#FFC83D" />
            <rect data-i="px" x="1376.28" y="324.86" width="29.25" height="29.25" fill="#3EE7FF" />
            <rect data-i="px" x="1376.28" y="362.28" width="19.89" height="19.89" fill="#18A0FF" />
            <rect data-i="px" x="1376.28" y="390.33" width="13.53" height="13.53" fill="#0D6AD8" />
          </svg>
        </div>
        <p data-caption className="eyebrow mt-8 text-[var(--ms-ardoise)] opacity-0">
          Studio de création visuelle
        </p>
      </div>
    </div>
  );
}
