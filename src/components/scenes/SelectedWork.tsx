import { Link } from "@tanstack/react-router";
import { useRef } from "react";
import { ProjectImage, coverTransitionName, type Surface } from "@/components/brand/Brand";
import { ChapterMeter } from "@/components/scenes/ChapterMeter";
import { EVENT, IDENTITIES, POSTER, TEXTILE, type Chapter } from "@/lib/selection";
import { useProjects } from "@/lib/use-projects";
import { gsap, useScene } from "@/lib/motion";
import { cn } from "@/lib/utils";
import manifest from "@/data/media-manifest.json";

const MEDIA = manifest as Record<string, { w: number; h: number }>;
const ratioOf = (slug: string) => (MEDIA[slug] ? MEDIA[slug].w / MEDIA[slug].h : 1);

/* ------------------------------------------------------------------ */
/* Shared caption                                                      */
/* ------------------------------------------------------------------ */

function ChapterCaption({
  chapter,
  surface,
  className,
  linkLabel = "Voir le projet",
}: {
  chapter: Chapter;
  surface: Surface;
  className?: string;
  linkLabel?: string;
}) {
  const dark = surface === "royal" || surface === "nuit";
  return (
    <div className={cn("flex flex-col gap-5", className)}>
      <div data-part>
        <ChapterMeter current={Number(chapter.number)} surface={surface} label={chapter.kicker} />
      </div>
      <h2 data-part id={`ch-${chapter.id}`} className="t-h2">
        {chapter.title}
      </h2>
      <p data-part className={cn("eyebrow", dark ? "text-white/75" : "text-[var(--ms-ardoise)]")}>
        {chapter.facts.join(" · ")}
      </p>
      <p
        data-part
        className={cn("max-w-[34rem]", dark ? "text-white/90" : "text-[var(--ms-ardoise)]")}
      >
        {chapter.text}
      </p>
      <div data-part>
        <Link
          to="/portfolio/$slug"
          params={{ slug: chapter.lead }}
          className={cn("btn btn-sm", dark && "btn-light")}
        >
          {linkLabel}{" "}
          <span className="btn-arrow" aria-hidden>
            →
          </span>
        </Link>
      </div>
    </div>
  );
}

const parts = (el: HTMLElement) => Array.from(el.querySelectorAll<HTMLElement>("[data-part]"));

/* ------------------------------------------------------------------ */
/* 02 — Poster: a night surface opens from a frame                     */
/* ------------------------------------------------------------------ */

