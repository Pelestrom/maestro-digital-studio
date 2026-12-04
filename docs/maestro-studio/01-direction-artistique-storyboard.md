# Maestro Studio — direction artistique et storyboard

Document de conception préalable à la refonte du site. Il fixe le système graphique issu du logo, puis décrit le parcours scène par scène avant tout code d'animation.

---

## 1. Audit du site existant (état au 3 décembre 2026)

| Sujet | Constat |
| --- | --- |
| Stack | TanStack Start (React 19, SSR) + Vite 7 + Tailwind v4, déployé sur Vercel (preset Nitro). GSAP 3.15 (ScrollTrigger, SplitText, Flip disponibles), Lenis, Framer Motion déjà installés. |
| Source des projets | Table Supabase `projects` (lecture publique RLS), requêtée côté client avec TanStack Query. 44 projets publiés, tous avec description, client, année, outils. Aucune galerie (`gallery_images` vide partout). |
| Médias | Couvertures WebP dans le stockage Supabase, URL signées valables jusqu'en 2036. 919 à 2560 px de large, 12 à 903 Ko. L'archive chargeait les 44 originaux en pleine résolution. |
| Catégories | 6 catégories, 3 alimentées : `branding` 27, `social-media` 15, `print` 2. Les affiches, flyers commerciaux et posts sociaux étaient classés en « Branding & Identity ». |
| Fiches | `/portfolio/$slug`, rendu client uniquement. Projets liés = même catégorie. |
| Formulaire | `/contact` : nom, e-mail, WhatsApp avec choix du pays, type de projet, message. Fonction serveur : insertion `messages` puis e-mails Resend (notification + accusé). Succès affiché seulement après réponse du serveur. |
| Animations | Loader plein écran, curseur personnalisé qui masque le curseur natif, traînée de losanges, fondu générique sur chaque section. |
| Points bloquants relevés | Témoignages d'amorçage fictifs (« Aurora Cosmetics », « triplé l'engagement ») ; compteurs non vérifiables (« 100+ projets », « 100 % satisfaction ») ; `console.log(import.meta.env)` dans le client Supabase, qui embarque `VITE_RESEND_API_KEY` dans le bundle public ; lien WhatsApp `wa.me/2120777657432` avec un 0 national après l'indicatif. |

---

## 2. Système graphique issu du logo

### 2.1 Ce que dit le logo

Valeurs relevées dans les SVG officiels (`maestro-studio-logos-retouched/svg`).

| Caractéristique | Mesure dans le SVG | Traduction dans le site |
| --- | --- | --- |
| Bloc bleu royal plein, lettrage blanc défoncé | bloc 950 × 340, lettrage 52 % de la hauteur | Surfaces royales pleines qui portent du texte blanc. Le titre d'ouverture place un mot dans un bloc. |
| Encoche du coin supérieur droit | carré de 10,5 % du bloc, liseré de la couleur du fond | Les cadres de projet, les boutons forts et la scène contact gardent cette découpe. |
| Carré jaune + trois carrés cyan / bleu décroissants | 50 → 29 → 20 → 14 unités | Grappe de « pixels » réutilisée comme repère de progression et ponctuation des cadres actifs. |
| Filets autour de STUDIO | épaisseur 3 % de la hauteur du bloc | Double filet qui encadre les intitulés de section et les métadonnées. |
| Densité de MAESTRO | capitales condensées, très grasses, approche serrée | Titres en capitales condensées 700–800, interlignage 0,9. |

### 2.2 Palette (échantillonnée dans les SVG)

| Rôle | Nom | Valeur | Usage |
| --- | --- | --- | --- |
| Base de lecture | Papier | `#F7F7F4` | Fond courant, légèrement cassé pour adoucir les grandes surfaces. |
| Base | Blanc | `#FFFFFF` | Cartes, formulaire, fonds des logos clients. |
| Marque | Bleu royal | `#2B4BFF` | Séquences importantes, états actifs, surface de contact. Texte blanc : contraste 6,8:1. |
| Profondeur | Bleu nuit | `#0A0B14` | Présentations de projets sombres, pied de page, texte courant. |
| Ponctuation | Jaune | `#FFC83D` | Un détail par écran : carré de l'encoche, focus clavier, point actif. Jamais du texte sur blanc. |
| Accent | Cyan | `#3EE7FF` | Uniquement dans la grappe de pixels et sur fond nuit. |
| Dégradé pixels | Ciel / Azur | `#18A0FF` / `#0D6AD8` | Les deux petits carrés de la grappe. |
| Texte secondaire | Ardoise | `#4B4F63` | 7,9:1 sur papier. |

Les œuvres gardent leurs couleurs : elles sont posées sur une surface unie, sans filtre ni recadrage destructif.

### 2.3 Logo

Exports web tirés des SVG officiels, sans retouche du dessin : seul le cadrage (`viewBox`) change et le rectangle de fond disparaît. L'encoche reste un carré de la couleur du fond : il existe donc une variante par fond (`sur-papier`, `sur-blanc`, `sur-nuit`, `sur-royal`).

