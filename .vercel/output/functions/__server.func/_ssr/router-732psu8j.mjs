import { b as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { Q as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { c as createRouter, a as createRootRouteWithContext, u as useRouter, L as Link, O as Outlet, H as HeadContent, S as Scripts, b as createFileRoute, l as lazyRouteComponent, d as useRouterState } from "../_libs/tanstack__react-router.mjs";
import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { S as ScrollTrigger, g as gsapWithCSS } from "../_libs/gsap.mjs";
import { c as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { C as CONTACT } from "./contact-info-Dx9-bdZ9.mjs";
import { M as Mail, S as Shirt, a as Smartphone, b as Megaphone, T as Ticket, P as PenTool, L as LayoutGrid } from "../_libs/lucide-react.mjs";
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
const SITE_URL = "https://maestro-digital-studio.vercel.app";
const abs = (path) => `${SITE_URL}${path}`;
const appCss = "/assets/styles-D4bgmfyf.css";
function reportLovableError(error, context = {}) {
  if (typeof window === "undefined") return;
  window.__lovableEvents?.captureException?.(
    error,
    {
      source: "react_error_boundary",
      route: window.location.pathname,
      ...context
    },
    {
      mechanism: "react_error_boundary",
      handled: false,
      severity: "error"
    }
  );
}
if (typeof window !== "undefined") {
  gsapWithCSS.registerPlugin(ScrollTrigger);
  gsapWithCSS.defaults({ ease: "expo.out" });
  ScrollTrigger.config({ ignoreMobileResize: true });
}
const MQ = {
  desktop: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
  mobile: "(max-width: 1023.98px) and (prefers-reduced-motion: no-preference)",
  reduced: "(prefers-reduced-motion: reduce)"
};
const useIsoLayoutEffect$1 = typeof window === "undefined" ? reactExports.useEffect : reactExports.useLayoutEffect;
function useScene(scope, build, deps = []) {
  useIsoLayoutEffect$1(() => {
    const root = scope.current;
    if (!root) return;
    const mm = gsapWithCSS.matchMedia(root);
    mm.add(MQ, (ctx) => {
      const c = ctx.conditions;
      try {
        return build(c, root);
      } catch (err) {
        console.error("[motion] scene failed, showing final state", err);
        ctx.revert();
      }
    });
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 60);
    const onFocus = (e) => {
      if (!isFaded(e.target, root)) return;
      const st = ScrollTrigger.getAll().find((t) => t.trigger === root && t.animation && t.vars.scrub);
      if (!st) return;
      const y = Math.max(0, st.end - 2);
      if (Math.abs(window.scrollY - y) < 4) return;
      if (window.__lenis) window.__lenis.scrollTo(y, { immediate: true, force: true });
      else window.scrollTo(0, y);
    };
    root.addEventListener("focusin", onFocus);
    return () => {
      window.clearTimeout(id);
      root.removeEventListener("focusin", onFocus);
      mm.revert();
    };
  }, deps);
}
function isFaded(el, root) {
  let o = 1;
  for (let n = el; n && n !== root.parentElement; n = n.parentElement) {
    o *= parseFloat(getComputedStyle(n).opacity || "1");
    if (o < 0.5) return true;
  }
  return false;
}
function notchedRect(x, y, w, h, notch) {
  const r = x + w;
  const b = y + h;
  const n = Math.max(0, notch);
  return `polygon(${x}px ${y}px, ${r - n}px ${y}px, ${r - n}px ${y + n}px, ${r}px ${y + n}px, ${r}px ${b}px, ${x}px ${b}px)`;
}
function relRect(el, parent) {
  const a = el.getBoundingClientRect();
  const p = parent.getBoundingClientRect();
  return { x: a.left - p.left, y: a.top - p.top, w: a.width, h: a.height };
}
function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia(MQ.reduced).matches;
}
function LenisProvider({ children }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const router2 = useRouter();
  const native = pathname.startsWith("/admin");
  reactExports.useEffect(() => {
    if (native) return;
    const touch = window.matchMedia("(pointer: coarse)").matches;
    const reduced = window.matchMedia(MQ.reduced).matches;
    if (touch || reduced) return;
    let lenis;
    let cancelled = false;
    const tick = (time) => lenis?.raf(time * 1e3);
    (async () => {
      const Lenis = (await import("../_libs/lenis.mjs")).default;
      if (cancelled) return;
      lenis = new Lenis({
        duration: 1,
        easing: (t) => 1 - Math.pow(1 - t, 4),
        wheelMultiplier: 1,
        smoothWheel: true
      });
      window.__lenis = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      gsapWithCSS.ticker.add(tick);
      gsapWithCSS.ticker.lagSmoothing(0);
    })();
    return () => {
      cancelled = true;
      gsapWithCSS.ticker.remove(tick);
      lenis?.destroy();
      window.__lenis = void 0;
    };
  }, [native]);
  reactExports.useEffect(() => {
    const settle = () => {
      const l = window.__lenis;
      if (l) l.scrollTo(window.scrollY, { immediate: true, force: true });
    };
    const offStart = router2.subscribe("onBeforeNavigate", settle);
    const offDone = router2.subscribe("onRendered", () => {
      settle();
      requestAnimationFrame(settle);
    });
    return () => {
      offStart();
      offDone();
    };
  }, [router2]);
  reactExports.useEffect(() => {
    const id = window.setTimeout(() => {
      window.__lenis?.resize();
      ScrollTrigger.refresh();
    }, 120);
    return () => window.clearTimeout(id);
  }, [pathname]);
  reactExports.useEffect(() => {
    if (!("fonts" in document)) return;
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children });
}
const logoPapier = "/assets/logo-horizontal-papier-Cbv4a_d5.svg";
const logoNuit = "/assets/logo-horizontal-nuit-Dkgsnl9I.svg";
const logoRoyal = "/assets/logo-horizontal-royal-GG_gNDEe.svg";
const iconePapier = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='336%20279.9%20606.28%20584.1'%3e%3crect%20x='336.00'%20y='336.00'%20width='528.00'%20height='528.00'%20fill='%232B4BFF'%20/%3e%3cg%20fill='%23FFFFFF'%3e%3cpath%20transform='translate(476.89,741.80)%20scale(0.16113,-0.16113)'%20d='M78%200V1760H614L762%20687L909%201760H1450V0H1128V1268L926%200H610L396%201268V0Z'%20/%3e%3c/g%3e%3crect%20x='807.90'%20y='279.90'%20width='112.20'%20height='112.20'%20fill='%23F7F7F4'%20/%3e%3crect%20x='824.39'%20y='296.39'%20width='79.21'%20height='79.21'%20fill='%23FFC83D'%20/%3e%3crect%20x='926.44'%20y='334.42'%20width='15.84'%20height='15.84'%20fill='%233EE7FF'%20/%3e%3crect%20x='926.44'%20y='359.76'%20width='12.04'%20height='12.04'%20fill='%2318A0FF'%20/%3e%3crect%20x='926.44'%20y='381.31'%20width='9.15'%20height='9.15'%20fill='%230D6AD8'%20/%3e%3c/svg%3e";
const iconeNuit = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='336%20279.9%20606.28%20584.1'%3e%3crect%20x='336.00'%20y='336.00'%20width='528.00'%20height='528.00'%20fill='%232B4BFF'%20/%3e%3cg%20fill='%23FFFFFF'%3e%3cpath%20transform='translate(476.89,741.80)%20scale(0.16113,-0.16113)'%20d='M78%200V1760H614L762%20687L909%201760H1450V0H1128V1268L926%200H610L396%201268V0Z'%20/%3e%3c/g%3e%3crect%20x='807.90'%20y='279.90'%20width='112.20'%20height='112.20'%20fill='%230A0B14'%20/%3e%3crect%20x='824.39'%20y='296.39'%20width='79.21'%20height='79.21'%20fill='%23FFC83D'%20/%3e%3crect%20x='926.44'%20y='334.42'%20width='15.84'%20height='15.84'%20fill='%233EE7FF'%20/%3e%3crect%20x='926.44'%20y='359.76'%20width='12.04'%20height='12.04'%20fill='%2318A0FF'%20/%3e%3crect%20x='926.44'%20y='381.31'%20width='9.15'%20height='9.15'%20fill='%230D6AD8'%20/%3e%3c/svg%3e";
const iconeRoyal = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='336%20279.9%20606.28%20584.1'%3e%3crect%20x='336.00'%20y='336.00'%20width='528.00'%20height='528.00'%20fill='%23FFFFFF'%20/%3e%3cg%20fill='%232B4BFF'%3e%3cpath%20transform='translate(476.89,741.80)%20scale(0.16113,-0.16113)'%20d='M78%200V1760H614L762%20687L909%201760H1450V0H1128V1268L926%200H610L396%201268V0Z'%20/%3e%3c/g%3e%3crect%20x='807.90'%20y='279.90'%20width='112.20'%20height='112.20'%20fill='%232B4BFF'%20/%3e%3crect%20x='824.39'%20y='296.39'%20width='79.21'%20height='79.21'%20fill='%23FFC83D'%20/%3e%3crect%20x='926.44'%20y='334.42'%20width='15.84'%20height='15.84'%20fill='%233EE7FF'%20/%3e%3crect%20x='926.44'%20y='359.76'%20width='12.04'%20height='12.04'%20fill='%2318A0FF'%20/%3e%3crect%20x='926.44'%20y='381.31'%20width='9.15'%20height='9.15'%20fill='%230D6AD8'%20/%3e%3c/svg%3e";
const manifest = {
  "post-engagement-bon-debut-de-semaine": { "w": 2560, "h": 2560, "src": { "640": "/media/projets/post-engagement-bon-debut-de-semaine-640.webp", "1280": "/media/projets/post-engagement-bon-debut-de-semaine-1280.webp" } },
  "flyer-promotionnel-vente-de-maillots-can-2025": { "w": 2560, "h": 2146, "src": { "640": "/media/projets/flyer-promotionnel-vente-de-maillots-can-2025-640.webp", "1280": "/media/projets/flyer-promotionnel-vente-de-maillots-can-2025-1280.webp" } },
  "affiche-formation-iot-chaine-du-froid": { "w": 2430, "h": 3038, "src": { "640": "/media/projets/affiche-formation-iot-chaine-du-froid-640.webp", "1280": "/media/projets/affiche-formation-iot-chaine-du-froid-1280.webp" } },
  "promotionnel-abonnement-canva-pro": { "w": 919, "h": 919, "src": { "640": "/media/projets/promotionnel-abonnement-canva-pro-640.webp", "1280": "/media/projets/promotionnel-abonnement-canva-pro-1280.webp" } },
  "couverture-de-livre-l-envers-de-la-partition": { "w": 1600, "h": 2500, "src": { "640": "/media/projets/couverture-de-livre-l-envers-de-la-partition-640.webp", "1280": "/media/projets/couverture-de-livre-l-envers-de-la-partition-1280.webp" } },
  "happy-mother-s-day": { "w": 2560, "h": 3200, "src": { "640": "/media/projets/happy-mother-s-day-640.webp", "1280": "/media/projets/happy-mother-s-day-1280.webp" } },
  "bonne-fete-de-pentecote": { "w": 2560, "h": 2560, "src": { "640": "/media/projets/bonne-fete-de-pentecote-640.webp", "1280": "/media/projets/bonne-fete-de-pentecote-1280.webp" } },
  "vente-de-leds-electrocenter": { "w": 2560, "h": 2560, "src": { "640": "/media/projets/vente-de-leds-electrocenter-640.webp", "1280": "/media/projets/vente-de-leds-electrocenter-1280.webp" } },
  "conference-max-urbain": { "w": 2560, "h": 3200, "src": { "640": "/media/projets/conference-max-urbain-640.webp", "1280": "/media/projets/conference-max-urbain-1280.webp" } },
  "joyeuse-fete-de-tabaski": { "w": 2160, "h": 2700, "src": { "640": "/media/projets/joyeuse-fete-de-tabaski-640.webp", "1280": "/media/projets/joyeuse-fete-de-tabaski-1280.webp" } },
  "concours-electrochallenge-recompenses": { "w": 2560, "h": 2560, "src": { "640": "/media/projets/concours-electrochallenge-recompenses-640.webp", "1280": "/media/projets/concours-electrochallenge-recompenses-1280.webp" } },
  "ramadan-kareem": { "w": 2560, "h": 2560, "src": { "640": "/media/projets/ramadan-kareem-640.webp", "1280": "/media/projets/ramadan-kareem-1280.webp" } },
  "creation-de-logo-i-technora": { "w": 1693, "h": 929, "src": { "640": "/media/projets/creation-de-logo-i-technora-640.webp", "1280": "/media/projets/creation-de-logo-i-technora-1280.webp" } },
  "creation-de-logo-mondjai": { "w": 1536, "h": 1024, "src": { "640": "/media/projets/creation-de-logo-mondjai-640.webp", "1280": "/media/projets/creation-de-logo-mondjai-1280.webp" } },
  "creation-de-logo-athlete-store": { "w": 1024, "h": 1024, "src": { "640": "/media/projets/creation-de-logo-athlete-store-640.webp", "1280": "/media/projets/creation-de-logo-athlete-store-1280.webp" } },
  "creperie-en-ligne-terre-promise": { "w": 1620, "h": 1620, "src": { "640": "/media/projets/creperie-en-ligne-terre-promise-640.webp", "1280": "/media/projets/creperie-en-ligne-terre-promise-1280.webp" } },
  "affiche-officielle-full-white-brunch-party": { "w": 1254, "h": 1254, "src": { "640": "/media/projets/affiche-officielle-full-white-brunch-party-640.webp", "1280": "/media/projets/affiche-officielle-full-white-brunch-party-1280.webp" } },
  "carousel-reseaux-sociaux-formation-iot-chaine-du-froid": { "w": 2560, "h": 3200, "src": { "640": "/media/projets/carousel-reseaux-sociaux-formation-iot-chaine-du-froid-640.webp", "1280": "/media/projets/carousel-reseaux-sociaux-formation-iot-chaine-du-froid-1280.webp" } },
  "coming-soon-full-white-brunch-party": { "w": 2560, "h": 3624, "src": { "640": "/media/projets/coming-soon-full-white-brunch-party-640.webp", "1280": "/media/projets/coming-soon-full-white-brunch-party-1280.webp" } },
  "carte-de-presentation-membre-designer-electrocenter": { "w": 2560, "h": 2560, "src": { "640": "/media/projets/carte-de-presentation-membre-designer-electrocenter-640.webp", "1280": "/media/projets/carte-de-presentation-membre-designer-electrocenter-1280.webp" } },
  "jeux-steam-pc-spider-man": { "w": 2560, "h": 2560, "src": { "640": "/media/projets/jeux-steam-pc-spider-man-640.webp", "1280": "/media/projets/jeux-steam-pc-spider-man-1280.webp" } },
  "studio-perro-design": { "w": 919, "h": 919, "src": { "640": "/media/projets/studio-perro-design-640.webp", "1280": "/media/projets/studio-perro-design-1280.webp" } },
  "post-anniversaire": { "w": 2560, "h": 3069, "src": { "640": "/media/projets/post-anniversaire-640.webp", "1280": "/media/projets/post-anniversaire-1280.webp" } },
  "affiche-evenement-lancement-club-robotique-inp-hb": { "w": 1890, "h": 2363, "src": { "640": "/media/projets/affiche-evenement-lancement-club-robotique-inp-hb-640.webp", "1280": "/media/projets/affiche-evenement-lancement-club-robotique-inp-hb-1280.webp" } },
  "thumbnail-tiktok-simulation-d-attaque-par-ransomware": { "w": 2560, "h": 3200, "src": { "640": "/media/projets/thumbnail-tiktok-simulation-d-attaque-par-ransomware-640.webp", "1280": "/media/projets/thumbnail-tiktok-simulation-d-attaque-par-ransomware-1280.webp" } },
  "welcome-to-august": { "w": 2560, "h": 2560, "src": { "640": "/media/projets/welcome-to-august-640.webp", "1280": "/media/projets/welcome-to-august-1280.webp" } },
  "lead-generation-canva-pro-gratuit": { "w": 2300, "h": 2300, "src": { "640": "/media/projets/lead-generation-canva-pro-gratuit-640.webp", "1280": "/media/projets/lead-generation-canva-pro-gratuit-1280.webp" } },
  "affiche-session-01-apprendre-html-css-js": { "w": 2560, "h": 2560, "src": { "640": "/media/projets/affiche-session-01-apprendre-html-css-js-640.webp", "1280": "/media/projets/affiche-session-01-apprendre-html-css-js-1280.webp" } },
  "visuel-publicitaire-lancement-ecmarket": { "w": 2508, "h": 2508, "src": { "640": "/media/projets/visuel-publicitaire-lancement-ecmarket-640.webp", "1280": "/media/projets/visuel-publicitaire-lancement-ecmarket-1280.webp" } },
  "teaser-produit-application-veritas": { "w": 1122, "h": 1402, "src": { "640": "/media/projets/teaser-produit-application-veritas-640.webp", "1280": "/media/projets/teaser-produit-application-veritas-1280.webp" } },
  "logo-final-club-robotique-inp-hb": { "w": 1563, "h": 1563, "src": { "640": "/media/projets/logo-final-club-robotique-inp-hb-640.webp", "1280": "/media/projets/logo-final-club-robotique-inp-hb-1280.webp" } },
  "creation-de-logo-inp-code-club-informatique": { "w": 1774, "h": 887, "src": { "640": "/media/projets/creation-de-logo-inp-code-club-informatique-640.webp", "1280": "/media/projets/creation-de-logo-inp-code-club-informatique-1280.webp" } },
  "visuel-contenu-cyber-concepteur-de-malware": { "w": 1254, "h": 1254, "src": { "640": "/media/projets/visuel-contenu-cyber-concepteur-de-malware-640.webp", "1280": "/media/projets/visuel-contenu-cyber-concepteur-de-malware-1280.webp" } },
  "post-engagement-ecmarket-merci-pour-vos-avis": { "w": 2160, "h": 2700, "src": { "640": "/media/projets/post-engagement-ecmarket-merci-pour-vos-avis-640.webp", "1280": "/media/projets/post-engagement-ecmarket-merci-pour-vos-avis-1280.webp" } },
  "post-temoignage-commande-recue-electrocenter": { "w": 2560, "h": 3200, "src": { "640": "/media/projets/post-temoignage-commande-recue-electrocenter-640.webp", "1280": "/media/projets/post-temoignage-commande-recue-electrocenter-1280.webp" } },
  "mockup-t-shirt-collection-404-not-found": { "w": 2560, "h": 1440, "src": { "640": "/media/projets/mockup-t-shirt-collection-404-not-found-640.webp", "1280": "/media/projets/mockup-t-shirt-collection-404-not-found-1280.webp" } },
  "affiche-competition-inp-code-competition": { "w": 2560, "h": 3201, "src": { "640": "/media/projets/affiche-competition-inp-code-competition-640.webp", "1280": "/media/projets/affiche-competition-inp-code-competition-1280.webp" } },
  "teaser-lancement-ecmarket-bientot-disponible": { "w": 2508, "h": 2508, "src": { "640": "/media/projets/teaser-lancement-ecmarket-bientot-disponible-640.webp", "1280": "/media/projets/teaser-lancement-ecmarket-bientot-disponible-1280.webp" } },
  "mockup-t-shirt-collection-404-pixel-art": { "w": 2560, "h": 1440, "src": { "640": "/media/projets/mockup-t-shirt-collection-404-pixel-art-640.webp", "1280": "/media/projets/mockup-t-shirt-collection-404-pixel-art-1280.webp" } },
  "visuel-promotionnel-ecmarket-vous-gate": { "w": 2560, "h": 2560, "src": { "640": "/media/projets/visuel-promotionnel-ecmarket-vous-gate-640.webp", "1280": "/media/projets/visuel-promotionnel-ecmarket-vous-gate-1280.webp" } },
  "post-sensibilisation-novembre-bleu-ecmarket": { "w": 2560, "h": 3199, "src": { "640": "/media/projets/post-sensibilisation-novembre-bleu-ecmarket-640.webp", "1280": "/media/projets/post-sensibilisation-novembre-bleu-ecmarket-1280.webp" } },
  "affiche-enquete-ecmarket": { "w": 2560, "h": 3200, "src": { "640": "/media/projets/affiche-enquete-ecmarket-640.webp", "1280": "/media/projets/affiche-enquete-ecmarket-1280.webp" } },
  "post-community-management-bon-week-end-ecmarket": { "w": 2560, "h": 3200, "src": { "640": "/media/projets/post-community-management-bon-week-end-ecmarket-640.webp", "1280": "/media/projets/post-community-management-bon-week-end-ecmarket-1280.webp" } },
  "affiche-seminaire-2026-ce-jesus-2e-edition": { "w": 2160, "h": 2700, "src": { "640": "/media/projets/affiche-seminaire-2026-ce-jesus-2e-edition-640.webp", "1280": "/media/projets/affiche-seminaire-2026-ce-jesus-2e-edition-1280.webp" } }
};
const CATEGORIES = [
  {
    slug: "identite",
    label: "Identité visuelle",
    short: "Identités",
    deliverable: "Logo et déclinaisons"
  },
  {
    slug: "affiches",
    label: "Affiches & événements",
    short: "Affiches",
    deliverable: "Affiche, teaser, formats réseaux"
  },
  {
    slug: "publicite",
    label: "Visuels promotionnels",
    short: "Promotion",
    deliverable: "Offre, lancement, produit"
  },
  {
    slug: "reseaux-sociaux",
    label: "Réseaux sociaux",
    short: "Réseaux sociaux",
    deliverable: "Posts, carrousels, temps forts"
  },
  {
    slug: "edition-textile",
    label: "Édition & textile",
    short: "Édition & textile",
    deliverable: "Couverture, t-shirt, impression"
  }
];
const CATEGORY_SLUGS = new Set(CATEGORIES.map((c) => c.slug));
const SLUG_CATEGORY = {
  // Identité visuelle
  "creation-de-logo-i-technora": "identite",
  "creation-de-logo-mondjai": "identite",
  "creation-de-logo-athlete-store": "identite",
  "logo-final-club-robotique-inp-hb": "identite",
  "creation-de-logo-inp-code-club-informatique": "identite",
  // Affiches & événements
  "affiche-formation-iot-chaine-du-froid": "affiches",
  "conference-max-urbain": "affiches",
  "affiche-officielle-full-white-brunch-party": "affiches",
  "coming-soon-full-white-brunch-party": "affiches",
  "affiche-evenement-lancement-club-robotique-inp-hb": "affiches",
  "affiche-session-01-apprendre-html-css-js": "affiches",
  "affiche-competition-inp-code-competition": "affiches",
  "affiche-seminaire-2026-ce-jesus-2e-edition": "affiches",
  // Visuels promotionnels
  "flyer-promotionnel-vente-de-maillots-can-2025": "publicite",
  "promotionnel-abonnement-canva-pro": "publicite",
  "vente-de-leds-electrocenter": "publicite",
  "creperie-en-ligne-terre-promise": "publicite",
  "jeux-steam-pc-spider-man": "publicite",
  "studio-perro-design": "publicite",
  "lead-generation-canva-pro-gratuit": "publicite",
  "visuel-publicitaire-lancement-ecmarket": "publicite",
  "teaser-lancement-ecmarket-bientot-disponible": "publicite",
  "teaser-produit-application-veritas": "publicite",
  "visuel-promotionnel-ecmarket-vous-gate": "publicite",
  // Réseaux sociaux
  "post-engagement-bon-debut-de-semaine": "reseaux-sociaux",
  "happy-mother-s-day": "reseaux-sociaux",
  "bonne-fete-de-pentecote": "reseaux-sociaux",
  "joyeuse-fete-de-tabaski": "reseaux-sociaux",
  "concours-electrochallenge-recompenses": "reseaux-sociaux",
  "ramadan-kareem": "reseaux-sociaux",
  "carousel-reseaux-sociaux-formation-iot-chaine-du-froid": "reseaux-sociaux",
  "carte-de-presentation-membre-designer-electrocenter": "reseaux-sociaux",
  "post-anniversaire": "reseaux-sociaux",
  "thumbnail-tiktok-simulation-d-attaque-par-ransomware": "reseaux-sociaux",
  "welcome-to-august": "reseaux-sociaux",
  "visuel-contenu-cyber-concepteur-de-malware": "reseaux-sociaux",
  "post-engagement-ecmarket-merci-pour-vos-avis": "reseaux-sociaux",
  "post-temoignage-commande-recue-electrocenter": "reseaux-sociaux",
  "post-sensibilisation-novembre-bleu-ecmarket": "reseaux-sociaux",
  "affiche-enquete-ecmarket": "reseaux-sociaux",
  "post-community-management-bon-week-end-ecmarket": "reseaux-sociaux",
  // Édition & textile
  "couverture-de-livre-l-envers-de-la-partition": "edition-textile",
  "mockup-t-shirt-collection-404-not-found": "edition-textile",
  "mockup-t-shirt-collection-404-pixel-art": "edition-textile"
};
const LEGACY_CATEGORY = {
  branding: "identite",
  "social-media": "reseaux-sociaux",
  print: "edition-textile",
  "photo-editing": "reseaux-sociaux",
  "web-ui": "publicite",
  presentation: "publicite"
};
function categoryOf(p) {
  const db = String(p.category ?? "");
  if (CATEGORY_SLUGS.has(db)) return db;
  return SLUG_CATEGORY[p.slug] ?? LEGACY_CATEGORY[db] ?? "reseaux-sociaux";
}
function categoryMeta(slug) {
  return CATEGORIES.find((c) => c.slug === slug) ?? CATEGORIES[3];
}
function isCategory(v) {
  return typeof v === "string" && CATEGORY_SLUGS.has(v);
}
const PERSONAL = /^(moi[\s-]?m[eê]me|ouattara p[ée]l[ée]|p[ée]l[ée] ouattara|pelest(r|or)o?m)$/i;
const ELECTROCENTER = /electro\s*center|ecmarket/i;
const INPHB = /inp[\s-]?hb/i;
function prettyClient(raw) {
  const c = String(raw ?? "").trim();
  if (!c) return void 0;
  if (/^electro\s*center$/i.test(c)) return "ElectroCenter";
  if (/^ecmarket$/i.test(c)) return "ECMarket";
  if (/club\s*(informatique)/i.test(c) && INPHB.test(c)) return "Club Informatique INP-HB";
  if (/club\s*robotique/i.test(c)) return "Club Robotique INP-HB";
  return c;
}
function contextOf(p) {
  const raw = String(p.client ?? "").trim();
  if (!raw) return void 0;
  if (PERSONAL.test(raw)) return { kind: "personnel", label: "Projet personnel" };
  const structure = prettyClient(raw);
  if (ELECTROCENTER.test(raw) || ELECTROCENTER.test(String(p.title ?? "")))
    return { kind: "collaboration", label: "Au sein de l'équipe ElectroCenter", structure: "ElectroCenter" };
  if (INPHB.test(raw)) return { kind: "collaboration", label: "Collaboration associative", structure };
  return { kind: "client", label: "Projet client", structure };
}
const MEDIA = manifest;
function mediaOf(p) {
  if (!p) return void 0;
  const local = MEDIA[p.slug];
  const original = p.cover_image || void 0;
  if (local) {
    return {
      src: local.src["1280"],
      srcSet: `${local.src["640"]} 640w, ${local.src["1280"]} 1280w`,
      width: local.w,
      height: local.h,
      original: original ?? local.src["1280"]
    };
  }
  return original ? { src: original, original } : void 0;
}
function countByCategory(projects) {
  const counts = {};
  for (const p of projects) {
    const c = categoryOf(p);
    counts[c] = (counts[c] ?? 0) + 1;
  }
  return counts;
}
function bySlug(projects) {
  const map = /* @__PURE__ */ new Map();
  for (const p of projects) map.set(p.slug, p);
  return map;
}
function relatedTo(project, all, limit = 3) {
  const cat = categoryOf(project);
  const client = prettyClient(project.client);
  const score = (p) => (categoryOf(p) === cat ? 2 : 0) + (client && prettyClient(p.client) === client ? 1 : 0);
  return all.filter((p) => p.id !== project.id).map((p) => ({ p, s: score(p) })).filter((x) => x.s > 0).sort((a, b) => b.s - a.s || Number(b.p.year ?? 0) - Number(a.p.year ?? 0)).slice(0, limit).map((x) => x.p);
}
const cleanTitle = (t) => String(t ?? "").trim();
function cleanDescription(d) {
  const s = String(d ?? "").trim();
  return s.replace(/^onception\b/, "Conception");
}
const ARCHIVE_CONTEXT_KEY = "ms:archive-context";
const archiveReturn = { pending: false };
function readArchiveContext() {
  try {
    const raw = sessionStorage.getItem(ARCHIVE_CONTEXT_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}
function cn(...inputs) {
  return twMerge(clsx(inputs));
}
const HORIZONTAL = {
  papier: logoPapier,
  blanc: logoPapier,
  royal: logoRoyal,
  nuit: logoNuit
};
const ICONE = {
  papier: iconePapier,
  blanc: iconePapier,
  royal: iconeRoyal,
  nuit: iconeNuit
};
function Logo({
  surface = "papier",
  variant = "horizontal",
  className,
  height = 32
}) {
  const ratio = variant === "horizontal" ? 1625.3 / 375.92 : 606.28 / 584.1;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "img",
    {
      src: variant === "horizontal" ? HORIZONTAL[surface] : ICONE[surface],
      alt: "Maestro Studio",
      width: Math.round(height * ratio),
      height,
      className: cn("block select-none", className),
      style: { height, width: "auto" },
      draggable: false
    }
  );
}
function Pixels({ size = 12, className, style }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "span",
    {
      "aria-hidden": true,
      className: cn("ms-pixels", className),
      style: { ["--u"]: `${size}px`, ...style },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("i", {}),
        /* @__PURE__ */ jsxRuntimeExports.jsx("i", {}),
        /* @__PURE__ */ jsxRuntimeExports.jsx("i", {}),
        /* @__PURE__ */ jsxRuntimeExports.jsx("i", {})
      ]
    }
  );
}
function SceneLabel({ index, children, className }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: cn("flex items-center gap-4 eyebrow", className), children: [
    index && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tabular-nums", children: index }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ms-rule w-10 opacity-90", "aria-hidden": true }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children })
  ] });
}
function ProjectImage({
  project,
  sizes = "(min-width: 1024px) 40vw, 90vw",
  className,
  imgClassName,
  priority = false,
  fit = "contain",
  alt,
  style,
  transitionName
}) {
  const m = mediaOf(project);
  if (!m) return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: cn("bg-[var(--ms-papier-2)]", className), style });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "img",
    {
      src: m.src,
      srcSet: m.srcSet,
      sizes: m.srcSet ? sizes : void 0,
      width: m.width,
      height: m.height,
      alt: alt ?? String(project?.title ?? ""),
      loading: priority ? "eager" : "lazy",
      decoding: priority ? "sync" : "async",
      fetchPriority: priority ? "high" : "auto",
      className: cn("block", fit === "contain" ? "object-contain" : "object-cover", className, imgClassName),
      style: { ...transitionName ? { viewTransitionName: transitionName } : {}, ...style },
      draggable: false
    }
  );
}
const coverTransitionName = (slug) => `cover-${slug.replace(/[^a-z0-9-]/gi, "")}`;
function NotchMark({ n = 32, className, style }) {
  const sq = (left, top, size, bg) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    "i",
    {
      className: "absolute block",
      style: { left: left * n, top: top * n, width: size * n, height: size * n, background: bg }
    }
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { "aria-hidden": true, className: cn("notch-mark pointer-events-none absolute right-0 top-0 h-0 w-0", className), style, children: [
    sq(-0.706, -0.706, 1.412, "var(--ms-jaune)"),
    sq(1.095, -0.141, 0.819, "var(--ms-cyan)"),
    sq(1.095, 0.906, 0.557, "var(--ms-ciel)"),
    sq(1.095, 1.692, 0.379, "var(--ms-azur)")
  ] });
}
const openaiIcon = "data:image/webp;base64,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";
const photoshopIcon = "data:image/webp;base64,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";
const CATEGORY_ICON = {
  tout: LayoutGrid,
  identite: PenTool,
  affiches: Ticket,
  publicite: Megaphone,
  "reseaux-sociaux": Smartphone,
  "edition-textile": Shirt
};
function CategoryIcon({ slug, className }) {
  const Icon = CATEGORY_ICON[slug];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { "aria-hidden": true, className: cn("h-4 w-4 shrink-0", className), strokeWidth: 2 });
}
const TOOLS = [
  { match: /photoshop/i, tool: { label: "Adobe Photoshop", icon: photoshopIcon } },
  { match: /canva\s*pro/i, tool: { label: "Canva Pro", mark: "canva" } },
  { match: /canva/i, tool: { label: "Canva", mark: "canva" } },
  { match: /dall[\s·-]?e/i, tool: { label: "DALL·E", icon: openaiIcon } },
  { match: /chat\s*gpt|^gpt/i, tool: { label: "ChatGPT", icon: openaiIcon } }
];
function toolOf(name) {
  const n = name.trim();
  return TOOLS.find((t) => t.match.test(n))?.tool ?? { label: n };
}
function toolsOf(names) {
  const seen = /* @__PURE__ */ new Set();
  return names.map(toolOf).filter((t) => t.label && !seen.has(t.label) && (seen.add(t.label), true));
}
const TOOL_PRESETS = ["Adobe Photoshop", "Canva", "Canva Pro", "DALL·E", "ChatGPT"];
function ToolIcon({ name, className }) {
  const t = toolOf(name);
  if (t.mark === "canva") return /* @__PURE__ */ jsxRuntimeExports.jsx(CanvaMark, { className: cn("tool-chip-icon", className) });
  if (t.icon) return /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: t.icon, alt: "", width: 22, height: 22, className: cn("tool-chip-icon", className), loading: "lazy" });
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, className: cn("tool-chip-icon tool-chip-fallback", className), children: t.label.charAt(0) });
}
function ToolList({ names, tone = "light", className }) {
  const tools = toolsOf(names);
  if (!tools.length) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: cn("m-0 flex list-none flex-wrap gap-2 p-0", className), children: tools.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: cn("tool-chip", tone === "dark" && "tool-chip-dark"), children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(ToolIcon, { name: t.label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t.label })
  ] }, t.label)) });
}
function CanvaMark({ className }) {
  const id = reactExports.useId();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: "0 0 64 64", "aria-hidden": true, className, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("defs", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("linearGradient", { id, x1: "0", y1: "0", x2: "1", y2: "1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "0", stopColor: "#00C4CC" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "0.55", stopColor: "#5A32FA" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "1", stopColor: "#7D2AE8" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { width: "64", height: "64", fill: `url(#${id})` }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "text",
      {
        x: "32",
        y: "40",
        textAnchor: "middle",
        fill: "#fff",
        fontFamily: "'Segoe Script', 'Brush Script MT', 'Instrument Sans', cursive",
        fontStyle: "italic",
        fontWeight: 700,
        fontSize: "23",
        letterSpacing: "-1",
        textLength: "56",
        lengthAdjust: "spacingAndGlyphs",
        children: "Canva"
      }
    )
  ] });
}
function WhatsAppIcon({ className }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "svg",
    {
      viewBox: "0 0 24 24",
      "aria-hidden": true,
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 2,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: cn("h-4 w-4 shrink-0", className),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M3.5 20.5l1.3-4.2A8.6 8.6 0 1 1 8 19.4z" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "path",
          {
            strokeWidth: 1.6,
            d: "M9.2 8.6c.2-.5.5-.6.8-.6h.5c.2 0 .4.1.5.4l.6 1.5c.1.2 0 .5-.1.7l-.5.6c.6 1.2 1.6 2.1 2.8 2.7l.6-.6c.2-.2.4-.2.7-.1l1.5.7c.2.1.3.3.3.5v.4c0 .4-.2.7-.6.9-.5.3-1.2.4-1.9.2-2.6-.8-4.6-2.8-5.3-5.3-.2-.6-.1-1.3.1-1.9z"
          }
        )
      ]
    }
  );
}
function MailIcon({ className }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { "aria-hidden": true, className: cn("h-4 w-4 shrink-0", className), strokeWidth: 2 });
}
const NAV = [
  { to: "/", label: "Accueil", hash: void 0 },
  { to: "/portfolio", label: "Projets", hash: void 0 },
  { to: "/", label: "Expertises", hash: "expertises" },
  { to: "/about", label: "Studio", hash: void 0 }
];
function toTopIfSame(to, hash) {
  return (e) => {
    if (hash || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const loc = window.location;
    if (loc.pathname !== to || loc.search || loc.hash) return;
    e.preventDefault();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (window.__lenis) window.__lenis.scrollTo(0, reduced ? { immediate: true } : { duration: 1.1 });
    else window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };
}
function useSurfaceUnder(ref) {
  const [surface, setSurface] = reactExports.useState("papier");
  const [scrolled, setScrolled] = reactExports.useState(false);
  const path = useRouterState({ select: (s) => s.location.pathname });
  reactExports.useEffect(() => {
    let raf = 0;
    const read = () => {
      raf = 0;
      const header = ref.current;
      if (!header) return;
      const y = header.offsetHeight / 2;
      const x = Math.min(window.innerWidth - 4, 40);
      let next = "papier";
      for (const el of document.elementsFromPoint(x, y)) {
        if (header.contains(el)) continue;
        const host = el.closest("[data-surface]");
        if (host) {
          next = host.dataset.surface ?? "papier";
          break;
        }
      }
      setSurface(next);
      setScrolled(window.scrollY > 8);
    };
    let trail1 = 0;
    let trail2 = 0;
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(read);
      window.clearTimeout(trail1);
      window.clearTimeout(trail2);
      trail1 = window.setTimeout(read, 260);
      trail2 = window.setTimeout(read, 760);
    };
    read();
    const ro = new ResizeObserver(schedule);
    ro.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("ms:surface", schedule);
    window.addEventListener("resize", schedule);
    const t = window.setTimeout(read, 300);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(t);
      window.clearTimeout(trail1);
      window.clearTimeout(trail2);
      ro.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("ms:surface", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [ref, path]);
  return { surface, scrolled };
}
const SURFACE_STYLE = {
  papier: { bg: "rgba(247,247,244,0.92)", fg: "var(--ms-nuit)" },
  blanc: { bg: "rgba(255,255,255,0.94)", fg: "var(--ms-nuit)" },
  royal: { bg: "var(--ms-royal)", fg: "#fff" },
  nuit: { bg: "rgba(10,11,20,0.94)", fg: "#fff" }
};
function Navbar() {
  const ref = reactExports.useRef(null);
  const path = useRouterState({ select: (s2) => s2.location.pathname });
  const hash = useRouterState({ select: (s2) => s2.location.hash });
  const { surface, scrolled } = useSurfaceUnder(ref);
  const [open, setOpen] = reactExports.useState(false);
  const menuBtn = reactExports.useRef(null);
  reactExports.useEffect(() => setOpen(false), [path, hash]);
  reactExports.useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuBtn.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);
  const s = open ? "royal" : surface;
  const st = SURFACE_STYLE[s];
  const isActive = (to, h) => h ? path === "/" && hash === h : to === "/" ? path === "/" && hash !== "expertises" : path.startsWith(to);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "a",
      {
        href: "#contenu",
        className: "sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] btn btn-sm",
        children: "Aller au contenu"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "header",
      {
        ref,
        className: "fixed inset-x-0 top-0 z-50",
        style: {
          color: st.fg,
          backgroundColor: scrolled || open ? st.bg : "transparent",
          backdropFilter: scrolled && (s === "papier" || s === "blanc" || s === "nuit") ? "blur(12px)" : void 0,
          boxShadow: scrolled && !open && s !== "royal" ? `inset 0 -1px 0 ${s === "nuit" ? "rgba(255,255,255,0.12)" : "var(--ms-trait)"}` : void 0,
          transition: "background-color var(--d-swap) var(--e-out), color var(--d-swap) var(--e-out)"
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-x flex items-center justify-between gap-6", style: { height: "var(--header-h)" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", "aria-label": "Maestro Studio — accueil", className: "shrink-0", onClick: toTopIfSame("/"), children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-header-logo": true, className: "block", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Logo, { surface: s, height: 30, className: "h-[26px] sm:h-[30px]" }) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { "aria-label": "Navigation principale", className: "hidden md:flex items-center gap-6 lg:gap-8", children: [
            NAV.map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: n.to,
                hash: n.hash,
                className: "story-link text-[0.975rem] font-medium",
                onClick: toTopIfSame(n.to, n.hash),
                "aria-current": isActive(n.to, n.hash) ? "page" : void 0,
                style: isActive(n.to, n.hash) ? { textDecoration: "underline", textUnderlineOffset: 6, textDecorationThickness: 2 } : void 0,
                children: n.label
              },
              n.label
            )),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: "/contact",
                onClick: toTopIfSame("/contact"),
                className: cn("btn btn-sm", s === "royal" && "btn-light"),
                children: "Parlons de votre projet"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              ref: menuBtn,
              type: "button",
              className: "md:hidden inline-flex h-12 w-12 -mr-2 items-center justify-center",
              "aria-label": open ? "Fermer le menu" : "Ouvrir le menu",
              "aria-expanded": open,
              "aria-controls": "menu-mobile",
              onClick: () => setOpen((o) => !o),
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "relative block h-3.5 w-6", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "absolute left-0 top-0 h-[2.5px] w-6 bg-current transition-transform",
                    style: { transform: open ? "translateY(6px) rotate(45deg)" : "none", transitionDuration: "var(--d-micro)" }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "absolute left-0 bottom-0 h-[2.5px] w-6 bg-current transition-transform",
                    style: { transform: open ? "translateY(-6px) rotate(-45deg)" : "none", transitionDuration: "var(--d-micro)" }
                  }
                )
              ] })
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        id: "menu-mobile",
        "data-surface": "royal",
        hidden: !open,
        className: "md:hidden fixed inset-0 z-40 flex flex-col text-white",
        style: { background: "var(--ms-royal)", paddingTop: "var(--header-h)" },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { "aria-label": "Navigation mobile", className: "container-x flex flex-1 flex-col justify-center gap-2 pb-10", children: [
            NAV.map((n, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Link,
              {
                to: n.to,
                hash: n.hash,
                className: "t-mega py-1",
                style: { fontSize: "clamp(3rem, 16vw, 5rem)" },
                onClick: (e) => {
                  toTopIfSame(n.to, n.hash)(e);
                  setOpen(false);
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "eyebrow mr-3 align-top opacity-70", children: [
                    "0",
                    i + 1
                  ] }),
                  n.label
                ]
              },
              n.label
            )),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/contact", className: "btn btn-light mt-8 self-start", onClick: () => setOpen(false), children: [
              "Parlons de votre projet ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "btn-arrow", "aria-hidden": true, children: "→" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-x pb-8 text-sm text-white/80 flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: `mailto:${CONTACT.email}`, className: "inline-flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(MailIcon, {}),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "story-link", children: CONTACT.email })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Pixels, { size: 10 })
          ] })
        ]
      }
    )
  ] });
}
function Footer() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("footer", { "data-surface": "nuit", className: "text-white", style: { background: "var(--ms-nuit)" }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-x pt-20 pb-10", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-12 md:grid-cols-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "md:col-span-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Logo, { surface: "nuit", height: 40 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 max-w-sm text-white/75", children: "Studio de création visuelle en préparation : identités, campagnes, affiches et supports imprimés." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { "aria-label": "Pied de page", className: "md:col-span-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "eyebrow text-white/60 mb-4", children: "Navigation" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "space-y-2.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "story-link", children: "Accueil" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/portfolio", className: "story-link", children: "Projets" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", hash: "expertises", className: "story-link", children: "Expertises" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/about", className: "story-link", children: "Studio" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/contact", className: "story-link", children: "Contact" }) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "md:col-span-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "eyebrow text-white/60 mb-4", children: "Contact" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "space-y-2.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: `mailto:${CONTACT.email}`, className: "group inline-flex items-start gap-2.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MailIcon, { className: "mt-[0.2rem] text-white/60" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "story-link break-all", children: CONTACT.email })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: CONTACT.whatsappUrl, target: "_blank", rel: "noopener noreferrer", className: "group inline-flex items-start gap-2.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(WhatsAppIcon, { className: "mt-[0.2rem] text-white/60" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "story-link", children: [
              "WhatsApp ",
              CONTACT.whatsappDisplay
            ] })
          ] }) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6 text-sm text-white/60", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
        "© ",
        (/* @__PURE__ */ new Date()).getFullYear(),
        " Maestro Studio"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Pixels, { size: 10 })
    ] })
  ] }) });
}
const INTRO_KEY = "ms-intro-vu";
const INTRO_GATE = `(function(){try{
var f=/[?&]intro\\b/.test(location.search);
if(location.pathname.indexOf('/admin')===0)return;
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
if(!f&&sessionStorage.getItem('${INTRO_KEY}'))return;
var h=document.documentElement;h.setAttribute('data-intro','play');
setTimeout(function(){if(!window.__msIntroStarted)h.removeAttribute('data-intro')},6000);
}catch(e){}})();`;
const listeners = /* @__PURE__ */ new Set();
function introPlaying() {
  return typeof document !== "undefined" && document.documentElement.dataset.intro === "play";
}
function onIntroDone(cb) {
  if (!introPlaying()) {
    cb();
    return () => {
    };
  }
  listeners.add(cb);
  return () => listeners.delete(cb);
}
function finishIntro() {
  if (typeof document === "undefined") return;
  if (document.documentElement.dataset.intro) document.documentElement.dataset.intro = "handover";
  const all = [...listeners];
  listeners.clear();
  all.forEach((cb) => cb());
}
const MAESTRO_GLYPHS = [
  { t: "translate(492.35,590.23) scale(0.10254,-0.10254)", d: "M78 0V1760H614L762 687L909 1760H1450V0H1128V1268L926 0H610L396 1268V0Z" },
  { t: "translate(651.13,590.23) scale(0.10254,-0.10254)", d: "M30 0 200 1760H797L964 0H631L606 284H394L372 0ZM419 565H579L502 1460H486Z" },
  { t: "translate(755.15,590.23) scale(0.10254,-0.10254)", d: "M78 0V1760H782V1420H436V1077H768V746H436V343H805V0Z" },
  { t: "translate(843.70,590.23) scale(0.10254,-0.10254)", d: "M496 -16Q255 -16 148.5 104.0Q42 224 42 486V658H390V438Q390 377 408.5 342.5Q427 308 473 308Q521 308 539.5 336.0Q558 364 558 428Q558 509 542.0 563.5Q526 618 486.5 667.5Q447 717 377 783L219 933Q42 1100 42 1315Q42 1540 146.5 1658.0Q251 1776 449 1776Q691 1776 792.5 1647.0Q894 1518 894 1255H536V1376Q536 1412 515.5 1432.0Q495 1452 460 1452Q418 1452 398.5 1428.5Q379 1405 379 1368Q379 1331 399.0 1288.0Q419 1245 478 1189L681 994Q742 936 793.0 871.5Q844 807 875.0 721.5Q906 636 906 513Q906 265 814.5 124.5Q723 -16 496 -16Z" },
  { t: "translate(942.69,590.23) scale(0.10254,-0.10254)", d: "M229 0V1422H20V1760H790V1422H581V0Z" },
  { t: "translate(1027.85,590.23) scale(0.10254,-0.10254)", d: "M78 0V1760H618Q753 1760 822.0 1698.5Q891 1637 914.5 1526.5Q938 1416 938 1267Q938 1123 901.5 1037.0Q865 951 764 918Q847 901 880.5 835.5Q914 770 914 666V0H567V689Q567 766 535.5 784.5Q504 803 434 803V0ZM436 1108H521Q594 1108 594 1267Q594 1370 578.0 1402.0Q562 1434 518 1434H436Z" },
  { t: "translate(1130.03,590.23) scale(0.10254,-0.10254)", d: "M498 -16Q287 -16 175.5 111.5Q64 239 64 480V1316Q64 1542 174.5 1659.0Q285 1776 498 1776Q711 1776 821.5 1659.0Q932 1542 932 1316V480Q932 239 820.5 111.5Q709 -16 498 -16ZM501 308Q581 308 581 463V1322Q581 1452 503 1452Q415 1452 415 1319V461Q415 379 435.0 343.5Q455 308 501 308Z" }
];
const STUDIO_GLYPHS = [
  { t: "translate(1437.96,590.23) scale(0.10254,-0.10254)", d: "M496 -16Q255 -16 148.5 104.0Q42 224 42 486V658H390V438Q390 377 408.5 342.5Q427 308 473 308Q521 308 539.5 336.0Q558 364 558 428Q558 509 542.0 563.5Q526 618 486.5 667.5Q447 717 377 783L219 933Q42 1100 42 1315Q42 1540 146.5 1658.0Q251 1776 449 1776Q691 1776 792.5 1647.0Q894 1518 894 1255H536V1376Q536 1412 515.5 1432.0Q495 1452 460 1452Q418 1452 398.5 1428.5Q379 1405 379 1368Q379 1331 399.0 1288.0Q419 1245 478 1189L681 994Q742 936 793.0 871.5Q844 807 875.0 721.5Q906 636 906 513Q906 265 814.5 124.5Q723 -16 496 -16Z" },
  { t: "translate(1543.26,590.23) scale(0.10254,-0.10254)", d: "M229 0V1422H20V1760H790V1422H581V0Z" },
  { t: "translate(1634.71,590.23) scale(0.10254,-0.10254)", d: "M485 -16Q265 -16 161.0 107.5Q57 231 57 471V1760H399V485Q399 441 404.0 400.5Q409 360 427.0 334.0Q445 308 485 308Q526 308 544.0 333.5Q562 359 566.5 400.0Q571 441 571 485V1760H913V471Q913 231 809.0 107.5Q705 -16 485 -16Z" },
  { t: "translate(1742.58,590.23) scale(0.10254,-0.10254)", d: "M78 0V1760H562Q752 1760 848.0 1654.5Q944 1549 944 1346V522Q944 272 856.5 136.0Q769 0 550 0ZM432 311H493Q590 311 590 405V1313Q590 1401 566.5 1426.5Q543 1452 471 1452H432Z" },
  { t: "translate(1854.54,590.23) scale(0.10254,-0.10254)", d: "M62 0V1760H402V0Z" },
  { t: "translate(1910.52,590.23) scale(0.10254,-0.10254)", d: "M498 -16Q287 -16 175.5 111.5Q64 239 64 480V1316Q64 1542 174.5 1659.0Q285 1776 498 1776Q711 1776 821.5 1659.0Q932 1542 932 1316V480Q932 239 820.5 111.5Q709 -16 498 -16ZM501 308Q581 308 581 463V1322Q581 1452 503 1452Q415 1452 415 1319V461Q415 379 435.0 343.5Q455 308 501 308Z" }
];
const useIsoLayoutEffect = typeof window === "undefined" ? reactExports.useEffect : reactExports.useLayoutEffect;
const VB = "387.35 294.18 1625.3 375.92";
const BLOCK = { x: 387.35, y: 329.9, w: 949.81, h: 340.2 };
const STUDIO_BOX = { x: 1437.96, y: 340.4, w: 574.69, h: 319.2 };
function IntroLogo() {
  const root = reactExports.useRef(null);
  const [gone, setGone] = reactExports.useState(false);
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
    }
    const q = gsapWithCSS.utils.selector(el);
    const wrap = q("[data-logo]")[0];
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
    let flight = null;
    const target = () => {
      if (flight) return flight;
      const from = wrap.getBoundingClientRect();
      const to = document.querySelector("[data-header-logo]")?.getBoundingClientRect();
      flight = to && from.width ? { x: to.left - from.left, y: to.top - from.top, s: to.width / from.width } : { x: 0, y: -40, s: 0.9 };
      return flight;
    };
    const ctx = gsapWithCSS.context(() => {
      yellow.forEach((n) => n.style.animation = "none");
      gsapWithCSS.set(yellow, { transformOrigin: "50% 50%" });
      gsapWithCSS.set(grow, { scaleX: 0, svgOrigin: `${BLOCK.x + BLOCK.w} ${BLOCK.y}` });
      gsapWithCSS.set(maestro, { y: 380 });
      gsapWithCSS.set(rules, { scaleX: 0, transformOrigin: "0% 50%" });
      gsapWithCSS.set(studio, { y: 360 });
      gsapWithCSS.set(pixels, { y: -90, opacity: 0 });
      gsapWithCSS.set(q("[data-hide]"), { opacity: 1 });
      const tl = gsapWithCSS.timeline({
        onComplete: () => {
          delete html.dataset.intro;
          release();
          setGone(true);
          window.dispatchEvent(new Event("ms:surface"));
        }
      });
      tl.to(yellow, { scale: 1.3, duration: 0.22, ease: "power2.out" }).to(yellow, { scale: 1, duration: 0.7, ease: "elastic.out(1, 0.45)" }).to(pixels, { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: "back.out(2.2)" }, 0.15).to(grow, { scaleX: 1, duration: 0.9, ease: "expo.inOut" }, 0.5).to(maestro, { y: 0, duration: 0.8, stagger: { each: 0.045, from: "end" }, ease: "expo.out" }, 0.95).to(rules, { scaleX: 1, duration: 0.8, stagger: 0.08, ease: "expo.inOut" }, 0.95).to(studio, { y: 0, duration: 0.75, stagger: 0.045, ease: "expo.out" }, 1.2).fromTo(caption, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.6, ease: "expo.out" }, 1.5).addLabel("exit", 2.35).to(caption, { opacity: 0, y: -8, duration: 0.3, ease: "power2.in" }, "exit").to(
        wrap,
        {
          x: () => target().x,
          y: () => target().y,
          scale: () => target().s,
          transformOrigin: "0 0",
          duration: 1.05,
          ease: "expo.inOut"
        },
        "exit"
      ).to(q("[data-layer='papier']"), { clipPath: "inset(0% 0% 100% 0%)", duration: 0.95, ease: "expo.inOut" }, "exit+=0.05").to(q("[data-layer='royal']"), { clipPath: "inset(0% 0% 100% 0%)", duration: 0.95, ease: "expo.inOut" }, "exit+=0.2").add(() => {
        release();
        finishIntro();
      }, "exit+=0.6");
      const hurry = () => {
        tl.timeScale(3.5);
        off();
      };
      const evts = ["pointerdown", "keydown", "wheel", "touchstart"];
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
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { ref: root, className: "ms-intro", "aria-hidden": true, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-layer": "royal", className: "absolute inset-0 bg-[var(--ms-royal)]" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-layer": "papier", className: "absolute inset-0 bg-[var(--ms-papier)]" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 flex flex-col items-center justify-center px-[var(--gutter)]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-logo": true, className: "ms-intro-logo", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: VB, className: "block h-auto w-full overflow-visible", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("defs", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("clipPath", { id: "ms-intro-clip-bloc", children: /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { "data-i": "bloc", x: BLOCK.x, y: BLOCK.y, width: BLOCK.w, height: BLOCK.h }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("clipPath", { id: "ms-intro-clip-studio", children: /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: STUDIO_BOX.x, y: STUDIO_BOX.y, width: STUDIO_BOX.w, height: STUDIO_BOX.h }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { "data-i": "bloc", "data-hide": true, x: BLOCK.x, y: BLOCK.y, width: BLOCK.w, height: BLOCK.h, fill: "#2B4BFF" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("g", { clipPath: "url(#ms-intro-clip-bloc)", fill: "#FFFFFF", children: MAESTRO_GLYPHS.map((g) => /* @__PURE__ */ jsxRuntimeExports.jsx("g", { "data-i": "m", "data-hide": true, children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { transform: g.t, d: g.d }) }, g.t)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { "data-i": "filet", "data-hide": true, x: "1437.96", y: "329.90", width: "574.69", height: "10.50", fill: "#0A0B14" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { "data-i": "filet", "data-hide": true, x: "1437.96", y: "659.60", width: "574.69", height: "10.50", fill: "#0A0B14" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("g", { clipPath: "url(#ms-intro-clip-studio)", fill: "#0A0B14", children: STUDIO_GLYPHS.map((g) => /* @__PURE__ */ jsxRuntimeExports.jsx("g", { "data-i": "s", "data-hide": true, children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { transform: g.t, d: g.d }) }, g.t)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "1301.44", y: "294.18", width: "71.44", height: "71.44", fill: "#F7F7F4" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { "data-i": "jaune", className: "ms-intro-beat", x: "1311.94", y: "304.68", width: "50.44", height: "50.44", fill: "#FFC83D" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { "data-i": "px", x: "1376.28", y: "324.86", width: "29.25", height: "29.25", fill: "#3EE7FF" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { "data-i": "px", x: "1376.28", y: "362.28", width: "19.89", height: "19.89", fill: "#18A0FF" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { "data-i": "px", x: "1376.28", y: "390.33", width: "13.53", height: "13.53", fill: "#0D6AD8" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { "data-caption": true, className: "eyebrow mt-8 text-[var(--ms-ardoise)] opacity-0", children: "Studio de création visuelle" })
    ] })
  ] });
}
let last = null;
if (typeof window !== "undefined") {
  window.addEventListener(
    "click",
    (e) => {
      const a = e.target?.closest?.("a[href*='/portfolio/']");
      if (!a) return;
      const m = new URL(a.href, location.href).pathname.match(/^\/portfolio\/([^/]+)\/?$/);
      if (!m) return;
      const box = (a.querySelector("img") ?? a).getBoundingClientRect();
      last = {
        slug: decodeURIComponent(m[1]),
        left: box.left,
        top: box.top,
        width: box.width,
        height: box.height,
        at: Date.now()
      };
    },
    { capture: true }
  );
}
function ficheOrigin(slug) {
  const o = last;
  if (!o || o.slug !== slug || Date.now() - o.at > 6e3 || o.width < 4) return null;
  return o;
}
function NotFoundComponent() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-surface": "papier", className: "flex min-h-screen items-center px-[var(--gutter)] pt-24", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "eyebrow text-[var(--ms-royal)]", children: "Erreur 404" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "t-hero mt-4", children: "Page introuvable" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5 text-[var(--ms-ardoise)]", children: "Cette page n'existe pas ou a été déplacée. Les projets restent accessibles depuis l'archive." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 flex flex-wrap gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/portfolio", className: "btn", children: "Voir les projets" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "btn btn-ghost", children: "Accueil" })
    ] })
  ] }) });
}
function ErrorComponent({ error, reset }) {
  const router2 = useRouter();
  reactExports.useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-surface": "papier", className: "flex min-h-screen items-center px-[var(--gutter)] pt-24", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "t-h2", children: "Cette page n'a pas pu se charger" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-[var(--ms-ardoise)]", children: "Une erreur est survenue. Réessayez, ou revenez à l'accueil." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 flex flex-wrap gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => {
        router2.invalidate();
        reset();
      }, className: "btn", children: "Réessayer" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "/", className: "btn btn-ghost", children: "Accueil" })
    ] })
  ] }) });
}
const SITE_TITLE = "Maestro Studio — Identités visuelles, campagnes et affiches";
const SITE_DESCRIPTION = "Maestro Studio conçoit des identités visuelles, des campagnes pour les réseaux sociaux, des affiches et des supports imprimés. Studio de création en préparation, fondé par Pélé Ouattara.";
const Route$7 = createRootRouteWithContext()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { title: SITE_TITLE },
      { name: "description", content: SITE_DESCRIPTION },
      { name: "author", content: "Maestro Studio" },
      { name: "theme-color", content: "#2B4BFF" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Maestro Studio" },
      { property: "og:title", content: SITE_TITLE },
      { property: "og:description", content: SITE_DESCRIPTION },
      { property: "og:image", content: abs("/brand/og-maestro-studio.png") },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:locale", content: "fr_FR" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: SITE_TITLE },
      { name: "twitter:description", content: SITE_DESCRIPTION },
      { name: "twitter:image", content: "/brand/og-maestro-studio.png" }
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "icon", type: "image/x-icon", href: "/favicon.ico", sizes: "any" },
      { rel: "icon", type: "image/png", sizes: "32x32", href: "/favicon-32.png" },
      { rel: "icon", type: "image/png", sizes: "192x192", href: "/favicon-192.png" },
      { rel: "apple-touch-icon", sizes: "180x180", href: "/favicon-180.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800&family=Instrument+Sans:wght@400..700&display=swap"
      }
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Maestro Studio",
          description: SITE_DESCRIPTION,
          email: CONTACT.email,
          logo: "/favicon-512.png",
          founder: { "@type": "Person", name: "Pélé Ouattara" }
        })
      }
    ]
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent
});
function RootShell({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("html", { lang: "fr", suppressHydrationWarning: true, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("head", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("script", { dangerouslySetInnerHTML: { __html: INTRO_GATE } }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(HeadContent, {})
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("body", { children: [
      children,
      /* @__PURE__ */ jsxRuntimeExports.jsx(Scripts, {})
    ] })
  ] });
}
function RootComponent() {
  const { queryClient } = Route$7.useRouteContext();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(QueryClientProvider, { client: queryClient, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(LenisProvider, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(IntroLogo, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Navbar, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx("main", { id: "contenu", tabIndex: -1, className: "outline-none", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Footer, {})
  ] }) });
}
const $$splitComponentImporter$6 = () => import("./portfolio-BFsOu0JM.mjs");
const Route$6 = createFileRoute("/portfolio")({
  component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
const $$splitComponentImporter$5 = () => import("./contact-COagB3uz.mjs");
const Route$5 = createFileRoute("/contact")({
  head: () => ({
    meta: [{
      title: "Contact — Maestro Studio"
    }, {
      name: "description",
      content: "Parlons de votre projet : identité visuelle, affiche, campagne pour les réseaux sociaux ou support imprimé. Écrivez à Maestro Studio."
    }, {
      property: "og:title",
      content: "Contact — Maestro Studio"
    }, {
      property: "og:url",
      content: abs("/contact")
    }],
    links: [{
      rel: "canonical",
      href: abs("/contact")
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
const $$splitComponentImporter$4 = () => import("./admin-BCJWwOBH.mjs");
const Route$4 = createFileRoute("/admin")({
  ssr: false,
  head: () => ({
    meta: [{
      title: "Admin"
    }, {
      name: "robots",
      content: "noindex, nofollow"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
const $$splitComponentImporter$3 = () => import("./about-nqdADt9d.mjs");
const Route$3 = createFileRoute("/about")({
  head: () => ({
    meta: [{
      title: "Studio — Maestro Studio"
    }, {
      name: "description",
      content: "Maestro Studio, studio de création visuelle en préparation fondé par Pélé Ouattara : identités, campagnes, affiches et supports imprimés."
    }, {
      property: "og:title",
      content: "Studio — Maestro Studio"
    }, {
      property: "og:url",
      content: abs("/about")
    }],
    links: [{
      rel: "canonical",
      href: abs("/about")
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
const $$splitComponentImporter$2 = () => import("./index-DdUuD8o7.mjs");
const Route$2 = createFileRoute("/")({
  head: () => ({
    meta: [{
      title: "Maestro Studio — Des identités qui se reconnaissent, des créations qui se remarquent"
    }, {
      name: "description",
      content: "Maestro Studio conçoit des identités visuelles, des campagnes pour les réseaux sociaux, des affiches et des supports imprimés. Découvrez les réalisations et démarrez votre projet."
    }, {
      property: "og:title",
      content: "Maestro Studio"
    }, {
      property: "og:url",
      content: abs("/")
    }],
    links: [{
      rel: "canonical",
      href: abs("/")
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
const $$splitComponentImporter$1 = () => import("./portfolio.index-BHoz0PWP.mjs");
const Route$1 = createFileRoute("/portfolio/")({
  validateSearch: (s) => isCategory(s.categorie) ? {
    categorie: s.categorie
  } : {},
  head: () => ({
    meta: [{
      title: "Projets — Maestro Studio"
    }, {
      name: "description",
      content: "Toutes les réalisations : identités visuelles, affiches et événements, visuels promotionnels, réseaux sociaux, édition et textile."
    }, {
      property: "og:title",
      content: "Projets — Maestro Studio"
    }, {
      property: "og:url",
      content: abs("/portfolio")
    }],
    links: [{
      rel: "canonical",
      href: abs("/portfolio")
    }]
  }),
  ssr: false,
  pendingComponent: ArchiveSkeleton,
  component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
function ArchiveSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-surface": "papier", className: "min-h-screen bg-[var(--ms-papier)] pt-[calc(var(--header-h)+4rem)] pb-28", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-x", "aria-busy": true, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "eyebrow text-[var(--ms-royal)]", children: "Archive" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "t-mega mt-5", children: "Projets" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-10 flex gap-2", children: Array.from({
      length: 5
    }, (_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "skeleton h-9 w-28 rounded-full" }, i)) })
  ] }) });
}
function FicheSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-surface": "papier", className: "min-h-screen bg-[var(--ms-papier)] pt-[calc(var(--header-h)+4rem)]", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-x grid-12 gap-y-8", "aria-busy": true, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "col-span-12 lg:col-span-6 skeleton aspect-[4/5]" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-12 lg:col-span-5 lg:col-start-8 space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "skeleton h-16 w-full" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "skeleton h-4 w-2/3" })
    ] })
  ] }) });
}
const $$splitComponentImporter = () => import("./portfolio._slug-Cdok4uYp.mjs");
const Route = createFileRoute("/portfolio/$slug")({
  ssr: false,
  head: ({
    params
  }) => ({
    meta: [{
      title: `${params.slug.replace(/-/g, " ")} — Maestro Studio`
    }, {
      property: "og:title",
      content: `${params.slug.replace(/-/g, " ")} — Maestro Studio`
    }, {
      property: "og:url",
      content: abs(`/portfolio/${params.slug}`)
    }],
    links: [{
      rel: "canonical",
      href: abs(`/portfolio/${params.slug}`)
    }]
  }),
  pendingComponent: FicheSkeleton,
  component: lazyRouteComponent($$splitComponentImporter, "component")
});
const PortfolioRoute = Route$6.update({
  id: "/portfolio",
  path: "/portfolio",
  getParentRoute: () => Route$7
});
const ContactRoute = Route$5.update({
  id: "/contact",
  path: "/contact",
  getParentRoute: () => Route$7
});
const AdminRoute = Route$4.update({
  id: "/admin",
  path: "/admin",
  getParentRoute: () => Route$7
});
const AboutRoute = Route$3.update({
  id: "/about",
  path: "/about",
  getParentRoute: () => Route$7
});
const IndexRoute = Route$2.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$7
});
const PortfolioIndexRoute = Route$1.update({
  id: "/",
  path: "/",
  getParentRoute: () => PortfolioRoute
});
const PortfolioSlugRoute = Route.update({
  id: "/$slug",
  path: "/$slug",
  getParentRoute: () => PortfolioRoute
});
const PortfolioRouteChildren = {
  PortfolioSlugRoute,
  PortfolioIndexRoute
};
const PortfolioRouteWithChildren = PortfolioRoute._addFileChildren(
  PortfolioRouteChildren
);
const rootRouteChildren = {
  IndexRoute,
  AboutRoute,
  AdminRoute,
  ContactRoute,
  PortfolioRoute: PortfolioRouteWithChildren
};
const routeTree = Route$7._addFileChildren(rootRouteChildren)._addFileTypes();
const getRouter = () => {
  const queryClient = new QueryClient();
  const router2 = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0
  });
  return router2;
};
const router = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  getRouter
}, Symbol.toStringTag, { value: "Module" }));
export {
  ARCHIVE_CONTEXT_KEY as A,
  bySlug as B,
  CategoryIcon as C,
  countByCategory as D,
  router as E,
  FicheSkeleton as F,
  Logo as L,
  MailIcon as M,
  NotchMark as N,
  Pixels as P,
  Route$1 as R,
  SceneLabel as S,
  TOOL_PRESETS as T,
  WhatsAppIcon as W,
  categoryOf as a,
  categoryMeta as b,
  cn as c,
  ToolIcon as d,
  ProjectImage as e,
  coverTransitionName as f,
  manifest as g,
  ToolList as h,
  CATEGORIES as i,
  contextOf as j,
  cleanTitle as k,
  archiveReturn as l,
  mediaOf as m,
  notchedRect as n,
  readArchiveContext as o,
  prefersReducedMotion as p,
  onIntroDone as q,
  relRect as r,
  ficheOrigin as s,
  toolOf as t,
  useScene as u,
  Route as v,
  prettyClient as w,
  relatedTo as x,
  cleanDescription as y,
  isCategory as z
};
