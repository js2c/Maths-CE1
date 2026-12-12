# Maths CE1 — consignes pour Claude

Application d'entraînement aux mathématiques pour une élève de CE1, jouée le soir 10 à 12 minutes sur une tablette Android (Galaxy Tab S5e, Chrome, paysage). Elle y joue régulièrement : ce que le parent constate sur la tablette prime sur tout document.

## L'enfant et le parent

- **L'enfant (7 ans)** lit encore mal : toute consigne est orale (la mascotte parle, sa bulle écrit la phrase le temps qu'elle est dite), tout se fait au toucher, pas de texte long à l'écran, jamais de clavier alphabétique. Zones tactiles d'au moins 64 px. Les erreurs ne sont jamais punies (pas de son d'échec, rien ne fait perdre d'étoiles).
- **Le parent** n'est pas développeur : tout ce qui lui est destiné (demandes de fusion, espace parent, `docs/GUIDE-PARENT.md`) est en français simple. C'est lui qui décide ; en cas de doute sur un choix pédagogique ou visible par l'enfant, poser la question plutôt qu'inventer.

## Où sont les choses

Voir `docs/ARCHITECTURE.md` (deux pages). En bref : `app/` est l'application publiée telle quelle (modules ES natifs, pas de build, pas de framework, pas de CDN) ; `app/content/*.json` contient tout ce qui se règle ; `art/` est l'atelier graphique ; `tests/` les tests. **La vérité est le code et `app/content/`.** Les anciens documents (spécification, fiches de lots, journal de conception…) sont dans `docs/archives/` : à consulter seulement pour retrouver le pourquoi d'une règle, jamais à mettre à jour. Les renvois des commentaires du code vers `docs/SPEC.md`, `docs/LOTS.md`, etc. visent désormais `docs/archives/`.

## Règles techniques (chacune vient d'un vrai incident sur la tablette)

- **Hors ligne** : le service worker (`app/sw.js`) met en cache tous les fichiers de `app/sw-files.json` ; chercher chaque fichier par son adresse exacte, **jamais avec `ignoreSearch`**. Une nouvelle version ne prend la main qu'au lancement suivant : une page ne mélange jamais deux versions. Chemins relatifs uniquement (l'application est servie sous `/Maths-CE1/`).
- **Médias** : les lecteurs audio et vidéo d'Android sont comptés. La voix réutilise quelques éléments Audio, la mascotte a deux lecteurs vidéo : ne jamais créer un élément de média par phrase ou par clip.
- **Voix** : chaque phrase dite est un fichier fabriqué à l'avance par le parent sur son ordinateur (`docs/VOIX.md`). **Ne jamais fabriquer de voix dans une session**, ni toucher à `app/assets/voix/`. Un texte lu ajouté ou modifié dans `app/content/` crée une phrase à fabriquer : la lister dans la demande de fusion. Pas de synthèse du navigateur.
- **Performance** : la S5e est lente. On ne redessine pas les personnages ni le décor à chaque image : images et boucles fabriquées à l'avance, déplacements en CSS. Budget : démarrage rapide, 30 images/s au minimum.
- **Données** : IndexedDB, migrations ajoutées à la fin et jamais modifiées ; une sauvegarde de la version en ligne doit toujours se restaurer. Aucune donnée ne quitte la tablette ; aucun appel réseau, pas d'analytics.
- **Confidentialité** : le dépôt est public : aucun prénom, aucune donnée personnelle dans le code, le contenu ou les commits.

## Graphisme

Style « BD au marqueur » pour ce qui est dessiné en code (`art/`, compétence `.claude/skills/anidoodle/`). Beaucoup d'images sont générées par le parent (cartes, boutons, lieux et objets des problèmes) : ne pas les modifier, ne pas les redessiner. Les scènes du récif, des voiliers et de l'étal (`app/js/recif/`, `app/js/voiliers/`, `app/js/etal/`) se modifient directement dans l'application ; leurs maquettes de `art/` ne sont plus tenues à jour. Le moteur de la mascotte (`app/js/engine/mascotte.js`) reste celui de la maquette `art/mascotte/` : modifier les deux ensemble.

## Méthode

- **Faire ce qui est demandé, simplement.** Pas de couche de contrôle, de règle, de document ou de test « pour plus tard » qui n'a pas été demandé. Préférer modifier ou retirer plutôt qu'ajouter.
- Lire le code concerné avant de modifier ; garder les changements petits.
- Avant de rendre la main : `npm run verif` (tests unitaires et cinq parcours essentiels, environ 10 minutes ; voir `docs/ARCHITECTURE.md`, « Tests »). Ajouter un test seulement pour une règle de calcul nouvelle ou pour un défaut réellement vu sur la tablette.
- Regarder à l'œil ce qui change à l'écran : une ou deux captures à 1280 × 800, et une à la taille de la S5e (1138 × 711) si la mise en page change.
- **La demande de fusion** tient en quelques lignes : ce qui change pour l'enfant et pour le parent, ce qu'il faut regarder sur la tablette, les phrases de voix à fabriquer (liste exacte), les questions éventuelles. Pas de rapport de recette.
- Ne pas mettre à jour de document à chaque modification. Seuls `docs/GUIDE-PARENT.md` (si l'usage change pour le parent) et `docs/ARCHITECTURE.md` (si l'organisation du code change) se tiennent à jour, et restent courts.
- Commits en français, un par étape logique.
