/**
 * Maestro Studio — content model built on top of the Supabase `projects` table.
 *
 * The database stays the single source of truth for projects. This module only:
 *  - classifies each project by its real deliverable (the legacy `branding` bucket
 *    held posters, promos and social posts);
 *  - derives the real context of a project (personal, collaboration, client);
 *  - resolves locally optimised media generated from the same covers.
 */
import manifest from "@/data/media-manifest.json";

export type Row = Record<string, any>;

/* ------------------------------------------------------------------ */
/* Deliverable taxonomy                                                */
/* ------------------------------------------------------------------ */

export const CATEGORIES = [
  {
    slug: "identite",
    label: "Identité visuelle",
    short: "Identités",
    deliverable: "Logo et déclinaisons",
  },
  {
    slug: "affiches",
    label: "Affiches & événements",
    short: "Affiches",
    deliverable: "Affiche, teaser, formats réseaux",
  },
  {
    slug: "publicite",
    label: "Visuels promotionnels",
    short: "Promotion",
    deliverable: "Offre, lancement, produit",
  },
  {
    slug: "reseaux-sociaux",
    label: "Réseaux sociaux",
    short: "Réseaux sociaux",
    deliverable: "Posts, carrousels, temps forts",
  },
  {
    slug: "edition-textile",
    label: "Édition & textile",
    short: "Édition & textile",
    deliverable: "Couverture, t-shirt, impression",
  },
] as const;

export type CategorySlug = (typeof CATEGORIES)[number]["slug"];
const CATEGORY_SLUGS = new Set<string>(CATEGORIES.map((c) => c.slug));

/**
 * Reclassification of the existing projects by deliverable.
 * Mirrors supabase/migrations/20261203090000_maestro_studio_categories.sql so the
 * site is correct before and after that migration is applied.
 */
const SLUG_CATEGORY: Record<string, CategorySlug> = {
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
  "mockup-t-shirt-collection-404-pixel-art": "edition-textile",
};

/** Legacy category values (admin entries made before the migration). */
const LEGACY_CATEGORY: Record<string, CategorySlug> = {
  branding: "identite",
  "social-media": "reseaux-sociaux",
  print: "edition-textile",
  "photo-editing": "reseaux-sociaux",
  "web-ui": "publicite",
  presentation: "publicite",
};

export function categoryOf(p: Row): CategorySlug {
  const db = String(p.category ?? "");
  if (CATEGORY_SLUGS.has(db)) return db as CategorySlug;
  return SLUG_CATEGORY[p.slug as string] ?? LEGACY_CATEGORY[db] ?? "reseaux-sociaux";
}

export function categoryMeta(slug: string) {
  return CATEGORIES.find((c) => c.slug === slug) ?? CATEGORIES[3];
}

export function isCategory(v: unknown): v is CategorySlug {
  return typeof v === "string" && CATEGORY_SLUGS.has(v);
}

/* ------------------------------------------------------------------ */
/* Real context: personal work, collaboration, client                  */
/* ------------------------------------------------------------------ */

export type ContextKind = "personnel" | "collaboration" | "client";

export type ProjectContext = {
  kind: ContextKind;
  label: string;
  /** Who the work was made for or with, when it is documented. */
  structure?: string;
};

const PERSONAL = /^(moi[\s-]?m[eê]me|ouattara p[ée]l[ée]|p[ée]l[ée] ouattara|pelest(r|or)o?m)$/i;
const ELECTROCENTER = /electro\s*center|ecmarket/i;
const INPHB = /inp[\s-]?hb/i;

export function prettyClient(raw: unknown): string | undefined {
  const c = String(raw ?? "").trim();
  if (!c) return undefined;
  if (/^electro\s*center$/i.test(c)) return "ElectroCenter";
  if (/^ecmarket$/i.test(c)) return "ECMarket";
  if (/club\s*(informatique)/i.test(c) && INPHB.test(c)) return "Club Informatique INP-HB";
  if (/club\s*robotique/i.test(c)) return "Club Robotique INP-HB";
  return c;
}

