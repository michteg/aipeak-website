# 01 · Analyse du site actuel (www.aipeak.io)

Audit réalisé le 17/10/2026 sur la version en ligne. Sources : téléchargement HTML des pages, `sitemap.xml`, Lighthouse 12 (mobile et desktop), captures Playwright à 1440 px et 390 px. Les fichiers bruts sont dans [`audit/`](../audit/).

## 1. Fiche d'identité

| Élément              | Constat                                                                                                                         |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Plateforme           | Framer (en-tête `server: Framer`, `generator: Framer d0e15c0`), basé sur le modèle « Consult – Business Consultation Template » |
| Dernière publication | 12/12/2023 (`last-modified`)                                                                                                    |
| Langues              | Anglais (`/`) et français (`/fr/`) via le sélecteur de langue Framer                                                            |
| Polices              | PT Serif (titres), Outfit (texte)                                                                                               |
| Couleurs dominantes  | Marine `#1F3942`, orange `#F65D36`, bleu `#1B9EE8`, gris `#5A6B71`, fond `#F7F7F7`                                              |
| Localisation         | Kigali, Rwanda. Téléphone affiché +250 788 250 328                                                                              |
| Positionnement       | Conseil en stratégie d'entreprise et en finance, accompagnement d'entrepreneurs, projets publics (biens publics numériques)     |

## 2. Arborescence réelle

Pages utiles (EN et FR) :

- `/` Accueil
- `/service` Liste des services
- `/service/business-strategy-01`, `finance-management-02`, `small-business-03`, `growth-planner-04`, `project-management-05`, `entrepreneur-growth-support-06`, `government-project-consultation-07`, `global-business-strategy-08`
- `/about` À propos
- `/contact` Contact (formulaire : nom, e-mail, entreprise, message)
- `/…/conditions-générales-de-vente-(cgv)` CGV

Le sitemap déclare en plus **environ 140 URL** issues du modèle : trois collections CMS (`/blog/`, `/story/`, `/service/`) qui contiennent chacune les mêmes 24 entrées, dont du faux texte (« Making this the variations of all passages of the majority », « Darlene closes 21% of her deal, thanks to Consult », « Alterbone », « Waverio »…). Ces pages sont indexables et nuisent à la crédibilité et au SEO.

## 3. Contenu par page (résumé)

### Accueil

1. Hero en carrousel (3 diapositives) : « Anyone, anywhere, can start a business. », « Crafting futures of your dream business. », « AiPeak crafts lasting business success and innovation. » avec le CTA « Get A Free Consultation ».
2. Bandeau défilant d'avantages : Strategic Roadmapping, Collaborative Ideation, Proactive Problem Solving, Premium Customer Support, Lifetime Membership, Free 30 Minute Call.
3. Processus en 3 étapes : Book Time, Meet Experts, Get Results.
4. Phrase d'accroche : « Your business needs expert opinion to set it on the right track… »
5. Chiffres : 138+ projets, 33+ clients, 98 % de satisfaction.
6. Bloc « Get expert opinion for your better future ».
7. Carrousel de services (01 à 08).
8. « High performance team coaching you should join us ».
9. « Our Story » avec le CTA « Learn About Us ».
10. Équipe : Michaud TEGERA (CEO et coach), Jean KAYIRE (business coach), Sébastien CLAIR (certified life coach), Sibel STEPHANE (rôle absent sur l'accueil).
11. Blocs CTA « Schedule a free online meeting » et « Need help with questions? ».

### À propos

Histoire d'AiPeak, portrait de Michaud TEGERA (« self-taught, resilient entrepreneur », fusions d'entreprises, projets multinationaux), citation de F. D. Roosevelt, mêmes chiffres, équipe, arguments « 100% Secure, Online booking, Free assessment, Expert consultant ».

### Services

Huit fiches avec la même structure (Overview, Key Features, Benefits) :
Business Strategy, Finance Management, Small Business, Growth Planner, Project Management, Entrepreneur Growth Support, Government Project Consultation (biens publics numériques), Global Business Strategy.

