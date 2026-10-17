# 03 · Plan de développement du nouveau site AiPeak

## 1. Objectifs

1. **Crédibilité** : un site qui présente un vrai cabinet de conseil (preuves, équipe, cas clients réels), sans aucun reste du modèle Framer.
2. **Conversion** : un seul parcours clair, « Réserver un appel gratuit de 30 min », avec prise de rendez-vous en ligne.
3. **Différenciation** : une identité visuelle en 3D autour du « pic » (Peak), sobre et utile, qui illustre la croissance et l'ascension.
4. **Qualité technique** : bilingue EN/FR complet, responsive du 360 px au 2560 px, Lighthouse ≥ 90 sur mobile, WCAG 2.2 AA.

## 2. Choix techniques

| Besoin                | Choix recommandé                                                                        | Pourquoi                                                                                                 |
| --------------------- | --------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| Framework             | **Astro 7** (sortie statique)                                                           | HTML statique par défaut, JavaScript seulement là où il sert (îlots) : idéal pour un site vitrine rapide |
| 3D                    | **Three.js** via **React Three Fiber** + `drei`, chargé en îlot `client:visible`        | Écosystème mature ; l'îlot isole le coût de la 3D du reste de la page                                    |
| Animations            | **GSAP** + ScrollTrigger (ou CSS seul pour les micro-interactions)                      | Animations au défilement maîtrisées, respect de `prefers-reduced-motion`                                 |
| Styles                | **Tailwind CSS 4** + tokens CSS                                                         | Système de design cohérent, CSS minimal en production                                                    |
| Contenu               | Collections de contenu Astro (Markdown/MDX) EN et FR                                    | Textes versionnés dans Git, typés, faciles à traduire                                                    |
| i18n                  | Routage i18n natif d'Astro (`/en/`, `/fr/`), `hreflang`, sélecteur de langue accessible | Remplace le sélecteur Framer et corrige les traductions partielles                                       |
| Prise de rendez-vous  | **Cal.com** (intégration en ligne ou page dédiée)                                       | Tient la promesse « Free 30 Minute Call »                                                                |
| Formulaire de contact | Fonction serverless Vercel + **Resend** pour l'e-mail (option : stockage Supabase)      | Simple, sans backend à maintenir, protection anti-spam (Turnstile)                                       |
| Hébergement           | **Vercel** (prévisualisation par branche, CDN, Web Analytics)                           | Déploiement automatique depuis GitHub                                                                    |
| Qualité               | ESLint, Prettier, Playwright (tests E2E), Lighthouse CI, axe-core                       | Bloque les régressions de performance et d'accessibilité                                                 |

Alternative si un CMS visuel est indispensable pour éditer sans développeur : brancher un CMS headless (Sanity, Decap) sur les mêmes collections en phase 7.

## 3. Identité visuelle (issue de UI/UX Pro Max, ajustée à la marque)

UI/UX Pro Max recommande le pattern **« Trust & Authority + Conversion »** et le style **« Accessible & Ethical »** pour un cabinet de conseil financier : marine corporate, une seule couleur d'accent réservée aux CTA, preuves visibles avant l'appel à l'action. On conserve la palette AiPeak existante, en corrigeant les contrastes.

| Rôle                             | Couleur                 | Contraste avec le blanc | Usage                                                                         |
| -------------------------------- | ----------------------- | ----------------------- | ----------------------------------------------------------------------------- |
| Primaire (marine AiPeak)         | `#1F3942`               | 12,2:1                  | Titres, fonds sombres, en-tête                                                |
| Accent CTA (orange AiPeak foncé) | `#B93E1A`               | 5,6:1 ✅                | Boutons principaux, à la place de `#F65D36` (3,2:1 ❌)                        |
| Orange vif                       | `#F65D36`               | décoratif uniquement    | Lumières et matériaux 3D, illustrations, jamais derrière du texte             |
| Bleu lien                        | `#0B6FA8`               | 5,5:1 ✅                | Liens et éléments interactifs secondaires, à la place de `#1B9EE8` (3,0:1 ❌) |
| Texte secondaire                 | `#5A6B71` sur `#F7F7F7` | 5,2:1 ✅                | Paragraphes secondaires                                                       |
| Fond                             | `#F7F7F7` / `#FFFFFF`   |                         |                                                                               |

