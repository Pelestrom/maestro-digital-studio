import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { u as useQuery } from "../_libs/tanstack__react-query.mjs";
import { u as useScene, N as NotchMark, S as SceneLabel, h as ToolList, e as ProjectImage, c as cn, f as coverTransitionName, p as prefersReducedMotion, n as notchedRect } from "./router-732psu8j.mjs";
import { t as toolsQuery } from "./queries-DZhlCR6s.mjs";
import { u as useProjects } from "./use-projects-ChrRNuOx.mjs";
import { g as gsapWithCSS, S as ScrollTrigger } from "../_libs/gsap.mjs";
const portrait720 = "/assets/portrait-fondateur-720-3WB2Wk0_.webp";
const portrait1086 = "/assets/portrait-fondateur-1086-C-tyT4ZW.webp";
const TOOLS_FALLBACK = ["Adobe Photoshop", "Canva Pro", "DALL·E"];
function StudioScene({
  withLink = true,
  headingLevel = 2,
  from = "blanc"
}) {
  const root = reactExports.useRef(null);
  const { status, total, counts } = useProjects();
  const tools = useQuery({ ...toolsQuery(), staleTime: 10 * 6e4 });
  const toolNames = (tools.data ?? []).map((t) => String(t.name));
  const H = headingLevel === 1 ? "h1" : "h2";
  useScene(root, ({ desktop, mobile }, el) => {
    if (!desktop && !mobile) return;
    const q = gsapWithCSS.utils.selector(el);
    gsapWithCSS.fromTo(
      q("[data-studio-bg]"),
      { clipPath: desktop ? "inset(0% 6% 0% 6%)" : "inset(0% 5% 0% 5%)" },
      {
        clipPath: "inset(0% 0% 0% 0%)",
        ease: "none",
        scrollTrigger: { trigger: el, start: "top bottom", end: desktop ? "top 20%" : "top 30%", scrub: 0.5 }
      }
    );
    gsapWithCSS.fromTo(
      q("[data-studio-word]"),
      { xPercent: 6 },
      { xPercent: -22, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.8 } }
    );
    const img = q("[data-portrait] img");
    const wipe = q("[data-wipe]");
    gsapWithCSS.set(img, { opacity: 0 });
    const tl = gsapWithCSS.timeline({ paused: true, defaults: { ease: "expo.out" } });
    tl.fromTo(wipe, { scaleX: 0, transformOrigin: "0% 50%" }, { scaleX: 1, duration: 0.55, ease: "expo.inOut" }, 0).set(img, { opacity: 1 }, 0.55).set(wipe, { transformOrigin: "100% 50%" }, 0.55).to(wipe, { scaleX: 0, duration: 0.7, ease: "expo.inOut" }, 0.55).fromTo(img, { scale: 1.2 }, { scale: 1, duration: 1.6 }, 0.55).from(q("[data-notch-mark] i"), { scale: 0, duration: 0.6, stagger: 0.07, ease: "back.out(2.4)" }, 1.05).from(q("[data-studio-label]"), { opacity: 0, x: -24, duration: 0.6 }, 0.1).from(q("[data-word]"), { yPercent: 110, duration: 0.95, stagger: 0.08 }, 0.2).from(q("[data-role]"), { opacity: 0, y: 14, duration: 0.6 }, 0.5).from(q("[data-bio]"), { opacity: 0, y: 20, duration: 0.7 }, 0.6).from(q("[data-rule]"), { scaleX: 0, transformOrigin: "0% 50%", duration: 0.9, stagger: 0.08, ease: "expo.inOut" }, 0.7).from(q("[data-fact-in]"), { opacity: 0, y: 18, duration: 0.6, stagger: 0.08 }, 0.85).from(q("[data-tools] > *"), { opacity: 0, y: 10, duration: 0.5, stagger: 0.06, ease: "back.out(2)" }, 1.15).from(q("[data-cta]"), { opacity: 0, y: 14, duration: 0.6 }, 1.3);
    const play = () => tl.play();
    ScrollTrigger.create({
      trigger: el,
      start: mobile ? "top 72%" : "top 62%",
      end: "bottom top",
      onEnter: play,
      onEnterBack: play,
      onLeave: play
    });
    const onFocus = () => tl.progress(1);
    el.addEventListener("focusin", onFocus);
    return () => el.removeEventListener("focusin", onFocus);
  });
  const identities = counts["identite"];
  const row = "relative grid grid-cols-[6.5rem_1fr] gap-4 sm:grid-cols-[minmax(0,9rem)_1fr] sm:gap-6 py-5";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "section",
    {
      ref: root,
      "data-surface": "nuit",
      className: "relative isolate overflow-hidden py-24 text-white lg:py-36",
      style: { background: from === "papier" ? "var(--ms-papier)" : "#fff" },
      "aria-labelledby": "studio-title",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-studio-bg": true, "aria-hidden": true, className: "absolute inset-0 -z-10 bg-[var(--ms-nuit)]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            "data-studio-word": true,
            className: "studio-word pointer-events-none absolute left-0 top-[6%] select-none whitespace-nowrap font-display uppercase leading-none",
            children: "Studio · Studio"
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-x grid-12 gap-y-14 items-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "col-span-12 sm:col-span-8 lg:col-span-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-portrait": true, className: "ms-notch relative overflow-hidden bg-[var(--ms-nuit-2)]", style: { ["--notch"]: "34px" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: portrait1086,
                  srcSet: `${portrait720} 720w, ${portrait1086} 1086w`,
                  sizes: "(min-width: 1024px) 36vw, 80vw",
                  width: 1086,
                  height: 1357,
                  loading: "lazy",
                  decoding: "async",
                  alt: "Portrait de Pélé Ouattara : béret noir de peintre, lunettes, gilet à losanges bleu nuit et bleu ciel, cravate bleue rayée",
                  className: "block aspect-[4/5] h-auto w-full object-cover"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-wipe": true, "aria-hidden": true, className: "absolute inset-0 origin-left scale-x-0 bg-[var(--ms-royal)]" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-notch-mark": true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(NotchMark, { n: 34 }) })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-12 lg:col-span-6 lg:col-start-7", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-studio-label": true, className: "block", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SceneLabel, { className: "text-[var(--ms-cyan)]", children: "Le studio" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(H, { id: "studio-title", className: "t-h2 mt-5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "word-mask", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-word": true, className: "inline-block", children: "Pélé" }) }),
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "word-mask", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-word": true, className: "inline-block", children: "Ouattara" }) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { "data-role": true, className: "eyebrow mt-4 text-white/80", children: "Fondateur et directeur artistique" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { "data-bio": true, className: "mt-6 max-w-[36rem] text-white/85", children: "Pélé Ouattara conçoit des visuels depuis 2024 sous le nom Le Maestro du Digital : affiches d'événements, campagnes pour les réseaux sociaux, logos. Maestro Studio, en préparation, réunit cette pratique dans un studio pour accompagner marques, associations et événements, de la première question jusqu'aux fichiers livrés." })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("dl", { className: "relative mt-10 grid gap-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-rule": true, "aria-hidden": true, className: "absolute inset-x-0 top-0 h-px bg-white/20" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: row, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { "data-fact-in": true, className: "t-h3 text-[var(--ms-jaune)] tabular-nums", children: status === "ready" ? /* @__PURE__ */ jsxRuntimeExports.jsx(CountUp, { value: total }) : status === "loading" ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "skeleton inline-block h-8 w-14 align-middle" }) : "—" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("dd", { "data-fact-in": true, className: "m-0 self-center text-white/85", children: status === "error" ? "Réalisations publiées : l'archive n'a pas pu être chargée." : `réalisations publiées dans l'archive${status === "ready" && identities ? `, dont ${identities} identités visuelles` : ""}.` }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-rule": true, "aria-hidden": true, className: "absolute inset-x-0 bottom-0 h-px bg-white/20" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: row, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { "data-fact-in": true, className: "eyebrow self-center text-white/60", children: "En équipe" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("dd", { "data-fact-in": true, className: "m-0 text-white/85", children: "Designer au sein d'ElectroCenter : campagnes de la boutique en ligne ECMarket et publications de la marque." }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-rule": true, "aria-hidden": true, className: "absolute inset-x-0 bottom-0 h-px bg-white/20" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: row, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { "data-fact-in": true, className: "eyebrow self-center text-white/60", children: "Associatif" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("dd", { "data-fact-in": true, className: "m-0 text-white/85", children: "Logos et affiches pour les clubs Informatique et Robotique de l'INP-HB." }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-rule": true, "aria-hidden": true, className: "absolute inset-x-0 bottom-0 h-px bg-white/20" })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-tools": true, className: "mt-6 flex flex-wrap items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-white/60", children: "Outils" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(ToolList, { names: toolNames.length ? toolNames : TOOLS_FALLBACK, tone: "dark" })
            ] }),
            withLink && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-cta": true, className: "mt-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/about", className: "btn btn-light", children: [
              "Découvrir le studio ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "btn-arrow", "aria-hidden": true, children: "→" })
            ] }) })
          ] })
        ] })
      ]
    }
  );
}
function CountUp({ value }) {
  const ref = reactExports.useRef(null);
  const [shown, setShown] = reactExports.useState(value);
  reactExports.useEffect(() => {
    const el = ref.current;
    if (!el || value < 2 || prefersReducedMotion()) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.85) return;
    const o = { v: 0 };
    let tween;
    setShown(0);
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        tween = gsapWithCSS.to(o, {
          v: value,
          duration: 1.4,
          delay: 0.6,
          ease: "power3.out",
          onUpdate: () => setShown(Math.round(o.v))
        });
      },
      { rootMargin: "0px 0px -25% 0px" }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      tween?.kill();
      setShown(value);
    };
  }, [value]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { ref, children: shown });
}
const CAMPAIGN = {
  id: "ecmarket",
  number: "01",
  kicker: "Campagne",
  title: "ECMarket, du teaser à l'offre",
  facts: ["ElectroCenter", "2026", "Au sein de l'équipe"],
  text: "Lancement de la boutique électronique en ligne d'ElectroCenter : enquête avant l'ouverture, teaser, visuel de lancement, remerciements et offre de goodies, dans un même univers bleu tech.",
  lead: "teaser-lancement-ecmarket-bientot-disponible",
  pieces: [
    { slug: "affiche-enquete-ecmarket", caption: "Enquête" },
    { slug: "teaser-lancement-ecmarket-bientot-disponible", caption: "Teaser" },
    { slug: "visuel-publicitaire-lancement-ecmarket", caption: "Lancement" },
    { slug: "post-engagement-ecmarket-merci-pour-vos-avis", caption: "Remerciements" },
    { slug: "visuel-promotionnel-ecmarket-vous-gate", caption: "Offre" }
  ]
};
const CAMPAIGN_HERO_INDEX = 1;
const POSTER = {
  id: "inp-code",
  number: "02",
  kicker: "Affiche",
  title: "INP Code Competition",
  facts: ["Club Informatique INP-HB", "2026", "Collaboration associative"],
  text: "Annonce d'un quiz en direct du club INP{CODE} : univers gaming sombre, aperçu de l'interface du quiz, système de score et QR code de participation.",
  lead: "affiche-competition-inp-code-competition",
  pieces: [{ slug: "affiche-competition-inp-code-competition", caption: "Affiche" }]
};
const EVENT = {
  id: "full-white",
  number: "03",
  kicker: "Événement",
  title: "Full White Brunch Party",
  facts: ["2026", "Teaser et affiche officielle"],
  text: "Deux temps pour un même événement : un teaser à l'écriture manuscrite pour annoncer la date, puis l'affiche officielle avec sa typographie en volume, ses palmiers et son ambiance piscine.",
  lead: "affiche-officielle-full-white-brunch-party",
  pieces: [
    { slug: "coming-soon-full-white-brunch-party", caption: "Teaser — annonce" },
    { slug: "affiche-officielle-full-white-brunch-party", caption: "Affiche officielle" }
  ]
};
const IDENTITIES = {
  id: "identites",
  number: "04",
  kicker: "Identités visuelles",
  title: "Quatre marques, quatre signatures",
  facts: ["2026", "Logos"],
  text: "Une application de gestion financière, une marque technologique, une boutique de sport et un club informatique : chaque logo part de l'activité et de son public.",
  lead: "creation-de-logo-mondjai",
  pieces: [
    { slug: "creation-de-logo-mondjai", caption: "MonDjai" },
    { slug: "creation-de-logo-i-technora", caption: "i-Technora" },
    { slug: "creation-de-logo-athlete-store", caption: "Athlète Store" },
    { slug: "creation-de-logo-inp-code-club-informatique", caption: "INP{CODE}" }
  ]
};
const TEXTILE = {
  id: "collection-404",
  number: "05",
  kicker: "Textile",
  title: "Collection 404",
  facts: ["@pelestorm", "2026", "Projet personnel"],
  text: "Deux t-shirts noirs pour une marque personnelle à l'humour geek : un tampon « Not Found » et sa mascotte, puis un visage minimaliste et un 404 en pixel art.",
  lead: "mockup-t-shirt-collection-404-pixel-art",
  pieces: [
    { slug: "mockup-t-shirt-collection-404-not-found", caption: "404 Not Found" },
    { slug: "mockup-t-shirt-collection-404-pixel-art", caption: "404 Pixel Art" }
  ]
};
const CHAPTERS = [CAMPAIGN, POSTER, EVENT, IDENTITIES, TEXTILE];
const EXPERTISES = [
  {
    category: "identite",
    title: "Identité visuelle",
    deliverable: "Logo, déclinaisons, fichiers",
    receives: "Un logo construit à partir de votre activité, ses versions couleur et monochrome, et des fichiers prêts pour l'écran et l'impression.",
    preview: "creation-de-logo-inp-code-club-informatique",
    examples: ["creation-de-logo-i-technora", "logo-final-club-robotique-inp-hb", "creation-de-logo-athlete-store"]
  },
  {
    category: "affiches",
    title: "Affiches & événements",
    deliverable: "Affiche, teaser, formats",
    receives: "L'affiche principale de votre événement, un teaser pour l'annoncer et les formats nécessaires pour l'impression et les réseaux sociaux.",
    preview: "affiche-evenement-lancement-club-robotique-inp-hb",
    examples: ["affiche-session-01-apprendre-html-css-js", "conference-max-urbain", "affiche-seminaire-2026-ce-jesus-2e-edition"]
  },
  {
    category: "publicite",
    title: "Visuels promotionnels",
    deliverable: "Offre, lancement, produit",
    receives: "Des visuels qui présentent clairement une offre, un prix ou un lancement, avec les informations utiles pour commander : tarifs, contacts, QR code.",
    preview: "creperie-en-ligne-terre-promise",
    examples: ["visuel-publicitaire-lancement-ecmarket", "flyer-promotionnel-vente-de-maillots-can-2025", "teaser-produit-application-veritas"]
  },
  {
    category: "reseaux-sociaux",
    title: "Réseaux sociaux",
    deliverable: "Posts, carrousels, temps forts",
    receives: "Une série de publications cohérentes avec votre marque : temps forts, vœux, engagement et carrousels, aux formats de chaque plateforme.",
    preview: "post-engagement-bon-debut-de-semaine",
    examples: ["ramadan-kareem", "post-sensibilisation-novembre-bleu-ecmarket", "thumbnail-tiktok-simulation-d-attaque-par-ransomware"]
  },
  {
    category: "edition-textile",
    title: "Édition & textile",
    deliverable: "Couverture, t-shirt, impression",
    receives: "Des couvertures, t-shirts et supports imprimés, avec des fichiers préparés pour la fabrication.",
    preview: "couverture-de-livre-l-envers-de-la-partition",
    examples: ["couverture-de-livre-l-envers-de-la-partition", "mockup-t-shirt-collection-404-not-found", "mockup-t-shirt-collection-404-pixel-art"]
  }
];
function ExpertisesScene() {
  const root = reactExports.useRef(null);
  const [active, setActive] = reactExports.useState(0);
  const [open, setOpen] = reactExports.useState(null);
  const { row, has, counts, status } = useProjects();
  const uid = reactExports.useId();
  useScene(root, ({ desktop, mobile }, el) => {
    if (!desktop && !mobile) return;
    gsapWithCSS.from(el.querySelectorAll("[data-xp-line]"), {
      opacity: 0,
      y: 28,
      stagger: 0.07,
      duration: 0.7,
      scrollTrigger: { trigger: el.querySelector("[data-xp-list]"), start: "top 80%" }
    });
    gsapWithCSS.from(el.querySelectorAll("[data-xp-head] > *"), {
      opacity: 0,
      y: 28,
      stagger: 0.07,
      duration: 0.7,
      scrollTrigger: { trigger: el, start: "top 75%" }
    });
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { ref: root, id: "expertises", "data-surface": "papier", className: "bg-[var(--ms-papier)] py-24 lg:py-36", "aria-labelledby": "xp-title", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-x", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-xp-head": true, className: "grid-12 gap-y-6 items-end", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SceneLabel, { className: "col-span-12 text-[var(--ms-royal)]", children: "Expertises" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { id: "xp-title", className: "col-span-12 lg:col-span-7 t-h2", children: "Ce que le studio conçoit pour vous" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "col-span-12 lg:col-span-4 lg:col-start-9 text-[var(--ms-ardoise)]", children: "Cinq domaines, chacun illustré par des réalisations publiées. Sélectionnez une expertise pour voir ce que vous recevez." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-14 grid-12 gap-y-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden lg:block lg:col-span-5 lg:pr-12", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sticky top-[calc(var(--header-h)+2rem)]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative aspect-[4/5]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ms-notch absolute inset-0 overflow-hidden bg-white", style: { ["--notch"]: "30px" }, children: EXPERTISES.map((x, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              "aria-hidden": i !== active,
              className: "absolute inset-0 transition-[clip-path,transform]",
              style: {
                clipPath: i === active ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)",
                transform: i === active ? "none" : "translateY(-4%)",
                transitionDuration: "var(--d-swap)",
                transitionTimingFunction: "var(--e-out)",
                zIndex: i === active ? 2 : 1
              },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                ProjectImage,
                {
                  project: row(x.preview),
                  sizes: "36vw",
                  className: "absolute inset-[7%] h-[86%] w-[86%]",
                  alt: ""
                }
              )
            },
            x.category
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(NotchMark, { n: 30 })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-4 text-sm text-[var(--ms-ardoise)]", "aria-live": "polite", children: [
          "Aperçu : ",
          String(row(EXPERTISES[active].preview).title ?? EXPERTISES[active].title)
        ] })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("ol", { "data-xp-list": true, className: "col-span-12 lg:col-span-7 lg:col-start-6 m-0 list-none p-0 border-t-[3px] border-[var(--ms-nuit)]", children: EXPERTISES.map((x, i) => {
        const isActive = i === active;
        const isOpen = open === i;
        const panelId = `${uid}-xp-${i}`;
        const count = counts[x.category];
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { "data-xp-line": true, className: "border-b border-[var(--ms-trait)]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "m-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              "aria-expanded": isOpen,
              "aria-controls": panelId,
              onMouseEnter: () => setActive(i),
              onFocus: () => setActive(i),
              onClick: () => {
                setActive(i);
                setOpen(isOpen ? null : i);
              },
              className: cn(
                "group grid w-full grid-cols-[auto_1fr_auto] items-center gap-x-5 gap-y-1 px-3 py-6 text-left transition-colors sm:px-5 lg:py-7",
                isActive || isOpen ? "bg-[var(--ms-royal)] text-white" : "hover:bg-white"
              ),
              style: { transitionDuration: "var(--d-micro)" },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    "aria-hidden": true,
                    className: "block h-3 w-3 transition-colors",
                    style: { background: isActive || isOpen ? "var(--ms-jaune)" : "var(--ms-trait)" }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex flex-col gap-1 normal-case", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "t-h3", children: x.title }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: cn("font-sans text-sm font-normal tracking-normal", isActive || isOpen ? "text-white/85" : "text-[var(--ms-ardoise)]"), children: [
                    x.deliverable,
                    status === "ready" && count ? ` · ${count} réalisation${count > 1 ? "s" : ""}` : ""
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-sans text-sm font-semibold tracking-normal normal-case whitespace-nowrap", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: isOpen ? "Fermer" : "Détails" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      "aria-hidden": true,
                      className: "ml-2 inline-block transition-transform",
                      style: { transform: isOpen ? "rotate(45deg)" : "none", transitionDuration: "var(--d-micro)" },
                      children: "+"
                    }
                  )
                ] })
              ]
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { id: panelId, role: "region", "aria-label": x.title, hidden: !isOpen, className: "px-3 pb-8 pt-6 sm:px-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:hidden relative mb-6 aspect-[4/5] max-w-sm bg-white", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ProjectImage, { project: row(x.preview), sizes: "80vw", className: "absolute inset-[7%] h-[86%] w-[86%]", alt: "" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "eyebrow text-[var(--ms-royal)]", children: "Ce que vous recevez" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 max-w-[40rem] t-lead", children: x.receives }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "mt-6 grid grid-cols-3 gap-3 list-none p-0", children: x.examples.filter(has).map((slug) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/portfolio/$slug", params: { slug }, className: "group block", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative aspect-square bg-white ring-1 ring-[var(--ms-trait)]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                ProjectImage,
                {
                  project: row(slug),
                  sizes: "(min-width: 1024px) 14vw, 30vw",
                  className: "absolute inset-[6%] h-[88%] w-[88%]",
                  transitionName: coverTransitionName(slug)
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mt-2 block text-xs leading-snug text-[var(--ms-ardoise)] group-hover:text-[var(--ms-nuit)]", children: String(row(slug).title ?? "Voir le projet") })
            ] }) }, slug)) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/portfolio", search: { categorie: x.category }, className: "btn btn-sm mt-6", children: [
              "Voir tous les projets « ",
              x.title,
              " » ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "btn-arrow", "aria-hidden": true, children: "→" })
            ] })
          ] })
        ] }, x.category);
      }) })
    ] })
  ] }) });
}
const Tag = ({ children }) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute left-3 top-3 z-10 rounded-full bg-[var(--ms-nuit)] px-2.5 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.1em] text-white", children });
const STEPS = [
  {
    name: "Découverte",
    lead: "Comprendre le besoin, la marque et son public.",
    text: "Un premier échange pour cerner votre activité, les personnes à qui vous vous adressez, les supports attendus et vos échéances.",
    visual: () => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-full w-full bg-[var(--ms-papier)] p-[9%]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Tag, { children: "Illustration" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ms-notch relative flex h-full flex-col justify-center gap-4 bg-white p-[9%]", style: { ["--notch"]: "22px" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "eyebrow text-[var(--ms-royal)]", children: "Brief" }),
        ["Votre activité", "Votre public", "Les supports attendus", "Les échéances"].map((q) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 border-b border-[var(--ms-trait)] pb-3 text-[0.95rem]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("i", { "aria-hidden": true, className: "block h-2.5 w-2.5 bg-[var(--ms-jaune)]" }),
          q
        ] }, q))
      ] })
    ] })
  },
  {
    name: "Direction artistique",
    lead: "Définir l'intention, les références et les choix graphiques.",
    text: "Les choix de couleurs, de typographie et de composition sont posés et justifiés avant la production. Exemple : l'identité livrée au club INP{CODE}.",
    visual: (row) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex h-full w-full flex-col bg-white", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Tag, { children: [
        "Réalisation : INP",
        "{CODE}"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative flex-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        ProjectImage,
        {
          project: row("creation-de-logo-inp-code-club-informatique"),
          sizes: "30vw",
          className: "absolute inset-[10%] h-[80%] w-[80%]"
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2", "aria-label": "Teintes relevées sur le logo livré", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-20 items-end p-3 text-xs font-semibold text-white", style: { background: "#0a2a4a" }, children: "Bleu marine" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-20 items-end p-3 text-xs font-semibold text-white", style: { background: "#0a68e8" }, children: "Bleu" })
      ] })
    ] })
  },
  {
    name: "Création",
    lead: "Développer les supports et affiner les propositions.",
    text: "Les supports sont produits dans l'univers validé, puis ajustés avec vous. Exemple : trois pièces de la campagne ECMarket.",
    visual: (row) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-full w-full bg-[var(--ms-royal)]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Tag, { children: "Réalisation : ECMarket" }),
      [
        ["affiche-enquete-ecmarket", "-14%", "-6deg", 1],
        ["post-engagement-ecmarket-merci-pour-vos-avis", "14%", "6deg", 1],
        ["teaser-lancement-ecmarket-bientot-disponible", "0%", "0deg", 2]
      ].map(([slug, x, r, z]) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "absolute left-1/2 top-1/2 w-[52%] shadow-[0_24px_50px_-20px_rgba(0,0,0,0.6)]",
          style: { transform: `translate(-50%, -50%) translateX(${x}) rotate(${r})`, zIndex: z },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(ProjectImage, { project: row(slug), sizes: "20vw", className: "h-auto w-full", alt: "" })
        },
        slug
      ))
    ] })
  },
  {
    name: "Livraison",
    lead: "Préparer les fichiers et les déclinaisons convenues.",
    text: "Vous recevez les fichiers finaux nommés et rangés, dans les formats convenus pour l'écran et l'impression.",
    visual: () => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-full w-full bg-[var(--ms-nuit)] p-[9%] text-white", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Tag, { children: "Illustration" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-full flex-col justify-center gap-2.5", children: [
        ["logo-couleur", "SVG · PNG"],
        ["logo-monochrome", "SVG · PNG"],
        ["affiche-impression", "PDF"],
        ["post-reseaux-4x5", "PNG"],
        ["story-9x16", "PNG"]
      ].map(([n, f], i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-4 border border-white/15 px-4 py-3 text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("i", { "aria-hidden": true, className: "block h-2.5 w-2.5", style: { background: ["#ffc83d", "#3ee7ff", "#18a0ff", "#0d6ad8", "#ffffff"][i] } }),
          n
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white/70", children: f })
      ] }, n)) })
    ] })
  }
];
function ProcessScene() {
  const root = reactExports.useRef(null);
  const { row } = useProjects();
  useScene(root, ({ desktop, mobile }, el) => {
    const q = gsapWithCSS.utils.selector(el);
    if (mobile) {
      q("[data-step]").forEach((s) => {
        const sq = gsapWithCSS.utils.selector(s);
        gsapWithCSS.timeline({ scrollTrigger: { trigger: s, start: "top 80%", toggleActions: "play none none reverse" } }).from(sq("[data-p-num]"), { opacity: 0, yPercent: 60, duration: 0.6 }, 0).from(sq("[data-p-title]"), { opacity: 0, yPercent: 60, duration: 0.8 }, 0.06);
        const frame = sq("[data-p-visual] .ms-notch")[0];
        const w = () => frame.offsetWidth;
        const h = () => frame.offsetHeight;
        gsapWithCSS.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: frame, start: "top 92%", end: "top 40%", scrub: 0.5, invalidateOnRefresh: true }
        }).fromTo(
          frame,
          { clipPath: () => notchedRect(0, h(), w(), 0, 0), scale: 1.04 },
          { clipPath: () => notchedRect(0, 0, w(), h(), 28), scale: 1, ease: "power3.out" },
          0
        ).from(sq("[data-p-visual] .notch-mark > i"), { scale: 0, stagger: 0.04, duration: 0.25, ease: "back.out(2)" }, 0.75);
        gsapWithCSS.from(sq("[data-p-text] > *"), {
          opacity: 0,
          y: 28,
          stagger: 0.08,
          duration: 0.7,
          scrollTrigger: { trigger: sq("[data-p-text]")[0], start: "top 88%", toggleActions: "play none none reverse" }
        });
      });
      return;
    }
    if (!desktop) return;
    el.classList.add("is-pinned");
    const titles = q("[data-p-title]");
    const visuals = q("[data-p-visual]");
    const texts = q("[data-p-text]");
    const bars = q("[data-p-bar]");
    const nums = q("[data-p-num]");
    gsapWithCSS.set([...titles.slice(1), ...texts.slice(1), ...nums.slice(1)], { autoAlpha: 0, yPercent: 60 });
    gsapWithCSS.set(visuals.slice(1), { autoAlpha: 0, scale: 1.04, clipPath: "inset(100% 0% 0% 0%)" });
    gsapWithCSS.set(bars, { scaleX: 0, transformOrigin: "0 50%" });
    gsapWithCSS.set(bars[0], { scaleX: 1 });
    const tl = gsapWithCSS.timeline({
      defaults: { ease: "none" },
      scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.6 }
    });
    for (let i = 1; i < STEPS.length; i++) {
      const t = i - 0.5;
      tl.to([titles[i - 1], nums[i - 1]], { autoAlpha: 0, yPercent: -60, duration: 0.3, ease: "power2.in" }, t).to(visuals[i - 1], { autoAlpha: 0, scale: 0.96, duration: 0.35, ease: "power2.inOut" }, t).to(texts[i - 1], { autoAlpha: 0, yPercent: -30, duration: 0.25, ease: "power2.in" }, t).to([titles[i], nums[i]], { autoAlpha: 1, yPercent: 0, duration: 0.35, ease: "power3.out" }, t + 0.15).to(visuals[i], { autoAlpha: 1, scale: 1, clipPath: "inset(0% 0% 0% 0%)", duration: 0.4, ease: "power3.out" }, t + 0.1).to(texts[i], { autoAlpha: 1, yPercent: 0, duration: 0.35, ease: "power3.out" }, t + 0.22).to(bars[i], { scaleX: 1, duration: 0.4, ease: "power2.inOut" }, t + 0.1);
    }
    tl.to({}, { duration: 0.6 });
    return () => el.classList.remove("is-pinned");
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { ref: root, "data-surface": "blanc", className: "process bg-white", "aria-labelledby": "process-title", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "process-stage", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-x flex h-full flex-col py-24 lg:py-0 lg:pt-[calc(var(--header-h)+3vh)] lg:pb-[5vh]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SceneLabel, { className: "text-[var(--ms-royal)]", children: "Processus" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { id: "process-title", className: "t-h3 mt-4 lg:max-w-xl", children: "De la première question aux fichiers livrés" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("ol", { className: "process-bars hidden lg:grid", "aria-hidden": true, children: STEPS.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex flex-col gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "eyebrow text-[var(--ms-ardoise)]", children: [
          "0",
          i + 1,
          " ",
          s.name
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block h-[3px] bg-[var(--ms-trait)]", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-p-bar": true, className: "block h-full bg-[var(--ms-royal)]" }) })
      ] }, s.name)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("ol", { className: "process-steps mt-12 lg:mt-0 lg:flex-1", children: STEPS.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { "data-step": true, className: "process-step", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "process-col-title", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { "data-p-num": true, className: "eyebrow block text-[var(--ms-royal)]", children: [
          "Étape 0",
          i + 1,
          " / 04"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { "data-p-title": true, className: "t-h2 mt-3", children: s.name })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-p-visual": true, className: "process-col-visual", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-full w-full", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ms-notch absolute inset-0 overflow-hidden", style: { ["--notch"]: "28px" }, children: s.visual(row) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(NotchMark, { n: 28 })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-p-text": true, className: "process-col-text", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "t-lead font-semibold", children: s.lead }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: cn("mt-4 text-[var(--ms-ardoise)]"), children: s.text })
      ] })
    ] }, s.name)) })
  ] }) }) });
}
export {
  CAMPAIGN as C,
  ExpertisesScene as E,
  IDENTITIES as I,
  ProcessScene as P,
  StudioScene as S,
  TEXTILE as T,
  CAMPAIGN_HERO_INDEX as a,
  CHAPTERS as b,
  POSTER as c,
  EVENT as d
};
