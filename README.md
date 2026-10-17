# AiPeak — Refonte du site web

Dépôt de référence pour la refonte complète de [www.aipeak.io](https://www.aipeak.io/) : analyse, design, code, contenu et déploiement.

## Avancement

| Étape | Statut | Document |
|---|---|---|
| 0. Dépôt Git | ✅ initialisé (à pousser sur GitHub `aipeak-website`) | ce dépôt |
| 1. Analyse du site actuel | ✅ | [docs/01-analyse-site-actuel.md](docs/01-analyse-site-actuel.md) |
| 2. Skills, plugins et MCP utilisés | ✅ | [docs/02-outils-utilises.md](docs/02-outils-utilises.md) |
| 3. Plan de développement (avec 3D) | ✅ | [docs/03-plan-developpement.md](docs/03-plan-developpement.md) |
| 4. Exigences responsive et performance | ✅ | [docs/04-responsive-performance.md](docs/04-responsive-performance.md) |
| Phase 0 du plan : socle technique | ⏳ à lancer | |

## Organisation

```
docs/            Analyse, plan et exigences
audit/           Données brutes de l'audit du site actuel
  captures/        Captures pleine page desktop (1440 px) et mobile (390 px)
  contenu-extrait/ Texte de chaque page (EN, FR, pages du modèle)
  lighthouse/      Rapports Lighthouse JSON (mobile, desktop)
design-system/   Sorties du skill UI/UX Pro Max
```

Le code du nouveau site (Astro + Three.js) sera ajouté à la racine en phase 0.
