# Maestro Studio — livraison de la refonte

Complète `01-direction-artistique-storyboard.md` (audit, direction artistique, storyboard).
État au 3 décembre 2026. Rien n'est encore commité.

## 1. Le parcours livré

| Scène | Ordinateur (≥ 1024 px) | Téléphone |
| --- | --- | --- |
| Intro du logo | Au premier chargement de la session : le carré jaune bat pendant le chargement, les pixels tombent, le bloc royal sort de l'encoche, MAESTRO puis STUDIO montent, et le logo rejoint sa place dans l'en-tête pendant que l'écran se lève en deux bandes (papier puis royal). Environ 3 s ; un clic, une touche ou la molette l'accélèrent. `?intro` dans l'adresse la rejoue. | Identique, logo à 82 % de la largeur. |
| 0. Ouverture | Titre en 4 lignes masquées, cadre royal à encoche, ~1 s. Au défilement, le titre sort, le cadre devient la scène royale, le teaser ECMarket tient le centre, puis les 5 pièces de la campagne s'alignent avec leur légende. | Même contenu empilé ; la surface royale s'ouvre depuis un cadre, les pièces défilent horizontalement. |
| 1–5. Projets sélectionnés | ECMarket (campagne), INP Code Competition (affiche sur nuit), Full White Brunch Party (teaser puis affiche officielle dans le même cadre), quatre identités (le logo MonDjai passe de pleine échelle à sa place dans la grille), Collection 404 (t-shirts). Compteur « 0X / 05 ». | Chaque chapitre en pile, apparitions courtes. |
| Expertises | Aperçu à gauche (vraies réalisations), liste à droite ; survol ou focus clavier = aperçu, clic = détails. | Accordéons. |
| Processus | Étape / visuel / explication changent ensemble, cadre fixe, barre de progression ; réversible. | Étapes verticales. |
| Studio | Portrait révélé dans un cadre, nom, rôle, 3 faits vérifiables (chiffres calculés depuis la base). | Empilé. |
| Témoignages | Masqués tant qu'aucun témoignage authentique n'est publié. | — |
| Contact | Surface royale qui s'ouvre jusqu'au plein écran, formulaire. | Idem, simplifié. |

Pages : `/portfolio` (archive filtrable), `/portfolio/:slug` (fiche), `/about` (Studio), `/contact`.
L'en-tête propose Accueil, Projets, Expertises, Studio et le bouton de contact.

**Ouverture d'une fiche.** Un rideau royal naît de l'affiche cliquée et remplit l'écran (il masque aussi le chargement). La catégorie et le titre y montent, puis il se lève. L'affiche arrive avec une légère bascule en 3D, suivie des informations l'une après l'autre. Sur une visite directe, seule l'arrivée est jouée. Ce rideau remplace la transition d'image partagée (View Transitions) de la version précédente.
Les URL publiques sont inchangées : aucune redirection n'est nécessaire.

## 2. Modifications réalisées

**Marque et identité**
- Logos officiels recadrés en SVG pour chaque fond (papier, blanc, nuit, royal) et icône M.
- Favicons 16 à 512 px, image de partage 1200×630, logo pour l'e-mail.
- Palette relevée dans les fichiers du logo : royal `#2B4BFF`, nuit `#0A0B14`, jaune `#FFC83D`, cyan `#3EE7FF`, ciel `#18A0FF`, azur `#0D6AD8`.
- Typographies : Barlow Condensed (titres) et Instrument Sans (texte).
- L'en-tête change de couleur selon la surface qu'il recouvre.

**Contenu**
- Les 44 projets sont reclassés par livrable réel. L'ancienne catégorie « branding » regroupait des affiches, des promotions et des posts.
- Nouvelles catégories avec leur nombre de projets : Identité visuelle 5, Affiches & événements 8, Visuels promotionnels 11, Réseaux sociaux 17, Édition & textile 3.
- Chaque fiche indique son contexte : projet personnel, au sein de l'équipe ElectroCenter, collaboration associative (INP-HB) ou projet client.
- Tous les chiffres affichés sont calculés depuis la base : aucun « 100+ projets ».
- Les 3 témoignages d'exemple ne sont jamais affichés.
- Typographie française : espaces insécables avant « : » et « ? », et dans les guillemets.
- Messages d'erreur du formulaire réécrits.

**Archive et fiches**
- Filtres compacts : seules les catégories qui contiennent des projets apparaissent, avec leur nombre.
- Le filtre et la position exacte de défilement sont restaurés au retour d'une fiche, par le lien « Retour » comme par le bouton Précédent du navigateur.
- Filtres accompagnés d'une icône par catégorie ; sur téléphone, le filtre actif est ramené à l'écran.
- Affiches en 3D : à la souris, la carte s'incline (6° au plus) avec un reflet ; au défilement, les cartes se redressent en entrant à l'écran.
- Outils de la fiche affichés avec l'icône de l'application (Canva, DALL·E / ChatGPT, Photoshop), aussi dans la section Studio.
- Agrandissement accessible : Échap ferme la vue, le focus revient sur le visuel.
- Projets liés : les autres identités sont proposées après un logo.
- Squelettes de chargement, et états d'erreur, de liste vide et de filtre vide bien distincts.

