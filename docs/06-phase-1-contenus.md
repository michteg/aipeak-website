# 06 · Phase 1 : contenus et photos repris de l'ancien site

Livré le 17/10/2026. Tous les contenus réels de www.aipeak.io (EN et FR) sont intégrés au nouveau site. Les textes du modèle Framer (faux articles, faux cas clients) ont été écartés.

## Ce qui a été repris

| Élément                                                                               | Source sur l'ancien site                                                                      | Emplacement dans le dépôt                              |
| ------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | ------------------------------------------------------ |
| Logo                                                                                  | Michaud préfère le logo créé en phase 0 (sommet orange sur carré marine) à l'ancien logo bleu | `src/components/Logo.astro`                            |
| 8 services : titre, aperçu, caractéristiques clés, avantages, EN et FR                | `/service/*` et `/fr/service/*`                                                               | `src/content/services/{en,fr}/*.md`                    |
| Photos des 8 services                                                                 | Images des cartes de la page Services                                                         | `src/assets/images/services/`                          |
| Accueil : accroche, avantages, méthode en 3 étapes, chiffres, « Notre histoire », CTA | `/` et `/fr/`                                                                                 | `src/i18n/pages.ts`                                    |
| À propos : histoire, portrait de Michaud TEGERA, citation, chiffres, garanties        | `/about` et `/fr/about`                                                                       | `src/i18n/pages.ts`, `src/components/AboutPage.astro`  |
| Équipe (4 personnes, rôles et photos)                                                 | Section « Our team members »                                                                  | `src/data/team.ts`, `src/assets/images/team/`          |
| Contact : texte, téléphone, bureau de Kigali                                          | `/contact`                                                                                    | `src/components/ContactPage.astro`, `src/data/site.ts` |
| CGV complètes (préambule et 10 articles), EN et FR                                    | Page CGV                                                                                      | `src/content/legal/{en,fr}/terms.md`                   |
| Photos d'ambiance (hero, méthode, appel, support, équipe, bureau)                     | Accueil, À propos, Contact                                                                    | `src/assets/images/photos/`                            |

Les images sources ont été réduites à 1 920 px maximum et converties en WebP (1,8 Mo au total contre 32 Mo à l'origine). Astro génère ensuite plusieurs tailles par image selon l'écran.

## Corrections apportées aux textes

- Coquilles de la version française : « D'option » → « d'opinion », « revenus constant » → « revenus réguliers », phrase des « 33+ clients » restée en anglais.
- Majuscules harmonisées sur les titres français (« Stratégie commerciale mondiale »).
- Numéro de téléphone : le lien d'appel utilise désormais +250 788 250 328 (l'ancien lien pointait vers le numéro du modèle).

## Décisions de Michaud (17/10/2026)

1. **Photos de Jean KAYIRE, Sébastien CLAIR et Sibel STEPHANE** : conservées. Nous ne générons pas de faux portraits de personnes réelles ; à remplacer dès que de vraies photos sont disponibles.
2. **Rôle de Sibel STEPHANE** : Certified life coach / coach de vie certifiée.
3. **Chiffres clés** (138+ projets, 33+ clients, 98 %) : confirmés.
4. **« Adhésion à vie »** et **« 100 % sécurisé »** : confirmés, conservés.
5. **Formulaire de contact et réservation en ligne** : phase 5. La page Contact propose l'appel téléphonique en attendant.
6. **Mentions légales et politique de confidentialité** : rédigées en EN et FR (`src/content/legal/*/legal.md` et `privacy.md`), sur la base de la loi rwandaise n° 058/2021 sur la protection des données personnelles et des principes du RGPD.

## Reste à fournir

- Informations légales reprises du certificat RDB du 24/11/2023 (code 121790738). E-mail public : tegera.michaud@live.fr, à remplacer par une adresse @aipeak.io si souhaité.
- Vérifier qu'AiPeak est enregistrée auprès de la NCSA comme responsable de traitement, et obtenir son autorisation si nécessaire pour le stockage des données hors du Rwanda (hébergement Vercel, Cal.com, Resend). Faire relire les deux textes par un juriste avant la mise en ligne.

## Vérifications

- `astro check`, ESLint et Prettier : OK.
- Playwright : 33 tests réussis, 0 violation d'accessibilité axe (WCAG 2.2 AA).
- Lighthouse (mobile simulé) : 99 à 100 en performance, 100 en accessibilité, bonnes pratiques et SEO ; LCP 0,9 à 1,7 s ; 122 à 145 Kio par page.

Captures : `docs/captures/phase-1-*.png`.
