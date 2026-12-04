import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { S as SceneLabel, P as Pixels } from "./router-732psu8j.mjs";
import { S as StudioScene, E as ExpertisesScene, P as ProcessScene } from "./ProcessScene-Cs3erq9m.mjs";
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
import "./use-projects-ChrRNuOx.mjs";
import "./createSsrRpc-BKlk6Tuq.mjs";
import "./server-mj7_r2Hk.mjs";
import "node:async_hooks";
import "../_libs/h3-v2.mjs";
import "../_libs/rou3.mjs";
import "../_libs/srvx.mjs";
import "../_libs/zod.mjs";
function AboutPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { "data-surface": "papier", className: "bg-[var(--ms-papier)] pt-[calc(var(--header-h)+5rem)] pb-20 lg:pb-28", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-x grid-12 gap-y-8 items-end", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-12 lg:col-span-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SceneLabel, { className: "intro-fade text-[var(--ms-royal)]", children: "Le studio" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "t-hero mt-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "line-mask", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "line-inner intro-line", style: {
            ["--i"]: 0
          }, children: "Un studio pour" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "line-mask", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "line-inner intro-line", style: {
            ["--i"]: 1
          }, children: [
            "donner une ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ms-block", children: "forme" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "line-mask", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "line-inner intro-line", style: {
            ["--i"]: 2
          }, children: "à vos idées." }) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-12 lg:col-span-4 intro-fade", style: {
        ["--delay"]: "450ms"
      }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "t-lead text-[var(--ms-ardoise)]", children: "Maestro Studio est en préparation. Il s'appuie sur des réalisations publiées depuis 2024 : identités, campagnes, affiches et supports imprimés, menés seul, en équipe ou pour des clients." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 flex flex-wrap items-center gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/portfolio", className: "btn", children: [
            "Voir les projets ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "btn-arrow", "aria-hidden": true, children: "→" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Pixels, { size: 12 })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(StudioScene, { withLink: false, from: "papier" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ExpertisesScene, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ProcessScene, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ContactScene, { from: "nuit" })
  ] });
}
export {
  AboutPage as component
};
