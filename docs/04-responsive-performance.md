# 04 · Exigences responsive et performance

Ces exigences servent de critères d'acceptation. La CI (Lighthouse CI + axe + Playwright) les vérifie à chaque pull request.

## 1. Responsive

### Points de rupture (mobile-first)

| Nom   | Largeur      | Cible                                                             |
| ----- | ------------ | ----------------------------------------------------------------- |
| base  | 360 à 639 px | Téléphones (référence de conception : 375 px)                     |
| `sm`  | ≥ 640 px     | Grands téléphones, paysage                                        |
| `md`  | ≥ 768 px     | Tablettes portrait                                                |
| `lg`  | ≥ 1024 px    | Tablettes paysage, petits portables                               |
| `xl`  | ≥ 1280 px    | Ordinateurs                                                       |
| `2xl` | ≥ 1536 px    | Grands écrans (contenu plafonné à 1 280 px, fonds pleine largeur) |

### Règles

- Conception **mobile d'abord** ; testée à 360, 375, 768, 1024, 1440 et 1920 px.
- **Une seule version du DOM** pour toutes les tailles (le site actuel duplique menus et pieds de page par variante, ce qui alourdit la page et gêne les lecteurs d'écran).
- Aucune barre de défilement horizontale ; marges latérales de 16 px minimum sur mobile.
- Typographie fluide avec `clamp()` ; texte courant ≥ 16 px, interligne 1,5 ; longueur de ligne 60 à 75 caractères.
- Zones tactiles ≥ 44 × 44 px, espacées d'au moins 8 px.
- Menu mobile : panneau plein écran accessible au clavier, piège de focus, fermeture par Échap.
- CTA principal toujours visible sur mobile (barre basse collante discrète ou bouton dans l'en-tête).
- Images : `srcset` + `sizes`, ratio réservé (`aspect-ratio`) pour éviter tout décalage de mise en page.
- 3D : canvas dimensionné en CSS, scène adaptée par taille (cadrage, nombre de particules) ; sous 768 px ou sur appareil modeste, image statique.
- Le zoom n'est jamais bloqué (`user-scalable` autorisé) ; orientation portrait et paysage gérées.

## 2. Performance

### Budgets (page d'accueil, mobile 4G simulée Lighthouse)

| Indicateur                     | Actuel   | Objectif                                  |
| ------------------------------ | -------- | ----------------------------------------- |
| Lighthouse Performance mobile  | 45       | **≥ 90**                                  |
| Lighthouse Performance desktop | 85       | **≥ 95**                                  |
| LCP                            | 9,7 s    | **< 2,5 s** (visé < 1,8 s)                |
| INP                            | n.m.     | **< 200 ms**                              |
| Total Blocking Time            | 1 820 ms | **< 200 ms**                              |
| CLS                            | 0        | **< 0,1**                                 |
| Poids initial (avant 3D)       | 2,07 Mo  | **< 500 Kio**                             |
| JavaScript initial (hors 3D)   | ~1 Mo    | **< 70 Kio gzip**                         |
| Lot 3D différé                 |          | **< 180 Kio gzip** + modèle **< 400 Kio** |
| Éléments DOM                   | 1 255    | **< 800**                                 |

### Mesures

- **Rendu statique** (Astro) : HTML complet sans JavaScript ; seuls les îlots interactifs (menu, 3D, formulaire, sélecteur de langue) hydratent.
- **Images** : AVIF/WebP via `astro:assets`, dimensions exactes, `loading="lazy"` hors écran, `fetchpriority="high"` sur l'image ou le poster du hero.
- **Polices** : 2 familles maximum, auto-hébergées en WOFF2, sous-ensemble latin, `preload` de la police des titres, `font-display: swap`, polices de repli ajustées (`size-adjust`) pour éviter les décalages.
- **3D** : chargement après le LCP, découpage du code, compression Draco/Meshopt et KTX2, DPR plafonné, rendu à la demande, pause hors écran (voir `03-plan-developpement.md` §5).
- **Animations** : uniquement `transform` et `opacity` ; `prefers-reduced-motion` affiche l'état final immédiatement ; **le contenu n'est jamais masqué en attendant une animation** (le site actuel affiche des sections vides sans défilement).
- **Tiers** : Cal.com chargé à l'interaction (au clic ou à l'apparition), analytics léger (Vercel Web Analytics ou Plausible), pas de gestionnaire de balises lourd.
- **Cache et CDN** : ressources versionnées avec `Cache-Control: public, max-age=31536000, immutable`, HTML en revalidation, compression Brotli, HTTP/3 (Vercel).
- **Préchargement** des pages au survol des liens (prefetch Astro).

## 3. Accessibilité (WCAG 2.2 AA)

- Contrastes ≥ 4,5:1 pour le texte (palette corrigée dans `03-plan-developpement.md` §3).
- Lien d'évitement « Aller au contenu », titres hiérarchisés (un seul `h1` par page), repères ARIA.
- Focus visible (anneau de 3 px), navigation complète au clavier, pas de piège hors modales.
- Textes alternatifs pertinents ; images décoratives et canvas 3D en `aria-hidden`.
- Formulaire : étiquettes visibles, erreurs à côté du champ, messages annoncés (`aria-live`).
- Langue déclarée (`lang="fr"` / `lang="en"`), liens `hreflang` réciproques.
- Pas de carrousel automatique ; si un défilement est conservé, boutons pause/précédent/suivant.

## 4. SEO

- Titres et méta-descriptions uniques par page et par langue (fin des « My Framer Site »).
- Données structurées JSON-LD : `Organization`, `ProfessionalService` (Kigali), `Person` (fondateur), `Service`, `BreadcrumbList`.
- `sitemap.xml` propre (pages réelles uniquement) et `robots.txt`.
- Images Open Graph dédiées par page et par langue.
- Redirections 301 de toutes les anciennes URL ; 410 pour les pages de démonstration du modèle.

## 5. Vérification

- **CI à chaque PR** : build, Lighthouse CI (budgets ci-dessus en assertions), axe-core sur chaque gabarit, tests Playwright des parcours (menu mobile, changement de langue, formulaire, réservation).
- **Appareils réels** avant mise en ligne : Android d'entrée de gamme (cible courante au Rwanda), iPhone, iPad, Chrome/Safari/Firefox/Edge récents.
- **Suivi en production** : Core Web Vitals réels (Vercel Speed Insights) et Google Search Console.
