import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import { NotchMark, SceneLabel } from "@/components/brand/Brand";
import { ToolList } from "@/components/brand/Icons";
import { toolsQuery } from "@/lib/queries";
import { useProjects } from "@/lib/use-projects";
import { gsap, ScrollTrigger, useScene, prefersReducedMotion } from "@/lib/motion";
import portrait720 from "@/assets/studio/portrait-fondateur-720.webp";
import portrait1086 from "@/assets/studio/portrait-fondateur-1086.webp";

const TOOLS_FALLBACK = ["Adobe Photoshop", "Canva Pro", "DALL·E"];

/**
 * Founder scene, staged as an arrival:
 *
 * 1. While the section scrolls in, the night panel opens from an inset card to
 *    full bleed and a large "Studio" word drifts behind it.
 * 2. When it reaches the reading zone, a royal block sweeps across the frame
 *    and uncovers the portrait, the logo's notch squares pop in, the name
 *    rises word by word, the rules draw and the facts, count and tools follow.
 *
 * Authored in its final state: reduced motion or a failed scene shows it as is.
 */
export function StudioScene({
  withLink = true,
  headingLevel = 2,
  from = "blanc",
}: {
  withLink?: boolean;
  headingLevel?: 1 | 2;
  /** Surface of the section above, seen around the panel while it opens. */
  from?: "blanc" | "papier";
}) {
  const root = useRef<HTMLElement>(null);
  const { status, total, counts } = useProjects();
  const tools = useQuery({ ...toolsQuery(), staleTime: 10 * 60_000 });
  const toolNames = (tools.data ?? []).map((t) => String(t.name));
  const H = headingLevel === 1 ? "h1" : "h2";

  useScene(root, ({ desktop, mobile }, el) => {
    if (!desktop && !mobile) return;
    const q = gsap.utils.selector(el);

    // 1. Arrival, tied to the scroll
    gsap.fromTo(
      q("[data-studio-bg]"),
      { clipPath: desktop ? "inset(0% 6% 0% 6%)" : "inset(0% 5% 0% 5%)" },
      {
        clipPath: "inset(0% 0% 0% 0%)",
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top bottom",
          end: desktop ? "top 20%" : "top 30%",
          scrub: 0.5,
        },
      },
    );
    gsap.fromTo(
      q("[data-studio-word]"),
      { xPercent: 6 },
      {
        xPercent: -22,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.8 },
      },
    );

    // 2. Reveal, played once at its own pace
    const img = q("[data-portrait] img");
    const wipe = q("[data-wipe]");
    gsap.set(img, { opacity: 0 });
    const tl = gsap.timeline({ paused: true, defaults: { ease: "expo.out" } });
    tl.fromTo(
      wipe,
      { scaleX: 0, transformOrigin: "0% 50%" },
      { scaleX: 1, duration: 0.55, ease: "expo.inOut" },
      0,
    )
      .set(img, { opacity: 1 }, 0.55)
      .set(wipe, { transformOrigin: "100% 50%" }, 0.55)
      .to(wipe, { scaleX: 0, duration: 0.7, ease: "expo.inOut" }, 0.55)
      .fromTo(img, { scale: 1.2 }, { scale: 1, duration: 1.6 }, 0.55)
      .from(
        q("[data-notch-mark] i"),
        { scale: 0, duration: 0.6, stagger: 0.07, ease: "back.out(2.4)" },
        1.05,
      )
      .from(q("[data-studio-label]"), { opacity: 0, x: -24, duration: 0.6 }, 0.1)
      .from(q("[data-word]"), { yPercent: 110, duration: 0.95, stagger: 0.08 }, 0.2)
      .from(q("[data-role]"), { opacity: 0, y: 14, duration: 0.6 }, 0.5)
      .from(q("[data-bio]"), { opacity: 0, y: 20, duration: 0.7 }, 0.6)
      .from(
        q("[data-rule]"),
        { scaleX: 0, transformOrigin: "0% 50%", duration: 0.9, stagger: 0.08, ease: "expo.inOut" },
        0.7,
      )
      .from(q("[data-fact-in]"), { opacity: 0, y: 18, duration: 0.6, stagger: 0.08 }, 0.85)
      .from(
        q("[data-tools] > *"),
        { opacity: 0, y: 10, duration: 0.5, stagger: 0.06, ease: "back.out(2)" },
        1.15,
      )
      .from(q("[data-cta]"), { opacity: 0, y: 14, duration: 0.6 }, 1.3);

    const play = () => tl.play();
    ScrollTrigger.create({
      trigger: el,
      start: mobile ? "top 72%" : "top 62%",
      end: "bottom top",
      onEnter: play,
      onEnterBack: play,
      onLeave: play,
    });
    // Keyboard focus landing on content still faded out: finish at once
    const onFocus = () => tl.progress(1);
    el.addEventListener("focusin", onFocus);
    return () => el.removeEventListener("focusin", onFocus);
  });

  const identities = counts["identite"];
  const row =
    "relative grid grid-cols-[6.5rem_1fr] gap-4 sm:grid-cols-[minmax(0,9rem)_1fr] sm:gap-6 py-5";

  return (
    <section
      ref={root}
      data-surface="nuit"
      className="relative isolate overflow-hidden py-24 text-white lg:py-36"
      style={{ background: from === "papier" ? "var(--ms-papier)" : "#fff" }}
      aria-labelledby="studio-title"
    >
      <div data-studio-bg aria-hidden className="absolute inset-0 -z-10 bg-[var(--ms-nuit)]">
        <span
          data-studio-word
          className="studio-word pointer-events-none absolute left-0 top-[6%] select-none whitespace-nowrap font-display uppercase leading-none"
        >
          Studio · Studio
        </span>
      </div>

      <div className="container-x grid-12 gap-y-14 items-center">
        <div className="col-span-12 sm:col-span-8 lg:col-span-5">
          <div className="relative">
            <div
              data-portrait
              className="ms-notch relative overflow-hidden bg-[var(--ms-nuit-2)]"
              style={{ ["--notch" as string]: "34px" }}
            >
              <img
                src={portrait1086}
                srcSet={`${portrait720} 720w, ${portrait1086} 1086w`}
                sizes="(min-width: 1024px) 36vw, 80vw"
                width={1086}
                height={1357}
                loading="lazy"
                decoding="async"
                alt="Portrait de Pélé Ouattara : béret noir de peintre, lunettes, gilet à losanges bleu nuit et bleu ciel, cravate bleue rayée"
                className="block aspect-[4/5] h-auto w-full object-cover"
              />
              <span
                data-wipe
                aria-hidden
                className="absolute inset-0 origin-left scale-x-0 bg-[var(--ms-royal)]"
              />
            </div>
            <span data-notch-mark>
              <NotchMark n={34} />
            </span>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-6 lg:col-start-7">
          <div>
            <span data-studio-label className="block">
              <SceneLabel className="text-[var(--ms-cyan)]">Le studio</SceneLabel>
            </span>
            <H id="studio-title" className="t-h2 mt-5">
              <span className="word-mask">
                <span data-word className="inline-block">
                  Pélé
                </span>
              </span>{" "}
              <span className="word-mask">
                <span data-word className="inline-block">
                  Ouattara
                </span>
              </span>
            </H>
            <p data-role className="eyebrow mt-4 text-white/80">
              Fondateur et directeur artistique
            </p>
            <p data-bio className="mt-6 max-w-[36rem] text-white/85">
              Pélé Ouattara conçoit des visuels depuis 2024 sous le nom Le Maestro du Digital&nbsp;:
              affiches d'événements, campagnes pour les réseaux sociaux, logos. Maestro Studio, en
              préparation, réunit cette pratique dans un studio pour accompagner marques,
              associations et événements, de la première question jusqu'aux fichiers livrés.
            </p>
          </div>

          <dl className="relative mt-10 grid gap-0">
            <span data-rule aria-hidden className="absolute inset-x-0 top-0 h-px bg-white/20" />
            <div className={row}>
              <dt data-fact-in className="t-h3 text-[var(--ms-jaune)] tabular-nums">
                {status === "ready" ? (
                  <CountUp value={total} />
                ) : status === "loading" ? (
                  <span className="skeleton inline-block h-8 w-14 align-middle" />
                ) : (
                  "—"
                )}
              </dt>
              <dd data-fact-in className="m-0 self-center text-white/85">
                {status === "error"
                  ? "Réalisations publiées : l'archive n'a pas pu être chargée."
                  : `réalisations publiées dans l'archive${status === "ready" && identities ? `, dont ${identities} identités visuelles` : ""}.`}
              </dd>
              <span
                data-rule
                aria-hidden
                className="absolute inset-x-0 bottom-0 h-px bg-white/20"
              />
            </div>
            <div className={row}>
              <dt data-fact-in className="eyebrow self-center text-white/60">
                En équipe
              </dt>
              <dd data-fact-in className="m-0 text-white/85">
                Designer au sein d'ElectroCenter&nbsp;: campagnes de la boutique en ligne ECMarket
                et publications de la marque.
              </dd>
              <span
                data-rule
                aria-hidden
                className="absolute inset-x-0 bottom-0 h-px bg-white/20"
              />
            </div>
            <div className={row}>
              <dt data-fact-in className="eyebrow self-center text-white/60">
                Associatif
              </dt>
              <dd data-fact-in className="m-0 text-white/85">
                Logos et affiches pour les clubs Informatique et Robotique de l'INP-HB.
              </dd>
              <span
                data-rule
                aria-hidden
                className="absolute inset-x-0 bottom-0 h-px bg-white/20"
              />
            </div>
          </dl>

          <div data-tools className="mt-6 flex flex-wrap items-center gap-3">
            <span className="text-sm text-white/60">Outils</span>
            <ToolList names={toolNames.length ? toolNames : TOOLS_FALLBACK} tone="dark" />
          </div>

          {withLink && (
            <div data-cta className="mt-8">
              <Link to="/about" className="btn btn-light">
                Découvrir le studio{" "}
                <span className="btn-arrow" aria-hidden>
                  →
                </span>
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/** Counts up to `value` the first time it scrolls into view (motion allowed only). */
function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || value < 2 || prefersReducedMotion()) return;
    // Already on screen when the data arrived: no count, the number just shows
    if (el.getBoundingClientRect().top < window.innerHeight * 0.85) return;
    const o = { v: 0 };
    let tween: gsap.core.Tween | undefined;
    setShown(0);
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        tween = gsap.to(o, {
          v: value,
          duration: 1.4,
          delay: 0.6,
          ease: "power3.out",
          onUpdate: () => setShown(Math.round(o.v)),
        });
      },
      { rootMargin: "0px 0px -25% 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      tween?.kill();
      setShown(value);
    };
  }, [value]);

  return <span ref={ref}>{shown}</span>;
}
