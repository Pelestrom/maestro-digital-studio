import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { v as Route, a as categoryOf, b as categoryMeta, k as cleanTitle, F as FicheSkeleton, j as contextOf, w as prettyClient, x as relatedTo, m as mediaOf, e as ProjectImage, N as NotchMark, C as CategoryIcon, S as SceneLabel, h as ToolList, y as cleanDescription, o as readArchiveContext, z as isCategory, q as onIntroDone, P as Pixels, s as ficheOrigin, l as archiveReturn } from "./router-732psu8j.mjs";
import { L as Link, u as useRouter } from "../_libs/tanstack__react-router.mjs";
import { u as useQuery } from "../_libs/tanstack__react-query.mjs";
import { D as Dialog, a as DialogPortal, b as DialogOverlay, c as DialogContent, d as DialogTitle, f as DialogClose } from "../_libs/radix-ui__react-dialog.mjs";
import { T as Tilt } from "./Tilt-BEaRV5e-.mjs";
import { g as gsapWithCSS } from "../_libs/gsap.mjs";
import { b as projectBySlugQuery } from "./queries-DZhlCR6s.mjs";
import { u as useProjects } from "./use-projects-ChrRNuOx.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/clsx.mjs";
import "../_libs/tailwind-merge.mjs";
import "./contact-info-Dx9-bdZ9.mjs";
import "../_libs/lucide-react.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/isbot.mjs";
import "../_libs/radix-ui__primitive.mjs";
import "../_libs/radix-ui__react-compose-refs.mjs";
import "../_libs/radix-ui__react-context.mjs";
import "../_libs/radix-ui__react-id.mjs";
import "../_libs/@radix-ui/react-use-layout-effect+[...].mjs";
import "../_libs/@radix-ui/react-use-controllable-state+[...].mjs";
import "../_libs/@radix-ui/react-dismissable-layer+[...].mjs";
import "../_libs/radix-ui__react-primitive.mjs";
import "../_libs/radix-ui__react-slot.mjs";
import "../_libs/@radix-ui/react-use-callback-ref+[...].mjs";
import "../_libs/@radix-ui/react-use-escape-keydown+[...].mjs";
import "../_libs/radix-ui__react-focus-scope.mjs";
import "../_libs/radix-ui__react-portal.mjs";
import "../_libs/radix-ui__react-presence.mjs";
import "../_libs/radix-ui__react-focus-guards.mjs";
import "../_libs/react-remove-scroll.mjs";
import "tslib";
import "../_libs/react-remove-scroll-bar.mjs";
import "../_libs/react-style-singleton.mjs";
import "../_libs/get-nonce.mjs";
import "../_libs/use-sidecar.mjs";
import "../_libs/use-callback-ref.mjs";
import "../_libs/aria-hidden.mjs";
import "./client-CnZ5ZYEz.mjs";
import "../_libs/supabase__supabase-js.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "../_libs/supabase__functions-js.mjs";
const MOTION = "(prefers-reduced-motion: no-preference)";
const useIsoLayoutEffect = typeof window === "undefined" ? reactExports.useEffect : reactExports.useLayoutEffect;
const insetOf = (o) => `inset(${o.top}px ${Math.max(0, window.innerWidth - o.left - o.width)}px ${Math.max(0, window.innerHeight - o.top - o.height)}px ${o.left}px)`;
const FULL = "inset(0px 0px 0px 0px)";
function useFicheReveal(slug, info, article) {
  const curtain = reactExports.useRef(null);
  const covered = reactExports.useRef(null);
  const ready = info !== null;
  const pick = () => typeof window !== "undefined" && matchMedia(MOTION).matches ? ficheOrigin(slug) : null;
  const [state, setState] = reactExports.useState(() => ({ slug, origin: pick() }));
  if (state.slug !== slug) setState({ slug, origin: pick() });
  const origin = state.slug === slug ? state.origin : null;
  const originRef = reactExports.useRef(origin);
  originRef.current = origin;
  const lifted = () => {
    setState((s) => ({ ...s, origin: null }));
    requestAnimationFrame(() => window.dispatchEvent(new Event("ms:surface")));
  };
  useIsoLayoutEffect(() => {
    const el = curtain.current;
    if (!origin || !el) return;
    const tw = gsapWithCSS.fromTo(el, { clipPath: insetOf(origin) }, { clipPath: FULL, duration: 0.7, ease: "expo.inOut" });
    covered.current = new Promise((resolve) => tw.eventCallback("onComplete", () => resolve()));
    return () => {
      tw.kill();
    };
  }, [origin]);
  useIsoLayoutEffect(() => {
    const root = article.current;
    if (!ready || !root || !matchMedia(MOTION).matches) return;
    const q = gsapWithCSS.utils.selector(root);
    const items = q("[data-rv]");
    const frame = q("[data-rv-frame]");
    const rule = q("[data-rv-rule]");
    gsapWithCSS.set([...items, ...frame], { opacity: 0 });
    gsapWithCSS.set(rule, { scaleX: 0, transformOrigin: "0% 50%" });
    let tl = null;
    let cancelled = false;
    const arrive = (t, at) => {
      t.fromTo(
        frame,
        { opacity: 0, y: 70, scale: 0.92, rotateX: 8, transformPerspective: 1200, transformOrigin: "50% 100%" },
        { opacity: 1, y: 0, scale: 1, rotateX: 0, duration: 1.1, ease: "expo.out", clearProps: "transform" },
        at
      ).fromTo(items, { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.06, ease: "expo.out", clearProps: "transform" }, typeof at === "number" ? at + 0.15 : `${at}+=0.15`).to(rule, { scaleX: 1, duration: 0.9, ease: "expo.inOut", clearProps: "transform" }, typeof at === "number" ? at + 0.25 : `${at}+=0.25`);
    };
    const run = async () => {
      const el = curtain.current;
      if (originRef.current && el && covered.current) {
        await covered.current;
        if (cancelled) return;
        const c = gsapWithCSS.utils.selector(el);
        tl = gsapWithCSS.timeline();
        tl.fromTo(c("[data-cl]"), { yPercent: 110 }, { yPercent: 0, duration: 0.7, stagger: 0.08, ease: "expo.out" }).fromTo(c("[data-cp] i"), { scale: 0 }, { scale: 1, duration: 0.5, stagger: 0.06, ease: "back.out(2)" }, 0.1).addLabel("lift", 0.7).to(c("[data-cl]"), { yPercent: -110, duration: 0.5, stagger: 0.04, ease: "power3.in" }, "lift").to(el, { clipPath: "inset(0px 0px 100% 0px)", duration: 0.85, ease: "expo.inOut" }, "lift+=0.15").add(lifted, "lift+=1");
        arrive(tl, "lift+=0.45");
      } else {
        tl = gsapWithCSS.timeline();
        arrive(tl, 0.05);
      }
    };
    const stop = onIntroDone(() => void run());
    return () => {
      cancelled = true;
      stop();
      tl?.kill();
      gsapWithCSS.set([...items, ...frame, ...rule], { clearProps: "opacity,transform" });
    };
  }, [ready, slug]);
  const node = origin ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      ref: curtain,
      "data-surface": "royal",
      "aria-hidden": true,
      className: "fiche-curtain fixed inset-0 z-[150] flex items-end bg-[var(--ms-royal)] text-white",
      style: { clipPath: insetOf(origin) },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container-x w-full pb-[12vh]", children: info && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { "data-cl": true, className: "eyebrow flex items-center gap-2.5 text-white/80", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CategoryIcon, { slug: info.category }),
            info.label
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-5 overflow-hidden pb-[0.08em]", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { "data-cl": true, className: "t-mega m-0 max-w-[16ch]", style: { fontSize: "clamp(2.6rem, 7.5vw, 7rem)" }, children: info.title }) })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-cp": true, className: "absolute right-[var(--gutter)] top-[calc(var(--header-h)+1.5rem)]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pixels, { size: 18 }) })
      ]
    }
  ) : null;
  return node;
}
function NotFound() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-surface": "papier", className: "flex min-h-screen items-center bg-[var(--ms-papier)] px-[var(--gutter)] pt-24", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "eyebrow text-[var(--ms-royal)]", children: "Projet introuvable" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "t-h2 mt-4", children: "Cette réalisation n'est plus publiée" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/portfolio", className: "btn mt-8", children: "Voir tous les projets" })
  ] }) });
}
function useBackTarget(slug) {
  const router = useRouter();
  const [ctx, setCtx] = reactExports.useState(null);
  reactExports.useEffect(() => {
    const v = readArchiveContext();
    setCtx(v ? {
      ...isCategory(v.categorie) ? {
        categorie: v.categorie
      } : {},
      direct: v.slug === slug
    } : null);
    if (v?.slug !== slug) return;
    const onPop = () => {
      archiveReturn.pending = true;
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [slug]);
  const back = (e) => {
    if (ctx?.direct && window.history.length > 1) {
      e.preventDefault();
      archiveReturn.pending = true;
      router.history.back();
    }
  };
  return {
    search: ctx?.categorie ? {
      categorie: ctx.categorie
    } : {},
    back,
    fromArchive: ctx !== null
  };
}
function ProjectPage() {
  const {
    slug
  } = Route.useParams();
  const {
    projects,
    status
  } = useProjects();
  const fromList = reactExports.useMemo(() => projects.find((p) => p.slug === slug), [projects, slug]);
  const single = useQuery({
    ...projectBySlugQuery(slug),
    enabled: !fromList && status !== "loading"
  });
  const project = fromList ?? single.data;
  const {
    search,
    back,
    fromArchive
  } = useBackTarget(slug);
  const [zoom, setZoom] = reactExports.useState(false);
  const zoomBtn = reactExports.useRef(null);
  const article = reactExports.useRef(null);
  const info = reactExports.useMemo(() => {
    if (!project) return null;
    const c = categoryOf(project);
    return {
      title: cleanTitle(project.title),
      category: c,
      label: categoryMeta(c).label
    };
  }, [project]);
  const curtain = useFicheReveal(slug, info, article);
  reactExports.useEffect(() => {
    if (project?.title) document.title = `${cleanTitle(project.title)} — Maestro Studio`;
  }, [project?.title]);
  if (!project) {
    const loading = status === "loading" || single.isLoading || status === "ready" && !fromList && single.isPending;
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      curtain,
      loading ? /* @__PURE__ */ jsxRuntimeExports.jsx(FicheSkeleton, {}) : /* @__PURE__ */ jsxRuntimeExports.jsx(NotFound, {})
    ] });
  }
  const cat = categoryMeta(categoryOf(project));
  const ctx = contextOf(project);
  const client = ctx?.kind === "personnel" ? void 0 : prettyClient(project.client);
  const tags = Array.isArray(project.tags) ? project.tags.filter(Boolean) : [];
  const tools = Array.isArray(project.tools) ? project.tools.filter(Boolean) : [];
  const gallery = Array.isArray(project.gallery_images) ? project.gallery_images.filter(Boolean) : [];
  const related = relatedTo(project, projects, 3);
  const media = mediaOf(project);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("article", { ref: article, "data-surface": "papier", className: "bg-[var(--ms-papier)] pt-[calc(var(--header-h)+2.5rem)]", children: [
    curtain,
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-x", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { "data-rv": true, to: "/portfolio", search, onClick: back, activeOptions: {
        exact: true,
        includeSearch: false
      }, className: "inline-flex min-h-11 items-center gap-2 font-medium story-link", children: [
        "← ",
        fromArchive && "categorie" in search && search.categorie ? `Retour : ${categoryMeta(search.categorie).label}` : "Tous les projets"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 grid-12 gap-y-10 pb-20 lg:pb-28", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-12 lg:col-span-7 lg:pr-12", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-rv-frame": true, className: "relative", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { ref: zoomBtn, type: "button", onClick: () => setZoom(true), className: "zoomable ms-notch block w-full bg-white p-[5%] ring-1 ring-[var(--ms-trait)]", style: {
              ["--notch"]: "30px"
            }, "aria-label": `Agrandir le visuel : ${cleanTitle(project.title)}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(ProjectImage, { project, priority: true, sizes: "(min-width: 1024px) 55vw, 92vw", className: "mx-auto h-auto max-h-[80vh] w-auto max-w-full" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(NotchMark, { n: 30 })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { "data-rv": true, className: "mt-3 text-sm text-[var(--ms-ardoise)]", children: "Cliquer sur le visuel pour l'agrandir." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "col-span-12 lg:col-span-5 lg:col-start-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:sticky lg:top-[calc(var(--header-h)+2rem)]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-rv": true, className: "flex items-center gap-3 text-[var(--ms-royal)]", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CategoryIcon, { slug: categoryOf(project) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SceneLabel, { children: cat.label })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { "data-rv": true, className: "t-h2 mt-5", style: {
            fontSize: "clamp(2.25rem, 4.2vw, 4rem)"
          }, children: cleanTitle(project.title) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-rv-rule": true, "aria-hidden": true, className: "mt-8 h-[3px] bg-[var(--ms-nuit)]" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("dl", { "data-rv": true, className: "grid grid-cols-2 gap-x-6 gap-y-5 border-b-[3px] border-[var(--ms-nuit)] py-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Meta, { label: "Domaine", value: cat.label }),
            ctx && /* @__PURE__ */ jsxRuntimeExports.jsx(Meta, { label: "Contexte", value: ctx.label }),
            client && /* @__PURE__ */ jsxRuntimeExports.jsx(Meta, { label: ctx?.kind === "client" ? "Client" : "Structure", value: client }),
            project.year && /* @__PURE__ */ jsxRuntimeExports.jsx(Meta, { label: "Année", value: String(project.year) }),
            tags.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Meta, { label: "Rôle", value: tags.join(", ") }),
            tools.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { className: "eyebrow text-[var(--ms-ardoise)]", children: "Outils" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("dd", { className: "m-0 mt-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ToolList, { names: tools }) })
            ] })
          ] }),
          cleanDescription(project.description) && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-rv": true, className: "mt-8", "aria-labelledby": "fiche-contexte", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { id: "fiche-contexte", className: "eyebrow text-[var(--ms-ardoise)]", children: "Contexte et demande" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 t-lead", children: cleanDescription(project.description) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-rv": true, className: "mt-10 flex flex-wrap gap-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/contact", className: "btn", children: [
            "Un projet similaire ? ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "btn-arrow", "aria-hidden": true, children: "→" })
          ] }) })
        ] }) })
      ] }),
      gallery.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "pb-24", "aria-labelledby": "fiche-declinaisons", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { id: "fiche-declinaisons", className: "t-h3", children: "Déclinaisons" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "mt-8 grid list-none gap-6 p-0 md:grid-cols-2", children: gallery.map((url, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: url, alt: `${cleanTitle(project.title)} — déclinaison ${i + 1}`, loading: "lazy", className: "h-auto w-full bg-white" }) }, url)) })
      ] })
    ] }),
    related.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("section", { "data-surface": "blanc", className: "bg-white py-20 lg:py-28", "aria-labelledby": "fiche-lies", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-x", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { id: "fiche-lies", className: "t-h3", children: categoryOf(project) === "identite" ? "Autres identités visuelles" : "Projets liés" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "mt-10 grid list-none gap-6 p-0 sm:grid-cols-3", children: related.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/portfolio/$slug", params: {
        slug: String(p.slug)
      }, className: "group block", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Tilt, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative aspect-[4/5] bg-[var(--ms-papier)]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ProjectImage, { project: p, sizes: "(min-width: 640px) 30vw, 90vw", className: "absolute inset-[6%] h-[88%] w-[88%]" }) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 font-semibold", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "story-link", children: cleanTitle(p.title) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-[var(--ms-ardoise)]", children: categoryMeta(categoryOf(p)).short })
      ] }) }, String(p.id))) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: zoom, onOpenChange: setZoom, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogPortal, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(DialogOverlay, { className: "fixed inset-0 z-[80] bg-[rgba(10,11,20,0.94)]" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "fixed inset-0 z-[90] flex flex-col text-white outline-none", "aria-describedby": void 0, onCloseAutoFocus: (e) => {
        e.preventDefault();
        zoomBtn.current?.focus({
          preventScroll: true
        });
      }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-4 px-[var(--gutter)] py-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "m-0 font-sans text-base font-semibold normal-case tracking-normal", children: cleanTitle(project.title) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DialogClose, { className: "btn btn-light btn-sm", children: "Fermer" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-0 flex-1 items-center justify-center overflow-auto px-[var(--gutter)] pb-6", "data-lenis-prevent": true, children: media && /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: media.original ?? media.src, alt: cleanTitle(project.title), className: "max-h-full max-w-full object-contain" }) })
      ] })
    ] }) })
  ] });
}
function Meta({
  label,
  value
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { className: "eyebrow text-[var(--ms-ardoise)]", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("dd", { className: "m-0 mt-1.5 font-medium", children: value })
  ] });
}
export {
  ProjectPage as component
};