- En-tête et pied de page : logo horizontal complet MAESTRO STUDIO.
- Favicon, icône d'application, formats compacts : icône M.
- E-mails transactionnels : PNG du logo horizontal sur nuit.

### 2.4 Typographie

Association retenue : **Barlow Condensed** (titres) + **Instrument Sans** (texte et interface).

- Barlow Condensed 700/800 prolonge la densité condensée de MAESTRO sans imiter son dessin. Capitales, interlignage 0,9, approche −0,5 %. Les titres d'ouverture vont jusqu'à 136 px sur 1440 px de large, 52 px sur 360 px.
- Instrument Sans 400/500/600 pour la lecture : 17 px, interlignage 1,6, 62 caractères maximum par ligne.
- Petites capitales (Instrument Sans 600, 12 px, approche +12 %) réservées aux informations courtes : numéros de scène, catégories, années.
- Coupures maîtrisées : `text-wrap: balance` sur les titres, insécables avant les ponctuations doubles.

### 2.5 Composition

- Grille de 12 colonnes, gouttière 24 px, marges 6 vw (min. 20 px, max. 96 px).
- Alternance : scène asymétrique (7 + 5), grande image plein cadre, passage resserré (6 colonnes centrées).
- Cadres de projet : angles droits, encoche en haut à droite. Les commandes (boutons, filtres, champs) ont un arrondi de 999 px ou 12 px pour être identifiées comme interactives.

---

## 3. Système de mouvement