**Médias**
- Les 44 couvertures sont exportées en WebP 640 et 1280 px : 5,3 Mo pour les 88 fichiers, alors qu'une seule couverture d'origine pesait jusqu'à 903 Ko. Le navigateur charge la taille adaptée à l'écran.
- Les dimensions sont réservées pour éviter les sauts de mise en page ; les images sous la ligne de flottaison sont chargées à la demande.

**Mouvement** (`src/lib/motion.ts`)
- GSAP, ScrollTrigger et Lenis partagent une seule horloge. Chaque scène a des états de départ et de fin définis, et tout est nettoyé au changement de page et au redimensionnement.
- Le contenu est écrit dans son état final : si une animation échoue, la page reste lisible.
- Mouvement réduit : pas de défilement doux, pas d'épinglage, états finaux directs.
- Les apparitions utilisent l'opacité, donc le contenu reste joignable au clavier. Si le focus tombe sur un élément encore masqué, la scène passe à son état de repos.
- Le curseur natif est conservé ; l'ancien loader et le curseur personnalisé ont été retirés, remplacés par l'intro du logo.
- L'intro est décidée avant le premier affichage par un petit script dans `<head>` (`src/lib/intro.ts`) : pas d'intro sans JavaScript, ni en mouvement réduit, ni sur `/admin`. Si l'application n'a pas démarré au bout de 6 s, la page s'affiche sans intro.

**Sécurité et SEO**
- `console.log(import.meta.env)` retiré du client : il exposait la clé Resend dans le bundle.
- La clé est désormais lue uniquement côté serveur, via `RESEND_API_KEY`.
- URL canoniques et Open Graph absolues ; données structurées Organization.
- `sitemap.xml` avec les 48 URL, `robots.txt` qui exclut `/admin`.

**Base de données** : `supabase/migrations/20261203090000_maestro_studio_categories.sql`
- Applique les nouvelles catégories.
- Conserve l'ancienne valeur dans `legacy_category`.
- Masque les 3 témoignages d'exemple.
- Le site fonctionne déjà avant cette migration : la correspondance est aussi dans `src/lib/studio.ts`.

## 3. Vérifications effectuées

- `tsc --noEmit` : OK.
- `npm run build` (preset Vercel) : OK.
- Aucune clé secrète trouvée dans les fichiers client générés.
- ESLint sur les fichiers modifiés : 0 erreur nouvelle.
  - Restent des `any` dans le code d'administration existant.
  - Les fins de ligne CRLF signalées par Prettier ne sont pas traitées.
- Captures du parcours complet :
  - à 1440×900, à chaque scène ;
  - à 390, 360 et 768 px ;
  - en mouvement réduit.
- Débordement horizontal vérifié à 360 px : aucun, sur l'accueil, l'archive et la page Studio.
- Navigation au clavier sur l'accueil (60 arrêts de tabulation) : chaque élément focalisé est visible et à l'écran.
  - Une seule exception : une apparition en cours (opacité 0,87).
  - Le lien d'évitement « Aller au contenu » est le premier arrêt.
- Expertises au clavier : le focus affiche l'aperçu, Entrée ouvre le panneau (`aria-expanded`).
- Formulaire :
  - un envoi vide affiche les erreurs, et le focus va sur le premier champ en erreur ;
  - les saisies sont conservées ;
  - les champs portent `aria-invalid` et `aria-describedby` ;
  - les types de projet se choisissent aux flèches.
  - Aucun envoi réel n'a été fait pendant les tests.
- Parcours archive → fiche → retour : le filtre est conservé et la position est restaurée au pixel près, avec ou sans Lenis.
- L'avertissement d'hydratation observé venait de l'outil de capture (Playwright masque le curseur de saisie) : ce n'est pas un défaut du site.

**Non vérifié**
- Comparaison avec la vidéo de référence : elle n'a pas été reçue.
- Appareils réels iOS et Android : seule l'émulation Chrome a été utilisée.
- Mesures Lighthouse et Web Vitals sur le build déployé.
- Envoi réel d'un message de bout en bout.

## 4. Points à valider

**Avant la mise en ligne**
1. **Révoquer la clé Resend actuelle** et en créer une nouvelle : l'ancienne a pu être exposée dans le bundle client. La déclarer sur Vercel sous le nom `RESEND_API_KEY`, sans préfixe `VITE_`.
2. **Vérifier un domaine dans Resend.** Avec l'expéditeur `onboarding@resend.dev`, Resend n'envoie qu'à l'adresse du compte : l'accusé de réception au visiteur ne partira pas. Le message, lui, est toujours enregistré en base, et la confirmation n'apparaît qu'après cet enregistrement.
3. **Appliquer la migration** des catégories.
4. Définir `SITE_URL` sur Vercel si le domaine change, puis mettre à jour `src/lib/site.ts`, `sitemap.xml` et `robots.txt`.

**Contenu**

