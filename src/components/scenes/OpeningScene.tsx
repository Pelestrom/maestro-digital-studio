import { Link } from "@tanstack/react-router";
import { useRef } from "react";
import { NotchMark, ProjectImage, SceneLabel, coverTransitionName } from "@/components/brand/Brand";
import { ChapterMeter } from "@/components/scenes/ChapterMeter";
import { CAMPAIGN, CAMPAIGN_HERO_INDEX } from "@/lib/selection";
import { useProjects } from "@/lib/use-projects";
import { gsap, ScrollTrigger, notchedRect, relRect, useScene } from "@/lib/motion";
import manifest from "@/data/media-manifest.json";

const MEDIA = manifest as Record<string, { w: number; h: number }>;
const ratioOf = (slug: string) => (MEDIA[slug] ? MEDIA[slug].w / MEDIA[slug].h : 1);

/**
 * Scene 1 (opening) + chapter 01 (ECMarket campaign).
 *
 * Authored state = static layout: the opening, then a royal campaign section.
 * On desktop with motion allowed, both layers are stacked in a sticky stage:
 * the royal surface grows out of the opening frame, the framed visual becomes
 * the centre of attention, then the other pieces of the campaign line up with it.
 */
export function OpeningScene() {
  const root = useRef<HTMLElement>(null);
  const { has, row } = useProjects();
  const heroPiece = CAMPAIGN.pieces[CAMPAIGN_HERO_INDEX];
  const pieces = CAMPAIGN.pieces.filter((p) => has(p.slug));

  useScene(
    root,
    ({ desktop, mobile }, el) => {
      const q = gsap.utils.selector(el);
      const stage = q("[data-stage]")[0] as HTMLElement;
      const campaign = q("[data-campaign]")[0] as HTMLElement;

      if (mobile) {
        // Same story as on desktop, told along the scroll instead of in a
        // pinned stage (the opening is taller than a phone screen):
        // the text leaves upwards, the royal frame widens into the campaign
        // surface, then the pieces rise into place one after the other.
        const frameSlot = q("[data-frame-slot]")[0] as HTMLElement;
        const NOTCH = 34;
        gsap.to(q("[data-hero-text] > *"), {
          y: -48,
          opacity: 0,
          stagger: 0.04,
          ease: "none",
          scrollTrigger: {
            trigger: q("[data-hero-text]")[0],
            start: "top top",
            end: "bottom top",
            scrub: 0.4,
          },
        });
        const inset = () => Math.max(0, relRect(frameSlot, el).x);
        gsap.fromTo(
          campaign,
          {
            clipPath: () =>
              notchedRect(
                inset(),
                0,
                campaign.clientWidth - 2 * inset(),
                campaign.clientHeight,
                NOTCH,
              ),
          },
          {
            clipPath: () => notchedRect(0, 0, campaign.clientWidth, campaign.clientHeight, 0),
            ease: "power2.inOut",
            scrollTrigger: {
              trigger: campaign,
              start: "top bottom",
              end: "top 20%",
              scrub: 0.5,
              invalidateOnRefresh: true,
            },
          },
        );
        gsap.from(
          q("[data-campaign-caption] > :not([data-caption-text]), [data-caption-text] > *"),
          {
            opacity: 0,
            y: 36,
            stagger: 0.07,
            duration: 0.8,
            scrollTrigger: {
              trigger: campaign,
              start: "top 55%",
              toggleActions: "play none none reverse",
            },
          },
        );
        // Masks only: a transform here would make the sideways row scroll vertically
        const lead = q(`[data-piece="${heroPiece.slug}"]`);
        const order = [...lead, ...q("[data-piece]").filter((n) => !lead.includes(n))];
        const boxes = order
          .map((p) => p.querySelector("[data-piece-box]"))
          .filter((b): b is HTMLElement => !!b);
        const imgs = boxes
          .map((b) => b.querySelector("img"))
          .filter((i): i is HTMLImageElement => !!i);
        const caps = order
          .map((p) => p.querySelector("[data-piece-caption]"))
          .filter((c): c is HTMLElement => !!c);
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: q(".opening-row")[0],
            start: "top 95%",
            end: "top 35%",
            scrub: 0.5,
          },
        });
        tl.fromTo(
          boxes,
          { clipPath: "inset(100% 0% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", stagger: 0.12, duration: 0.5, ease: "power3.out" },
          0,
        )
          .fromTo(
            imgs,
            { scale: 1.18 },
            { scale: 1, stagger: 0.12, duration: 0.6, ease: "power3.out" },
            0,
          )
          .fromTo(caps, { opacity: 0 }, { opacity: 1, stagger: 0.12, duration: 0.3 }, 0.3);
        return;
      }
      if (!desktop) return;

      el.classList.add("is-pinned");
      const frameSlot = q("[data-frame-slot]")[0] as HTMLElement;
      const imgSlot = q("[data-frame-img]")[0] as HTMLElement;
      const staticFrame = q("[data-frame]")[0] as HTMLElement;
      const heroText = q("[data-hero-text] > *");
      const heroCaption = q("[data-hero-caption]");
      const leadBox = q(`[data-piece-box="${heroPiece.slug}"]`)[0] as HTMLElement | undefined;
      const others = q("[data-piece]").filter(
        (n) => n.getAttribute("data-piece") !== heroPiece.slug,
      );
      const captionHead = q("[data-campaign-caption] > :not([data-caption-text])");
      const captionText = q("[data-caption-text]");
      const captionParts = [...captionHead, ...captionText];
      const pieceCaptions = q("[data-piece-caption]");
      const NOTCH = 34;

      // Geometry, recomputed on every refresh (resize, fonts, images)
      const g = () => {
        const W = stage.clientWidth;
        const H = stage.clientHeight;
        const frame = relRect(frameSlot, stage);
        const img = relRect(imgSlot, stage);
        // measure the untransformed parent: the box itself carries the animated transform
        const box = leadBox?.parentElement ? relRect(leadBox.parentElement, stage) : img;
        // Intermediate state: the visual alone, larger, right of centre
        const s = Math.min(H * 0.6, W * 0.38);
        const big = { x: W * 0.69 - s / 2, y: H * 0.54 - s / 2, w: s, h: s };
        return { W, H, frame, img, box, big };
      };
      let G = g();
      const toRect = (r: { x: number; y: number; w: number }) => ({
        x: r.x - G.box.x,
        y: r.y - G.box.y,
        scale: r.w / G.box.w,
      });

      gsap.set(campaign, {
        opacity: 0,
        clipPath: () => notchedRect(G.frame.x, G.frame.y, G.frame.w, G.frame.h, NOTCH),
      });
      if (leadBox) gsap.set(leadBox, { transformOrigin: "0 0", ...toRect(G.img) });
      gsap.set(others, { opacity: 0, y: () => G.H * 0.35 });
      gsap.set([...captionParts, ...pieceCaptions], { opacity: 0, y: 36 });

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.6,
          invalidateOnRefresh: true,
          onRefreshInit: () => {
            G = g();
          },
        },
      });

      // The royal layer replaces the static frame at the very first pixel of scroll:
      // both are drawn at the same place, so the swap is invisible.
      tl.set(staticFrame, { autoAlpha: 0 }, 0.001)
        .set(campaign, { autoAlpha: 1 }, 0.001)
        // A — the opening leaves, the frame grows into the stage
        .to(heroText, { y: -90, autoAlpha: 0, stagger: 0.02, duration: 0.28, ease: "power2.in" }, 0)
        .to(heroCaption, { autoAlpha: 0, duration: 0.08 }, 0)
        .to(
          campaign,
          { clipPath: () => notchedRect(0, 0, G.W, G.H, 0), duration: 0.38, ease: "power3.inOut" },
          0.02,
        )
        .to(
          leadBox ?? {},
          {
            x: () => toRect(G.big).x,
            y: () => toRect(G.big).y,
            scale: () => toRect(G.big).scale,
            duration: 0.38,
            ease: "power3.inOut",
          },
          0.02,
        )
        // the title becomes readable while the visual holds the centre
        .to(
          captionHead,
          { opacity: 1, y: 0, stagger: 0.03, duration: 0.16, ease: "power3.out" },
          0.3,
        )
        // B — the visual takes its place in the campaign; the other pieces line up
        .to(leadBox ?? {}, { x: 0, y: 0, scale: 1, duration: 0.3, ease: "power3.inOut" }, 0.5)
        .to(others, { opacity: 1, y: 0, stagger: 0.035, duration: 0.24, ease: "power3.out" }, 0.56)
        .to(captionText, { opacity: 1, y: 0, duration: 0.14, ease: "power3.out" }, 0.64)
        .to(
          pieceCaptions,
          { opacity: 1, y: 0, stagger: 0.02, duration: 0.12, ease: "power3.out" },
          0.74,
        )
        // C — rest: the final composition stays still for reading
        .to({}, { duration: 0.18 });

      // The opening frame finishes its entrance animation after ~1s
      const late = window.setTimeout(() => ScrollTrigger.refresh(), 1100);
      return () => {
        window.clearTimeout(late);
        el.classList.remove("is-pinned");
      };
    },
    [pieces.length],
  );

  return (
    <section ref={root} className="opening" aria-label="Maestro Studio">
      <div data-stage className="opening-stage">
        {/* ---------- Opening ---------- */}
        <div data-surface="papier" className="opening-hero">
          <div className="container-x grid-12 h-full items-center gap-y-12 pt-[calc(var(--header-h)+2.5rem)] pb-14 lg:pb-10">
            <div data-hero-text className="col-span-12 lg:col-span-8">
              <SceneLabel className="intro-fade text-[var(--ms-royal)]" index="">
                Studio de création visuelle
              </SceneLabel>
              <h1
                className="t-hero mt-6"
                style={{ fontSize: "clamp(2.3rem, calc(0.6rem + 6vw), 6.4rem)" }}
              >
                <span className="line-mask">
                  <span className="line-inner intro-line" style={{ ["--i" as string]: 0 }}>
                    Des identités qui
                  </span>
                </span>
                <span className="line-mask">
                  <span className="line-inner intro-line" style={{ ["--i" as string]: 1 }}>
                    se reconnaissent.
                  </span>
                </span>
                <span className="line-mask">
                  <span className="line-inner intro-line" style={{ ["--i" as string]: 2 }}>
                    Des créations qui
                  </span>
                </span>
                <span className="line-mask pt-[0.08em]">
                  <span className="line-inner intro-line" style={{ ["--i" as string]: 3 }}>
                    se <span className="ms-block">remarquent.</span>
                  </span>
                </span>
              </h1>
              <p
                className="t-lead mt-7 max-w-[34rem] text-[var(--ms-ardoise)] intro-fade"
                style={{ ["--delay" as string]: "480ms" }}
              >
                Maestro Studio conçoit des identités visuelles, des campagnes pour les réseaux
                sociaux, des affiches et des supports imprimés.
              </p>
              <div
                className="mt-8 flex flex-wrap gap-3 intro-fade"
                style={{ ["--delay" as string]: "560ms" }}
              >
                <Link to="/portfolio" className="btn">
                  Voir les projets{" "}
                  <span className="btn-arrow" aria-hidden>
                    →
                  </span>
                </Link>
                <Link to="/contact" className="btn btn-ghost">
                  Parlons de votre projet
                </Link>
              </div>
            </div>

            <figure className="col-span-12 sm:col-span-8 sm:col-start-3 lg:col-span-4 lg:col-start-9 m-0">
              <div data-frame-slot className="relative aspect-square">
                <div
                  data-frame
                  className="ms-notch intro-frame absolute inset-0 bg-[var(--ms-royal)]"
                  style={{ ["--notch" as string]: "34px" }}
                >
                  <ProjectImage
                    project={row(heroPiece.slug)}
                    priority
                    sizes="(min-width: 1024px) 30vw, 80vw"
                    className="absolute inset-[8%] h-[84%] w-[84%]"
                    alt="ECMarket — teaser de lancement, visuel carré bleu"
                  />
                </div>
                <div
                  data-frame-img
                  aria-hidden
                  className="pointer-events-none absolute inset-[8%]"
                />
                <span data-hero-caption>
                  <NotchMark
                    n={34}
                    className="intro-fade"
                    style={{ ["--delay" as string]: "700ms" }}
                  />
                </span>
              </div>
              <figcaption
                data-hero-caption
                className="mt-4 flex items-baseline justify-between gap-4 text-sm intro-fade"
                style={{ ["--delay" as string]: "650ms" }}
              >
                <span>
                  <span className="eyebrow mr-2 text-[var(--ms-royal)]">01</span>ECMarket — campagne
                  de lancement
                </span>
                <span className="text-[var(--ms-ardoise)]">2026</span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* ---------- Chapter 01 — campaign ---------- */}
        <div
          data-campaign
          data-surface="royal"
          className="opening-campaign text-white"
          aria-labelledby="ch-ecmarket"
        >
          <div className="container-x flex h-full flex-col justify-center gap-10 pt-[calc(var(--header-h)+2rem)] pb-12 lg:gap-8 lg:pb-[4vh]">
            <div data-campaign-caption className="grid-12 gap-y-5 items-end">
              <div className="col-span-12 lg:col-span-6">
                <ChapterMeter current={1} surface="royal" label="Projets sélectionnés" />
              </div>
              <h2 id="ch-ecmarket" className="col-span-12 lg:col-span-6 t-h2 lg:row-start-2">
                {CAMPAIGN.title}
              </h2>
              <div
                data-caption-text
                className="col-span-12 lg:col-span-5 lg:col-start-8 lg:row-start-2"
              >
                <p className="eyebrow text-white/80">{CAMPAIGN.facts.join(" · ")}</p>
                <p className="mt-3 max-w-[36rem] text-white/90">{CAMPAIGN.text}</p>
              </div>
            </div>

            <ol className="opening-row" aria-label="Pièces de la campagne ECMarket">
              {pieces.map((p) => (
                <li
                  key={p.slug}
                  data-piece={p.slug}
                  className="opening-piece"
                  style={{ ["--r" as string]: ratioOf(p.slug) }}
                >
                  <Link
                    to="/portfolio/$slug"
                    params={{ slug: p.slug }}
                    className="group block outline-offset-4"
                  >
                    <div data-piece-box={p.slug} className="opening-piece-box">
                      <ProjectImage
                        project={row(p.slug)}
                        sizes="(min-width: 1024px) 20vw, 60vw"
                        className="h-full w-full"
                        transitionName={coverTransitionName(p.slug)}
                        priority={p.slug === heroPiece.slug}
                      />
                    </div>
                    <span
                      data-piece-caption
                      className="mt-3 flex items-center justify-between gap-3 text-sm"
                    >
                      <span className="story-link font-medium">{p.caption}</span>
                      <span
                        aria-hidden
                        className="opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                      >
                        →
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