| Jeton | Valeur | Usage |
| --- | --- | --- |
| `--d-micro` | 180 ms | Survol, focus, état pressé. |
| `--d-swap` | 320 ms | Changement d'aperçu dans les expertises, légende. |
| `--d-reveal` | 700 ms | Révélation par masque, entrée d'un cadre. |
| `--d-page` | 450 ms | Transition de page (View Transitions). |
| `--e-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | Arrivée douce et précise : courbe par défaut. |
| `--e-inout` | `cubic-bezier(0.65, 0, 0.35, 1)` | Surfaces qui s'étendent pendant le défilement. |
| Décalage | 70 ms | Éléments secondaires après l'élément principal. |

Règles :

1. Une scène = un élément conducteur. Les secondaires suivent avec 70 ms de décalage.
2. Les scènes liées au défilement ont un état de début et un état de fin explicites. Le dernier quart de leur course est un plateau : l'état final reste immobile pour regarder et lire.
3. Seuls `transform`, `opacity` et `clip-path: inset()` sont animés. `clip-path` n'est utilisé que sur les grandes transitions.
4. Le contenu est rendu dans son état final par défaut. JavaScript applique les états de départ seulement si l'animation peut s'exécuter : une erreur laisse le contenu lisible.
5. `prefers-reduced-motion` : aucune scène épinglée, aucun défilement adouci, états finaux immédiats, transitions de page coupées.
6. Le curseur natif est conservé partout. Pointeur sur les liens, loupe sur les images agrandissables.

---

## 4. Storyboard

Chaque scène décrit l'entrée, le point d'attention, l'évolution, l'état final, le passage à la suivante, l'adaptation mobile et l'état mouvement réduit.

### Scène 0 — En-tête (toutes les pages)

- Logo horizontal à gauche ; Projets, Expertises, Studio ; bouton royal « Parlons de votre projet » avec encoche.
- L'en-tête lit la couleur de la scène qu'il survole (`data-surface`) et change de variante de logo : papier, royal ou nuit.
- Mobile : logo + bouton menu. Le menu plein écran est une surface royale.

### Scène 1 — Ouverture

| | |
| --- | --- |
| Entrée | Fond papier. À gauche (7 col.) : petites capitales « Studio de création visuelle », titre sur deux phrases, phrase de prestations, deux boutons. À droite (5 col.) : un cadre royal à encoche qui présente l'affiche de lancement ECMarket. |
| Regard | Le mot « remarquent » posé dans un bloc royal avec la grappe de pixels. |
| Animation d'entrée (≈ 1 s) | Lignes du titre révélées par masque vertical (700 ms, 70 ms de décalage) ; cadre : +24 px → 0 et 0,96 → 1 (700 ms, départ à 150 ms) ; texte et boutons en fondu à 450 ms. |
| Défilement | Scène épinglée sur 100 % de hauteur d'écran. Le titre remonte et s'efface. La surface royale du cadre s'étend jusqu'à couvrir l'écran (`clip-path`). L'affiche reste le point fixe et se recentre ; sa légende grossit et devient lisible. |
| État final | Écran royal, affiche ECMarket au centre gauche, légende « 01 — ECMarket, campagne de lancement ». C'est exactement le premier plan de la scène Projets. |
| Relais | Le fond royal devient le fond de la scène Projets. |
| Mobile | Titre puis cadre empilés ; le cadre occupe la largeur. Transition plus courte (60 % d'écran), sans épinglage long. |
| Mouvement réduit | Composition statique ; la scène Projets commence sur fond royal juste après. |

### Scène 2 — Projets sélectionnés (5 chapitres)

Repère commun : compteur « 01 / 05 » et grappe de pixels qui se remplit.

| Chapitre | Projet | Mise en scène | Fond |
| --- | --- | --- | --- |
| 01 | Campagne ECMarket (ElectroCenter) | L'affiche de l'ouverture reste en place pendant que quatre autres déclinaisons de la campagne montent et s'alignent avec elle. État final : cinq pièces alignées, légende de la campagne. | Royal |
| 02 | INP Code Competition | Une surface nuit s'ouvre depuis un cadre central (`clip-path`). L'affiche entre réduite (0,86) puis atteint sa taille ; composition complète, sans recadrage. | Nuit |
| 03 | Full White Brunch Party | Le teaser est posé. L'affiche officielle glisse par-dessus dans un masque vertical ; la légende passe de « Teaser » à « Affiche officielle » pendant que le cadre reste immobile. | Papier |
| 04 | Identités visuelles | Quatre logos (MonDjai, i-Technora, Athlète Store, INP{CODE}) sur cartes blanches ; ils s'installent l'un après l'autre à grande échelle, puis forment une grille 2 × 2. | Papier |
| 05 | Collection 404 | Les deux maquettes textiles en large, cadrage contenu pour garder face, dos et motifs. Entrée latérale courte, puis repos. | Blanc |

- Chaque chapitre : sticky CSS + timeline GSAP pilotée par le défilement, avec un plateau final de 25 %.
- Les titres et les liens « Voir le projet » restent cliquables pendant le mouvement.
- Mobile : chapitres non épinglés, une révélation courte à l'entrée de chaque visuel ; les déclinaisons ECMarket deviennent un défilement horizontal natif.
- Mouvement réduit : états finaux directement.
- Fin de scène : lien « Voir les 44 projets » (total calculé depuis la source).

### Scène 3 — Expertises

- Ordinateur : aperçu à gauche (5 col., sticky), liste à droite (7 col.). Chaque ligne : intitulé, livrable, action « Voir les projets ».
- Survol ou focus : la ligne passe en fond royal, texte blanc, carré jaune ; l'aperçu change par masque vertical (320 ms) sur une vraie réalisation.
- Clic : la ligne se déplie (description de ce que reçoit le client + trois réalisations associées + lien vers l'archive filtrée).
- Mobile : accordéons, aperçu intégré dans le panneau ouvert, cible tactile ≥ 48 px.
- Mouvement réduit : changement d'aperçu instantané.

### Scène 4 — Processus

- Ordinateur : section de 4 écrans, cadre sticky. Gauche : numéro et nom de l'étape. Centre : composition visuelle. Droite : explication. En bas : barre d'avancement en quatre segments.
- Changement d'étape coordonné : le titre sort vers le haut, le nouveau entre par masque ; le visuel passe par un léger changement d'échelle (0,96 → 1) ; l'explication suit avec 70 ms de décalage. Testé dans les deux sens de défilement.
- Visuels : schémas explicatifs étiquetés « Illustration » pour Découverte et Livraison ; vraies déclinaisons ECMarket pour Création ; vraies identités pour Direction artistique.
- Mobile : quatre blocs verticaux, révélation légère.

### Scène 5 — Studio et fondateur

- Fond nuit. Le portrait (costume, lunettes, cravate rouge, photo non retouchée) entre dans un cadre à encoche par masque vertical.
- Nom et rôle s'alignent à droite, puis trois informations vérifiables apparaissent l'une après l'autre, dont le nombre de réalisations publiées (calculé).
- Outils en ligne secondaire. Pas de barres de pourcentage : les compétences renvoient à des réalisations.
- Mobile : portrait en tête, texte dessous.

### Scène 6 — Témoignages

- Affichée seulement si au moins un témoignage authentique est publié. Les trois témoignages d'amorçage sont exclus.
- Une citation à la fois, grande, nom et fonction, commandes « Précédent / Suivant » explicites et annoncées aux lecteurs d'écran.

### Scène 7 — Contact

- Un cadre royal posé en fin de section précédente s'étend jusqu'à devenir la surface de la scène (`clip-path`, 0 → 100 %).
- Titre « Donnons forme à votre prochain projet. » en blanc. Une fois la surface installée, le formulaire est immobile.
- Formulaire : nom, e-mail, WhatsApp avec pays, type de projet (nouvelles catégories), message. Erreurs par champ, saisies conservées en cas d'échec, confirmation affichée après réponse effective du serveur.

### Archive et fiches

- Archive : travaux affichés directement, filtres compacts avec totaux calculés (catégories vides masquées). Le filtre vit dans l'URL (`?categorie=`), la position est restaurée au retour.
- Ouverture d'une fiche : View Transitions API, la couverture cliquée devient l'image principale (450 ms). Sans prise en charge ou en mouvement réduit : navigation immédiate.
- Fiche : titre, domaine, rôle, contexte (personnel / collaboration / client), client et année, visuel principal agrandissable (dialogue accessible, Échap, focus rendu), contexte et demande, projets liés (identités → autres identités en priorité), retour qui restaure filtre et position.
