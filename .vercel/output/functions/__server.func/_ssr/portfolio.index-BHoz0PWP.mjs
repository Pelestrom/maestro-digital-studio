import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { R as Route$1, a as categoryOf, i as CATEGORIES, b as categoryMeta, S as SceneLabel, C as CategoryIcon, j as contextOf, e as ProjectImage, k as cleanTitle, A as ARCHIVE_CONTEXT_KEY, l as archiveReturn, o as readArchiveContext } from "./router-732psu8j.mjs";
import { T as Tilt } from "./Tilt-BEaRV5e-.mjs";
import { u as useProjects } from "./use-projects-ChrRNuOx.mjs";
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
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
import "../_libs/gsap.mjs";
import "../_libs/clsx.mjs";
import "../_libs/tailwind-merge.mjs";
import "./contact-info-Dx9-bdZ9.mjs";
import "../_libs/lucide-react.mjs";
import "./queries-DZhlCR6s.mjs";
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
function Archive() {
  const {
    categorie
  } = Route$1.useSearch();
  const {
    status,
    projects,
    counts,
    total,
    refetch
  } = useProjects();
  const list = reactExports.useMemo(() => categorie ? projects.filter((p) => categoryOf(p) === categorie) : projects, [projects, categorie]);
  const available = CATEGORIES.filter((c) => (counts[c.slug] ?? 0) > 0);
  const current = categorie ? categoryMeta(categorie) : void 0;
  const remember = (slug) => {
    try {
      sessionStorage.setItem(ARCHIVE_CONTEXT_KEY, JSON.stringify({
        categorie: categorie ?? null,
        slug,
        y: Math.round(window.scrollY)
      }));
    } catch {
    }
  };
  const filters = reactExports.useRef(null);
  reactExports.useEffect(() => {
    const nav = filters.current;
    const on = nav?.querySelector("[aria-pressed='true']");
    if (!nav || !on || nav.scrollWidth <= nav.clientWidth) return;
    nav.scrollLeft = Math.max(0, on.offsetLeft - nav.clientWidth / 2 + on.offsetWidth / 2);
  }, [categorie, status]);
  reactExports.useLayoutEffect(() => {
    if (status !== "ready" || !archiveReturn.pending) return;
    archiveReturn.pending = false;
    const ctx = readArchiveContext();
    if (!ctx || (ctx.categorie ?? void 0) !== categorie || typeof ctx.y !== "number") return;
    const y = ctx.y;
    const apply = () => window.__lenis ? window.__lenis.scrollTo(y, {
      immediate: true,
      force: true
    }) : window.scrollTo(0, y);
    apply();
    const id = requestAnimationFrame(() => requestAnimationFrame(apply));
    return () => cancelAnimationFrame(id);
  }, [status, categorie]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-surface": "papier", className: "min-h-screen bg-[var(--ms-papier)] pt-[calc(var(--header-h)+4rem)] pb-28", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-x", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid-12 gap-y-6 items-end", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-12 lg:col-span-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SceneLabel, { className: "text-[var(--ms-royal)]", children: "Archive" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "t-mega mt-5", children: "Projets" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "col-span-12 lg:col-span-4 text-[var(--ms-ardoise)]", "aria-live": "polite", children: [
        status === "ready" && (current ? `${list.length} réalisation${list.length > 1 ? "s" : ""} en ${current.label.toLowerCase()}, sur ${total} au total.` : `${total} réalisations, classées par livrable. Projets personnels, collaborations et projets clients sont indiqués sur chaque fiche.`),
        status === "loading" && "Chargement des réalisations…"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { ref: filters, "aria-label": "Filtrer par livrable", className: "relative mt-10 -mx-[var(--gutter)] overflow-x-auto px-[var(--gutter)] pb-2", "data-lenis-prevent-touch": true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "m-0 flex list-none gap-2 p-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/portfolio", search: {}, replace: true, resetScroll: false, className: "chip", "aria-pressed": !categorie, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CategoryIcon, { slug: "tout" }),
        "Tout ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "chip-count", children: status === "ready" ? total : "" })
      ] }) }),
      (status === "ready" ? available : CATEGORIES).map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/portfolio", search: {
        categorie: c.slug
      }, replace: true, resetScroll: false, className: "chip whitespace-nowrap", "aria-pressed": categorie === c.slug, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CategoryIcon, { slug: c.slug }),
        c.label,
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "chip-count", children: status === "ready" ? counts[c.slug] : "" })
      ] }) }, c.slug))
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-10", children: [
      status === "loading" && /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "archive-grid m-0 list-none p-0", "aria-hidden": true, children: Array.from({
        length: 9
      }, (_, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "archive-item", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "skeleton", style: {
          aspectRatio: i % 3 === 0 ? "1" : "4 / 5"
        } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "skeleton mt-3 h-4 w-2/3" })
      ] }, i)) }),
      status === "error" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-xl border-t-[3px] border-[var(--ms-nuit)] pt-8", role: "alert", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "t-h3", children: "L'archive n'a pas pu être chargée." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-[var(--ms-ardoise)]", children: "Vérifiez votre connexion, puis réessayez." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn mt-6", onClick: () => refetch(), children: "Réessayer" })
      ] }),
      status === "empty" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-xl border-t-[3px] border-[var(--ms-nuit)] pt-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "t-h3", children: "L'archive est en cours de constitution." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-[var(--ms-ardoise)]", children: "Les premières réalisations seront publiées ici." })
      ] }),
      status === "ready" && list.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-xl border-t-[3px] border-[var(--ms-nuit)] pt-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "t-h3", children: "Aucune réalisation dans cette catégorie." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/portfolio", search: {}, className: "btn mt-6", children: "Voir tous les projets" })
      ] }),
      status === "ready" && list.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "archive-grid m-0 list-none p-0", children: list.map((p) => {
        const cat = categoryMeta(categoryOf(p));
        const ctx = contextOf(p);
        return /* @__PURE__ */ jsxRuntimeExports.jsx("li", { className: "archive-item", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/portfolio/$slug", params: {
          slug: String(p.slug)
        }, onClick: () => remember(String(p.slug)), className: "group block", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Tilt, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-hidden bg-white ring-1 ring-[var(--ms-trait)]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ProjectImage, { project: p, sizes: "(min-width: 1280px) 22vw, (min-width: 768px) 30vw, 50vw", className: "h-auto w-full" }) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 flex items-start justify-between gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "m-0 font-sans text-[0.975rem] font-semibold normal-case leading-snug tracking-normal", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "story-link", children: cleanTitle(p.title) }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "shrink-0 text-sm tabular-nums text-[var(--ms-ardoise)]", children: p.year ? String(p.year) : "" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-1 text-sm text-[var(--ms-ardoise)]", children: [
            cat.short,
            ctx ? ` · ${ctx.kind === "client" && ctx.structure ? ctx.structure : ctx.label}` : ""
          ] })
        ] }) }, String(p.id));
      }) })
    ] })
  ] }) });
}
export {
  Archive as component
};
