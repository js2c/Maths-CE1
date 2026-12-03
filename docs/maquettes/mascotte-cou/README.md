# Le bas du cou de la mascotte : fondu et bulles

**Validé par le parent** les 2 et 3 décembre 2026 (fiche 27 de `docs/LOTS.md`). Le parent a vu huit habillages (coupe droite, fondu, bulles, foulard, bouée, vague d'écume, marinière) et a choisi le **fondu avec des bulles**, puis l'a fait reprendre trois fois : « trop espacé, trop régulier, pas assez organique » ; « on dirait que les bulles et la mascotte sont contenues dans un rectangle invisible » ; « un peu plus de bulles en bas et moins en haut » ; « certaines bulles en bas sont un peu trop éloignées ». Ce dossier est l'état final.

| Fichier | Contenu |
| --- | --- |
| `01-additions-ecran.jpg` | l'écran des additions en entier (1280 × 800) |
| `02-trois-instants.jpg` | trois instants, zone de la mascotte, en densité 2 |
| `03-coupe-droite-et-premier-essai.jpg` | avant : le premier essai, encore trop régulier (pour mémoire) |
| `04-fondu-bulles-14s.mp4` | 14 s sur le vrai clip `talk-a` : **la référence du mouvement** |
| `fondu-bulles.py` | le script qui fabrique ces images (Python, numpy, Pillow ; ffmpeg pour la vidéo) |
| `sources/` | l'image de la mascotte détourée, une image de clip, les deux captures sans mascotte |

Les nombres ci-dessous sont en **pixels logiques** (l'écran 1280 × 800 de l'application), sauf mention « image vidéo » (450 × 600). La mascotte occupe la boîte (22, 136, 210 × 280) : `MASCOTTE` de `app/js/engine/bulle.js`. Une image vidéo vaut 210 / 450 = 0,467 px logique.

## Ce qui a été mesuré

- **La coupe ne bouge pas** : dans les 17 clips, le bas du cou est au même endroit à 3 px près (image vidéo : y 587 à 593 ; bords du cou à la rangée 575 : x 50 à 56 et x 313 à 319). Le fondu peut donc être un **masque fixe**.
- **Le menton descend jusqu'à y 565** (image vidéo) dans `idle-approbation` et `idle-hochement`. Le fondu ne commence jamais au-dessus, au centre.
- La coupe est presque horizontale : le bas du fondu la suit forcément. Les bulles qui la traversent l'adoucissent ; elles ne la font pas disparaître.

## Le fondu (dans le traitement qui retire le fond vert)

- **Où il commence** : à `coupe(x) − L(x)`, où `coupe(x)` est le bas réel du cou, colonne par colonne (lissé sur 31 colonnes), et `L` vaut 25 au centre (x 205, image vidéo) et 38 sur les côtés (au-delà de 120 du centre), avec une transition douce entre 50 et 120. Il finit à `coupe(x) + 1`.
- **Une lisière en nuages, pas en stries** : la profondeur `D` (0 en haut du fondu, 1 en bas) reçoit un bruit 2D lissé (deux flous gaussiens, σ 5 et 2,2, mélangés 0,6 / 0,4), d'amplitude 0,22. Opacité = `1 − smoothstep(0, 1, D)`. Un bruit 1D (par colonne) donnait des stries verticales : refusé.
- **Vu à travers l'eau** : avant de disparaître, le cou se brouille (flou gaussien de 2,4 px image vidéo, mélangé jusqu'à 85 %) et prend la teinte de l'eau (`#267C8C`, jusqu'à 32 %), selon `smoothstep(−0,1, 0,8, D)`. Sans cela, la transparence seule donne une peau grisée, et les hachures du dessin restent dures.
- **Le col sombre** qui dépasse à gauche de la vidéo est effacé en douceur (x < 80 image vidéo, sous y 500).
- C'est un masque fixe et une texture : il s'ajoute au shader de `engine/mascotte.js`, sans coût mesurable.

## Les bulles (dessinées en direct, deux calques)

Deux calques : **derrière** la mascotte et **devant** elle. Une bulle du calque de derrière qui croise la tête disparaît derrière elle : c'est ce qui casse le « rectangle invisible ». Chaque bulle a aussi deux plans de profondeur : la plupart nettes (60 à 80 % selon la famille) ; les autres pâles (opacité × 0,6) et un peu floues (0,5 px) ; les bulles lointaines toutes pâles.

Le système est déterministe (une graine) ; l'application peut le tirer au hasard, avec les mêmes lois. Quatre familles :

1. **Les chapelets des côtés** (devant) : deux sources, à x ≈ 52 et x ≈ 184, qui errent doucement (± 9 et ± 5 px, périodes de 20 s et 7,5 s). Des salves de 1 à 6 bulles (0,06 à 0,2 s entre deux), environ une salve toutes les 1,3 s de chaque côté. Départ à 2 à 14 px sous la coupe, parfois 14 à 34 px. Rayon 2,2 à 4,4 px (la première d'une salve, une fois sur trois : 5 à 7 px). Elles montent à 15 à 22 px/s (+ 1,5 × rayon), accélèrent un peu, ondulent (1 à 3 px), et **s'écartent du visage en montant**, de plus en plus. Durée de vie 3 à 5 s (× 0,65 sous 3,2 px de rayon).
2. **Les panaches de derrière** : une salve de 3 à 10 bulles environ toutes les 1,4 s, partant de ± 90 px autour de l'axe du cou (x ≈ 118), jusqu'à 40 px sous la coupe ; ils s'ouvrent en éventail selon leur point de départ. Vie 3,5 à 6 s : la plupart meurent derrière la tête.
3. **Les chapelets du fond** (devant) : une salve de 2 à 5 bulles environ toutes les 0,8 s, partant de 22 à 75 px sous la coupe, **près de l'axe du cou** (écart-type 42 px, jamais plus de 95 px). Rayon 1,8 à 3,8 px. Ils s'éteignent pour la plupart autour de la coupe.
4. **La mousse le long de la coupe** (devant) : environ 14 bulles par seconde, de 1 à 2,8 px, réparties le long du cou (plus dense au milieu), qui montent de 4 à 10 px/s et vivent 0,8 à 1,9 s.
5. **Les bulles lointaines** (derrière, pâles) : environ 2 par seconde, jusqu'à 85 px sous la coupe et 105 px de part et d'autre de l'axe.

Pour toutes : apparition en 0,35 s (le rayon passe de 45 % à 100 % en 0,25 s) ; **les petites (moins de 2,8 px) rétrécissent en montant et s'estompent dès la moitié de leur vie** ; les autres grossissent de 15 % et s'estompent dans le dernier tiers. Les grosses (plus de 3 px) se déforment un peu (± 6 %). **Limites** : rien au-dessus de y 140 (fondu de 105 à 140 : la frise, le bouton de la maison), rien au-delà de x 268 (fondu de 268 à 300 : l'énoncé, la bulle de la mascotte).

**Le dessin d'une bulle** (le style des bulles du récif vivant) : corps presque transparent (`rgba(205,236,246,0.15)`), bord clair (`rgba(232,249,255,0.78)`, épaisseur 0,45 + 0,09 × rayon), un arc plus vif en bas à droite (la lumière qui traverse), un petit reflet courbe à l'intérieur en haut à gauche et un éclat blanc en haut à gauche (la lumière vient d'en haut à gauche). Sous 2 px : un point clair cerclé.

**Charge** : au plus fort, 60 à 80 cercles par image.