Typographie : UI/UX Pro Max propose **Lexend** (titres) + **Source Sans 3** (texte), lisibles et pensées pour l'accessibilité. Option plus proche de l'actuel : garder une serif pour les titres (PT Serif ou Fraunces) avec Source Sans 3. Polices auto-hébergées en WOFF2, sous-ensemble latin, `font-display: swap`.

À éviter (anti-patterns relevés par le skill) : design « playful », dégradés violet/rose typiques de l'IA, emojis en guise d'icônes (utiliser Lucide en SVG), crédits ou preuves cachés.

## 4. Architecture du nouveau site

```
/{en|fr}/                       Accueil
/{en|fr}/services/              Vue d'ensemble des 8 services
/{en|fr}/services/[slug]/       Fiche service (8)
/{en|fr}/realisations/          Études de cas réelles (à collecter)
/{en|fr}/a-propos/              Histoire, fondateur, équipe, valeurs
/{en|fr}/ressources/            Articles (optionnel, phase 7)
/{en|fr}/contact/               Formulaire + réservation Cal.com + coordonnées
/{en|fr}/mentions-legales/ · /confidentialite/ · /cgv/
```

Regroupement proposé des services en 3 piliers lisibles :

- **Stratégie** : Business Strategy, Global Business Strategy, Growth Planner
- **Finance & exécution** : Finance Management, Project Management
- **Entrepreneurs & secteur public** : Small Business, Entrepreneur Growth Support, Government Project Consultation

Redirections 301 depuis toutes les anciennes URL (`/service/*`, `/about`, `/fr/*`) ; les ~140 pages de démonstration du modèle renvoient un 410.

### Accueil (ordre des sections)

1. **Hero 3D** : titre unique et clair, sous-titre, CTA « Réserver un appel gratuit » + CTA secondaire « Voir nos services ».
2. **Preuves** : chiffres clés vérifiés, logos clients ou partenaires.
3. **3 piliers de services** (cartes).
4. **Méthode en 3 étapes** (Réserver, Rencontrer, Obtenir des résultats) illustrée par l'ascension 3D.
5. **Études de cas / témoignages** réels.
6. **Fondateur et équipe**.
7. **CTA final** avec réservation intégrée.

## 5. Éléments 3D

Thème : **« Atteindre le sommet »**. Un relief stylisé, low-poly, aux couleurs marine et orange, qui fait écho au nom AiPeak et à l'idée de croissance.

| #   | Emplacement            | Élément 3D                                                                                       | Interaction                                                                  | Repli sans 3D                          |
| --- | ---------------------- | ------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------- | -------------------------------------- |
| 1   | Hero                   | Sommet low-poly avec un sentier lumineux qui monte vers le pic, particules légères (≤ 3 000)     | Légère parallaxe à la souris ou à l'inclinaison du téléphone, rotation lente | Image AVIF pré-rendue de la même scène |
| 2   | Méthode en 3 étapes    | La caméra suit le sentier : chaque étape s'allume au défilement (camp de base, mi-pente, sommet) | Liée au défilement (ScrollTrigger), sans détourner le défilement             | 3 illustrations statiques              |
| 3   | Chiffres clés          | Barres ou colonnes 3D qui « poussent » à l'apparition                                            | Une seule fois à l'apparition                                                | Compteurs CSS                          |
| 4   | Cartes de services     | Icône 3D par pilier (boussole, graphique, fusée) en rendu temps réel ou vidéo/AVIF animée        | Inclinaison au survol (CSS 3D, pas WebGL)                                    | Icône SVG                              |
| 5   | Page À propos (option) | Globe stylisé centré sur Kigali avec liaisons vers les marchés couverts                          | Rotation douce, glisser pour tourner                                         | Carte SVG                              |

Règles de mise en œuvre (tirées des recommandations Three.js de UI/UX Pro Max et des bonnes pratiques) :

