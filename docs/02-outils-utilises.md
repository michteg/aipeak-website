# 02 · Skills, plugins et MCP utilisés

Inventaire honnête de ce qui a réellement servi pendant les étapes 0 à 4 (session du 17/10/2026), de ce qui est disponible pour la suite, et de ce qui n'était pas accessible.

## A. Réellement utilisés

| Outil | Type | Usage concret | Résultat versionné |
|---|---|---|---|
| **UI/UX Pro Max** (`anthropic-skills:ui-ux-pro-max`) | Skill | Génération du design system (`--design-system`, dials variance 6 / motion 6) pour « business consulting finance professional trust » ; recherches ciblées : pattern de landing (`hero social-proof consultation booking`), stack `threejs` (performance et repli mobile), domaine `gsap` (scroll reveal), domaine `ux` (reduced motion), stack `nextjs` (images) | [`design-system/ui-ux-pro-max-MASTER.md`](../design-system/ui-ux-pro-max-MASTER.md), [`design-system/ui-ux-pro-max-recherches.md`](../design-system/ui-ux-pro-max-recherches.md) |
| **WebFetch** | Outil intégré | Lecture et inventaire de la page d'accueil | `docs/01-analyse-site-actuel.md` |
| **curl + Python** | Ligne de commande | Téléchargement des 9 pages principales EN, de l'accueil FR, de 6 pages annexes et du `sitemap.xml` ; extraction du texte, des méta, des images et des couleurs | [`audit/contenu-extrait/`](../audit/contenu-extrait/) |
| **Lighthouse 12** | Outil npm | Audit de l'accueil en mobile et desktop (performance, accessibilité, SEO) | [`audit/lighthouse/`](../audit/lighthouse/) |
| **Playwright + Chromium** | Outil | Captures pleine page à 1440 px et 390 px (accueil, about, service, contact) | [`audit/captures/`](../audit/captures/) |
| **claude-code-remote `list_repos`** | MCP | Recherche d'un dépôt AiPeak existant sur GitHub : aucun trouvé | voir section C |

## B. Disponibles, prévus pour les phases suivantes

| Outil | Type | Quand et pourquoi |
|---|---|---|
| **Figma** (connecteur MCP) | MCP | Phase 1 : maquettes haute fidélité et bibliothèque de composants à partir du design system |
| **Vercel** (connecteur MCP) | MCP | Phase 0 et 6 : projet, prévisualisations par branche, domaine `aipeak.io`, analytics |
| **Supabase** (connecteur MCP) | MCP | Phase 4, option : stockage des demandes de contact et des inscriptions |
| `anthropic-skills:design-system`, `design:design-handoff` | Skills | Phase 1 : formaliser les tokens et la passation design vers développement |
| `21st:21st-ui`, `anthropic-skills:ui-styling` | Skills | Phase 3 : composants UI (cartes, navigation, formulaires) |
| `modern-web-guidance` | Skill | Phase 2 et 5 : bonnes pratiques web actuelles (images, polices, Core Web Vitals) |
| `design:accessibility-review`, `design-skills:accessibility-audit` | Skills | Phase 5 : audit WCAG 2.2 AA avant mise en ligne |
| `marketing:seo-audit`, `small-business:seo-ai-visibility` | Skills | Phase 5 et 6 : SEO technique, données structurées, visibilité dans les moteurs IA |
| `marketing:content-creation`, `design:ux-copy` | Skills | Phase 1 : réécriture des textes EN et FR |
| `engineering:deploy-checklist`, `engineering:testing-strategy` | Skills | Phase 5 et 6 : recette et mise en production |
| `superpowers:writing-plans`, `superpowers:executing-plans` | Skills | Pilotage de l'exécution du plan par lots |

## C. Non disponibles ou bloqués dans cette session

| Outil | Statut | Conséquence |
|---|---|---|
| Plugin **GitHub** (`plugin:github:github`) | Échec de connexion (en-tête d'autorisation invalide) | Pas d'opérations GitHub via ce plugin |
| Création de dépôt GitHub | Non autorisée depuis cette session (aucun dépôt rattaché) | Le dépôt Git est initialisé localement ; à pousser dès que le dépôt GitHub `aipeak-website` existe |
| **Ahrefs**, **Similarweb** | Authentification requise | Pas de données de trafic ni de backlinks dans l'analyse |
| Plugin **Figma** du pack design, **Lovable**, **Canva** | Authentification requise | Non utilisés ; le connecteur Figma direct reste utilisable |
| **Desktop Commander**, **Prisma Local** | Connexion expirée | Sans impact sur ce travail |