function PosterChapter() {
  const root = useRef<HTMLElement>(null);
  const { row, has } = useProjects();
  const slug = POSTER.pieces[0].slug;

  useScene(root, ({ desktop, mobile }, el) => {
    const stage = el.querySelector<HTMLElement>("[data-stage]")!;
    const poster = el.querySelector<HTMLElement>("[data-poster]")!;
    if (mobile) {
      // As on desktop: the night surface opens from a frame, the poster settles
      gsap.fromTo(
        stage,
        { clipPath: "inset(5% 7% 5% 7%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          ease: "power3.inOut",
          scrollTrigger: { trigger: el, start: "top bottom", end: "top 10%", scrub: 0.5 },
        },
      );
      gsap.fromTo(
        poster,
        { scale: 0.86 },
        {
          scale: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: poster, start: "top bottom", end: "top 30%", scrub: 0.5 },
        },
      );
      gsap.from(parts(el), {
        opacity: 0,
        y: 32,
        stagger: 0.07,
        duration: 0.8,
        scrollTrigger: { trigger: el, start: "top 55%", toggleActions: "play none none reverse" },
      });
      return;
    }
    if (!desktop) return;
    el.classList.add("is-pinned");
    gsap.set(stage, { clipPath: "inset(16% 22% 16% 22%)" });
    gsap.set(poster, { scale: 0.86 });
    gsap.set(parts(el), { opacity: 0, y: 32 });
    gsap
      .timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: el, start: "top 75%", end: "bottom bottom", scrub: 0.6 },
      })
      .to(stage, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.34, ease: "power3.inOut" }, 0)
      .to(poster, { scale: 1, duration: 0.42, ease: "power3.out" }, 0.08)
      .to(parts(el), { opacity: 1, y: 0, stagger: 0.035, duration: 0.18, ease: "power3.out" }, 0.3)
      .to({}, { duration: 0.3 });
    return () => el.classList.remove("is-pinned");
  });

  if (!has(slug)) return null;
  return (
    <section
      ref={root}
      data-surface="royal"
      className="chapter bg-[var(--ms-royal)]"
      style={{ ["--len" as string]: "230vh" }}
      aria-labelledby={`ch-${POSTER.id}`}
    >
      <div data-stage data-surface="nuit" className="chapter-stage bg-[var(--ms-nuit)] text-white">
        <div className="container-x grid-12 h-full items-center gap-y-10 py-24 lg:py-0 lg:pt-[var(--header-h)]">
          <ChapterCaption chapter={POSTER} surface="nuit" className="col-span-12 lg:col-span-5" />
          <div className="col-span-12 lg:col-span-6 lg:col-start-7 flex justify-center">
            <Link
              to="/portfolio/$slug"
              params={{ slug }}
              aria-label={`${POSTER.title} — voir le projet`}
              className="block"
            >
              <div
                data-poster
                className="chapter-poster"
                style={{ ["--r" as string]: ratioOf(slug) }}
              >
                <ProjectImage
                  project={row(slug)}
                  sizes="(min-width: 1024px) 40vw, 90vw"
                  className="h-full w-full"
                  transitionName={coverTransitionName(slug)}
                />
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 03 — Event: the official poster slides over the teaser               */
/* ------------------------------------------------------------------ */

function EventChapter() {
  const root = useRef<HTMLElement>(null);
  const { row, has } = useProjects();
  const pieces = EVENT.pieces.filter((p) => has(p.slug));

  useScene(
    root,
    ({ desktop, mobile }, el) => {
      const figs = Array.from(el.querySelectorAll<HTMLElement>("[data-event-fig]"));
      if (mobile && figs.length >= 2) {
        // As on desktop, the official poster slides over the teaser in one
        // frame; here it happens while the frame crosses the screen.
        el.classList.add("is-stacked");
        const [teaser, official] = figs;
        const [capA, capB] = figs.map((f) => f.querySelector("figcaption")!);
        gsap.set(capB, { opacity: 0, y: 16 });
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: el.querySelector(".event-frames"),
              start: "top 60%",
              end: "top 8%",
              scrub: 0.5,
            },
          })
          .fromTo(
            official,
            { clipPath: "inset(100% 0% 0% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 0.6, ease: "power3.inOut" },
            0.1,
          )
          .fromTo(
            official.querySelector("img"),
            { scale: 1.08 },
            { scale: 1, duration: 0.6, ease: "power3.out" },
            0.1,
          )
          .to(teaser.querySelector("img"), { scale: 0.96, opacity: 0.4, duration: 0.6 }, 0.1)
          .to(capA, { autoAlpha: 0, y: -16, duration: 0.2 }, 0.25)
          .to(capB, { opacity: 1, y: 0, duration: 0.25, ease: "power3.out" }, 0.45);
        gsap.from(parts(el), {
          opacity: 0,
          y: 32,
          stagger: 0.07,
          duration: 0.8,
          scrollTrigger: {
            trigger: parts(el)[0],
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        });
        return () => el.classList.remove("is-stacked");
      }
      if (!desktop || figs.length < 2) return;
      el.classList.add("is-pinned");
      const [teaser, official] = figs;
      const [capA, capB] = figs.map((f) => f.querySelector("figcaption")!);
      gsap.set(official, { clipPath: "inset(100% 0% 0% 0%)" });
      gsap.set(official.querySelector("img"), { scale: 1.08 });
      gsap.set(capB, { opacity: 0, y: 16 });
      gsap.set(parts(el), { opacity: 0, y: 32 });
      gsap
        .timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: el, start: "top 60%", end: "bottom bottom", scrub: 0.6 },
        })
        .to(parts(el), { opacity: 1, y: 0, stagger: 0.03, duration: 0.16, ease: "power3.out" }, 0)
        // the frame stays still; only its content and caption change
        .to(
          official,
          { clipPath: "inset(0% 0% 0% 0%)", duration: 0.32, ease: "power3.inOut" },
          0.34,
        )
        .to(official.querySelector("img"), { scale: 1, duration: 0.32, ease: "power3.out" }, 0.34)
        .to(teaser.querySelector("img"), { scale: 0.96, opacity: 0.4, duration: 0.32 }, 0.34)
        .to(capA, { autoAlpha: 0, y: -16, duration: 0.1 }, 0.4)
        .to(capB, { opacity: 1, y: 0, duration: 0.12, ease: "power3.out" }, 0.5)
        .to({}, { duration: 0.3 });
      return () => el.classList.remove("is-pinned");
    },
    [pieces.length],
  );

  if (pieces.length === 0) return null;
  return (
    <section
      ref={root}
      data-surface="papier"
      className="chapter bg-[var(--ms-papier)]"
      style={{ ["--len" as string]: "260vh" }}
      aria-labelledby={`ch-${EVENT.id}`}
    >
      <div data-stage className="chapter-stage">
        <div className="container-x grid-12 h-full items-center gap-y-10 py-24 lg:py-0 lg:pt-[var(--header-h)]">
          <div className="col-span-12 lg:col-span-6 event-frames">
            {pieces.map((p) => (
              <figure key={p.slug} data-event-fig className="event-fig m-0">
                <Link
                  to="/portfolio/$slug"
                  params={{ slug: p.slug }}
                  className="event-box block"
                  aria-label={`${p.caption} — voir le projet`}
                >
                  <ProjectImage
                    project={row(p.slug)}
                    sizes="(min-width: 1024px) 36vw, 45vw"
                    className="absolute inset-[5%] h-[90%] w-[90%]"
                    transitionName={coverTransitionName(p.slug)}
                  />
                </Link>
                <figcaption className="mt-4 flex items-center gap-3 text-sm font-medium">
                  <i aria-hidden className="block h-2.5 w-2.5 bg-[var(--ms-jaune)]" />
                  {p.caption}
                </figcaption>
              </figure>
            ))}
          </div>
          <ChapterCaption
            chapter={EVENT}
            surface="papier"
            className="col-span-12 lg:col-span-5 lg:col-start-8"
          />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 04 — Identities: one logo at full scale, then the set               */
/* ------------------------------------------------------------------ */

function IdentitiesChapter() {
  const root = useRef<HTMLElement>(null);
  const { row, has } = useProjects();
  const pieces = IDENTITIES.pieces.filter((p) => has(p.slug));

  useScene(
    root,
    ({ desktop, mobile }, el) => {
      const cards = Array.from(el.querySelectorAll<HTMLElement>("[data-logo-card]"));
      const grid = el.querySelector<HTMLElement>("[data-logo-grid]")!;
      if (mobile && cards.length >= 2) {
        // As on desktop: one logo first, across the whole grid, then it takes
        // its place and the others appear around it.
        const [first, ...rest] = cards;
        const s = () => grid.clientWidth / first.offsetWidth;
        gsap.set(first, { transformOrigin: "0 0", zIndex: 2 });
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: grid,
              start: "top 85%",
              end: "top 20%",
              scrub: 0.5,
              invalidateOnRefresh: true,
            },
          })
          .fromTo(
            first,
            { x: () => -first.offsetLeft, y: () => -first.offsetTop, scale: s },
            { x: 0, y: 0, scale: 1, duration: 0.6, ease: "power3.inOut" },
            0.1,
          )
          .fromTo(
            rest,
            { opacity: 0, scale: 0.92 },
            { opacity: 1, scale: 1, stagger: 0.08, duration: 0.3, ease: "power3.out" },
            0.45,
          );
        gsap.from(parts(el), {
          opacity: 0,
          y: 32,
          stagger: 0.07,
          duration: 0.8,
          scrollTrigger: { trigger: el, start: "top 60%", toggleActions: "play none none reverse" },
        });
        return;
      }
      if (!desktop || cards.length < 2) return;
      el.classList.add("is-pinned");
      const [first, ...rest] = cards;
      // offset* ignore transforms: the slot is measured, not the animated card
      const big = () => {
        const s = Math.min(
          grid.clientWidth / first.offsetWidth,
          grid.clientHeight / first.offsetHeight,
        );
        return {
          scale: s,
          x: (grid.clientWidth - first.offsetWidth * s) / 2 - first.offsetLeft,
          y: (grid.clientHeight - first.offsetHeight * s) / 2 - first.offsetTop,
        };
      };
      gsap.set(first, {
        transformOrigin: "0 0",
        zIndex: 2,
        x: () => big().x,
        y: () => big().y,
        scale: () => big().scale,
      });
      gsap.set(rest, { opacity: 0, scale: 0.92 });
      gsap.set(parts(el), { opacity: 0, y: 32 });
      gsap
        .timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: el,
            start: "top 60%",
            end: "bottom bottom",
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        })
        .to(parts(el), { opacity: 1, y: 0, stagger: 0.03, duration: 0.16, ease: "power3.out" }, 0)
        .to(first, { x: 0, y: 0, scale: 1, duration: 0.3, ease: "power3.inOut" }, 0.32)
        .to(rest, { opacity: 1, scale: 1, stagger: 0.06, duration: 0.2, ease: "power3.out" }, 0.44)
        .to({}, { duration: 0.3 });
      return () => el.classList.remove("is-pinned");
    },
    [pieces.length],
  );

  if (pieces.length === 0) return null;
  return (
    <section
      ref={root}
      data-surface="blanc"
      className="chapter bg-white"
      style={{ ["--len" as string]: "280vh" }}
      aria-labelledby={`ch-${IDENTITIES.id}`}
    >
      <div data-stage className="chapter-stage">
        <div className="container-x grid-12 h-full items-center gap-y-10 py-24 lg:py-0 lg:pt-[var(--header-h)]">
          <ChapterCaption
            chapter={IDENTITIES}
            surface="blanc"
            className="col-span-12 lg:col-span-4"
            linkLabel="Voir une identité"
          />
          <ul data-logo-grid className="logo-grid col-span-12 lg:col-span-7 lg:col-start-6">
            {pieces.map((p, i) => (
              <li key={p.slug} data-logo-card className="logo-card">
                <Link
                  to="/portfolio/$slug"
                  params={{ slug: p.slug }}
                  className="group flex h-full flex-col"
                >
                  <div className="relative flex-1 overflow-hidden bg-[var(--ms-papier)]">
                    <ProjectImage
                      project={row(p.slug)}
                      sizes={
                        i === 0
                          ? "(min-width: 1024px) 60vw, 90vw"
                          : "(min-width: 1024px) 30vw, 45vw"
                      }
                      className="absolute inset-[6%] h-[88%] w-[88%]"
                      transitionName={coverTransitionName(p.slug)}
                      alt={`Logo ${p.caption}`}
                    />
                  </div>
                  <span className="flex items-center justify-between px-1 pt-3 text-sm font-medium">
                    <span className="story-link">{p.caption}</span>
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
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 05 — Textile: two wide mock-ups slide into place                    */
/* ------------------------------------------------------------------ */

function TextileChapter() {
  const root = useRef<HTMLElement>(null);
  const { row, has, status, total } = useProjects();
  const pieces = TEXTILE.pieces.filter((p) => has(p.slug));

  useScene(
    root,
    ({ desktop, mobile }, el) => {
      const figs = Array.from(el.querySelectorAll<HTMLElement>("[data-textile]"));
      if (mobile) {
        // Same slide as on desktop, one mock-up from each side
        figs.forEach((f, i) =>
          gsap.fromTo(
            f,
            { xPercent: i % 2 === 0 ? -12 : 12, opacity: 0.2 },
            {
              xPercent: 0,
              opacity: 1,
              ease: "power2.out",
              scrollTrigger: { trigger: f, start: "top bottom", end: "top 45%", scrub: 0.5 },
            },
          ),
        );
        gsap.from(parts(el), {
          opacity: 0,
          y: 28,
          stagger: 0.07,
          duration: 0.7,
          scrollTrigger: { trigger: el, start: "top 70%" },
        });
        return;
      }
      if (!desktop) return;
      figs.forEach((f, i) =>
        gsap.fromTo(
          f,
          { xPercent: i === 0 ? -14 : 14, opacity: 0.2 },
          {
            xPercent: 0,
            opacity: 1,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 85%", end: "top 25%", scrub: 0.6 },
          },
        ),
      );
      gsap.from(parts(el), {
        opacity: 0,
        y: 28,
        stagger: 0.07,
        duration: 0.7,
        scrollTrigger: { trigger: el, start: "top 65%" },
      });
    },
    [pieces.length],
  );

  return (
    <section
      ref={root}
      data-surface="blanc"
      className="bg-white pb-28 pt-10 lg:pt-28"
      aria-labelledby={`ch-${TEXTILE.id}`}
    >
      <div className="container-x">
        {pieces.length > 0 && (
          <>
            <ChapterCaption chapter={TEXTILE} surface="blanc" className="max-w-3xl" />
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {pieces.map((p) => (
                <figure key={p.slug} data-textile className="m-0">
                  <Link
                    to="/portfolio/$slug"
                    params={{ slug: p.slug }}
                    className="group block"
                    aria-label={`${p.caption} — voir le projet`}
                  >
                    <div className="overflow-hidden bg-white ring-1 ring-[var(--ms-trait)]">
                      <ProjectImage
                        project={row(p.slug)}
                        sizes="(min-width: 768px) 45vw, 92vw"
                        className="aspect-video h-auto w-full transition-transform duration-500 group-hover:scale-[1.02]"
                        transitionName={coverTransitionName(p.slug)}
                      />
                    </div>
                    <figcaption className="mt-3 text-sm font-medium">{p.caption}</figcaption>
                  </Link>
                </figure>
              ))}
            </div>
          </>
        )}

        <div className="mt-24 flex flex-col items-start justify-between gap-6 border-t-[3px] border-[var(--ms-nuit)] pt-8 md:flex-row md:items-center">
          <p className="t-h3 max-w-2xl">
            {status === "ready"
              ? `${total} réalisations dans l'archive, classées par livrable.`
              : status === "loading"
                ? "L'archive complète, classée par livrable."
                : status === "empty"
                  ? "L'archive est en cours de constitution."
                  : "L'archive complète, classée par livrable."}
          </p>
          <Link to="/portfolio" className="btn">
            {status === "ready" ? `Voir les ${total} projets` : "Voir l'archive"}{" "}
            <span className="btn-arrow" aria-hidden>
              →
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}

export function SelectedWork() {
  return (
    <>
      <PosterChapter />
      <EventChapter />
      <IdentitiesChapter />
      <TextileChapter />
    </>
  );
}
