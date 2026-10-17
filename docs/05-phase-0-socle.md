# 05 · Phase 0 : socle technique

Livré le 17/10/2026. Le site est un squelette fonctionnel : la structure, la navigation, les deux langues et les garde-fous qualité sont en place. Les contenus définitifs et la 3D arrivent dans les phases suivantes.

## Ce qui est en place

| Élément           | Détail                                                                                                                                                                                                  |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Framework         | Astro 7.4 en sortie statique, TypeScript strict                                                                                                                                                         |
| Styles            | Tailwind CSS 4 avec les tokens de la marque (`src/styles/global.css`) : marine `#1F3942`, CTA `#B93E1A`, liens `#0B6FA8`                                                                                |
| Polices           | Lexend (titres) et Source Sans 3 (texte), auto-hébergées en WOFF2 variables                                                                                                                             |
| Langues           | `/en/` et `/fr/` avec slugs traduits (`/fr/a-propos/`, `/fr/mentions-legales/`…), `hreflang` réciproques, sélecteur de langue qui conserve la page                                                      |
| Racine `/`        | Redirection selon la langue du navigateur (côté Vercel via `Accept-Language`, repli en JavaScript)                                                                                                      |
| Pages             | Accueil (hero provisoire + 3 piliers), Services + 8 fiches, À propos, Contact, Mentions légales, Confidentialité, CGV, 404 : les pages autres que l'accueil affichent « en construction »               |
| Navigation        | En-tête collant, menu mobile en `<dialog>` natif (focus piégé, fermeture par Échap), lien d'évitement                                                                                                   |
| SEO               | Titres et descriptions par langue, URL canoniques, Open Graph, `sitemap-index.xml` (pages réelles uniquement), `robots.txt`                                                                             |
| Redirections 301  | `vercel.json` : les 8 anciennes fiches `/service/*-0X` vers les nouvelles, `/about`, `/contact`, versions `/fr/`, et toutes les pages de démonstration du modèle (`/blog/*`, `/story/*`) vers l'accueil |
| Sécurité          | En-têtes HSTS, `nosniff`, `Referrer-Policy`, `Permissions-Policy` ; cache d'un an sur `/_astro/*`                                                                                                       |
| CI GitHub Actions | Prettier, ESLint, `astro check`, build, tests Playwright (desktop + mobile), Lighthouse CI avec budgets bloquants                                                                                       |

## Résultats mesurés en local

- `astro check` : 0 erreur ; ESLint et Prettier : OK.
- Playwright : 29 tests réussis (1 ignoré car propre au mobile, exécuté sur le projet mobile). Les tests couvrent le rendu des 6 gabarits en EN et FR, `lang` et `hreflang`, un seul `h1`, le changement de langue, le menu mobile, l'absence de défilement horizontal et **0 violation axe WCAG 2.2 AA**.
- Lighthouse CI (mobile simulé, 3 passages sur 4 pages) : **100 / 100 / 100 / 100** (performance, accessibilité, bonnes pratiques, SEO), LCP 1,5 s, TBT 0 ms, environ 78 Kio par page. Pour comparaison, le site actuel obtient 45 en performance mobile, avec un LCP de 9,7 s et 2 Mo.

Ces chiffres valent pour un squelette sans images ni 3D ; les budgets de `lighthouserc.json` garantissent qu'ils restent dans les objectifs quand le contenu arrivera.

## Reste à faire pour clore la phase 0

1. Pousser ce dépôt sur GitHub (`aipeak-website`) pour activer la CI.
2. Relier le dépôt à un projet Vercel pour obtenir les prévisualisations par branche.
