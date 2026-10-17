# 07 · Phase 4 : 3D « Atteindre le sommet »

## Ce qui est livré

- **Hero de l'accueil** : un relief low-poly généré en code (aucun modèle à télécharger), un sentier orange qui monte jusqu'au sommet et un point lumineux qui pulse au pic. La caméra suit doucement la souris.
- **Repli statique** : une image WebP de 18 Kio, rendue à partir de la même scène, s'affiche pour tout le monde au chargement. Sur mobile, elle occupe le bas du hero pour laisser le texte lisible.
- **Chargement de la 3D** : uniquement sur écran de 768 px et plus, sans `prefers-reduced-motion`, sans mode économie de données, avec au moins 4 cœurs et 4 Go de mémoire. Le module 3D (Three.js, 131 Kio gzip) se charge après l'événement `load`, pendant un temps libre du navigateur.
- **Économie d'énergie** : rendu en pause quand le hero sort de l'écran ou que l'onglet est masqué ; résolution plafonnée à 1,5×.
- **Accessibilité** : la scène est décorative (`aria-hidden`), tout le message reste en HTML.
- La photo du hero a été retirée : le sommet la remplace. L'image reste disponible dans `src/assets/images/photos/`.

Code : `src/scripts/summit-scene.ts`, `src/components/SummitBackdrop.astro`.

## Mesures (Lighthouse mobile simulé, en local)

| Page            | Performance | Accessibilité | LCP    | Poids   |
| --------------- | ----------- | ------------- | ------ | ------- |
| `/fr/`, `/en/`  | 100         | 100           | ≈1,5 s | 118 Kio |
| `/fr/services/` | 100         | 100           | ≈1,5 s | 123 Kio |
| `/en/contact/`  | 99          | 100           | ≈1,7 s | 121 Kio |

## Suite

- Parcours en 3 étapes de la méthode : le sentier s'allume au défilement.
- Chiffres clés animés et icônes 3D des services (voir `03-plan-developpement.md` §5).

## Captures

- [Hero desktop avec la 3D](captures/phase-4-hero-3d-desktop.png)
- [Hero mobile avec l'image fixe](captures/phase-4-hero-mobile.png)
