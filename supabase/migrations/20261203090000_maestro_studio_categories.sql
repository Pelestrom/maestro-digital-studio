-- Maestro Studio: classify projects by their actual deliverable.
-- Mirrors SLUG_CATEGORY in src/lib/studio.ts (the site reads both, so it is
-- correct before and after this migration). Reversible: the previous values
-- are kept in projects.legacy_category.

ALTER TABLE public.projects ADD COLUMN IF NOT EXISTS legacy_category TEXT;
UPDATE public.projects SET legacy_category = category WHERE legacy_category IS NULL;

UPDATE public.projects SET category = 'identite' WHERE slug IN (
  'creation-de-logo-i-technora',
  'creation-de-logo-mondjai',
  'creation-de-logo-athlete-store',
  'logo-final-club-robotique-inp-hb',
  'creation-de-logo-inp-code-club-informatique'
);

UPDATE public.projects SET category = 'affiches' WHERE slug IN (
  'affiche-formation-iot-chaine-du-froid',
  'conference-max-urbain',
  'affiche-officielle-full-white-brunch-party',
  'coming-soon-full-white-brunch-party',
  'affiche-evenement-lancement-club-robotique-inp-hb',
  'affiche-session-01-apprendre-html-css-js',
  'affiche-competition-inp-code-competition',
  'affiche-seminaire-2026-ce-jesus-2e-edition'
);

UPDATE public.projects SET category = 'publicite' WHERE slug IN (
  'flyer-promotionnel-vente-de-maillots-can-2025',
  'promotionnel-abonnement-canva-pro',
  'vente-de-leds-electrocenter',
  'creperie-en-ligne-terre-promise',
  'jeux-steam-pc-spider-man',
  'studio-perro-design',
  'lead-generation-canva-pro-gratuit',
  'visuel-publicitaire-lancement-ecmarket',
  'teaser-lancement-ecmarket-bientot-disponible',
  'teaser-produit-application-veritas',
  'visuel-promotionnel-ecmarket-vous-gate'
);

UPDATE public.projects SET category = 'reseaux-sociaux' WHERE slug IN (
  'post-engagement-bon-debut-de-semaine',
  'happy-mother-s-day',
  'bonne-fete-de-pentecote',
  'joyeuse-fete-de-tabaski',
  'concours-electrochallenge-recompenses',
  'ramadan-kareem',
  'carousel-reseaux-sociaux-formation-iot-chaine-du-froid',
  'carte-de-presentation-membre-designer-electrocenter',
  'post-anniversaire',
  'thumbnail-tiktok-simulation-d-attaque-par-ransomware',
  'welcome-to-august',
  'visuel-contenu-cyber-concepteur-de-malware',
  'post-engagement-ecmarket-merci-pour-vos-avis',
  'post-temoignage-commande-recue-electrocenter',
  'post-sensibilisation-novembre-bleu-ecmarket',
  'affiche-enquete-ecmarket',
  'post-community-management-bon-week-end-ecmarket'
);

UPDATE public.projects SET category = 'edition-textile' WHERE slug IN (
  'couverture-de-livre-l-envers-de-la-partition',
  'mockup-t-shirt-collection-404-not-found',
  'mockup-t-shirt-collection-404-pixel-art'
);

-- Any project added later with a legacy value
UPDATE public.projects SET category = CASE category
  WHEN 'branding' THEN 'identite'
  WHEN 'social-media' THEN 'reseaux-sociaux'
  WHEN 'print' THEN 'edition-textile'
  ELSE category END
WHERE category IN ('branding', 'social-media', 'print');

-- Placeholder testimonials (seed data, not real clients): never published.
UPDATE public.testimonials SET is_visible = false WHERE id IN (
  'da94e175-ec3a-45c1-9090-fcc87829a252',
  'ae40e7e0-170f-4098-bffd-cb8f75519e85',
  '02f0e442-90c6-4611-b331-1787bd7a902d'
);