export function contextOf(p: Row): ProjectContext | undefined {
  const raw = String(p.client ?? "").trim();
  if (!raw) return undefined;
  if (PERSONAL.test(raw)) return { kind: "personnel", label: "Projet personnel" };
  const structure = prettyClient(raw);
  if (ELECTROCENTER.test(raw) || ELECTROCENTER.test(String(p.title ?? "")))
    return { kind: "collaboration", label: "Au sein de l'équipe ElectroCenter", structure: "ElectroCenter" };
  if (INPHB.test(raw)) return { kind: "collaboration", label: "Collaboration associative", structure };
  return { kind: "client", label: "Projet client", structure };
}

/* ------------------------------------------------------------------ */
/* Media                                                               */
/* ------------------------------------------------------------------ */

type ManifestEntry = { w: number; h: number; src: Record<string, string> };
const MEDIA = manifest as Record<string, ManifestEntry>;

export type Media = {
  /** Best default source. */
  src: string;
  srcSet?: string;
  /** Intrinsic ratio, used to reserve space before load. */
  width?: number;
  height?: number;
  /** Original upload, used by the zoom view. */
  original?: string;
};

export function mediaOf(p: Row | undefined): Media | undefined {
  if (!p) return undefined;
  const local = MEDIA[p.slug as string];
  const original = (p.cover_image as string) || undefined;
  if (local) {
    return {
      src: local.src["1280"],
      srcSet: `${local.src["640"]} 640w, ${local.src["1280"]} 1280w`,
      width: local.w,
      height: local.h,
      original: original ?? local.src["1280"],
    };
  }
  return original ? { src: original, original } : undefined;
}

/* ------------------------------------------------------------------ */
/* Lists                                                               */
/* ------------------------------------------------------------------ */

export function countByCategory(projects: Row[]) {
  const counts: Record<string, number> = {};
  for (const p of projects) {
    const c = categoryOf(p);
    counts[c] = (counts[c] ?? 0) + 1;
  }
  return counts;
}

export function bySlug(projects: Row[]) {
  const map = new Map<string, Row>();
  for (const p of projects) map.set(p.slug as string, p);
  return map;
}

/** Related works: same deliverable first, then same client, newest first. */
export function relatedTo(project: Row, all: Row[], limit = 3) {
  const cat = categoryOf(project);
  const client = prettyClient(project.client);
  const score = (p: Row) =>
    (categoryOf(p) === cat ? 2 : 0) + (client && prettyClient(p.client) === client ? 1 : 0);
  return all
    .filter((p) => p.id !== project.id)
    .map((p) => ({ p, s: score(p) }))
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s || Number(b.p.year ?? 0) - Number(a.p.year ?? 0))
    .slice(0, limit)
    .map((x) => x.p);
}

export const cleanTitle = (t: unknown) => String(t ?? "").trim();

/** Fix the one known typo coming from the database without rewriting content. */
export function cleanDescription(d: unknown) {
  const s = String(d ?? "").trim();
  return s.replace(/^onception\b/, "Conception");
}

/** sessionStorage key: filter and scroll position when a fiche was opened from the archive. */
export const ARCHIVE_CONTEXT_KEY = "ms:archive-context";

export type ArchiveContext = { categorie: string | null; slug?: string; y?: number };

/**
 * Set when the visitor goes back from a fiche to the archive (back link or
 * browser history): the archive then restores the exact scroll position.
 */
export const archiveReturn = { pending: false };

export function readArchiveContext(): ArchiveContext | null {
  try {
    const raw = sessionStorage.getItem(ARCHIVE_CONTEXT_KEY);
    return raw ? (JSON.parse(raw) as ArchiveContext) : null;
  } catch {
    return null;
  }
}