5. Numéro WhatsApp :
   - le numéro enregistré `+2120777657432` contenait un « 0 » de trop ;
   - il est affiché comme `+212 7 77 65 74 32` ;
   - à confirmer.
6. Biographie : début de l'activité en 2024 sous le nom « Le Maestro du Digital », formulation « Fondateur et directeur artistique ».
7. Contextes :
   - ElectroCenter et ECMarket sont présentés comme du travail « au sein de l'équipe » : est-ce juste ?
   - Full White Brunch Party et MonDjai n'ont pas de client renseigné en base.
8. Les livrables de chaque expertise (« Ce que vous recevez »). L'UI/UX et le motion design ne sont pas proposés : aucune réalisation publiée ne les illustre.
9. Le portrait de la section Studio est la photo béret et gilet à losanges fournie le 4 décembre 2026, redimensionnée en WebP (720 et 1086 px, format 4:5), sans retouche.
10. Description du projet « Post Témoignage » : le client photographié a-t-il donné son accord pour cette publication ?

**Maintenance**

11. Les médias optimisés (`public/media/projets`, `src/data/media-manifest.json`) sont générés à partir des couvertures. Si une couverture change dans l'administration, le site retombe sur l'image d'origine tant qu'ils ne sont pas régénérés.
12. `sitemap.xml` est statique : l'actualiser quand un projet est ajouté.

## Mise à jour du 4 décembre 2026

- **Section Studio** : arrivée mise en scène.
  - Au défilement, le panneau nuit s'ouvre jusqu'aux bords et un grand mot « Studio » glisse en arrière-plan (ordinateur).
  - À l'entrée dans la zone de lecture, un bloc bleu roi balaie le cadre et dévoile le portrait. Suivent les carrés du logo, le nom mot par mot, les filets, les faits, le compteur des réalisations et les outils.
  - Avec le mouvement réduit, la section s'affiche directement dans son état final.
- **Défilement** :
  - une page ouverte (affiche, lien de l'en-tête) commence toujours en haut, même si l'on clique pendant que la page glisse encore ;
  - un lien vers la page déjà affichée remonte en haut de cette page ;
  - le retour à l'archive conserve sa position.
- **Contacts** : icônes e-mail et WhatsApp dans le bloc contact, le pied de page et le menu mobile.
- **Outils** : l'icône Canva est dessinée en SVG, avec le mot « Canva » en blanc sur le dégradé.
- **Administration** :
  - **Tableau de bord** : quatre compteurs cliquables (publiés, brouillons, en vedette, messages non lus) et onglets Projets / Messages.
  - **Projets** :
    - recherche, filtre par état et par catégorie (avec icônes) ;
    - actions en icônes sur chaque ligne : publier ou dépublier, vedette, voir sur le site, éditer, supprimer.
  - **Éditeur** :
    - un panneau latéral regroupe les champs en sections : catégorie en boutons à icônes, outils en un clic avec leur logo, interrupteurs Publié et En vedette ;
    - Ctrl + S enregistre et Échap ferme ;
    - le cadrage de la couverture se règle en faisant glisser.
  - **Messages** : filtres par statut, actions en icônes (répondre, WhatsApp, copier le numéro, lu ou non lu, archiver, supprimer), date relative.
  - **Réactivité** : les changements s'affichent immédiatement puis sont confirmés par le serveur, avec une notification en cas d'erreur. Le défilement est natif sur `/admin` (sans Lenis), ce qui rend la liste et le panneau plus fluides.

### Animations sur téléphone

Les scènes de l'accueil racontent maintenant la même histoire sur téléphone que sur ordinateur. Sur ordinateur, l'écran reste fixe pendant que la scène se joue. Sur téléphone, elle se joue pendant le défilement : les contenus sont plus hauts qu'un écran de téléphone.

- **Ouverture** : le texte s'efface vers le haut. Le cadre bleu, avec son encoche, s'élargit jusqu'à devenir la section ECMarket. Les pièces de la campagne se dévoilent ensuite l'une après l'autre.
- **Affiche (02)** : le fond nuit s'ouvre depuis un cadre et l'affiche se pose.
- **Événement (03)** : le teaser et l'affiche officielle partagent un seul cadre. L'affiche officielle monte par-dessus le teaser pendant le passage, et la légende change avec elle.
- **Identités (04)** : un premier logo occupe toute la largeur de la grille, puis il prend sa place et les autres apparaissent.
- **Textile (05)** : les deux maquettes glissent depuis chaque côté.
- **Processus** : à chaque étape, le numéro et le titre montent et le visuel s'ouvre par le bas en gardant l'encoche. Les carrés jaunes apparaissent ensuite, puis le texte.
- **Studio** : le panneau sombre s'ouvre aussi sur téléphone.
- **Archive** : une affiche touchée s'enfonce légèrement sous le doigt, avec un reflet.

Ces scènes ne bougent pas quand le téléphone demande moins d'animations (réglage d'accessibilité). L'apparition ou la disparition de la barre d'adresse ne fait plus sauter les scènes liées au défilement.
