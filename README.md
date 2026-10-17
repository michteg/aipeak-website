# AiPeak — Refonte du site web

Dépôt de référence pour la refonte complète de [www.aipeak.io](https://www.aipeak.io/) : analyse, design, code, contenu et déploiement.

## Avancement

| Étape                                  | Statut                                                | Document                                                               |
| -------------------------------------- | ----------------------------------------------------- | ---------------------------------------------------------------------- |
| 0. Dépôt Git                           | ✅ initialisé (à pousser sur GitHub `aipeak-website`) | ce dépôt                                                               |
| 1. Analyse du site actuel              | ✅                                                    | [docs/01-analyse-site-actuel.md](docs/01-analyse-site-actuel.md)       |
| 2. Skills, plugins et MCP utilisés     | ✅                                                    | [docs/02-outils-utilises.md](docs/02-outils-utilises.md)               |
| 3. Plan de développement (avec 3D)     | ✅                                                    | [docs/03-plan-developpement.md](docs/03-plan-developpement.md)         |
| 4. Exigences responsive et performance | ✅                                                    | [docs/04-responsive-performance.md](docs/04-responsive-performance.md) |
| Phase 0 du plan : socle technique      | ✅ Astro 7, i18n EN/FR, CI, redirections              | [docs/05-phase-0-socle.md](docs/05-phase-0-socle.md)                   |
| Phase 1 : contenus de l'ancien site    | ✅ textes EN/FR, photos, logo, CGV                    | [docs/06-phase-1-contenus.md](docs/06-phase-1-contenus.md)             |
| Phase 4 : 3D                           | 🚧 sommet 3D, sentier et chiffres animés livrés       | [docs/07-phase-4-3d.md](docs/07-phase-4-3d.md)                         |
| Passe design (UI/UX Pro Max, WCAG)     | ✅ focus, reflow, sentier animé, chiffres animés      | [docs/08-passe-design.md](docs/08-passe-design.md)                     |

## Organisation

```
docs/            Analyse, plan et exigences
audit/           Données brutes de l'audit du site actuel
  captures/        Captures pleine page desktop (1440 px) et mobile (390 px)
  contenu-extrait/ Texte de chaque page (EN, FR, pages du modèle)
  lighthouse/      Rapports Lighthouse JSON (mobile, desktop)
design-system/   Sorties du skill UI/UX Pro Max

src/             Code du site (Astro 7 + Tailwind 4)
tests/           Tests Playwright (parcours, accessibilité axe)
```

## Démarrer

Prérequis : Node 22.22 ou plus récent (voir `.nvmrc`).

```bash
npm install
npm run dev          # http://localhost:4321/fr/
npm run build        # génère dist/
npm run test:e2e     # tests Playwright (lance la prévisualisation)
npm run lhci         # Lighthouse CI avec les budgets de performance
```