- **Un seul `WebGLRenderer` par page** (un seul `<Canvas>`), on change le contenu de la scène au lieu de recréer un rendu.
- **Chargement différé** : la 3D ne se charge qu'après l'affichage du contenu principal (`client:visible` ou `requestIdleCallback`). Le LCP est le titre ou l'image AVIF du hero, jamais le canvas.
- **Budget** : bibliothèque 3D ≤ 180 Kio gzip, modèle `.glb` ≤ 400 Kio (compression Draco/Meshopt, textures KTX2), ≤ 50 draw calls.
- **Mobile** : `devicePixelRatio` plafonné à 1,5, ombres désactivées, particules réduites, gestion du tactile en plus de la souris.
- **Appareils modestes** : détection via `navigator.hardwareConcurrency`, `deviceMemory`, `prefers-reduced-motion` et `Save-Data` ; on affiche alors directement le repli statique.
- **Pause automatique** quand le canvas sort de l'écran (IntersectionObserver) ou que l'onglet est masqué (`frameloop="demand"`).
- **Accessibilité** : la scène est décorative (`aria-hidden="true"`), tout le message est porté par le HTML ; aucun contenu n'est accessible uniquement en 3D.
- Modélisation : Blender (scène du sommet et icônes), export glTF ; ou génération procédurale en code pour le relief (pas de modèle à télécharger).

## 6. Phases de travail

Les durées sont indicatives pour une personne à temps plein et dépendent surtout de la disponibilité des contenus (textes, photos, cas clients).

| Phase                      | Contenu                                                                                                                                                            | Livrables                                          | Durée indicative |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------- | ---------------- |
| **0. Fondations**          | Dépôt GitHub, projet Astro, Tailwind, ESLint/Prettier, CI (build, Lighthouse CI, axe), déploiement Vercel avec prévisualisations                                   | Squelette en ligne sur une URL de prévisualisation | 2 à 3 jours      |
| **1. Contenu & design**    | Réécriture des textes EN/FR, collecte des preuves (cas clients, logos, photos d'équipe), maquettes Figma mobile et desktop des 5 gabarits, direction artistique 3D | Textes validés, maquettes validées                 | 1 à 2 semaines   |
| **2. Design system**       | Tokens (couleurs, typo, espacements), composants : en-tête, menu mobile, boutons, cartes, sections, formulaire, pied de page, sélecteur de langue                  | Bibliothèque de composants documentée              | 3 à 4 jours      |
| **3. Pages**               | Accueil, Services (liste + 8 fiches), À propos, Contact, pages légales, 404, en EN et FR                                                                           | Site complet sans 3D                               | 1 semaine        |
| **4. 3D & animations**     | Scène du hero, parcours en 3 étapes, chiffres, icônes ; replis statiques ; animations GSAP au défilement                                                           | Expérience 3D finalisée                            | 1 à 1,5 semaine  |
| **5. Intégrations**        | Cal.com, formulaire (Vercel + Resend + Turnstile), analytics respectueux de la vie privée, bannière de consentement si nécessaire                                  | Parcours de conversion fonctionnel                 | 2 à 3 jours      |
| **6. Recette**             | Tests sur vrais appareils (Android d'entrée de gamme, iPhone, tablette), audit accessibilité, audit SEO, Lighthouse, relecture des deux langues                    | Rapport de recette, corrections                    | 3 à 4 jours      |
| **7. Mise en ligne**       | Bascule DNS `aipeak.io` vers Vercel, redirections 301, envoi du sitemap à Google Search Console, suivi des Core Web Vitals                                         | Site en production                                 | 1 jour + suivi   |
| **8. Évolutions** (option) | Blog/ressources, CMS headless, études de cas supplémentaires                                                                                                       |                                                    | à définir        |

## 7. Ce dont j'ai besoin de ta part (Michaud)

1. Créer le dépôt GitHub `aipeak-website` (ou me donner l'accès) pour y pousser ce travail.
2. Les **textes à jour** : chiffres clés confirmés, rôles exacts de l'équipe (dont Sibel STEPHANE), coordonnées (e-mail, adresse, réseaux sociaux).
3. **Preuves** : 2 à 4 cas clients ou témoignages réels, logos de clients ou partenaires autorisés.
4. **Photos** de l'équipe et du fondateur en bonne qualité.
5. Le **logo** en SVG.
6. Les accès Vercel/DNS au moment de la mise en ligne, et un compte Cal.com pour la réservation.
