# Architecture (l'essentiel)

La version détaillée, avec l'historique de chaque lot, est dans `docs/archives/ARCHITECTURE-complete.md` : la consulter seulement pour retrouver le pourquoi d'un choix précis.

## Vue d'ensemble

- `app/` est l'application publiée : HTML, CSS, JavaScript en modules ES natifs, **sans étape de construction**. GitHub Pages publie ce dossier tel quel.
- `app/js/main.js` charge le contenu, les images et la voix, pose l'écran de démarrage, puis branche les écrans.
- `app/js/engine/` : la scène (`stage.js`, mise à l'échelle d'une scène logique de 1280 × 800), le lagon de fond, les acteurs animés, la mascotte (`mascotte.js`) et sa bulle (`bulle.js`), la voix (`voice.js`), le son (`son.js`), le stockage (`store.js`), la mise à jour (`miseajour.js`), le toucher, les boutons.
- `app/js/session/` : la séance (accueil, échauffement, notion du jour, défi, récompenses), l'écran « choisir », les leçons, la boutique, l'album, le récif.
- `app/js/modules/<exercice>/` : un dossier par exercice (`numberline`, `facts`, `calc`, `voiliers`, `mult`, `etal`, `problemes`), en général un fichier de règles, un `runner.js` (le déroulé des questions) et un `screen.js` (l'affichage).
- `app/js/parent/` : l'espace parent (`parent.js` pour l'affichage, `data.js` pour les calculs).
- `app/content/*.json` : tout ce qui se règle (niveaux, textes lus, cartes, prix, seuils). Un changement de contenu ne demande pas de toucher au code.
- `app/js/voiliers/voiliers-scene.js`, `app/js/etal/etal-scene.js`, `app/js/recif/recif-vivant.js` : les scènes issues des maquettes. Depuis décembre 2026, ces fichiers sont la source et se modifient directement.
- `art/` : l'atelier graphique (anidoodle) qui fabrique les images dessinées en code (`node tools/export-app.mjs`), plus les maquettes et les outils de découpe des images générées par le parent (boutons, logo, problèmes).

## L'écran

Une scène logique de 1280 × 800, mise à l'échelle de l'écran. De bas en haut : le fond du lagon, ce qui vit dans le lagon, la ligne graduée (dessinée une fois par question), les visiteurs, la mascotte, les effets, le premier plan, puis `#ui` (les boutons HTML). Chaque élément animé a son petit canvas, redessiné seulement quand son image change ; les déplacements sont des transformations CSS. Si l'animation devient lente (plus de 20 ms par image en moyenne), la scène s'allège d'elle-même.

## La voix

Chaque phrase dite est un fichier son fabriqué à l'avance sur l'ordinateur du parent (`docs/VOIX.md`). `tools/voix/inventaire.mjs` liste toutes les phrases possibles à partir de `app/content/` ; l'application les retrouve par `app/assets/voix/index.json`. Une phrase sans fichier n'est dite par aucune autre voix : la bulle l'écrit et l'incident est noté pour le parent.

## Hors ligne, mise à jour, stockage

- `app/sw.js` met en cache tous les fichiers listés dans `app/sw-files.json` (refait par `node tools/precache.mjs`, et de toute façon à chaque publication).
- Une nouvelle version s'installe en arrière-plan et ne prend la main qu'au lancement suivant (ou sur l'écran de démarrage, avant le toucher) : une page ne mélange jamais deux versions.
- Chaque fichier est cherché dans le cache par son adresse exacte, **jamais avec `ignoreSearch`** (avec près de 12 000 fichiers, c'était l'écran de lancement sans fin).
- Les données sont dans IndexedDB (`engine/store.js`), avec un schéma versionné : les migrations s'ajoutent à la fin de `MIGRATIONS` et ne se modifient jamais. Une sauvegarde faite avec la version en ligne doit toujours se restaurer.

## Tests

- `npm test` : les tests unitaires (environ 30 secondes).
- `npm run verif` : la vérification rapide, à lancer avant chaque demande de fusion (environ 10 minutes) : les tests unitaires et cinq parcours essentiels (`tests/verif.mjs`). Chromium : variable `CHROMIUM`, et `cd art && npm ci --omit=optional --ignore-scripts` une fois.
- Les autres parcours de `tests/e2e/` se lancent à la demande, quand on touche à ce qu'ils couvrent : `installation.mjs` et `veille.mjs` (service worker, voix, vidéos ; longs), `enfant.mjs` (des actions d'enfant au hasard), `journee.mjs` (une journée d'usage sur le banc Android), et un parcours par exercice (`etal.mjs`, `voiliers.mjs`, `problemes.mjs`…). Les simulations d'une année (`tests/sim-seances.mjs`) servent quand on touche à la progression.
