/**
 * Editorial selection for the home page. Every slug is an existing published
 * project; titles and facts come from the projects table. Pieces whose project
 * is no longer published are dropped once the collection has loaded.
 */
import type { CategorySlug } from "./studio";

export type Chapter = {
  id: string;
  number: string;
  kicker: string;
  title: string;
  /** Facts shown under the title: structure, year, deliverable. */
  facts: string[];
  text: string;
  /** Main project the "Voir le projet" link opens. */
  lead: string;
  pieces: { slug: string; caption: string }[];
};

export const CAMPAIGN: Chapter = {
  id: "ecmarket",
  number: "01",
  kicker: "Campagne",
  title: "ECMarket, du teaser à l'offre",
  facts: ["ElectroCenter", "2026", "Au sein de l'équipe"],
  text:
    "Lancement de la boutique électronique en ligne d'ElectroCenter : enquête avant l'ouverture, teaser, visuel de lancement, remerciements et offre de goodies, dans un même univers bleu tech.",
  lead: "teaser-lancement-ecmarket-bientot-disponible",
  pieces: [
    { slug: "affiche-enquete-ecmarket", caption: "Enquête" },
    { slug: "teaser-lancement-ecmarket-bientot-disponible", caption: "Teaser" },
    { slug: "visuel-publicitaire-lancement-ecmarket", caption: "Lancement" },
    { slug: "post-engagement-ecmarket-merci-pour-vos-avis", caption: "Remerciements" },
    { slug: "visuel-promotionnel-ecmarket-vous-gate", caption: "Offre" },
  ],
};
/** Index, inside CAMPAIGN.pieces, of the visual shown in the opening frame. */
export const CAMPAIGN_HERO_INDEX = 1;

export const POSTER: Chapter = {
  id: "inp-code",
  number: "02",
  kicker: "Affiche",
  title: "INP Code Competition",
  facts: ["Club Informatique INP-HB", "2026", "Collaboration associative"],
  text:
    "Annonce d'un quiz en direct du club INP{CODE} : univers gaming sombre, aperçu de l'interface du quiz, système de score et QR code de participation.",
  lead: "affiche-competition-inp-code-competition",
  pieces: [{ slug: "affiche-competition-inp-code-competition", caption: "Affiche" }],
};

export const EVENT: Chapter = {
  id: "full-white",
  number: "03",
  kicker: "Événement",
  title: "Full White Brunch Party",
  facts: ["2026", "Teaser et affiche officielle"],
  text:
    "Deux temps pour un même événement : un teaser à l'écriture manuscrite pour annoncer la date, puis l'affiche officielle avec sa typographie en volume, ses palmiers et son ambiance piscine.",
  lead: "affiche-officielle-full-white-brunch-party",
  pieces: [
    { slug: "coming-soon-full-white-brunch-party", caption: "Teaser — annonce" },
    { slug: "affiche-officielle-full-white-brunch-party", caption: "Affiche officielle" },
  ],
};

export const IDENTITIES: Chapter = {
  id: "identites",
  number: "04",
  kicker: "Identités visuelles",
  title: "Quatre marques, quatre signatures",
  facts: ["2026", "Logos"],
  text:
    "Une application de gestion financière, une marque technologique, une boutique de sport et un club informatique : chaque logo part de l'activité et de son public.",
  lead: "creation-de-logo-mondjai",
  pieces: [
    { slug: "creation-de-logo-mondjai", caption: "MonDjai" },
    { slug: "creation-de-logo-i-technora", caption: "i-Technora" },
    { slug: "creation-de-logo-athlete-store", caption: "Athlète Store" },
    { slug: "creation-de-logo-inp-code-club-informatique", caption: "INP{CODE}" },
  ],
};

export const TEXTILE: Chapter = {
  id: "collection-404",
  number: "05",
  kicker: "Textile",
  title: "Collection 404",
  facts: ["@pelestorm", "2026", "Projet personnel"],
  text:
    "Deux t-shirts noirs pour une marque personnelle à l'humour geek : un tampon « Not Found » et sa mascotte, puis un visage minimaliste et un 404 en pixel art.",
  lead: "mockup-t-shirt-collection-404-pixel-art",
  pieces: [
    { slug: "mockup-t-shirt-collection-404-not-found", caption: "404 Not Found" },
    { slug: "mockup-t-shirt-collection-404-pixel-art", caption: "404 Pixel Art" },
  ],
};

export const CHAPTERS = [CAMPAIGN, POSTER, EVENT, IDENTITIES, TEXTILE];

/* ------------------------------------------------------------------ */
/* Expertises                                                          */
/* ------------------------------------------------------------------ */

export type Expertise = {
  category: CategorySlug;
  title: string;
  deliverable: string;
  receives: string;
  preview: string;
  examples: string[];
};

export const EXPERTISES: Expertise[] = [
  {
    category: "identite",
    title: "Identité visuelle",
    deliverable: "Logo, déclinaisons, fichiers",
    receives:
      "Un logo construit à partir de votre activité, ses versions couleur et monochrome, et des fichiers prêts pour l'écran et l'impression.",
    preview: "creation-de-logo-inp-code-club-informatique",
    examples: ["creation-de-logo-i-technora", "logo-final-club-robotique-inp-hb", "creation-de-logo-athlete-store"],
  },
  {
    category: "affiches",
    title: "Affiches & événements",
    deliverable: "Affiche, teaser, formats",
    receives:
      "L'affiche principale de votre événement, un teaser pour l'annoncer et les formats nécessaires pour l'impression et les réseaux sociaux.",
    preview: "affiche-evenement-lancement-club-robotique-inp-hb",
    examples: ["affiche-session-01-apprendre-html-css-js", "conference-max-urbain", "affiche-seminaire-2026-ce-jesus-2e-edition"],
  },
  {
    category: "publicite",
    title: "Visuels promotionnels",
    deliverable: "Offre, lancement, produit",
    receives:
      "Des visuels qui présentent clairement une offre, un prix ou un lancement, avec les informations utiles pour commander : tarifs, contacts, QR code.",
    preview: "creperie-en-ligne-terre-promise",
    examples: ["visuel-publicitaire-lancement-ecmarket", "flyer-promotionnel-vente-de-maillots-can-2025", "teaser-produit-application-veritas"],
  },
  {
    category: "reseaux-sociaux",
    title: "Réseaux sociaux",
    deliverable: "Posts, carrousels, temps forts",
    receives:
      "Une série de publications cohérentes avec votre marque : temps forts, vœux, engagement et carrousels, aux formats de chaque plateforme.",
    preview: "post-engagement-bon-debut-de-semaine",
    examples: ["ramadan-kareem", "post-sensibilisation-novembre-bleu-ecmarket", "thumbnail-tiktok-simulation-d-attaque-par-ransomware"],
  },
  {
    category: "edition-textile",
    title: "Édition & textile",
    deliverable: "Couverture, t-shirt, impression",
    receives:
      "Des couvertures, t-shirts et supports imprimés, avec des fichiers préparés pour la fabrication.",
    preview: "couverture-de-livre-l-envers-de-la-partition",
    examples: ["couverture-de-livre-l-envers-de-la-partition", "mockup-t-shirt-collection-404-not-found", "mockup-t-shirt-collection-404-pixel-art"],
  },
];