### Contact

Formulaire à 4 champs et « Our offices : Kigali-Rwanda ». Aucune adresse e-mail, aucun plan, aucune prise de rendez-vous en ligne alors que le site promet « Online booking » et « Free 30 Minute Call ».

Le texte intégral de chaque page est dans [`audit/contenu-extrait/`](../audit/contenu-extrait/).

## 4. Problèmes relevés

### Contenu et crédibilité

- Titres des fiches services : « Business Strategy - **My Framer Site** » (nom par défaut du modèle).
- ~140 pages de démonstration du modèle (faux texte, fausses études de cas) présentes dans le sitemap.
- Le lien CGV du pied de page pointe vers l'éditeur Framer (`framer.com/projects/...`) et non vers la page CGV du site.
- Le lien `tel:` vaut `+704 555-0127` (numéro du modèle) alors que le numéro affiché est +250 788 250 328.
- Liens « Follow us » vides, « Career » renvoie vers Contact, « © 2023 ».
- Carrousel de services : libellés en double et « Prosper planners » qui mène à Project Management.
- Aucun témoignage client réel, aucun logo client, aucune étude de cas AiPeak.
- Traduction française partielle : phrase en anglais sous « 33+ », coquille « D'option » au lieu de « d'opinion », « revenus constant ».
- Textes alternatifs d'images hérités du modèle (« Purple Flower », « Teal Flower ») ou absents.
- Pas de mentions légales ni de politique de confidentialité ; aucune bannière de consentement.

### UX et design

- Une grande partie du contenu n'apparaît qu'avec des animations au défilement : sans défilement (capture pleine page, certains robots), des sections entières restent vides (voir `audit/captures/desktop-home.png`).
- Hero en carrousel automatique : message dilué, contrôle limité.
- Le bleu `#1B9EE8` et l'orange `#F65D36` servent de fond à du texte blanc avec des contrastes de 2,96:1 et 3,21:1, sous le seuil WCAG AA de 4,5:1.
- Parcours de conversion flou : 4 CTA différents (Get Started Now, Get A Free Consultation, Book A Free Meeting, Contact Us) qui mènent tous au même formulaire.

### Performance et accessibilité (Lighthouse, page d'accueil)

| Indicateur          | Mobile       | Desktop | Objectif refonte          |
| ------------------- | ------------ | ------- | ------------------------- |
| Score Performance   | **45**       | 85      | ≥ 90                      |
| Accessibilité       | 85           | 85      | ≥ 95                      |
| Bonnes pratiques    | 96           | 96      | 100                       |
| SEO                 | 100          | 100     | 100                       |
| LCP                 | **9,7 s**    | 2,5 s   | < 2,5 s                   |
| Total Blocking Time | **1 820 ms** | 60 ms   | < 200 ms                  |
| CLS                 | 0            | 0       | < 0,1                     |
| Poids de la page    | 2,07 Mo      | 2,37 Mo | < 1 Mo (hors 3D différée) |
| Éléments DOM        | 1 255        | 1 345   | < 800                     |

Causes principales (audits Lighthouse en échec) : JavaScript Framer lourd (320 Kio inutilisés, 9,6 s de travail sur le fil principal en mobile), images mal dimensionnées (environ 550 Kio d'économie possible), menus et pieds de page dupliqués par variante responsive. En accessibilité : contrastes insuffisants, liens sans nom accessible, ordre des titres incorrect, éléments focalisables dans des zones `aria-hidden`.

## 5. Ce qu'il faut conserver

- Le nom et le logo AiPeak, la palette marine et orange (à ajuster pour le contraste).
- Les 8 services et leurs textes, à réécrire plus concrètement.
- Les chiffres clés, à condition qu'ils soient à jour et vérifiables.
- Le bilinguisme EN/FR, à compléter.
- L'équipe et le portrait du fondateur.
