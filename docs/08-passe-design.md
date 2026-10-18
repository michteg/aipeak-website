# 08 · Passe design (UI/UX Pro Max, accessibilité, animations)

Audit du 17/10/2026 sur l'accueil, les services et les pages légales, en FR et EN, avec UI/UX Pro Max, la grille `design:accessibility-review` (WCAG 2.2 AA) et Playwright.

## Défauts trouvés et corrigés

| #   | Défaut                                                                                                      | Critère         | Correction                                                                               |
| --- | ----------------------------------------------------------------------------------------------------------- | --------------- | ---------------------------------------------------------------------------------------- |
| 1   | Anneau de focus bleu (#0B6FA8) à 2,2:1 sur fond marine (hero, histoire, pied de page)                       | WCAG 1.4.11     | Token `--focus-ring` : bleu sur fond clair, blanc sur fond marine (mesuré ≥ 5:1 partout) |
| 2   | Défilement horizontal de 4 px à 320 px (bandeau des avantages en 2 colonnes)                                | WCAG 1.4.10     | 1 colonne sous 400 px                                                                    |
| 3   | Contenu focalisé pouvant passer sous l'en-tête collant                                                      | WCAG 2.4.11     | `scroll-padding-top: 5rem`                                                               |
| 4   | Photo de la méthode avec filigrane « Unsplash+ » (version d'aperçu non licenciée, reprise de l'ancien site) | Qualité, droits | Remplacée par la photo de consultation sans filigrane ; fichier retiré du dépôt          |

## Animations ajoutées (UI/UX Pro Max : 1 à 2 éléments animés par écran, sens porté par le mouvement)

- **Sentier de la méthode** : le trait entre les étapes 01 → 03 se remplit en orange au défilement et chaque pastille passe du marine à l'orange, rappel du sentier vers le sommet du hero. CSS pur (`animation-timeline: view()`), aucun JavaScript ; sans support ou avec « réduire les animations », l'état final s'affiche.
- **Chiffres clés** : 138+, 33+ et 98 % comptent depuis zéro à la première apparition (1,4 s, ease-out). Le HTML contient déjà la valeur finale ; les lecteurs d'écran la lisent directement.
- **Cartes services** : légère montée et zoom de l'image au survol (souris uniquement), flèche qui avance, anneau de focus sur toute la carte au clavier.
- **Boutons** : effet d'appui (scale 0,97), transitions de 160 ms sur une courbe ease-out marquée.

## Vérifications

- `astro check` : 0 erreur ; Playwright : 33 tests passés (dont axe sur toutes les pages) ; Lighthouse CI : 100 en accessibilité, bonnes pratiques et SEO, 99 à 100 en performance.
- Captures : `docs/captures/polish-methode-*.png`, `polish-services-survol.png`, `polish-avantages-mobile.png`.

## Passe emil-design-eng (skill d'Emil Kowalski, lu depuis le Mac de Michaud)

| Avant                                                                               | Après                                                                                   | Pourquoi                                                                                                       |
| ----------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Liens du pied de page, sélecteur de langue : couleur qui change d'un coup au survol | `transition` couleur et fond 150 ms `ease` sur tous les liens                           | Un changement de couleur au survol se fait en `ease`, jamais instantané ni `all`                               |
| Cartes services : montée, zoom et flèche en 300 ms                                  | 200 ms ease-out                                                                         | Survol vu des dizaines de fois : rester sous 300 ms                                                            |
| Menu mobile qui apparaît et disparaît sans transition                               | Fondu + descente de 8 px en 220 ms (`@starting-style`), fermeture plus rapide en 150 ms | Les éléments qui apparaissent sans transition paraissent cassés ; la sortie doit être plus rapide que l'entrée |
