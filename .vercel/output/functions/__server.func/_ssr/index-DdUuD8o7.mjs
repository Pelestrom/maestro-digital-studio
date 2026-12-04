import { j as jsxRuntimeExports, r as reactExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { u as useScene, S as SceneLabel, e as ProjectImage, N as NotchMark, f as coverTransitionName, c as cn, g as manifest, r as relRect, n as notchedRect } from "./router-732psu8j.mjs";
import { E as ExpertisesScene, P as ProcessScene, S as StudioScene, C as CAMPAIGN, a as CAMPAIGN_HERO_INDEX, b as CHAPTERS, c as POSTER, d as EVENT, I as IDENTITIES, T as TEXTILE } from "./ProcessScene-Cs3erq9m.mjs";
import { u as useProjects } from "./use-projects-ChrRNuOx.mjs";
import { g as gsapWithCSS, S as ScrollTrigger } from "../_libs/gsap.mjs";
import { u as useQuery } from "../_libs/tanstack__react-query.mjs";
import { a as testimonialsQuery, i as isPublishableTestimonial } from "./queries-DZhlCR6s.mjs";
import { C as ContactScene } from "./ContactScene-BN-KeUmU.mjs";
import "../_libs/seroval.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/isbot.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/clsx.mjs";
import "../_libs/tailwind-merge.mjs";
import "./contact-info-Dx9-bdZ9.mjs";
import "../_libs/lucide-react.mjs";
import "./client-CnZ5ZYEz.mjs";
import "../_libs/supabase__supabase-js.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "tslib";
import "../_libs/supabase__functions-js.mjs";
import "./createSsrRpc-BKlk6Tuq.mjs";
import "./server-mj7_r2Hk.mjs";
import "node:async_hooks";
import "../_libs/h3-v2.mjs";
import "../_libs/rou3.mjs";
import "../_libs/srvx.mjs";
import "../_libs/zod.mjs";
function ChapterMeter({
  current,
  label,
  surface = "papier",
  className
}) {
  const total = CHAPTERS.length;
  const dark = surface === "royal" || surface === "nuit";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: cn("flex items-center gap-4 eyebrow", className), children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "tabular-nums", children: [
      String(current).padStart(2, "0"),
      " / ",
      String(total).padStart(2, "0")
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex items-center gap-1.5", "aria-hidden": true, children: Array.from({ length: total }, (_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "i",
      {
        className: "block h-2.5 w-2.5",
        style: {
          background: i + 1 === current ? "var(--ms-jaune)" : dark ? "rgba(255,255,255,0.35)" : "rgba(10,11,20,0.2)"
        }
      },
      i
    )) }),
    label && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: dark ? "text-white/80" : "text-[var(--ms-ardoise)]", children: label })
  ] });
}
const MEDIA$1 = manifest;
const ratioOf$1 = (slug) => MEDIA$1[slug] ? MEDIA$1[slug].w / MEDIA$1[slug].h : 1;
function OpeningScene() {
  const root = reactExports.useRef(null);
  const { has, row } = useProjects();
  const heroPiece = CAMPAIGN.pieces[CAMPAIGN_HERO_INDEX];
  const pieces = CAMPAIGN.pieces.filter((p) => has(p.slug));
  useScene(
    root,
    ({ desktop, mobile }, el) => {
      const q = gsapWithCSS.utils.selector(el);
      const stage = q("[data-stage]")[0];
      const campaign = q("[data-campaign]")[0];
      if (mobile) {
        const frameSlot2 = q("[data-frame-slot]")[0];
        const NOTCH2 = 34;
        gsapWithCSS.to(q("[data-hero-text] > *"), {
          y: -48,
          opacity: 0,
          stagger: 0.04,
          ease: "none",
          scrollTrigger: { trigger: q("[data-hero-text]")[0], start: "top top", end: "bottom top", scrub: 0.4 }
        });
        const inset = () => Math.max(0, relRect(frameSlot2, el).x);
        gsapWithCSS.fromTo(
          campaign,
          {
            clipPath: () => notchedRect(inset(), 0, campaign.clientWidth - 2 * inset(), campaign.clientHeight, NOTCH2)
          },
          {
            clipPath: () => notchedRect(0, 0, campaign.clientWidth, campaign.clientHeight, 0),
            ease: "power2.inOut",
            scrollTrigger: { trigger: campaign, start: "top bottom", end: "top 20%", scrub: 0.5, invalidateOnRefresh: true }
          }
        );
        gsapWithCSS.from(q("[data-campaign-caption] > :not([data-caption-text]), [data-caption-text] > *"), {
          opacity: 0,
          y: 36,
          stagger: 0.07,
          duration: 0.8,
          scrollTrigger: { trigger: campaign, start: "top 55%", toggleActions: "play none none reverse" }
        });
        const lead = q(`[data-piece="${heroPiece.slug}"]`);
        const order = [...lead, ...q("[data-piece]").filter((n) => !lead.includes(n))];
        const boxes = order.map((p) => p.querySelector("[data-piece-box]")).filter((b) => !!b);
        const imgs = boxes.map((b) => b.querySelector("img")).filter((i) => !!i);
        const caps = order.map((p) => p.querySelector("[data-piece-caption]")).filter((c) => !!c);
        const tl2 = gsapWithCSS.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: q(".opening-row")[0], start: "top 95%", end: "top 35%", scrub: 0.5 }
        });
        tl2.fromTo(boxes, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", stagger: 0.12, duration: 0.5, ease: "power3.out" }, 0).fromTo(imgs, { scale: 1.18 }, { scale: 1, stagger: 0.12, duration: 0.6, ease: "power3.out" }, 0).fromTo(caps, { opacity: 0 }, { opacity: 1, stagger: 0.12, duration: 0.3 }, 0.3);
        return;
      }
      if (!desktop) return;
      el.classList.add("is-pinned");
      const frameSlot = q("[data-frame-slot]")[0];
      const imgSlot = q("[data-frame-img]")[0];
      const staticFrame = q("[data-frame]")[0];
      const heroText = q("[data-hero-text] > *");
      const heroCaption = q("[data-hero-caption]");
      const leadBox = q(`[data-piece-box="${heroPiece.slug}"]`)[0];
      const others = q("[data-piece]").filter((n) => n.getAttribute("data-piece") !== heroPiece.slug);
      const captionHead = q("[data-campaign-caption] > :not([data-caption-text])");
      const captionText = q("[data-caption-text]");
      const captionParts = [...captionHead, ...captionText];
      const pieceCaptions = q("[data-piece-caption]");
      const NOTCH = 34;
      const g = () => {
        const W = stage.clientWidth;
        const H = stage.clientHeight;
        const frame = relRect(frameSlot, stage);
        const img = relRect(imgSlot, stage);
        const box = leadBox?.parentElement ? relRect(leadBox.parentElement, stage) : img;
        const s = Math.min(H * 0.6, W * 0.38);
        const big = { x: W * 0.69 - s / 2, y: H * 0.54 - s / 2, w: s, h: s };
        return { W, H, frame, img, box, big };
      };
      let G = g();
      const toRect = (r) => ({
        x: r.x - G.box.x,
        y: r.y - G.box.y,
        scale: r.w / G.box.w
      });
      gsapWithCSS.set(campaign, {
        opacity: 0,
        clipPath: () => notchedRect(G.frame.x, G.frame.y, G.frame.w, G.frame.h, NOTCH)
      });
      if (leadBox) gsapWithCSS.set(leadBox, { transformOrigin: "0 0", ...toRect(G.img) });
      gsapWithCSS.set(others, { opacity: 0, y: () => G.H * 0.35 });
      gsapWithCSS.set([...captionParts, ...pieceCaptions], { opacity: 0, y: 36 });
      const tl = gsapWithCSS.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.6,
          invalidateOnRefresh: true,
          onRefreshInit: () => {
            G = g();
          }
        }
      });
      tl.set(staticFrame, { autoAlpha: 0 }, 1e-3).set(campaign, { autoAlpha: 1 }, 1e-3).to(heroText, { y: -90, autoAlpha: 0, stagger: 0.02, duration: 0.28, ease: "power2.in" }, 0).to(heroCaption, { autoAlpha: 0, duration: 0.08 }, 0).to(
        campaign,
        { clipPath: () => notchedRect(0, 0, G.W, G.H, 0), duration: 0.38, ease: "power3.inOut" },
        0.02
      ).to(
        leadBox ?? {},
        {
          x: () => toRect(G.big).x,
          y: () => toRect(G.big).y,
          scale: () => toRect(G.big).scale,
          duration: 0.38,
          ease: "power3.inOut"
        },
        0.02
      ).to(captionHead, { opacity: 1, y: 0, stagger: 0.03, duration: 0.16, ease: "power3.out" }, 0.3).to(leadBox ?? {}, { x: 0, y: 0, scale: 1, duration: 0.3, ease: "power3.inOut" }, 0.5).to(others, { opacity: 1, y: 0, stagger: 0.035, duration: 0.24, ease: "power3.out" }, 0.56).to(captionText, { opacity: 1, y: 0, duration: 0.14, ease: "power3.out" }, 0.64).to(pieceCaptions, { opacity: 1, y: 0, stagger: 0.02, duration: 0.12, ease: "power3.out" }, 0.74).to({}, { duration: 0.18 });
      const late = window.setTimeout(() => ScrollTrigger.refresh(), 1100);
      return () => {
        window.clearTimeout(late);
        el.classList.remove("is-pinned");
      };
    },
    [pieces.length]
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { ref: root, className: "opening", "aria-label": "Maestro Studio", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-stage": true, className: "opening-stage", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-surface": "papier", className: "opening-hero", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-x grid-12 h-full items-center gap-y-12 pt-[calc(var(--header-h)+2.5rem)] pb-14 lg:pb-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-hero-text": true, className: "col-span-12 lg:col-span-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SceneLabel, { className: "intro-fade text-[var(--ms-royal)]", index: "", children: "Studio de création visuelle" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "t-hero mt-6", style: { fontSize: "clamp(2.3rem, calc(0.6rem + 6vw), 6.4rem)" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "line-mask", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "line-inner intro-line", style: { ["--i"]: 0 }, children: "Des identités qui" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "line-mask", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "line-inner intro-line", style: { ["--i"]: 1 }, children: "se reconnaissent." }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "line-mask", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "line-inner intro-line", style: { ["--i"]: 2 }, children: "Des créations qui" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "line-mask pt-[0.08em]", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "line-inner intro-line", style: { ["--i"]: 3 }, children: [
            "se ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ms-block", children: "remarquent." })
          ] }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "t-lead mt-7 max-w-[34rem] text-[var(--ms-ardoise)] intro-fade", style: { ["--delay"]: "480ms" }, children: "Maestro Studio conçoit des identités visuelles, des campagnes pour les réseaux sociaux, des affiches et des supports imprimés." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 flex flex-wrap gap-3 intro-fade", style: { ["--delay"]: "560ms" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/portfolio", className: "btn", children: [
            "Voir les projets ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "btn-arrow", "aria-hidden": true, children: "→" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/contact", className: "btn btn-ghost", children: "Parlons de votre projet" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("figure", { className: "col-span-12 sm:col-span-8 sm:col-start-3 lg:col-span-4 lg:col-start-9 m-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-frame-slot": true, className: "relative aspect-square", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-frame": true, className: "ms-notch intro-frame absolute inset-0 bg-[var(--ms-royal)]", style: { ["--notch"]: "34px" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            ProjectImage,
            {
              project: row(heroPiece.slug),
              priority: true,
              sizes: "(min-width: 1024px) 30vw, 80vw",
              className: "absolute inset-[8%] h-[84%] w-[84%]",
              alt: "ECMarket — teaser de lancement, visuel carré bleu"
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-frame-img": true, "aria-hidden": true, className: "pointer-events-none absolute inset-[8%]" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-hero-caption": true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(NotchMark, { n: 34, className: "intro-fade", style: { ["--delay"]: "700ms" } }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("figcaption", { "data-hero-caption": true, className: "mt-4 flex items-baseline justify-between gap-4 text-sm intro-fade", style: { ["--delay"]: "650ms" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "eyebrow mr-2 text-[var(--ms-royal)]", children: "01" }),
            "ECMarket — campagne de lancement"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[var(--ms-ardoise)]", children: "2026" })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-campaign": true, "data-surface": "royal", className: "opening-campaign text-white", "aria-labelledby": "ch-ecmarket", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-x flex h-full flex-col justify-center gap-10 pt-[calc(var(--header-h)+2rem)] pb-12 lg:gap-8 lg:pb-[4vh]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-campaign-caption": true, className: "grid-12 gap-y-5 items-end", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "col-span-12 lg:col-span-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChapterMeter, { current: 1, surface: "royal", label: "Projets sélectionnés" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { id: "ch-ecmarket", className: "col-span-12 lg:col-span-6 t-h2 lg:row-start-2", children: CAMPAIGN.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-caption-text": true, className: "col-span-12 lg:col-span-5 lg:col-start-8 lg:row-start-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "eyebrow text-white/80", children: CAMPAIGN.facts.join(" · ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 max-w-[36rem] text-white/90", children: CAMPAIGN.text })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("ol", { className: "opening-row", "aria-label": "Pièces de la campagne ECMarket", children: pieces.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { "data-piece": p.slug, className: "opening-piece", style: { ["--r"]: ratioOf$1(p.slug) }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Link,
        {
          to: "/portfolio/$slug",
          params: { slug: p.slug },
          className: "group block outline-offset-4",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-piece-box": p.slug, className: "opening-piece-box", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              ProjectImage,
              {
                project: row(p.slug),
                sizes: "(min-width: 1024px) 20vw, 60vw",
                className: "h-full w-full",
                transitionName: coverTransitionName(p.slug),
                priority: p.slug === heroPiece.slug
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { "data-piece-caption": true, className: "mt-3 flex items-center justify-between gap-3 text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "story-link font-medium", children: p.caption }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, className: "opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100", children: "→" })
            ] })
          ]
        }
      ) }, p.slug)) })
    ] }) })
  ] }) });
}
const MEDIA = manifest;
const ratioOf = (slug) => MEDIA[slug] ? MEDIA[slug].w / MEDIA[slug].h : 1;
function ChapterCaption({
  chapter,
  surface,
  className,
  linkLabel = "Voir le projet"
}) {
  const dark = surface === "royal" || surface === "nuit";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: cn("flex flex-col gap-5", className), children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-part": true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChapterMeter, { current: Number(chapter.number), surface, label: chapter.kicker }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { "data-part": true, id: `ch-${chapter.id}`, className: "t-h2", children: chapter.title }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { "data-part": true, className: cn("eyebrow", dark ? "text-white/75" : "text-[var(--ms-ardoise)]"), children: chapter.facts.join(" · ") }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { "data-part": true, className: cn("max-w-[34rem]", dark ? "text-white/90" : "text-[var(--ms-ardoise)]"), children: chapter.text }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-part": true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Link,
      {
        to: "/portfolio/$slug",
        params: { slug: chapter.lead },
        className: cn("btn btn-sm", dark && "btn-light"),
        children: [
          linkLabel,
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "btn-arrow", "aria-hidden": true, children: "→" })
        ]
      }
    ) })
  ] });
}
const parts = (el) => Array.from(el.querySelectorAll("[data-part]"));
function PosterChapter() {
  const root = reactExports.useRef(null);
  const { row, has } = useProjects();
  const slug = POSTER.pieces[0].slug;
  useScene(root, ({ desktop, mobile }, el) => {
    const stage = el.querySelector("[data-stage]");
    const poster = el.querySelector("[data-poster]");
    if (mobile) {
      gsapWithCSS.fromTo(
        stage,
        { clipPath: "inset(5% 7% 5% 7%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          ease: "power3.inOut",
          scrollTrigger: { trigger: el, start: "top bottom", end: "top 10%", scrub: 0.5 }
        }
      );
      gsapWithCSS.fromTo(
        poster,
        { scale: 0.86 },
        { scale: 1, ease: "power3.out", scrollTrigger: { trigger: poster, start: "top bottom", end: "top 30%", scrub: 0.5 } }
      );
      gsapWithCSS.from(parts(el), {
        opacity: 0,
        y: 32,
        stagger: 0.07,
        duration: 0.8,
        scrollTrigger: { trigger: el, start: "top 55%", toggleActions: "play none none reverse" }
      });
      return;
    }
    if (!desktop) return;
    el.classList.add("is-pinned");
    gsapWithCSS.set(stage, { clipPath: "inset(16% 22% 16% 22%)" });
    gsapWithCSS.set(poster, { scale: 0.86 });
    gsapWithCSS.set(parts(el), { opacity: 0, y: 32 });
    gsapWithCSS.timeline({
      defaults: { ease: "none" },
      scrollTrigger: { trigger: el, start: "top 75%", end: "bottom bottom", scrub: 0.6 }
    }).to(stage, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.34, ease: "power3.inOut" }, 0).to(poster, { scale: 1, duration: 0.42, ease: "power3.out" }, 0.08).to(parts(el), { opacity: 1, y: 0, stagger: 0.035, duration: 0.18, ease: "power3.out" }, 0.3).to({}, { duration: 0.3 });
    return () => el.classList.remove("is-pinned");
  });
  if (!has(slug)) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { ref: root, "data-surface": "royal", className: "chapter bg-[var(--ms-royal)]", style: { ["--len"]: "230vh" }, "aria-labelledby": `ch-${POSTER.id}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-stage": true, "data-surface": "nuit", className: "chapter-stage bg-[var(--ms-nuit)] text-white", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-x grid-12 h-full items-center gap-y-10 py-24 lg:py-0 lg:pt-[var(--header-h)]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(ChapterCaption, { chapter: POSTER, surface: "nuit", className: "col-span-12 lg:col-span-5" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "col-span-12 lg:col-span-6 lg:col-start-7 flex justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/portfolio/$slug", params: { slug }, "aria-label": `${POSTER.title} — voir le projet`, className: "block", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-poster": true, className: "chapter-poster", style: { ["--r"]: ratioOf(slug) }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      ProjectImage,
      {
        project: row(slug),
        sizes: "(min-width: 1024px) 40vw, 90vw",
        className: "h-full w-full",
        transitionName: coverTransitionName(slug)
      }
    ) }) }) })
  ] }) }) });
}
function EventChapter() {
  const root = reactExports.useRef(null);
  const { row, has } = useProjects();
  const pieces = EVENT.pieces.filter((p) => has(p.slug));
  useScene(
    root,
    ({ desktop, mobile }, el) => {
      const figs = Array.from(el.querySelectorAll("[data-event-fig]"));
      if (mobile && figs.length >= 2) {
        el.classList.add("is-stacked");
        const [teaser2, official2] = figs;
        const [capA2, capB2] = figs.map((f) => f.querySelector("figcaption"));
        gsapWithCSS.set(capB2, { opacity: 0, y: 16 });
        gsapWithCSS.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: el.querySelector(".event-frames"), start: "top 60%", end: "top 8%", scrub: 0.5 }
        }).fromTo(official2, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.6, ease: "power3.inOut" }, 0.1).fromTo(official2.querySelector("img"), { scale: 1.08 }, { scale: 1, duration: 0.6, ease: "power3.out" }, 0.1).to(teaser2.querySelector("img"), { scale: 0.96, opacity: 0.4, duration: 0.6 }, 0.1).to(capA2, { autoAlpha: 0, y: -16, duration: 0.2 }, 0.25).to(capB2, { opacity: 1, y: 0, duration: 0.25, ease: "power3.out" }, 0.45);
        gsapWithCSS.from(parts(el), {
          opacity: 0,
          y: 32,
          stagger: 0.07,
          duration: 0.8,
          scrollTrigger: { trigger: parts(el)[0], start: "top 85%", toggleActions: "play none none reverse" }
        });
        return () => el.classList.remove("is-stacked");
      }
      if (!desktop || figs.length < 2) return;
      el.classList.add("is-pinned");
      const [teaser, official] = figs;
      const [capA, capB] = figs.map((f) => f.querySelector("figcaption"));
      gsapWithCSS.set(official, { clipPath: "inset(100% 0% 0% 0%)" });
      gsapWithCSS.set(official.querySelector("img"), { scale: 1.08 });
      gsapWithCSS.set(capB, { opacity: 0, y: 16 });
      gsapWithCSS.set(parts(el), { opacity: 0, y: 32 });
      gsapWithCSS.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: el, start: "top 60%", end: "bottom bottom", scrub: 0.6 }
      }).to(parts(el), { opacity: 1, y: 0, stagger: 0.03, duration: 0.16, ease: "power3.out" }, 0).to(official, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.32, ease: "power3.inOut" }, 0.34).to(official.querySelector("img"), { scale: 1, duration: 0.32, ease: "power3.out" }, 0.34).to(teaser.querySelector("img"), { scale: 0.96, opacity: 0.4, duration: 0.32 }, 0.34).to(capA, { autoAlpha: 0, y: -16, duration: 0.1 }, 0.4).to(capB, { opacity: 1, y: 0, duration: 0.12, ease: "power3.out" }, 0.5).to({}, { duration: 0.3 });
      return () => el.classList.remove("is-pinned");
    },
    [pieces.length]
  );
  if (pieces.length === 0) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { ref: root, "data-surface": "papier", className: "chapter bg-[var(--ms-papier)]", style: { ["--len"]: "260vh" }, "aria-labelledby": `ch-${EVENT.id}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-stage": true, className: "chapter-stage", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-x grid-12 h-full items-center gap-y-10 py-24 lg:py-0 lg:pt-[var(--header-h)]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "col-span-12 lg:col-span-6 event-frames", children: pieces.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs("figure", { "data-event-fig": true, className: "event-fig m-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/portfolio/$slug", params: { slug: p.slug }, className: "event-box block", "aria-label": `${p.caption} — voir le projet`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        ProjectImage,
        {
          project: row(p.slug),
          sizes: "(min-width: 1024px) 36vw, 45vw",
          className: "absolute inset-[5%] h-[90%] w-[90%]",
          transitionName: coverTransitionName(p.slug)
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("figcaption", { className: "mt-4 flex items-center gap-3 text-sm font-medium", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("i", { "aria-hidden": true, className: "block h-2.5 w-2.5 bg-[var(--ms-jaune)]" }),
        p.caption
      ] })
    ] }, p.slug)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ChapterCaption, { chapter: EVENT, surface: "papier", className: "col-span-12 lg:col-span-5 lg:col-start-8" })
  ] }) }) });
}
function IdentitiesChapter() {
  const root = reactExports.useRef(null);
  const { row, has } = useProjects();
  const pieces = IDENTITIES.pieces.filter((p) => has(p.slug));
  useScene(
    root,
    ({ desktop, mobile }, el) => {
      const cards = Array.from(el.querySelectorAll("[data-logo-card]"));
      const grid = el.querySelector("[data-logo-grid]");
      if (mobile && cards.length >= 2) {
        const [first2, ...rest2] = cards;
        const s = () => grid.clientWidth / first2.offsetWidth;
        gsapWithCSS.set(first2, { transformOrigin: "0 0", zIndex: 2 });
        gsapWithCSS.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: grid, start: "top 85%", end: "top 20%", scrub: 0.5, invalidateOnRefresh: true }
        }).fromTo(
          first2,
          { x: () => -first2.offsetLeft, y: () => -first2.offsetTop, scale: s },
          { x: 0, y: 0, scale: 1, duration: 0.6, ease: "power3.inOut" },
          0.1
        ).fromTo(rest2, { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, stagger: 0.08, duration: 0.3, ease: "power3.out" }, 0.45);
        gsapWithCSS.from(parts(el), {
          opacity: 0,
          y: 32,
          stagger: 0.07,
          duration: 0.8,
          scrollTrigger: { trigger: el, start: "top 60%", toggleActions: "play none none reverse" }
        });
        return;
      }
      if (!desktop || cards.length < 2) return;
      el.classList.add("is-pinned");
      const [first, ...rest] = cards;
      const big = () => {
        const s = Math.min(grid.clientWidth / first.offsetWidth, grid.clientHeight / first.offsetHeight);
        return {
          scale: s,
          x: (grid.clientWidth - first.offsetWidth * s) / 2 - first.offsetLeft,
          y: (grid.clientHeight - first.offsetHeight * s) / 2 - first.offsetTop
        };
      };
      gsapWithCSS.set(first, { transformOrigin: "0 0", zIndex: 2, x: () => big().x, y: () => big().y, scale: () => big().scale });
      gsapWithCSS.set(rest, { opacity: 0, scale: 0.92 });
      gsapWithCSS.set(parts(el), { opacity: 0, y: 32 });
      gsapWithCSS.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: el, start: "top 60%", end: "bottom bottom", scrub: 0.6, invalidateOnRefresh: true }
      }).to(parts(el), { opacity: 1, y: 0, stagger: 0.03, duration: 0.16, ease: "power3.out" }, 0).to(first, { x: 0, y: 0, scale: 1, duration: 0.3, ease: "power3.inOut" }, 0.32).to(rest, { opacity: 1, scale: 1, stagger: 0.06, duration: 0.2, ease: "power3.out" }, 0.44).to({}, { duration: 0.3 });
      return () => el.classList.remove("is-pinned");
    },
    [pieces.length]
  );
  if (pieces.length === 0) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { ref: root, "data-surface": "blanc", className: "chapter bg-white", style: { ["--len"]: "280vh" }, "aria-labelledby": `ch-${IDENTITIES.id}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-stage": true, className: "chapter-stage", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-x grid-12 h-full items-center gap-y-10 py-24 lg:py-0 lg:pt-[var(--header-h)]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(ChapterCaption, { chapter: IDENTITIES, surface: "blanc", className: "col-span-12 lg:col-span-4", linkLabel: "Voir une identité" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { "data-logo-grid": true, className: "logo-grid col-span-12 lg:col-span-7 lg:col-start-6", children: pieces.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { "data-logo-card": true, className: "logo-card", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/portfolio/$slug", params: { slug: p.slug }, className: "group flex h-full flex-col", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative flex-1 overflow-hidden bg-[var(--ms-papier)]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        ProjectImage,
        {
          project: row(p.slug),
          sizes: i === 0 ? "(min-width: 1024px) 60vw, 90vw" : "(min-width: 1024px) 30vw, 45vw",
          className: "absolute inset-[6%] h-[88%] w-[88%]",
          transitionName: coverTransitionName(p.slug),
          alt: `Logo ${p.caption}`
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center justify-between px-1 pt-3 text-sm font-medium", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "story-link", children: p.caption }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, className: "opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100", children: "→" })
      ] })
    ] }) }, p.slug)) })
  ] }) }) });
}
function TextileChapter() {
  const root = reactExports.useRef(null);
  const { row, has, status, total } = useProjects();
  const pieces = TEXTILE.pieces.filter((p) => has(p.slug));
  useScene(
    root,
    ({ desktop, mobile }, el) => {
      const figs = Array.from(el.querySelectorAll("[data-textile]"));
      if (mobile) {
        figs.forEach(
          (f, i) => gsapWithCSS.fromTo(
            f,
            { xPercent: i % 2 === 0 ? -12 : 12, opacity: 0.2 },
            { xPercent: 0, opacity: 1, ease: "power2.out", scrollTrigger: { trigger: f, start: "top bottom", end: "top 45%", scrub: 0.5 } }
          )
        );
        gsapWithCSS.from(parts(el), { opacity: 0, y: 28, stagger: 0.07, duration: 0.7, scrollTrigger: { trigger: el, start: "top 70%" } });
        return;
      }
      if (!desktop) return;
      figs.forEach(
        (f, i) => gsapWithCSS.fromTo(
          f,
          { xPercent: i === 0 ? -14 : 14, opacity: 0.2 },
          { xPercent: 0, opacity: 1, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 85%", end: "top 25%", scrub: 0.6 } }
        )
      );
      gsapWithCSS.from(parts(el), { opacity: 0, y: 28, stagger: 0.07, duration: 0.7, scrollTrigger: { trigger: el, start: "top 65%" } });
    },
    [pieces.length]
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { ref: root, "data-surface": "blanc", className: "bg-white pb-28 pt-10 lg:pt-28", "aria-labelledby": `ch-${TEXTILE.id}`, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-x", children: [
    pieces.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ChapterCaption, { chapter: TEXTILE, surface: "blanc", className: "max-w-3xl" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-12 grid gap-6 md:grid-cols-2", children: pieces.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx("figure", { "data-textile": true, className: "m-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/portfolio/$slug", params: { slug: p.slug }, className: "group block", "aria-label": `${p.caption} — voir le projet`, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-hidden bg-white ring-1 ring-[var(--ms-trait)]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          ProjectImage,
          {
            project: row(p.slug),
            sizes: "(min-width: 768px) 45vw, 92vw",
            className: "aspect-video h-auto w-full transition-transform duration-500 group-hover:scale-[1.02]",
            transitionName: coverTransitionName(p.slug)
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("figcaption", { className: "mt-3 text-sm font-medium", children: p.caption })
      ] }) }, p.slug)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-24 flex flex-col items-start justify-between gap-6 border-t-[3px] border-[var(--ms-nuit)] pt-8 md:flex-row md:items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "t-h3 max-w-2xl", children: status === "ready" ? `${total} réalisations dans l'archive, classées par livrable.` : status === "loading" ? "L'archive complète, classée par livrable." : status === "empty" ? "L'archive est en cours de constitution." : "L'archive complète, classée par livrable." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/portfolio", className: "btn", children: [
        status === "ready" ? `Voir les ${total} projets` : "Voir l'archive",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "btn-arrow", "aria-hidden": true, children: "→" })
      ] })
    ] })
  ] }) });
}
function SelectedWork() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PosterChapter, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(EventChapter, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(IdentitiesChapter, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(TextileChapter, {})
  ] });
}
function TestimonialsScene() {
  const { data = [] } = useQuery({ ...testimonialsQuery(), staleTime: 10 * 6e4 });
  const items = data.filter(isPublishableTestimonial);
  const [i, setI] = reactExports.useState(0);
  if (items.length === 0) return null;
  const t = items[i % items.length];
  const go = (d) => setI((n) => (n + d + items.length) % items.length);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { "data-surface": "papier", className: "bg-[var(--ms-papier)] py-24 lg:py-36", "aria-labelledby": "temoignages-title", "aria-roledescription": "carrousel", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-x", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SceneLabel, { className: "text-[var(--ms-royal)]", children: "Témoignages" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { id: "temoignages-title", className: "sr-only", children: "Témoignages" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("figure", { className: "m-0 mt-10 max-w-5xl", "aria-live": "polite", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("blockquote", { className: "m-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display text-[clamp(2rem,4.4vw,4rem)] font-bold uppercase leading-[0.98]", children: [
        "« ",
        String(t.quote).trim(),
        " »"
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("figcaption", { className: "mt-8 flex items-center gap-4", children: [
        t.avatar_url && /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: String(t.avatar_url), alt: "", width: 56, height: 56, className: "h-14 w-14 rounded-full object-cover" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block font-semibold", children: String(t.client_name) }),
          t.company && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block text-[var(--ms-ardoise)]", children: String(t.company) })
        ] })
      ] })
    ] }),
    items.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-10 flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn btn-ghost btn-sm", onClick: () => go(-1), children: "← Précédent" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn btn-ghost btn-sm", onClick: () => go(1), children: "Suivant →" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-2 text-sm tabular-nums text-[var(--ms-ardoise)]", "aria-live": "polite", children: [
        i % items.length + 1,
        " / ",
        items.length
      ] })
    ] })
  ] }) });
}
function Index() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(OpeningScene, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectedWork, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ExpertisesScene, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ProcessScene, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(StudioScene, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(TestimonialsScene, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ContactScene, { from: "nuit" })
  ] });
}
export {
  Index as component
};
