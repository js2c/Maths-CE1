# Avancement

Tenu à jour à chaque étape (un commit par étape). Pour reprendre le travail dans une nouvelle session : lire ce fichier, puis `CLAUDE.md`, `docs/SPEC.md` et `docs/ARCHITECTURE.md`.

## Lot 3 ter

Spécification : `docs/archives/SPEC-LOT3TER.md` (prévaut sur toutes les spécifications précédentes) ; prompt : `docs/archives/PROMPT-LOT3TER.md`. Une session, deux étapes, une demande de fusion. Ne touche pas au récif.

**Où en est-on (29 septembre 2026)** : lot 3 bis fusionné (https://github.com/js2c/Maths-CE1/pull/23). Lot 3 ter : **étapes 1 et 2 faites, recette complète faite** ; branche `claude/focused-bohr-07vtgr` (nom imposé par l'environnement), demande de fusion « Lot 3 ter » (https://github.com/js2c/Maths-CE1/pull/25), prête. Reste : la fusionner, essayer sur la tablette, puis la session relecteur (`docs/archives/PROMPT-LOT3TER.md`), qui fait la recette de contrôle des lots 3 bis et 3 ter.

| Étape | Contenu | État |
| --- | --- | --- |
| 1 | T1 (passer l'échauffement : bouton dédié, pictogramme à l'atelier, confirmation par la coche) ; T2 (ouverture automatique des familles à l'échauffement) ; recette allégée | fait |
| 2 | T3 (appui long sur tous les boutons de choix et de commande, fondus) ; recette complète et relance des parties B et C de la recette fonctionnelle (`out-lot3ter/`) | fait |

### Reprise du lot 3 ter

Pour reprendre si la session s'est arrêtée : branche `claude/focused-bohr-07vtgr`, demande de fusion en brouillon « Lot 3 ter (en cours) » (https://github.com/js2c/Maths-CE1/pull/25).

**Étape en cours :** aucune ; étapes 1 et 2 terminées le 29 septembre 2026, recette complète faite, demande de fusion prête.

**Fait :**

- Étape 1, T1 (passer l'échauffement) : pictogramme dessiné à l'atelier (`sea/lot3ter.ts`, `drawWarmupSkipKey` : une vague à la lèvre d'écume dans la mer qui remplit le bas de la bulle, franchie par une flèche dorée en arc qui retombe sur l'eau calme ; regardé à 6 × : jonction de la tête et du corps de la flèche reprise, nœud d'encre du rouleau supprimé), sprite `passer.echauffement` (« petits ») ; bouton `.skip-warmup` à (1205, 400), entre le « passer » des aides et corrections (1205, 218) et « je ne sais pas », présent de la phrase d'introduction à la dernière question ; un toucher met l'échauffement en attente (horloge et voix de la séance en pause puis de côté, pavé fermé, question affichée, autres « passer » masqués), la voix demande « Tu veux passer l'échauffement ? Touche la coche pour dire oui. » (2 phrases fabriquées), la coche remplace le bouton ; coche touchée : la séance passe à la suite (`echauffementPasse` comme avant) ; sans toucher 5 s après la question lue : reprise sur la même question, consigne redite. Passé pendant une correction ou une aide : elle s'arrête, rien d'elle ne continue ensuite (`FactsScreen.abandon`, jeton `tok`). Réglages `seance.json`, `passerEchauffement`.
- Étape 1, T2 (l'échauffement s'ajuste) : `families.js`, `warmupOpening` (les trois conditions), `openByWarmup` ; réglages `module2.json`, `familles2.echauffement` ; espace parent « ouverte par l'échauffement le 28/09 ». Recette : `sim-seances.mjs` rubrique « lot 3 ter » ; variété à l'échauffement (`varyIndex`, `vary`).
- Tests : `tests/unit/lot3ter.test.mjs` (12 tests : bouton pendant tout l'échauffement, attente, confirmation, reprise après 5 s, les trois conditions, le plafond d'une famille par jour, l'entraînement libre, la variété) ; parcours `tests/e2e/lot3ter.mjs --seul passer,parent` ; anciens parcours adaptés au nouveau bouton (`choix.mjs`, `pause.mjs`, `recette-fonctionnelle/a-ecrans.mjs`).

**Recette allégée de l'étape 1 (29 septembre 2026) :** `npm test` : 246, tout est bon ; `b-sequences.mjs --test` : 0 séance en défaut sur 464 ; parcours `lot3ter.mjs`, `choix.mjs`, `pause.mjs`, `seance.mjs`, `ergonomie.mjs`, `etat-quitte.mjs` : tout est bon ; `lot3bis.mjs` : tout est bon sauf le double toucher à 60 ms, qui échoue **aussi sur `main`** dans ce conteneur (écart mesuré 154 ms, au-delà des 150 ms du réglage : Chromium sans écran espace les deux touchers ; bon au second passage sur la branche, 145 ms) ; captures regardées (`tests/e2e/out/lot3ter/` : question avec le bouton, correction avec les deux boutons, attente avec la coche, reprise, suite, espace parent).

Simulation (`sim-seances.mjs`, 30 séances à 2 par semaine, base neuve) :

| Profil | « jouer » : familles ouvertes (séance, par quoi) | l'enfant choisit toujours la ligne (`--choix 1:5`) |
| --- | --- | --- |
| sait | 3 (2, notion), 4 (4, notion), 5 (7, notion), 6 (9, échauffement), 7 (10, échauffement) | 3 (6), 4 (8), 5 (9), 6 (11), 7 (12), toutes par l'échauffement |
| réel | 3 (2), 4 (6), 5 (8), 6 (10) par la notion ; 7 (11, échauffement) | 3 (6), 4 (8), 5 (9), 6 (19), 7 (24) ; premier mois : 0,25 famille par semaine |
| diff | 3 (4), 4 (8), 5 (16) par la notion du jour | aucune en 30 séances (jamais les 90 % de réussite rapide) |

Jamais deux familles ouvertes le même jour. À chaque ouverture par l'échauffement : 86 à 100 % des faits en boîte 2, 12 réponses à 92 % ou 100 %, médiane 3,1 à 5,2 s (seuil 6,4 à 7,1 s).

- Étape 2, T3 (l'appui long, partout) : `engine/ui.js`, `onBrief` : validation au lever du doigt (moins de 500 ms), étiquette en fondu (0,2 s) tant que le doigt est posé, disparue 0,5 s après le lever, rien de lancé ; `legendes.json`, `appuiLong` (`ms`, `fonduEntreeMs`, `sortieMs` ; `gardeMs` supprimé) et 31 étiquettes nouvelles ; les tuiles prennent leur ligne de la légende (`tileLabel`) ; le point médian « · » ajouté à l'écriture au feutre. Tous les `onTap` des boutons de choix et de commande remplacés (liste ci-dessous) ; seuls les chiffres du pavé gardent le premier contact. Tests `lot3ter.test.mjs` (T3), `lot3bis-partieB.test.mjs` et `carte-voix.test.mjs` adaptés ; parcours `lot3ter.mjs --seul appui` : 101 boutons, tout est bon ; captures regardées (tuile du calcul 7, leçon L2, cran « plus dur », passer l'échauffement…).

**Les boutons recensés (T3)** — validés au lever du doigt, étiquette à l'appui long (texte de `legendes.json`) :

| Écran | Boutons | Étiquette |
| --- | --- | --- |
| Accueil | jouer, choisir, le récif, l'album ; « Encore ! » (séance faite) | inchangées (lot 3 bis) ; « S'entraîner encore, sans étoiles. » |
| Accueil en pause | continuer, choisir, le récif, l'album | « Continuer la séance. » ; les autres inchangées |
| Premier lancement | les six noms de la pieuvre ; « c'est bon » | le nom ; « C'est bon » |
| Choisir | 4 exercices ; 13 tuiles de la ligne, 7 familles, 9 niveaux du calcul, 10 leçons ; retour aux exercices ; coche (validation « double » seulement, réglage actuel « simple » : absente) | inchangées ; « 7 · Ajouter en passant la dizaine, on complète d'abord jusqu'à 10 » (la ligne de la légende) ; « Revenir aux exercices » ; « Valider ce choix » |
| Légende | petit livre ; croix ; toucher dehors (le voile) | « La légende des niveaux » ; « Fermer » ; aucune (le voile n'est pas un bouton) |
| Sélecteur de difficulté | 4 crans ; coche | « Plus facile. Plus d'aide, des questions plus simples, moins d'étoiles. », « Conseillé. Le niveau préparé pour toi. », « Plus dur. Des questions plus difficiles, plus d'étoiles. », « Très dur. Les questions les plus difficiles, deux fois plus d'étoiles. » (sans les étoiles dans l'entraînement libre) ; « Valider ce choix » |
| Séance | réécouter ; maison ; passer l'échauffement et sa coche ; coquillage d'aide ; je ne sais pas (ligne, additions, calcul) ; passer (aide, exemple, correction, leçon) ; rejouer la leçon | « Réécouter la consigne » ; « Faire une pause » (pendant la séance), « Revenir à l'accueil » (ailleurs) ; « Passer l'échauffement », « Oui, passer l'échauffement » ; « Un indice » ; « Je ne sais pas, on regarde ensemble » ; « Passer » ; « Revoir la leçon » |
| Pavé (exception) | effacer, coche : au premier contact, étiquette en plus à l'appui long ; chiffres : au premier contact, sans étiquette | « Effacer le dernier chiffre », « Valider ma réponse » |
| Réponses (exception) | bulles-réponses (premier contact) ; corde et poisson de « placer » (réponse par le toucher ou le glisser, inchangés) | aucune |
| Récompense | le coquillage à toucher ; « c'est bon » | « Ouvrir le coquillage » ; « C'est bon » |
| Carte en grand | la carte (la retourner) ; « c'est bon » ; toucher dehors | « Retourner la carte » ; « C'est bon » ; aucune |
| Album | 4 onglets de zone ; les cartes ; maison | le nom de la zone ; le nom de la créature ou « Carte à découvrir » ; « Revenir à l'accueil » |
| Récif | maison ; album ; perles de zone (à partir de deux pages) | « Revenir à l'accueil » ; « L'album des cartes. » ; le nom de la zone |
| Inchangés | le logo (appui long de 2 s : espace parent) ; les créatures du récif (déjà validées au relâcher, un appui long n'y lance rien ; le récif n'est pas touché) ; l'espace parent (pages de texte pour le parent, clics ordinaires) ; la frise (pas un bouton) | — |

- Recette complète (ci-dessous) et relance des parties B et C de la recette fonctionnelle, avec les parcours nouveaux, dans `tests/recette-fonctionnelle/out-lot3ter/` (`INDEX.md` en tête) : partie B refaite, plus `B-sequences/ECHAUFFEMENTS.md` (les échauffements d'un mois, cinq profils, `b-echauffements.mjs`) ; partie C refaite, plus `C6-passer-echauffement` (voix réelle, `c-toucher.mjs --seulement passerEchauffement`) et `C7-appui-long.md` (101 boutons, `c-appui-long.mjs`) ; partie E nouvelle (`e-lot3ter.mjs`). Anciens parcours adaptés au lever du doigt : `recette-durees.mjs` (les touchers simulés posent puis lèvent le doigt), `lot3bis-b.mjs` (l'étiquette disparaît 0,5 s après, et non plus 2 s).

**Recette complète du lot 3 ter (29 septembre 2026) :**

| Critère (`docs/archives/SPEC-LOT3TER.md`, « Recette du lot 3 ter ») | Mesure | Tenu |
| --- | --- | --- |
| Passer l'échauffement (T1) | `lot3ter.mjs --seul passer` : bouton présent dès la phrase d'introduction et à chacune des questions (4 sur 4), pendant le retour et pendant une correction ; toucher : la voix demande « Tu veux passer l'échauffement ? Touche la coche pour dire oui. », le pavé et « je ne sais pas » se ferment, la question reste, la coche remplace le bouton ; sans toucher : la coche part 5,1 s après le toucher (la question lue, puis 5 s), reprise sur la même question, consigne redite ; coche touchée : la notion du jour commence 61 à 92 ms après, « échauffement passé » noté ; passé pendant une correction : rien d'elle ne continue ; la maison pendant l'attente : reprise puis pause ; pictogramme distinct de « passer » (captures `t1-2-correction-deux-boutons`, `t1-2b-deux-boutons`, planche `lot3terSheet` à 2 × et 6 ×). En voix réelle (partie C6) : même déroulé | oui |
| Échauffement qui s'ajuste (T2) | `sim-seances.mjs`, base neuve, 5 profils, 2 et 5 séances par semaine sur l'année, avec « jouer » ; et 30 séances « toujours la ligne » (`--choix 1:5`) : séance d'ouverture de chaque famille (tableau de l'étape 1) ; jamais deux familles ouvertes le même jour (0 sur 10 simulations d'un an) ; « diff » n'ouvre aucune famille par l'échauffement (sur l'année : uniquement la notion du jour ou la stagnation) ; « réel » à 2 par semaine : 0,50 famille par semaine le premier mois (dont 0 par l'échauffement), à 5 par semaine 1,25 (dont 0,25 par l'échauffement ; le reste par la notion du jour, règle du lot 2 inchangée) ; « sait » atteint les amis de 10 par l'échauffement à la **6e** séance (attendu : 4 au plus, voir « Questions ouvertes ») ; variété à l'échauffement : 3 fois de suite la même réponse dans 0 à 4 échauffements sur 64 à 160 selon le profil (fins d'échauffement sans issue), moins de 5 réponses différentes dans 1 à 3 (les premiers) | en partie (le délai de 4 séances) |
| Appui long (T3) | `lot3ter.mjs --seul appui` : **101 boutons** recensés ; appui de 0,8 s : étiquette visible et dans l'écran sur 99 (les deux autres sont les chiffres du pavé et une bulle-réponse, sans étiquette), rien de lancé sur tous ; au lever du doigt : rien de lancé, étiquette invisible 0,5 s après (101 sur 101) ; toucher bref : action lancée sur les 34 boutons essayés (au moins un de chaque sorte) ; pavé et bulles-réponses : réponse au premier contact (un chiffre, une bulle tenue 0,9 s), « effacer » et coche du pavé au premier contact, l'étiquette en plus | oui |
| Non-régression | voir ci-dessous | oui |

| Recettes des lots précédents | Mesure |
| --- | --- |
| `sim-seances.mjs`, 5 profils, 2 et 5 séances par semaine, sur l'année | 60 cartes du 15 au 17 juin 2027, légendaires comprises ; quota jamais dépassé ; séances estimées 8,9 à 9,5 min (10 premières séances) ; aucune famille acquise en une seule séance ; part de la famille en cours 75 à 100 % en moyenne (75 % : « en difficulté » à 2 par semaine ; 72 % au lot 3 bis) ; 7 décors en un mois à 2 séances par semaine |
| `b-sequences.mjs --test` | 0 séance en défaut sur 464 |
| `recette.mjs --delai 4.5` | ligne graduée 8 min 40 s ; additions 8 min 20 s ; calcul rapide 8 min 42 s ; aucune erreur |
| `recette-durees.mjs` | sans « passer » : attente sans commande hors voix 1,0 s au plus ; avec « passer » : 1,0 s au plus |
| Parcours Playwright | les 27 parcours (sauf `video`), un par un : tout est bon (`lot3bis` compris : le double toucher passe cette fois) ; `perf` : démarrage 1,9 à 2,2 s (processeur ÷ 4), 22,8 à 27,4 ms par image en moyenne, **comme `main` mesuré le même jour sur la même machine** (24,8 et 26,5 ms ; 18,5 ms au lot 3 bis, un autre jour) : pas de régression, la machine est plus lente aujourd'hui ; travail par image 4,3 à 5 ms |
| `npm test` | 251 tests, tout est bon |

**Décisions prises :**

- *Délai de la coche* : les 5 s partent de la fin de la question lue (« … Touche la coche pour dire oui. »), pas du toucher : sinon, la question lue (environ 3 s) mangerait la moitié du délai.
- *Place du bouton* : (1205, 400), à droite, entre « passer » (aides, corrections) et « je ne sais pas », sur les algues ; la coche prend sa place. Zone tactile de 140 px.
- *Maison pendant l'attente* : l'échauffement reprend d'abord (la coche s'en va), puis la pause ; « continuer » redit la consigne comme d'habitude.
- *« Réécouter » pendant l'attente* : redit la question de confirmation.
- *Effacer et coche du pavé (T3)* : la spécification leur donne une étiquette et garde l'exception du pavé ; ils agissent donc au premier contact (comme les chiffres) et montrent en plus leur étiquette à l'appui long : une réponse n'est jamais retenue par un doigt qui traîne.
- *Maison (T3)* : une seule maison ; pendant la séance, elle met en pause (« Faire une pause ») ; ailleurs (choisir, récif, album, entraînement libre), elle revient à l'accueil (« Revenir à l'accueil »). Il n'y a pas d'autre bouton « pause ».
- *Étiquettes des tuiles (T3)* : la ligne entière de la légende, sans le point final (« 7 · Ajouter en passant la dizaine, on complète d'abord jusqu'à 10 ») ; l'exemple de la spécification la coupait à la virgule, mais couper à la première virgule abîme d'autres lignes (« Les maisons de 5 »).
- *Voile (T3)* : fermer la légende ou la carte en grand en touchant dehors se fait aussi au lever du doigt ; un appui long dehors ne ferme rien (sans étiquette).
- *Crans dans l'entraînement libre* : étiquettes sans les étoiles (il n'y en a pas).
- *Règle d'ouverture à l'échauffement* : elle **remplace**, à l'échauffement, la règle du lot 2 (80 % des faits introduits en boîte 2, sans condition de réussite) ; la notion du jour des additions garde la sienne. L'entraînement libre n'ouvre plus de famille (il ne compte pas comme « un échauffement » de séance). Réponses comptées « justes » : justes et sans aide ; réponses d'échauffement : ni notion du jour, ni défi, ni entraînement libre, ni temps de base.
- *Variété à l'échauffement* : la simulation a montré que l'échauffement ne respectait pas la règle du lot 3 bis (§0) « jamais 3 fois de suite la même réponse » (défaut d'avant ce lot : le §0 ne visait que la notion du jour) ; corrigé sans toucher au plan des faits : la question suivante est la première de la file qui ne peut pas redonner la même réponse, et une forme à trou peut changer de côté. Reste : 0 à 4 échauffements sur 30 selon les profils, en fin d'échauffement quand la file ne contient plus que le même fait (« 8 + 1 », « 1 + 8 » repassés). « Au moins 5 réponses différentes » n'est pas tenu par les tout premiers échauffements (6 à 11 questions sur 2 ou 3 faits et leurs inverses).

**Questions ouvertes (valeur par défaut prise, à trancher par le parent) :**

- *Le pictogramme de la vague* : le sélecteur de difficulté dessine déjà ses crans avec des vagues (de plus en plus grosses). La flèche dorée qui franchit la vague distingue « passer l'échauffement », mais une enfant pourrait associer les deux. À regarder sur la tablette ; autre idée si besoin : une flèche qui saute par-dessus un rocher.

- *« Le profil « sait » atteint les amis de 10 à l'échauffement en 4 séances au plus »* : **pas tenu** (6e séance). La condition 1 (tous les faits des familles ouvertes introduits : 33 faits pour « + 1 et + 2 » et les doubles) et la limite existante de 6 faits nouveaux par séance ne le permettent pas avant la 6e séance, quel que soit le profil. Pour tenir 4 séances, il faudrait soit relever la limite de faits nouveaux pour une enfant qui passe tout par la voie rapide, soit assouplir la condition 1 (par exemple 80 % des faits introduits). Rien n'a été changé.
- *Variété à l'échauffement* : faut-il aussi viser 5 réponses différentes dans les premiers échauffements (ce qui changerait l'ordre d'introduction des faits nouveaux, décidé au lot 3 bis : les deux ordres des termes à la suite) ?

## Lot 3 bis

Spécification : `docs/archives/SPEC-LOT3BIS.md` (prévaut sur `docs/SPEC.md`, `docs/archives/SPEC-LOT2.md`, `docs/archives/SPEC-LOT3.md` et `docs/archives/SPEC-COMPLEMENTS.md`) ; rapport qui la motive : `docs/archives/RECETTE-LOT3.md` (constats R1 à R25) ; prompt : `docs/archives/PROMPT-LOT3BIS.md`. Deux parties : A (étapes 1 et 2, moteur et contenu), B (étapes 3 à 5, visuel, atelier et parent).

**Où en est-on (29 septembre 2026)** : partie A du lot 3 bis fusionnée (https://github.com/js2c/Maths-CE1/pull/22) ; **partie B terminée** (étapes 3 à 5, recette complète faite), branche `claude/eloquent-ptolemy-v1l9qg`, demande de fusion « Lot 3 bis, étapes 3 à 5 » (https://github.com/js2c/Maths-CE1/pull/23), prête. Reste : la fusionner, essayer sur la tablette, puis la session relecteur limitée (`docs/archives/PROMPT-LOT3BIS.md`).

| Étape | Partie | Contenu | État |
| --- | --- | --- | --- |
| 1 | A | §0 (réponse qui varie : règles et test sur les 116 combinaisons) ; A1 (amis de 10 et maisons, faits tirés au hasard, acquisition) ; A2 (calcul rapide « très dur ») ; A4 (mélange) | fait |
| 2 | A | A3 (ligne : « plus facile », tirage sans remise, niveau 1, L3) ; A5 (toucher et reprise) ; A6 (décors : logique et voix, dessin provisoire) ; recette de la partie A | fait |
| 3 | B | B8 : atelier (plaques numérotées, numéros des tuiles, légende, étiquette, décors, poissons des maisons, poisson étiqueté, étoiles volantes, fin du défi, bouées de L2) | fait |
| 4 | B | B1 à B7, B9 à B12 : intégration (choisir, légende, appui long, aides et corrections, fins, « placer », leçons L2, L8, L9, espace parent, cosmétique, guide du parent) | fait |
| 5 | B | Recette complète du lot 3 bis et relance des parties B et C de la recette fonctionnelle | fait |

### Reprise des étapes 3 à 5 du lot 3 bis

Pour reprendre si la session s'est arrêtée : branche `claude/eloquent-ptolemy-v1l9qg`, demande de fusion en brouillon « Lot 3 bis, étapes 3 à 5 (en cours) ».

**Étape en cours :** aucune ; étapes 3 à 5 terminées le 29 septembre 2026 (reprise sur la même branche, à la demande du parent : tout le lot 3 bis dans la même session). Demande de fusion prête ; ensuite, la session relecteur limitée (`docs/archives/PROMPT-LOT3BIS.md`). Points d'entrée pour l'étape 4 : `app/js/session/choice.js` (disposition 4 colonnes x 457 à 1121 pour éviter pieuvre et algues ; plaques 150 × 136 ; `choix.lueur` a changé de taille : `GLOW_PAD` ; chemin `R.drawStonePath` et `R.CALC_STOPS` pour le calcul) ; filets de L2 à poser AU-DESSUS de la corde (sous elle, ils cachent les nombres) ; `placer.poisson` (ancrage : pointe de l'étiquette, `meta.tag`) à la place de `poisson.0.d` dans `numberline/screen.js`.

**Fait :**

- Correctif demandé par le parent (voir « Décisions prises »), commit à part.
- Étape 3 (atelier, B8) : plaques numérotées (ligne, additions, calcul), lueur du conseillé épaissie, chemin de cailloux du calcul (dessin en direct), bouton de légende, croix, panneau et étiquette (dessin en direct, texte au feutre), « je ne sais pas » (pieuvre qui hausse les bras), coquillage d'aide (triton bleu-violet), onglets de zone de l'album (médaillons), poissons des maisons, poisson porteur d'étiquette, filet haut et bouées géantes de L2, traînée d'étoile arc-en-ciel, grand drapeau du record, les 15 décors du récif et leurs places (`cartes.json` : `place`, `echelle`). Planches spécimens regardées à l'agrandissement (`choiceSheet`, `lot3bisSheet`, `decorsSheet`) ; récif avec les 15 créatures et les 15 décors (rien de coupé, rien sur un bouton) ; décor montré à la récompense (`lot3bis.mjs`, partie décors : tout est bon). Test des bords : bon. `npm test` : 229, tout est bon ; `b-sequences.mjs --test` : 0 séance en défaut sur 464 ; simulation : 7 décors en un mois à 2 séances par semaine.

- Étape 4, B1 (`session/choice.js`) : plaques de 150 × 136 en 4 colonnes (x 496 à 1084, pas de 196 × 152 ; bouton de retour remonté à y 108), hors des bras de la pieuvre et des algues ; calcul rapide : les neuf plaques sur le chemin de cailloux (`CALC_AT`, `R.CALC_STOPS`, chemin dessiné en direct dessous) ; lueur du conseillé plus franche (atelier : halo plus dense, fil d'or de 7) et qui respire (CSS `breathe`) ; étoile des niveaux validés dans le coin de sa plaque. Parcours `tests/e2e/lot3bis-b.mjs --seul choisir` : les quatre écrans aux formats 1280 × 800, 1920 × 1200 et 1340 × 800, rien de coupé ni sur la pieuvre ou les algues, sans chevauchement ; captures regardées.
- Étape 4, B2 et B3 : texte rangé une seule fois dans `content/legendes.json` (légendes des quatre écrans, étiquettes, `appuiLong` : 500 ms, gardée 2 s) ; `session/legend.js` : bouton du petit livre (en haut à droite, sous « réécouter », hors des plaques), panneau de nacre par-dessus un voile, une ligne par niveau (vignette, ce qui est travaillé, exemple, écrits au feutre ; l'atelier sait maintenant tracer « œ »), tableau qui défile, fermé par la croix ou un toucher dehors ; `engine/ui.js`, `onBrief`, `showLabel` : bulles de l'accueil (et de l'accueil en pause), pictogrammes des exercices de « choisir » (leçons comprises) : un toucher bref valide au lever du doigt, un appui de 0,5 s montre l'étiquette (dessinée en direct, gardée dans l'écran) et ne valide rien. Tests `tests/unit/lot3bis-partieB.test.mjs` (appui long sans validation, étiquettes, légende complète et traçable) ; parcours `lot3bis-b.mjs --seul legende,appui` et `choix.mjs` : tout est bon ; captures regardées.
- Étape 4, B4 (`calc/screen.js`, `facts/screen.js`, `calc/wallfish.js`, `main.js`, notion3) : l'aide du coquillage est dite et montrée (`showHelp`) : au mur (niveaux 2, 3, 6, 8), le mur et le poisson à la place du pavé, le poisson fait le premier pas (« Plus dix : le poisson descend d'une rangée. », `aideMur`), puis le pavé revient avec le chemin en petit ; sur un chemin de plusieurs ponts (7, 9), « D'abord, on va jusqu'à 40. » et le premier pont écrit ; d'un seul pont (1, 4, 5), « On part de 47. Suis le pont. Plus 2. » ; « passer » l'arrête. L'annonce « Le petit poisson va t'aider » (`notionCalculMur`) n'est dite qu'aux niveaux du mur, avec le mur et le poisson à l'écran ; ailleurs « Au tour du calcul rapide ! ». Corrections : la bonne réponse entourée dès le début (plus d'égalité fausse), au mur la phrase de l'erreur, le poisson, « C'était 64. » ; sur le chemin « Ce n'est pas grave, regardons ensemble », les ponts rejoués, puis C4 ou C5 ; sur un caillou d'un calcul guidé (erreur ou « je ne sais pas ») : rassurer, le pont en cause rejoué et sa valeur dite, puis C4, C5 ou C3 (`bridgeFix`). Calculs guidés : l'ardoise garde le calcul demandé (`slateQ`), les étapes s'écrivent sur les cailloux, le résultat dans la bulle à la fin ; chemin en petit abaissé de 20 px (les étiquettes des ponts ne touchent plus la bulle). Le poisson du mur, posé, est translucide et se tient en arrière de sa case (R20). 110 phrases fabriquées (Piper). Parcours `lot3bis-b.mjs --seul calcul` et `calcul.mjs` : tout est bon ; captures regardées.
- Étape 4, B5 (`facts/screen.js`, `facts/aids.js`, atelier `aids.ts` : `aide.maison.etage.vide`) : famille 1 à trou, la tortue part du nombre connu et saute jusqu'au total (« Compte les sauts avec la tortue jusqu'à 10. », un « Hop ! » par saut, jamais le nombre de sauts ; le départ et l'arrivée allumés) ; à la forme directe, inchangée (elle fait les sauts, l'enfant lit où elle arrive). Maisons (familles 4 et 5) : la maison agrandie, sans plaques dans les pièces, les poissons orange (premier nombre) et bleus (second) dans leurs pièces, qui montent se ranger sous le toit (« … compte-les tous ! ») ; aux formes à trou, « ? » dans la pièce du nombre qui manque et les places vides sous le toit allumées (« Sous le toit, il y a 9 places. Compte les places vides ! ») ; famille 5 (`module2.json`, `cadreAussi`) et mélange à partir de 8 : le cadre de 10 à côté, avec les mêmes poissons. 22 phrases fabriquées. Parcours `lot3bis-b.mjs --seul additions` : tout est bon ; captures regardées.
- Étape 4, B6 (`session/screens.js`, `facts/challenge.js`, `facts/challengeView.js`) : les étoiles arc-en-ciel de la récompense (séance et entraînement libre) sont dites en une seule phrase, au pluriel s'il y en a plusieurs (« 3 étoiles arc-en-ciel ! Un jour, elles t'ouvriront un nouveau coin du récif. », `etoilesArc`), et montrées : elles apparaissent sous le bilan puis volent avec leur traînée vers l'album pendant que la voix parle (`flyRainbowStars`, animations CSS) ; le coquillage est à toucher tout de suite après (4,0 s après le début de la phrase, voix accélérée). Fin du défi : le pavé et l'ardoise rangés, la bulle-sablier aussi, les perles avancent une à une jusqu'au score, le grand drapeau du record (« defi.drapeau ») est planté et flotte ; « Nouveau record ! 11 perles ! », « Record égalé ! 8 perles ! » ou « Presque ! Tu as fait 8 perles. » (les anciennes phrases du score et du record sont retirées). R21 : une séance sans étoile est saluée « Tu as bien travaillé ! », sans nombre. Parcours `lot3bis-b.mjs --seul fins` et `defi.mjs` (capture de la fin et phrase vérifiée) : tout est bon ; tests `defi.test.mjs` adaptés.
- Étape 4, B7 (`numberline/screen.js`) : aux formats « placer » et « estimer », le nombre est écrit sur l'étiquette du poisson (« placer.poisson », ancré à la pointe de l'étiquette : posé, la pointe touche la graduation) ; plus de rond blanc comme une bulle-réponse ; la corde ondule brièvement au début de la question (le calque de la ligne, animé par le compositeur) ; le poisson se touche et se fait glisser : lâché près de la corde, il se pose à la graduation la plus proche et c'est la réponse (un toucher sans glisser fait onduler la corde) ; toucher la corde marche comme avant. Parcours `lot3bis-b.mjs --seul placer` (niveaux 2 et 9 en « placer », 8 en « estimer », vrai toucher) et `centaines.mjs` : tout est bon ; captures regardées.
- Étape 4, B9 (`lecons.json`, `lessons/player.js`, `player2.js`, `script.js`) : L2 sur la corde aux bouées géantes (`ligne.geant`), les filets de dix poissons de l'atelier (« aide.filet.haut », deux colonnes, réduits à la place entre deux bouées) suspendus au-dessus de la corde ; les filets apparaissent avant de compter, et chaque saut part avec son nombre (chronologie mesurée : 0 ms d'écart pour « dix », « vingt », « trente ») ; L8 avec un second exemple (34 + 9, puis 56 + 9, chaque mouvement du poisson avec sa phrase, un temps d'arrêt après chacun, puis « Retiens bien : plus neuf, c'est plus dix, puis moins un. ») : 33 s ; L9 en deux tableaux (le cadre de 10 qui se complète, 8 + 2, avec « 5 = 2 + 3 » ; puis la ligne seule avec deux ponts, « + 2 » jusqu'à 40, « + 3 » jusqu'à 43, action `pont`), la ligne des leçons du calcul raccourcie (x1 1040, hors du rocher) pour que « rejouer » ne coupe plus le dernier nombre ; L10 : « 100 » n'est plus écrit deux fois (le compteur du chalut s'efface quand le nombre s'écrit en grand). Parcours `lot3bis-b.mjs --seul lecons` (voix réelle, une capture par phrase) : tout est bon ; captures regardées.
- Étape 4, B10 (`parent/parent.js`, `parent/data.js`, `parent.json`, `facts/facts.js`, `facts/warmup.js`) : plus aucun sigle ni mot de conception à l'écran (journal, détail des séances, niveaux du calcul rapide « dans l'ordre prévu », réglage « imposer l'un des trois exercices ») : chaque erreur est une phrase (`parent.json`, `erreurs`), précédée de l'exercice (`erreursExercice` : ligne, additions, calcul) ; la note du journal est dans le contenu (`journalNote`). Erreurs d'additions décidées par le moteur (`classifyFact`) : « se trompe de 1 », « a répondu l'un des deux nombres », « a fait une soustraction au lieu d'une addition (à trou : a donné le total) », « autre ». Familles : « acquise le 17/09 (depuis, 19 sur 30) », et la note explique qu'une famille acquise le reste. Nouveau bloc « Les niveaux de « choisir », en bref » : le texte de `legendes.json`, un volet par exercice. Aussi : « elle attend que les 12 cartes (communes et rares) qui restent dans « Le lagon » soient gagnées » (la phrase était boiteuse). Test `lot3bis-partieB.test.mjs` (erreurs d'additions détaillées) ; parcours `lot3bis-b.mjs --seul parent` (base « un mois ») et `parent.mjs` : tout est bon ; captures regardées.
- Étape 4, B11 (R20 à R24) : bulles-réponses dont l'écriture se resserre (« 900 » tient dans sa bulle) ; lignes jusqu'à 1 000 arrêtées à x 1104 (« 1000 » ne touche plus les algues) ; les étiquettes des sauts ne sont plus écrites sur des graduations serrées (< 60 px : elles passaient sous la tortue ; la voix compte) ; décomposition des centaines (`paintHundreds`, `fit`) tenue entre deux abscisses : plus rien sur le rocher (dictée, L10) ; **défaut trouvé** : `putScaled` dessinait les chaluts et les filets deux fois trop grands et trop loin sur un écran de densité 2 (celle de la tablette ; les parcours en densité 1 le cachaient) : corrigé ; égalités et nombre en grand des leçons posés sur une plaque de nacre (les poissons du décor passent derrière) ; bernard-l'ermite remonté (y 776) ; bulles de l'accueil décalées à gauche (x 390 à 960), hors du rocher ; « a » de l'écriture au feutre redessiné (jambe détachée : « 0 saut » ne se lit plus « 0 sout ») ; « un poisson » au lieu de « 1 poissons » (cadre de 10, reflet) ; « Tu as bien travaillé ! » sans « 0 étoiles » (B6) ; « réécouter » visible en pause et qui répond (« C'est la pause. Touche la grande bulle pour continuer. », file de voix à part), et à l'accueil (« Touche une bulle : jouer, choisir, le récif ou l'album. ») ; onglets de l'album en médaillons ronds ; « rejouer la leçon » sous « passer », en haut à droite ; R24 : les étoiles volaient déjà du compteur au coquillage (`hud.spend`), vérifié à la capture. Parcours `lot3bis-b.mjs --seul cosmetique` : tout est bon ; captures regardées.
- Étape 4, B12 (`docs/GUIDE-PARENT.md`, rubrique « d ter ») : plaques numérotées et légende (les tableaux des quatre exercices, le même texte que `legendes.json`, vérifié par un test), appui long sur les pictogrammes (une demi-seconde, rien de lancé), appui long sur le logo (2 secondes, R25), décors du récif, amis de 10 et calcul « très dur », aides, fins, « placer », « réécouter », journal des erreurs.
- Recette allégée de l'étape 4 : `npm test` : 234, tout est bon ; `b-sequences.mjs --test` : 0 séance en défaut sur 464 ; `sim-seances.mjs` : aucune famille acquise en une seule séance, 7 décors en un mois à 2 séances par semaine ; parcours `lot3bis-b.mjs` (toutes les parties) : tout est bon ; captures regardées (`tests/e2e/out/lot3bis-b/`).
- Étape 5 : la recette complète (ci-dessous) ; relance des parties B et C de la recette fonctionnelle et planches des écrans modifiés (partie A refaite pour ces écrans, partie E nouvelle : `tests/recette-fonctionnelle/e-lot3bis.mjs`), dans `tests/recette-fonctionnelle/out-lot3bis/` (`INDEX.md` en tête ; les outils rangent leur matériel ailleurs avec `RECETTE_OUT`). Pendant la recette : la planche des cartes se charge dès le bilan de la récompense (son chargement laissait jusqu'à 1,5 s sans rien à toucher ni à entendre avant le coquillage) ; les poissons des maisons agrandis dans les pièces ; un parcours de plus (`lot3bis-b.mjs --seul reprise`, voir « Décisions »).

**Recette complète du lot 3 bis (29 septembre 2026) :**

| Critère (`docs/archives/SPEC-LOT3BIS.md`, « Recette du lot 3 bis ») | Mesure | Tenu |
| --- | --- | --- |
| Réponse qui varie (§0) | `b-sequences.mjs --test` : les 4 règles sur les 116 combinaisons, bases neuve et « un mois », « appliquée » et « réelle » : 0 séance en défaut sur 464 | oui |
| Amis de 10 et maisons (A1) | famille 3 : toutes les questions à trou, à tous les crans (parcours `lot3bis.mjs` ; séquences) ; aucune famille acquise en une seule séance (simulation sur l'année, 5 profils, 2 et 5 séances par semaine) | oui |
| Calcul rapide « très dur » (A2) | niveaux 1, 2, 3, 6 : au moins 5 réponses différentes (0 défaut, `b-sequences --test`) ; « pressée » : 9 à 19 % des étoiles de « appliquée » (seuil 50 %) | oui |
| Ligne (A3) | niveaux 2, 5, 9 « plus facile » : 6 cibles, jamais le même ordre sur deux tours ; niveau 1 : cible et voisins cachés ; E3 en « sauter » ne relance pas L3 (tests unitaires, parcours `lot3bis.mjs`) | oui |
| Toucher (A5) | parcours `lot3bis.mjs` : chiffre tapé pendant le « bravo » ignoré ; double toucher à 60 ms : un seul chiffre ; consigne redite après la reprise dans les trois modules ; `lot3bis-b.mjs --seul reprise` : calcul guidé, visite du récif en pause, « On continue ! Plus 1 ? » | oui |
| Décors (A6) | simulation d'un mois à 2 séances par semaine : 7 décors (« appliquée » et « réelle »), 8 (« très dur »), 4 (« plus facile ») ; brillante inchangée (tirage de contrôle, test unitaire) | oui |
| Choisir, légende, appui long (B1 à B3) | `lot3bis-b.mjs` : les quatre écrans aux formats 1280 × 800, 1920 × 1200, 1340 × 800 (rien de coupé, hors de la pieuvre et des algues, sans chevauchement) ; légende ouverte, fermée par la croix et par un toucher dehors, rien de lancé ; appui long de 0,8 s sur les 8 pictogrammes : étiquette, rien de lancé ; toucher bref : lancé | oui |
| Aides et corrections (B4, B5) | une capture de chaque aide et correction (partie E, planches E04 et E05 ; partie A refaite) ; plus de « C'était N. » seul sur le chemin (parcours) | oui |
| Fins (B6) | `recette-durees.mjs --passer` : attente sans commande hors voix 1,0 s au plus ; récompense (`recette.mjs`) : plus aucun instant sans voix ni commande avant le coquillage ; une seule phrase pour 3 étoiles arc-en-ciel ; fin du défi dite et montrée (`defi.mjs` : « Nouveau record ! 11 perles ! », « Presque ! Tu as fait 8 perles. », drapeau planté, pavé rangé) | oui |
| Leçons (B9) | une capture par phrase de L2, L8, L9 (partie E, planche E08 ; partie A) ; L2 : écart voix → saut de 0 ms pour « dix », « vingt », « trente » ; L8 : 33 s ; L9 : deux tableaux | oui |
| Non-régression | ce que le rapport range dans « Ce qui fonctionne bien » (§5) : parcours tous bons (premier lancement, accueil, corrections E1 à E7, C1 et C3, leçons, pause et reprise, récompense, récif, album, espace parent) ; voie rapide : plusieurs niveaux dans la première séance (`recette.mjs`) | oui |

| Recettes des lots précédents | Mesure |
| --- | --- |
| `sim-seances.mjs`, 5 profils, 2 et 5 séances par semaine, sur l'année | 60 cartes du 15 au 17 juin 2027, légendaires comprises ; quota jamais dépassé ; séances estimées 8,7 à 9,5 min ; aucune famille acquise en une seule séance ; part de la famille en cours 72 à 100 % en moyenne (72 % : « en difficulté » à 2 par semaine, comme à la partie A) |
| `recette.mjs --delai 4.5` | ligne graduée 8 min 27 s ; additions 8 min 11 s ; calcul rapide 8 min 37 s ; aucune erreur |
| `recette-durees.mjs` | sans « passer » : attente sans commande hors voix 1,0 s au plus ; avec « passer » : 1,0 s au plus |
| Parcours Playwright | les 27 parcours (sauf `video`), un par un : tout est bon (`perf` : démarrage 1,95 s processeur ÷ 4, 18,5 ms par image en moyenne) |
| `npm test` | 234 tests, tout est bon |

**Décisions prises :**

- *Étape 4 reprise dans la même session que l'étape 3* (demande du parent : « termine le lot 3 bis dans cette session ») : la règle d'arrêt propre à la moitié du contexte n'a pas été appliquée entre les étapes 4 et 5.
- *Additions, erreurs détaillées* : l'ordre des cas est « soustraction » (a − b, ou le total à une forme à trou), puis « un des deux nombres », puis « se trompe de 1 », puis « autre » (« 5 + 1 = 5 » est « un des deux nombres », pas « se trompe de 1 »).
- *Aide du mur (B4)* : aux niveaux du mur à un seul pas (niveau 2), le premier pas du poisson est aussi la réponse : la spécification le demande ; la question est comptée « avec aide » (ne fait pas monter de boîte).
- *Aide du chemin d'un seul pont (niveaux 1, 4, 5)* : la spécification ne dit rien ; la voix dit « On part de 47. Suis le pont. Plus 2. » (sans donner l'arrivée).
- *Placer (B7)* : le même poisson à étiquette sert au format « estimer » (le nombre à placer ressemblait aussi à une bulle-réponse).
- *Rejouer la leçon (R23)* : sous « passer », en haut à droite (x 1205, y 372).
- *R12, calcul niveau 7 dans la partie C relancée* : l'outil n'a relevé aucune phrase après « continuer » ; rejoué à la main et par un parcours (`lot3bis-b.mjs --seul reprise`), la consigne est redite. À regarder sur la tablette.
- *Défaut trouvé pendant le lot, d'avant le lot 3 bis* : sur un écran de densité 2 (la tablette), `putScaled` dessinait les chaluts et les filets deux fois trop grands et trop loin (leçon L10, dictée, correction E6) ; les parcours en densité 1 le cachaient. Corrigé.
- *Chemin de cailloux* : dessiné en direct (une fois par ouverture de l'écran) plutôt que fabriqué : la planche aurait pesé 7 Mo décodés pour un décor fixe ; mêmes primitives que les cailloux du chemin du calcul.
- *Poisson de « placer »* : l'étiquette pend à un fil tenu dans la bouche du poisson, en forme de goutte dont la pointe touche la ligne à la graduation : le nombre est bien « porté » par le poisson et la pointe dit où il est posé.
- *Décors* : réduits dans le récif (échelle 0,5 à 0,72, réglée dans le contenu) et posés derrière les créatures, pour que quinze décors tiennent avec quinze créatures sans rien cacher d'important ; un oursin, une anémone et une étoile de mer décors coexistent avec les créatures du même nom (liste du parent) : couleurs différentes (violet, rose clair, rouge).
- *Correctif demandé par le parent (28 septembre 2026, constaté sur la tablette), commit à part* : un exercice quitté en cours laissait de son état à l'exercice suivant. `FactsScreen.leave()` et `abandon()` remettent à zéro le rappel de la saisie (`onTyped` : le chemin d'un calcul guidé, le tableau de la dictée), la saisie, l'anneau, l'aide et le « passer » de l'échauffement (`reset`) ; en cherchant toute la famille de défauts, deux autres trouvés et corrigés : les arcs et surbrillances d'une correction de la ligne restaient redessinés à chaque image (`LineScreen.leave`), la bulle-sablier et les perles du défi record restaient à l'écran (`abandonActivity`). Parcours `tests/e2e/etat-quitte.mjs` : 65 cas (ligne, dictée, additions, calcul rapide guidé et non guidé, défi ; consigne, saisie, aide, correction, exemple guidé ; puis chacun des autres exercices depuis l'accueil en pause), tout est bon ; sans le correctif, il reproduit le défaut constaté. Le défi n'est pas une cible (il ne se choisit pas) ; « Encore ! » passe par le même rangement (`abandonActivity`) que la maison.

### Reprise des étapes 1 à 2 du lot 3 bis

Pour reprendre si la session s'est arrêtée : branche `claude/great-brahmagupta-bj3214`, demande de fusion en brouillon « Lot 3 bis, étapes 1 à 2 (en cours) ».

**Étape en cours :** aucune ; étapes 1 et 2 terminées, recette complète faite, demande de fusion prête. Prochaine : l'étape 3 (partie B), dans une autre session, après l'essai sur la tablette.

**Fait :**

- Étape 1 (§0, A1, A2, A4) :
  - *La réponse qui varie* (`app/js/modules/variete.js`, réglages `seance.json`, `variete`) : les trois déroulements (ligne, additions, calcul rapide) proposent plusieurs candidats et gardent le premier qui respecte les quatre règles (au moins 5 réponses différentes, jamais 3 fois de suite la même réponse, pas de suite prévisible de plus de 3 questions ni de suite de 4 questions déjà vue, une même question au plus 3 fois, retours après une erreur compris ; jamais deux fois de suite la même question) ; un retour qui manquerait une règle attend la question suivante ; une question « plus simple » passe avant un retour ; quand plus aucune question n'est possible sans reposer une question déjà posée 3 fois, la notion du jour s'arrête (`next` renvoie null, `session/notion.js`).
  - *Test automatique* : `node tests/recette-fonctionnelle/b-sequences.mjs --test` (rien n'est écrit) vérifie les quatre règles sur les 116 combinaisons, bases neuve et « un mois », comportements « appliquée » et « réelle » (464 séances) : **213 séances en défaut avant, 12 après l'étape 1**, toutes au cran « plus facile » des niveaux 2, 5 et 9 de la ligne (4 réponses possibles : c'est A3, étape 2). Il donne aussi les notions du jour les plus courtes (14 à 16 questions, 7,6 à 11 min de séance simulée : l'arrêt ne raccourcit pas les séances).
  - *Amis de 10 et maisons* (`module2.json`, `notion.formes` ; `facts.js`, `trouPartOf`, `trouTurn` ; `runner.js`, `warmup.js`) : part de formes à trou par famille et par cran (famille 3 : toutes ; 5 : 2 sur 3 puis toutes ; 4 : moitié, moitié, 2 sur 3, toutes), avec « jouer » comme avec « choisir », à l'échauffement comme en notion du jour, les deux formes à trou en alternance ; au cran « plus facile » de la famille 3, le cadre montre les poissons du premier nombre et les places vides (capture `tests/e2e/out/lot3bis/1-amis10-facile-cadre.png`).
  - *Faits nouveaux au hasard* (`orderFresh`, `Module2Runner.rank`) : au hasard dans leur famille, l'autre ordre des termes juste après ; les familles gardent leur ordre.
  - *Acquisition* (`families.js`, `isAcquired` ; `module2.json`, `familles2.acquise.trouFamilles` et `jours`) : pour les familles 3 à 5, chaque fait compté réussi au moins une fois à trou ; les réussites qui comptent réparties sur au moins 2 jours ; le point de départ du parent n'y est pas soumis. Simulation (`sim-seances.mjs`, rubrique « lot 3 bis : acquisition des familles ») : aucune famille acquise en une seule séance, pour les 5 profils, avec « jouer » et en choisissant la famille 3 à chaque séance.
  - *Calcul rapide « très dur »* (`module3.json`, `trouDepart` aux niveaux 1, 2, 3, 6 ; `calc/runner.js`, `calcAnswer`, `calcQuestion` ; `calc/screen.js`) : la forme directe et le trou sur le départ (« ? + 10 = 57 », voix « Combien plus 10 ? Ça fait 57. », 22 phrases fabriquées) à parts égales ; niveaux 4, 5, 7, 8 : le trou sur le second nombre ; l'ardoise resserre l'écriture pour tenir dans la bulle (`SLATE_W`).
  - *Mélange choisi sur une base neuve* (`module2.json`, `notion.melangeNeuf`) : moins de 3 familles avec des faits introduits, il introduit des faits des familles 1 à 3, sans limite par séance (comme une famille choisie), au plus 3 passages par fait.
  - Tests : `tests/unit/lot3bis-variete.test.mjs` (10 tests : les quatre règles, les formes à trou des familles 3 à 5 et l'alternance, le tirage au hasard des faits nouveaux, l'acquisition sur deux séances et à trou, le trou sur le départ, le mélange sur une base neuve) ; tests adaptés aux nouvelles règles (`crans`, `calcul`, `choix`, `module2-notion`) ; `npm test` : 220, tout est bon. Parcours `tests/e2e/lot3bis.mjs` (amis de 10, maisons de 8 et 9, calcul « très dur ») et `tests/e2e/calcul.mjs` : tout est bon ; captures regardées.

- Étape 2 (A3, A5, A6) :
  - *Ligne graduée* (`module1.json`, `numberline/generator.js` et `runner.js`) : « plus facile » des niveaux 2, 5 et 9 avec un repère de plus (0, 2, 5, 8, 10 ; 0, 20, 50, 80, 100 ; 0, 200, 500, 800, 1 000 : 6 cibles) ; cibles de « lire », « placer » et « estimer » tirées sans remise (`tirageSansRemise`, `Module1Runner.picker` : un sac par niveau et cran, un nouveau tour dans un nouvel ordre, sa première cible jamais la dernière du tour d'avant ; les exemples guidés tirent aussi dans le sac ; les propositions pièges refaites à chaque question) ; niveau 1 : en « lire », la cible et ses voisins cachés (`cacherVoisins`), en « sauter », le trajet caché (`cacherTrajet`) ; E3 en « sauter » ne relance plus L3 (seulement E3 en « lire » sur une corde qui ne commence pas à 0), sa correction dit « La tortue part de 2, pas de zéro. On compte les sauts à partir d'elle. » (phrase fabriquée). Mesures (`b-sequences.mjs --test`) : 0 séance en défaut sur 464 ; niveaux 2, 5, 9 « plus facile » : 6 cibles, jamais le même ordre deux tours de suite ; captures `8-ligne1-lire`, `8-ligne1-sauter`, `9-ligne2-facile-*`.
  - *Toucher et reprise* (`engine/toucher.js`, `TapGate`, `repriseText` ; `facts/screen.js` ; `main.js`, `resumeSession` ; réglage `seance.json`, `toucher.doubleMs` : 150) : un second toucher sur la même touche du pavé en moins de 150 ms est ignoré ; le pavé reste fermé du retour jusqu'à l'affichage de la question suivante ; la reprise redit « On continue ! » et la consigne quand une question attend, même si la pause avait coupé la consigne (avant : la phrase coupée reprenait seule). Parcours `lot3bis.mjs` (toucher réel, Input.dispatchTouchEvent) : la consigne redite après la pause à la ligne, aux additions et au calcul rapide ; pause pendant une correction : la phrase reprend ; un chiffre tapé pendant le « bravo » n'apparaît pas dans la question suivante, dont la consigne est dite ; deux touchers à 60 ms (116 ms mesurés dans Chromium sans écran) : un seul chiffre ; appui long de 1,5 s sur une bulle-réponse : une réponse enregistrée (c'était déjà le cas : la réponse part au premier contact).
  - *Décors du doublon* (`cartes.json`, `decors` : 15 décors, dans l'ordre, nom avec article, zone et place ; `rewards.js`, `nextDecor`, `reefDecor`, `Rewards.win` ; `screens.js`, `cardSpeech`, le décor montré à côté de la carte ; `reef.js` ; espace parent, bloc « Cartes » : « n / 15 décors du récif ») : chaque doublon apporte le décor suivant et la voix dit « Encore la moule ! Tu avais déjà cette carte : elle t'offre un corail branchu pour ton récif ! » (15 phrases fabriquées) ; la collection complète, le doublon redevient comme avant. Dessins provisoires : les quatre cadeaux de la surprise (les 15 décors seront dessinés à l'étape 3). Brillante d'un doublon : 5 %, tirée avant le décor (un tirage avec et sans décors donne exactement les mêmes brillantes). Simulation (`sim-seances.mjs`, un mois à 2 séances par semaine) : 7 décors pour les profils qui répondent bien, 8 à « très dur », 3 à « plus facile ». Captures `10-doublon-decor`, `11-recif-decors`, `12-parent-decors`.
  - Tests : `tests/unit/lot3bis-partieA2.test.mjs` (8 tests : repères et tirage sans remise, niveau 1, E3 en « sauter » sans L3, pavé ignoré pendant un retour et double toucher, reprise avec consigne, décors du doublon, brillante inchangée) ; `npm test` : 228, tout est bon.

**Reste :** l'essai sur la tablette ; la partie B (étapes 3 à 5).

**Recette complète de la partie A (28 septembre 2026) :**

| Critère (`docs/archives/SPEC-LOT3BIS.md`, « Recette du lot 3 bis ») | Mesure | Tenu |
| --- | --- | --- |
| Réponse qui varie (§0) | `b-sequences.mjs --test` : les 4 règles sur les 116 combinaisons, bases neuve et « un mois », « appliquée » et « réelle » : **0 séance en défaut sur 464** (213 avant le lot 3 bis) | oui |
| Amis de 10 et maisons (A1) | famille 3 : 100 % de questions à trou à tous les crans (19/19, 25/25, 25/25, 25/25 en base neuve ; 24/24, 27/27 × 3 en « un mois ») ; aucune famille acquise en une seule séance (simulation sur l'année, 5 profils, 2 et 5 séances par semaine) | oui |
| Calcul rapide « très dur » (A2) | niveaux 1, 2, 3, 6 : 28 à 37 réponses différentes par séance ; « pressée » : 9 à 19 % des étoiles de « appliquée » (seuil 50 %) | oui |
| Ligne (A3) | niveaux 2, 5, 9 « plus facile » : 6 cibles, jamais le même ordre deux tours de suite ; niveau 1 : cible et voisins cachés (test, capture) ; E3 en « sauter » ne relance jamais L3 (test) | oui |
| Toucher (A5) | parcours `lot3bis.mjs` : chiffre tapé pendant le « bravo » ignoré ; double toucher (60 ms demandés, 116 ms mesurés) : un seul chiffre ; consigne redite après la reprise dans les trois modules | oui |
| Décors (A6) | un mois à 2 séances par semaine : 7 décors (profils « sait », « réel », « en difficulté »), 8 (« très dur »), 4 (« plus facile ») ; brillante inchangée : tirage de contrôle identique avec et sans décors, 5 % sur 1 000 tirages | oui |
| Choisir, légende, appui long, aides, fins, leçons (B1 à B9) | partie B | — |
| Non-régression (§5 du rapport) | parcours Playwright tous bons ; corrections E1 à E7, C1, C3 inchangées ; leçons inchangées ; voie rapide : plusieurs niveaux dans la première séance (simulation) | oui |

| Recettes des lots précédents | Mesure |
| --- | --- |
| `sim-seances.mjs`, 5 profils, 2 et 5 séances par semaine, sur l'année | 60 cartes du 15 au 17 juin 2027, légendaires comprises ; quota jamais dépassé ; séances estimées 8,7 à 9,5 min ; part de la famille en cours : 88 à 100 % en moyenne, sauf « en difficulté » à 2 par semaine (72 %, voir « Décisions ») |
| `recette.mjs --delai 4.5` | ligne graduée 8 min 42 s ; additions 8 min 21 s ; calcul rapide 8 min 12 s (lot 3 : 8 min 20 s à 8 min 50 s) ; aucune erreur |
| `recette-durees.mjs` | sans « passer » : attente sans commande hors voix 1,0 s au plus ; avec « passer » : 1,0 s au plus |
| Parcours Playwright | les 25 parcours (sauf `video`) : tout est bon ; `pwa` a échoué une fois sous la charge (attente du pavé), rejoué seul : bon ; `centaines`, `crans`, `lot3bis` : échecs corrigés (double toucher des parcours, formes à trou de A1, un défaut réel : voir « Décisions ») puis rejoués avec `notion2`, `seance`, `choix`, `defi`, `aide-passer`, `selecteur`, `pause-parent` : tout est bon |
| `npm test` | 229 tests, tout est bon |

**Décisions prises :**

- *« Une même question »* : à la ligne, le format, la ligne et la cible (au format « sauter », le départ et le nombre de sauts) ; aux additions, le fait (toutes formes confondues) ; au calcul rapide, le calcul (toutes formes confondues).
- *Suite prévisible* : des réponses qui avancent d'un même pas (quel que soit le pas) sur 4 questions, ou une suite de 4 questions déjà vue dans la séance (cibles dans le même ordre qu'au tour précédent).
- *Petites familles* (les doubles : 5 faits) : la limite de 3 passages par fait (§0) prime sur la part de 80 % de la famille : une fois ses faits posés 3 fois, les questions vont aux autres familles (dans la simulation, part de la famille en cours au minimum 72 %, en moyenne 87 %). La règle du lot 3 qui laissait revenir un fait plus de 3 fois dans une petite famille est retirée.
- *Presque-doubles au cran « plus facile »* : formes directes seulement, 4 réponses possibles (3, 5, 7, 9), sous les 5 du §0 ; une question sur trois à trou (`notion.formes`, famille 6).
- *Acquisition sur deux séances* : lue au niveau de la famille (les réussites qui comptent, réparties sur au moins deux jours), pas fait par fait ; les formes à trou des familles 3 à 5 sont posées aussi à l'échauffement (même part qu'en notion du jour, cran de la séance).
- *Exemples guidés* des familles 3 à 5 : à trou eux aussi (la part de la famille), pour montrer la méthode des places vides.
- *Notion du jour des additions sur une base neuve* (trouvé par la recette à vitesse réelle : la séance d'additions ne durait plus que 4 min 13 s) : l'échauffement prend les 6 faits nouveaux de la séance, la notion n'a plus que ces 6 faits, chacun au plus 3 fois (§0), et s'arrêtait après 17 questions (avant le lot 3 bis, elle tournait sur ces 6 faits : le constat R9). Correction (`Module2Runner.pickOverflow`) : au tour de la famille, quand elle n'a plus de fait utilisable, un fait nouveau de la famille en cours entre quand même, au-delà de la limite de la séance, tant que la boîte 1 ne compte pas 8 faits **ratés** (la protection de l'enfant qui se trompe beaucoup) ; comme pour une famille choisie (lot 3). Séance d'additions : 8 min 13 s.
- *Défaut trouvé par la recette (d'avant le lot 3 bis, depuis le lot 2)* : un fait introduit par un exemple guidé était rangé avec le champ `guide` de la question ; ses questions suivantes devenaient des exemples guidés (réponse montrée, jamais comptées). Corrigé dans `Warmup.record` (seuls les champs du fait sont rangés) et nettoyé au chargement pour les faits déjà rangés ainsi sur la tablette ; test ajouté.
- *Double toucher et parcours automatiques* : les parcours Playwright tapaient les chiffres d'une réponse à quelques millisecondes d'intervalle ; le filtre de 150 ms ignorait donc un chiffre répété (« 60038 » devenait « 6038 »). Les aides de frappe des parcours marquent désormais 170 ms entre deux chiffres (plus vite qu'une enfant ne tape).
- *Part de la famille en cours et petites familles* : avec la limite de 3 passages par fait, une famille dont peu de faits sont introduits (doubles : 5 ; presque-doubles, amis de 10 quand la boîte 1 bloque les faits nouveaux) ne remplit pas 80 % de la notion du jour : le reste va en révision des autres familles. Simulation sur l'année, profil « en difficulté », 2 séances par semaine : part moyenne 62 % (84 % avant), minimum 32 à 41 % sur les doubles et les presque-doubles ; les autres profils : 90 à 100 % en moyenne. Question posée au parent (demande de fusion).
- *Tirage sans remise* : un sac par niveau et cran, commun à « lire » et « placer » (les mêmes cibles) ; « sauter » (départ et sauts) et la dictée gardent leur tirage (beaucoup de questions possibles).
- *Niveau 1* : les extrémités 0 et 10 restent écrites (la ligne garde ses bornes) ; le voisinage caché s'applique aussi au cran « plus facile » (qui garde son aide : deux propositions, la tortue montre le premier saut).
- *Pavé pendant un retour* : il était déjà fermé ; le constat R11 venait d'un toucher arrivé 2,7 s après la réponse, quand la question suivante était déjà affichée (il y comptait normalement). La porte est rendue explicite (`TapGate`) et le double toucher corrigé.
- *Décors* : tous posés dans le lagon (seule page du récif aujourd'hui ; `zone` par décor dans le contenu, pour les pages des zones 2 à 4 au lot 4) ; places provisoires, choisies hors des créatures et des boutons, à reprendre avec les dessins (étape 3). La collection de 15 se complète vite (environ deux mois à 2 séances par semaine) : ensuite le doublon redevient une simple déception ; à observer.


## Lot 3

Spécification : `docs/archives/SPEC-LOT3.md` (prévaut sur `docs/SPEC.md`, `docs/archives/SPEC-LOT2.md` et `docs/archives/SPEC-COMPLEMENTS.md`) ; prompt : `docs/archives/PROMPT-LOT3.md`. Deux parties : A (étapes 1 et 2, correctif du lot 2), B (étapes 3 à 5, calcul rapide).

**Où en est-on (28 septembre 2026, soir)** : **lot 3 terminé**. Étapes 1 à 4 fusionnées (PR #19) ; étape 5, élargie par les décisions du parent du 28 septembre (validation simple, voix à 80 Mo et calculs élargis, accueil complet pendant une pause, récif en pages, voix des cartes, erreur « reading '0' »), faite sur la branche `claude/intelligent-hawking-xwz6hw` (https://github.com/js2c/Maths-CE1/pull/20), avec le bilan `docs/archives/BILAN-LOT3.md`. Reste : fusionner la PR #20 et essayer sur la tablette.

| Étape | Partie | Contenu | État |
| --- | --- | --- | --- |
| 1 | A | Accueil « choisir » : exercice et niveau (ligne 1 à 13, familles 1 à 7, leçons), exercice choisi = séance du jour ; échauffement passable et réglage ; leçons cohérentes (suppression de `leconSiPasVue`, 80 % sur la famille) ; maison des nombres ; test des bords des sprites | fait (branche `claude/laughing-ritchie-cp777i`, https://github.com/js2c/Maths-CE1/pull/19) |
| 2 | A | Difficulté à l'intérieur du niveau (ligne graduée, 13 niveaux × 4 crans ; additions) ; outil de sauvegardes de test ; guide du parent ; recette complète de la partie A | fait (même branche ; recette complète faite avec celle de l'étape 4, les étapes 1 à 4 étant enchaînées) |
| 3 | B | Atelier : mur de corail, poisson sur le mur, ponts du chemin, pictogramme du calcul rapide pour l'écran de choix | fait (même branche) |
| 4 | B | Module 3 : niveaux 1 à 9, générateurs, erreurs C1 à C5, déroulé d'un nouveau niveau, leçons L7 à L9, crans, choix du niveau, rotation dans « jouer », espace parent | fait (même branche ; recette complète des étapes 1 à 4 faite) |
| 5 | B | Bilan : `docs/archives/BILAN-LOT3.md`, guide du parent, recette ; élargie le 28 septembre (décisions du parent, pause complète, récif en pages, voix des cartes, erreur « reading '0' ») | fait (branche `claude/intelligent-hawking-xwz6hw`, https://github.com/js2c/Maths-CE1/pull/20) |

### Reprise de l'étape 5 du lot 3

Pour reprendre si la session s'est arrêtée : branche `claude/intelligent-hawking-xwz6hw` (nom imposé par l'environnement), demande de fusion en brouillon « Lot 3, étape 5 (en cours) ». L'étape 5 est élargie par la demande du parent du 28 septembre (neuf sous-parties : décisions du 28 septembre, accueil complet pendant une pause, récif en pages, voix des cartes, erreur « reading '0' », bilan, guide du parent, recette, clôture).

**Sous-partie en cours :** aucune ; l'étape 5 est terminée, demande de fusion prête.

**Fait :**

- 1. Décisions du 28 septembre : validation « simple » (`seance.json`, `choice.js` : le nom est dit jusqu'au bout, la consigne suivante attend ; `choix.mjs` vérifie 3 touchers de l'accueil au sélecteur ; parcours `calcul`, `ergonomie`, `sauvegardes` adaptés) ; plafond de la voix 80 Mo (`voix.test.mjs`, SPEC) ; bornes du module 3 élargies (`module3.json` : 1 498 → 3 762 calculs ; niveau 1 : 10 à 99 ; 2 : 1 à 99 ; 3 : 10 à 99, ± 20 à ± 90 ; 4 : 11 à 98 ; 5 : 12 à 99 ; 6 : 11 à 89 ; 7 : 11 à 89 ; 8 : 11 à 88 et tous les seconds nombres à deux chiffres sans retenue ; 9 : 11 à 99) ; voix : **39,70 Mo avant, 50,96 Mo après** (2 230 phrases fabriquées) ; chemin du niveau 8 en deux ponts (dizaines, puis unités) ; long chemin décalé pour tenir à l'écran (captures regardées : 99 − 90, 10 + 80, 23 + 34) ; `ermite.repos` non touché ; SPEC-LOT3 (section 8), JOURNAL-CONCEPTION, ARCHITECTURE, SPEC.
- 4 (fait en avance). La voix des cartes en grand : une seule fois, à l'ouverture (`cards.js`, `cardLine`) ; test `tests/unit/carte-voix.test.mjs` ; contrôles ajoutés dans `recompenses.mjs` et `cartes.mjs`.
- 5 (fait en avance). Erreur « reading '0' » : cause trouvée par lecture du code (voir « Décisions prises (étape 5) ») ; corrigée (`stage.js`, `turtle.js`, `sprites.js` : `frameIndex`) avec le test `tests/unit/erreur-image.test.mjs`, qui reproduit le message avant la correction ; journal des incidents techniques (console et espace parent).

- 2. Accueil complet pendant une pause : continuer, choisir, le récif, l'album, le logo (`main.js` : `pauseSession`, `showPauseHome`, `visitInPause`, `sandbox`, `pickInPause`, `startChosen`) ; horloge et voix mises de côté (`suspend`, `restore`, `park`) et porte d'activité (`clock.hold`) ; planches épinglées ; calques de la ligne remplacés le temps d'une leçon (`LineView.swap`), lecteur de leçons à part avec son propre écran de la ligne ; `choose` quittable (`choiceCancel`) ; séance interrompue avec sa raison (`Session.interrupt({ par, raison })`, espace parent, export) ; échauffement déjà fait ou passé non refait (`sansRaison`) ; maison pendant le défi record. Parcours `tests/e2e/pause.mjs` : pause depuis l'échauffement, la ligne, les additions, le calcul rapide, une leçon et le défi ; pour chacun, récif (une carte ouverte) puis album puis reprise exacte ; puis choisir sans valider, une leçon depuis la pause, un autre exercice : tout est bon. Mémoire : `perf.mjs` (densité 2, processeur ÷ 4), planches décodées : 180,6 Mo en pause pendant la ligne, 224,4 Mo avec le récif ouvert en pause (planche du récif et des cartes en plus), 180,6 Mo après le retour (rien ne reste) ; image moyenne 21,4 ms pendant la visite. `pause-parent`, `ergonomie`, `seance` : tout est bon. SPEC (« Navigation pendant la séance ») et ARCHITECTURE à jour ; guide du parent au point 7.

- 3. Le récif en pages, une par zone : `session/reefpages.js` (fonctions pures), `session/reef.js` (glisser, calage, rebond, toucher ou glisser, perles, planches chargées et libérées), réglages `cartes.json` (`recifPages`), perle de page dessinée dans l'atelier (`recif.perle`, planche « petits »), `derniere` notée à chaque carte gagnée (page d'entrée). Tests : `tests/unit/recif-pages.test.mjs` ; parcours `tests/e2e/recif-pages.mjs` (contenu réel : une page, rebond, toucher ou glisser ; zone de test : entrée sur la zone de la dernière carte, glisser vers le lagon et retour, calage au tiers et au geste rapide, rebond, créature touchée pendant et après le calage, perle, planches libérées) : tout est bon ; captures regardées. Mémoire décodée des planches du récif (densité 2) : 43,8 Mo pour une zone, **87,6 Mo avec deux zones chargées** (pendant un glisser). `recompenses.mjs` et `cartes.mjs` : tout est bon, aucune phrase dite au retournement d'une carte (point 4 vérifié). SPEC (« Le récif », « La carte et l'album ») et ARCHITECTURE à jour.
- 7. Guide du parent relu pour le lot 3 : choisir (un toucher), calcul rapide et ses bornes, échauffement passable et ses conséquences sur la révision espacée, maison pendant la séance, récif par zones, voix des cartes, incidents techniques, sauvegardes de test.

- 6. `docs/archives/BILAN-LOT3.md` : ce qui a changé pour l'enfant et pour le parent, étape par étape ; décisions et écarts ; tableaux de recette ; points à observer ; textes à valider ; à vérifier sur la tablette.
- 8. Recette ciblée (tableau dans le bilan) : `npm test` (210) ; `seance.mjs` et `centaines.mjs` trois fois chacun, sans erreur ; `choix.mjs` ; `pause.mjs` (7 scénarios) ; `recif-pages.mjs` ; `ergonomie`, `pause-parent`, `recompenses`, `cartes` ; simulation (5 profils et rythmes, sur l'année) ; `recette.mjs --delai 4.5 --module 3` : 8 min 35 s ; `recette-durees.mjs --passer` : hors voix 1,0 s au plus ; `perf.mjs` : démarrage 1,8 s, récif en pause 224,4 Mo ; captures regardées. Tout est bon. Les consignes de l'écran « choisir » ont été réécrites pour la validation simple (« Touche une bulle. »), voix refabriquée, `choix.mjs` relancé.
- 9. Avancement, ligne d'état de la SPEC, demande de fusion.

**Reste :** l'essai sur la tablette.

**Décisions prises (sous-partie 3) :**

- *Les perles* : une perle de page dessinée pour l'occasion dans l'atelier (`recif.perle`, de la même main que celles de l'album, dans la petite planche « petits ») ; réutiliser la perle de l'album aurait chargé la planche des cartes (34 Mo) pour deux perles. Pleine et un peu plus grande pour la page affichée ; la rangée n'apparaît qu'à partir de deux pages (aujourd'hui : pas de perle).
- *Ce qui suit le doigt* : le fond, le décor mobile (algues, poissons, reflets, bulles), les créatures et les cadeaux ; la pieuvre reste en place (guide de la visite). La page voisine montre une copie du fond, avec une ombre douce au bord de page (sinon la jonction faisait une cassure nette) ; au calage, le décor mobile revient en fondu.
- *La page d'entrée* suit la dernière carte gagnée, doublons compris (`derniere`, nouvelle donnée ; pour les cartes gagnées avant, `premiere`).
- *Touchers* : un glisser qui commence pendant un calage termine d'abord le calage ; la carte d'une créature s'ouvre même pendant un calage.

**Décisions prises (sous-partie 2) :**

- *« Fait ou passé »* : l'échauffement compte comme fait dès que son étape s'est terminée dans une séance du jour (toutes ses questions, le temps écoulé, ou « passer ») ; une séance interrompue au milieu de l'échauffement ne le compte pas : il est refait dans la séance choisie.
- *Une leçon jouée depuis la pause* est rangée comme une leçon choisie seule (séance « libre », étoiles une fois par leçon et par jour), notée `pendantPause` ; la maison l'arrête sans rien noter et revient à l'accueil en pause.
- *Porte d'activité* : trouvée par le parcours (une phrase de leçon avançait pendant une visite) ; elle change aussi une pause simple : un saut de la tortue déjà commencé se termine à l'écran, mais la suite attend la reprise (avant : elle pouvait continuer jusqu'à la prochaine attente).
- *Pendant une visite*, « réécouter » redit la consigne de la visite (récif, album) ; au retour, celle de la séance.

**Décisions prises (étape 5) :**

- *Validation simple* : le toucher entoure l'image, dit son nom et valide 0,3 s plus tard ; le nom n'est plus coupé par la consigne suivante (elle attend dans la file de la voix).
- *Bornes du calcul rapide* : les listes de seconds nombres des niveaux 4, 5, 7 et 9 (2 à 7, 3 à 8) sont gardées : ce sont des choix pédagogiques (le niveau 1 couvre ± 1 et ± 2, le niveau 6 couvre + 9), pas des bornes de voix. Au niveau 3, un pont par dizaine : jusqu'à 9 ponts (99 − 90), donc une correction plus longue sur le mur (à observer).
- *Erreur « Cannot read properties of undefined (reading '0') »* : les images des boucles sont choisies d'après le temps de l'animation ; la tortue calcule `path[Math.floor(u)]` pendant un saut et `Math.floor((t - t0) * 12) % n` au repos ; si l'horodatage d'une image (requestAnimationFrame) est plus ancien que le précédent, l'indice devient négatif, `path[-1]` ou `rects[-1]` vaut undefined et `p0[0]` ou `q[0]` lève exactement ce message. La tortue est présente dans les deux parcours où l'erreur a été vue (ligne graduée). Le test reproduit le message avec un temps qui recule de 30 ms. Le déclencheur (un horodatage non monotone sous la charge de Chromium sans écran) est une hypothèse vraisemblable, pas observée directement. Corrections : temps monotone dans la boucle de la scène et dans la tortue, indice d'image ramené dans la boucle (`frameIndex`), et, si une image manque quand même, une garde qui journalise au lieu de planter (`Sprites.onMissing`). Toute erreur de page est aussi notée (réglage `journalErreurs`, les 20 dernières, avec l'écran et l'étape) et montrée dans l'espace parent, « Données et réglages », « Incidents techniques » (rien n'est affiché s'il n'y en a pas).

### Reprise des étapes 1 à 4 du lot 3

Pour reprendre si la session s'est arrêtée : branche `claude/laughing-ritchie-cp777i`, demande de fusion en brouillon « Lot 3, étapes 1 à 4 (en cours) ».

**Étape en cours :** aucune ; étapes 1 à 4 terminées, demande de fusion prête. Prochaine : l'étape 5 (bilan).

**Fait :**

- Étape 1 : écran « choisir » (`js/session/choice.js`, planche « choix » de l'atelier, `sea/choice.ts`) ; exercice choisi = séance du jour (`Session({ choix })`, `Module1Runner({ choix })`, `Module2Runner({ choix })`) ; leçon choisie seule ; « Encore ! » ouvre le même écran sans étoiles ; « passer » l'échauffement et réglage parent « Échauffement : oui / non » ; `leconSiPasVue` supprimée (`leconSiJamaisVue` : L6 pour les maisons de 8 et 9, L4 pour les presque-doubles), 80 % sur la famille, rappel du double ; maison des nombres ; contrôle des bords des sprites (`bords` dans l'atlas, `tests/unit/bords.test.mjs`) et six sprites corrigés ; voix des phrases nouvelles ; tests `choix.test.mjs`, `bords.test.mjs`, parcours `tests/e2e/choix.mjs`.

- Étape 2 : crans à l'intérieur du niveau choisi (`module1.json`, un bloc `crans` par niveau, `applyCran` ; additions : `module2.json`, `notion.cransChoix`) ; « plus facile » consolide sans faire progresser ; captures des 13 niveaux × 4 crans (`tests/e2e/crans.mjs`) ; voix des nombres nouveaux (niveau 11 très dur : 30 graduations) ; simulation par cran (`--choix`, `--cran`) ; outil `tools/sauvegarde-test.mjs` et contrôle `tests/e2e/sauvegardes.mjs` ; guide du parent (section d bis).

- Étape 3 : le mur de corail, les cailloux et les ponts dessinés en direct (`runtime.ts`), le petit poisson jaune (12 images, boucle sans raccord : écart au raccord 10,5 pour 10,5 entre images voisines), les pictogrammes (écran « choisir », frise) et les neuf plaques de niveaux ; planche spécimen regardée ; export complet reproductible.

- Étape 4 : le calcul rapide (`content/module3.json`, `modules/calc/` : calc.js, runner.js, screen.js, wallfish.js) : 9 niveaux générés au hasard selon leurs paramètres, chemin des ponts, erreurs C1 à C5, niveau conseillé et déblocage (définitif), déroulé d'un nouveau niveau (leçon, 3 calculs guidés pont par pont, chemin au coquillage), crans dans le niveau, leçons L7 à L9 (scènes « mur » et « ligne » du lecteur des leçons), écran « choisir » (exercice « calcul », 9 plaques), entraînement libre, rotation de « jouer » entre les trois modules (le moins maîtrisé d'abord), espace parent (bloc Calcul rapide, C1 à C5 au journal, point de départ, module imposé, export), voix (1 571 calculs, 39,7 Mo en tout), simulation, parcours `tests/e2e/calcul.mjs`, recette des durées.

**Reste :** l'étape 5 (bilan, dans une autre session) ; l'essai sur la tablette.

**Recette complète (étapes 1 à 4, 28 septembre 2026) :**

| Critère | Mesure | |
| --- | --- | --- |
| Tests unitaires | `npm test` : 199 tests, tous passent | ✓ |
| Choisir un exercice et un niveau | écran « choisir » : 3 choix (choisir, exercice, niveau), 5 touchers avec la validation « double » (question ouverte ; « simple » : 3 touchers) ; parcours pour la ligne (niveau 8 dès une base vide), les additions (famille 5 pas encore ouverte), le calcul rapide (niveaux 2 et 7), les leçons | ✓ (sauf le compte des touchers, question ouverte) |
| L'exercice choisi est celui joué | 100 % des questions au niveau choisi (ligne : 4 sur 4 au niveau 8 ; calcul : tests unitaires et parcours) ; additions : au moins 80 % sur la famille (simulation : minimum 80 % sur tous les profils) | ✓ |
| Leçon et exercice cohérents | simulation sur l'année, 5 profils × 2 rythmes : aucune leçon de famille jouée pour une autre famille ; après L4, 80 à 100 % de doubles ou presque-doubles | ✓ |
| Échauffement passé | la notion du jour commence 307 ms après « passer » ; « Échauffement : non » : ni échauffement ni pictogramme | ✓ |
| Difficulté dans le niveau | 52 captures (13 niveaux × 4 crans) regardées, conformes au tableau ; réussite simulée plus basse à « très dur » qu'à « plus facile » (ligne niveau 5 : 78 contre 86 % ; niveau 8 : 78 contre 87 % ; additions : 81 contre 90 %) | ✓ |
| Maison des nombres et bords des sprites | seuil entier en @1x et @2x, en pierre gris-bleu ; `bords.test.mjs` passe (11 exceptions justifiées) | ✓ |
| Sauvegardes de test | un mois, trois mois, en difficulté : restaurées sans erreur, accueil, album, écran « choisir », espace parent cohérents | ✓ |
| Calcul rapide | 9 niveaux jouables, générés au hasard ; C1 à C5 reconnues (tests, parcours : C1, C4) ; L7 à L9 ; séance de calcul rapide (`recette.mjs --delai 4.5 --module 3`) : 8,7 min sans défi (première séance), **10,6 min avec le défi record** ; 44 calculs en 6 min | ✓ |
| Durée d'une séance « jouer » | `recette.mjs --delai 4.5` (première séance, ligne, sans défi) : 8,9 min | ✓ (le défi, dès la 5e séance, ajoute 1 à 2 min) |
| Attente sans commande | `recette-durees.mjs` avec et sans `--passer` : hors voix, 1,0 s au plus partout (ligne, additions, aides, calcul rapide) ; avec voix, les consignes et phrases d'entrée | ✓ |
| Simulation sur l'année | 5 profils, 2 et 5 séances par semaine : 60 cartes avant le 18 juin 2027 partout, quota jamais dépassé, jamais deux fois de suite le même module ; calcul rapide : profil « reel » 9 niveaux acquis vers la 22e séance, « en difficulté » 4 niveaux (2/sem) à 7 (5/sem), durée simulée 9 à 10,3 min | ✓ |
| Parcours Playwright | 20 parcours, un par un : tous passent ; `seance.mjs` a montré une fois une erreur de page (« Cannot read properties of undefined (reading '0') »), jamais reproduite en 4 relances (voir les questions ouvertes) | ✓ (1 erreur non reproduite) |

**Décisions prises (étape 4) :**

- *Bornes des calculs* : chaque calcul lu a son fichier son ; pour tenir sous le plafond de 40 Mo de voix, les premiers nombres sont bornés (par exemple ± 1, ± 2 entre 21 et 69 ; + 20, + 30 jusqu'à 59) : 1 571 calculs en tout. La forme à trou est dite en deux phrases (« 38 plus combien ? » « Ça fait 43. »), pour ne pas doubler les fichiers. **Question ouverte : élargir les bornes en relevant le plafond.**
- *Déblocage* : « maisons de 5 à 7 en boîte 2 ou plus » et « compléments à 10 en boîte 3 ou plus » = 80 % des faits de la règle de la famille ; un niveau débloqué le reste. Quand tout ce qui est débloqué est acquis, « jouer » révise le plus haut niveau acquis.
- *Supports* : le mur de corail pour les niveaux ± 10 (2, 3, 6, 8), le chemin (les ponts) pour les autres ; le chemin est aussi l'aide du coquillage et le support des calculs guidés.
- *Mélange des niveaux acquis* : une question sur cinq avec « jouer », une fois le déroulé du nouveau niveau passé ; jamais avec « choisir ».
- *C2* : le temps de base est celui des additions (mesuré à l'échauffement) ; au-delà de 8 s de plus : « Bravo ! Regarde le raccourci. », le chemin rejoué une fois (« passer » possible), la réponse notée C2 (juste), au journal du parent.
- *Rotation de « jouer »* : parmi les modules qui n'étaient pas la notion de la dernière séance, le moins maîtrisé (ligne : niveau / 13 ; additions : familles acquises / 7 ; calcul : niveaux acquis / 9), à égalité l'ordre de la rotation. Conséquence en simulation : une enfant rapide finit vite le calcul rapide, qui revient alors rarement.
- *Redescente* : pas de redescente de niveau au calcul rapide (ses niveaux ne sont pas une échelle unique) ; la difficulté persistante relance la leçon du niveau (une fois par séance) puis un calcul plus simple. En simulation, le profil « en difficulté » revoit L8 à plusieurs séances : à surveiller.

**Questions ouvertes (pour le parent) :** validation « double » ou « simple » de l'écran « choisir » ; bornes des calculs et plafond de la voix ; l'erreur de page vue une fois dans `seance.mjs` ; le raccord de la boucle `ermite.repos` (lot 2).

**Recette allégée de l'étape 2 :** `npm test` : 189 tests, tous passent. `node tests/e2e/crans.mjs` : 52 captures (13 niveaux × 4 crans) conformes au tableau de la SPEC, additions aux quatre crans (0, 0, 3 et 6 formes à trou sur 6) ; captures regardées (`tests/e2e/out/crans/`). `node tests/e2e/sauvegardes.mjs` : un mois, trois mois, en difficulté restaurés sans erreur, accueil, album, écran « choisir » et espace parent cohérents. Tous les parcours existants (aide-passer, cartes, centaines, defi, ergonomie, frise, lecons, notion2, parent, pause-parent, pwa, recompenses, selecteur, seance, voix) : tout est bon. Simulation, profil « reel », 10 séances en choisissant toujours le même exercice (réussite de la notion du jour, plus facile / conseillé / plus dur / très dur) : ligne niveau 5 : 86 / 81 / 82 / 78 % ; ligne niveau 8 : 87 / 86 / 85 / 78 % ; additions famille 4 : 90 / 84 / 83 / 81 % (hypothèse de l'effet d'un cran sur la ligne : `EFFET_CRAN` de `sim-recette.mjs` ; les protections redescendent le cran 4 à 9 fois en 10 séances aux crans au-dessus).

**Décisions prises (étape 2) :**

- *Niveau 1, « plus facile »* : la SPEC dit « 3 propositions au lieu de 4 », mais le niveau 1 en a déjà 3 (réglage validé du lot 1) : « plus facile » en donne 2, avec la tortue qui montre le premier saut (depuis zéro, avant la consigne, au format « lire »).
- *Protection* : au niveau choisi, elle redescend le cran (donc les repères reviennent), jamais le niveau, comme demandé.
- *Additions, « très dur »* : « les révisions prises dans toutes les familles » : c'était déjà le cas des révisions (les faits introduits de toutes les familles) ; la différence est que toutes les questions sont à trou.
- *Tableau de la dictée* : les trois colonnes ont l'image de la leçon L10 (le chalut, le filet, le poisson) au lieu des lettres c, d, u (l'enfant ne lit pas) ; les chiffres tapés s'y rangent depuis la droite.
- *Sauvegardes de test* : les séances tombent aux jours habituels (2 par semaine : lundi et jeudi ; 3 : lundi, mercredi, vendredi), sans tenir compte des vacances ; la dernière est la veille. Trois mois fabriqués en septembre commencent en juillet : les cartes, qui suivent le calendrier scolaire (quota), restent alors peu nombreuses (8 cartes pour 36 séances) ; c'est dit dans le guide du parent.

**Recette allégée de l'étape 1 :** `npm test` : 182 tests, tous passent. `node tests/e2e/choix.mjs` : tout est bon (niveau 8 dès une base vide, 100 % des questions au niveau 8 ; famille 5 ouverte par le choix ; leçon seule ; notion du jour 307 ms après « passer » ; « Échauffement : non » sans pictogramme ; « Encore ! »). `seance.mjs`, `ergonomie.mjs` (adapté : « Encore ! » ouvre l'écran « choisir »), `notion2.mjs`, `ermite.mjs` : tout est bon. Simulation sur l'année, 2 séances par semaine : part des questions sur la famille en cours au minimum 81 % (réel), 82 % (sait), 81 % (en difficulté), 80 % (très dur), 100 % (plus facile) ; aucune leçon de famille jouée pour une autre famille ; après L4, 91 % de doubles ou presque-doubles (sait). Captures regardées : `tests/e2e/out/choix/`, `tests/e2e/out/ermite/5-maison.png`.

**Décisions prises (étape 1) :**

- *Validation de l'écran de choix* : la SPEC dit « toucher deux fois ou la coche valide » (section 2) et « en 3 touchers au plus (choisir, exercice, niveau) » (section 7). Choix par défaut : la description de l'écran (validation « double » à chaque étape, pour une enfant qui ne lit pas : le premier toucher fait entendre le nom) ; mesuré : 5 touchers jusqu'au sélecteur (choisir, exercice ×2, niveau ×2), soit 3 choix. Réglage `seance.json`, `choix.validation` : « simple » donne 3 touchers. **Question ouverte pour le parent.**
- *Presque-doubles* : le rappel du double est dit avec la consigne des formes directes seulement (dans une forme à trou, il donnerait la réponse) ; ce n'est pas compté comme une aide (le fait peut monter de boîte) ; « avec l'appui double + 1 » est lu comme l'appui de la famille (coquillage, correction), déjà en place.
- *80 % sur la famille* : pour y parvenir avec une petite famille (5 doubles, 8 presque-doubles), un fait de la famille peut revenir plus de 3 fois (`memeFaitMax` ne vaut plus que pour les autres familles quand la famille est épuisée) ; jamais deux fois de suite. Avec « jouer » aux crans « plus dur » et « très dur », les faits que le cran ajoute (famille suivante, familles mêlées) passent dans les 20 % restants.
- *Passer l'échauffement* : le bouton est montré au début (consigne et première question), puis disparaît à la première réponse (la correction a son propre « passer » à la même place).
- *Leçon choisie seule* : notée vue (ou passée) dans l'état du module ; ses 3 étoiles une fois par leçon et par jour ; rangée dans l'historique comme une séance « libre » (« leçon choisie »), jamais la séance du jour.
- *Maison des nombres* : le seuil débordait parce que la courbe lissée à quatre points gonflait de 40 px de chaque côté ; redessiné avec des points près des coins, calque élargi, et en pierre gris-bleu (la marche de sable se perdait sur le sable).
- *Export de l'atelier* : un contrôle échoue depuis le lot 2 sur le raccord de la boucle `ermite.repos` (écart 31,1 pour 28,7 entre images voisines, seuil 1,05 ×) ; il n'était pas relevé parce que le bernard-l'ermite était exporté avec `--only ermite`. La SPEC du lot 3 demande de ne plus toucher au bernard-l'ermite : laissé tel quel, signalé.

## Lot 2

Spécification : `docs/archives/SPEC-LOT2.md` (prévaut sur `docs/SPEC.md`) ; prompt : `docs/archives/PROMPT-LOT2.md`. Une étape = une session = une demande de fusion vers `main`.

**Où en est-on (27 septembre 2026, soir)** : étapes 1 à 6 faites et fusionnées (PR #11, #13, #14, #16) ; **étapes 7 à 9 faites** sur la branche de la PR #17, avec les quatre corrections de la relecture extérieure (aide passable, fin de séance en pause par le parent, cran « plus facile » sans promotion, stagnation du module 2) ; bilan dans `docs/archives/BILAN-LOT2.md`. **Lot 2 terminé** : reste à fusionner la PR #17 et à essayer sur la tablette. Décisions du parent du 27 septembre : brillantes à 20 % pour une carte nouvelle et 5 % pour un doublon, sans règle du 3e doublon ; cran « plus facile » : moteur inchangé, parade dans l'espace parent (`docs/GUIDE-PARENT.md`).

| Étape | Contenu | État |
| --- | --- | --- |
| 1 | Cartes et rythme : calendrier et quota, doublons, brillantes (20 % et effet), ouverture des zones, zone 2 (anecdotes et voix), étoiles dorées (4 semaines réussies), légendaires et coquillage doré, étoile arc-en-ciel de l'entraînement libre, surprise une séance sur cinq, ligne « Cartes » de l'espace parent ; simulation des cartes sur l'année | fait (branche `lot2-etape1`, https://github.com/js2c/Maths-CE1/pull/11) |
| 2 | Séance et progression : durées et nombres de questions, défi record activable, places réservées et voie rapide des faits, enchaînement des niveaux, leçon au plus une fois par séance, point de départ du parent, tortue devant la pieuvre, pieuvre qui montre la cible ; option `--delai` de la recette ; sélecteur de difficulté (4 crans) | fait (branche `claude/prompt-lot2-section-9xloz0`, https://github.com/js2c/Maths-CE1/pull/13) |
| 3 | Son, échantillons (`tools/son/`, `docs/son-echantillons/`) ; arrêt pour le choix du parent | fait (branche `claude/tender-volta-20rhlz`, https://github.com/js2c/Maths-CE1/pull/14) ; choix du parent reçu |
| 4 | Son, intégration : bruitages, musique, mixage, réglages du parent | fait (branche `claude/loving-tesla-rtv3o5`, https://github.com/js2c/Maths-CE1/pull/16) |
| 5 | Atelier : bernard-l'ermite, cadre de 10, maison des nombres, double + 1 | fait (même branche, même demande de fusion) |
| 6 | Module 2 comme notion du jour : familles 3 à 7, formes à trou, leçons L4 à L6, alternance, module imposé, point de départ étendu | fait (même branche, même demande de fusion) |
| 7 | Défi record, grille des 66 additions, progression du module 2 dans l'espace parent | fait (branche `claude/youthful-tesla-rtkgta`, https://github.com/js2c/Maths-CE1/pull/17) |
| 8 | Nombres jusqu'à 1 000 (`docs/archives/SPEC-COMPLEMENTS.md`, partie A) | fait (même branche, même demande de fusion) |
| 9 | Bilan : `docs/archives/BILAN-LOT2.md`, guide du parent, recette complète sur l'année ; corrections de la relecture extérieure | fait (même branche, même demande de fusion) |

### Reprise des étapes 7 à 9

Pour reprendre si la session s'est arrêtée : branche `claude/youthful-tesla-rtkgta` (nom imposé par l'environnement), demande de fusion en brouillon « Lot 2, étapes 7 à 9 (en cours) » (https://github.com/js2c/Maths-CE1/pull/17).

**Étape en cours :** aucune ; **étapes 7 à 9 terminées**, recette complète faite (tableau dans `docs/archives/BILAN-LOT2.md`, section « Recette complète »), demande de fusion https://github.com/js2c/Maths-CE1/pull/17 prête (sortie du brouillon). L'étape 9 a été reprise le 27 septembre au soir avec quatre corrections demandées par le parent après une relecture extérieure (ci-dessous).

**Corrections du 27 septembre (relecture extérieure, décisions du parent ; faites au début de l'étape 9) :**

1. **Aide des additions passable** (`modules/facts/screen.js`, `skippable`) : le coquillage et l'aide affichée d'emblée du cran « plus facile » créent dès leur début le bouton « passer » habituel (`skipKey`, même dessin, même place, libellé « passer l'aide ») ; un toucher coupe la voix et l'animation (la tortue et ses sauts sont arrêtés par `stop`/`guard`, `lineAid`), range l'appui (calque des aides, ligne) et rend le pavé aussitôt (40 à 60 ms mesurés, parcours `tests/e2e/aide-passer.mjs`). Les exemples guidés et les corrections passent aussi `guard` à la tortue (elle ne continue plus de sauter derrière). Mesures à vitesse réelle : `recette-durees.mjs`, section « aide ».
2. **Sortie de la pause par le parent** (`main.js`, `endPausedSession` ; `parent.js`, `pauseBlock` ; `session.js`, `interrupt`) : pas de bouton d'arrêt pour l'enfant ; pendant une pause, l'espace parent montre en haut « Terminer la séance… », puis une confirmation (« Oui, terminer la séance » / « Annuler »). La séance est enregistrée interrompue (`terminee: false`, `arreteeParParent: true`, pas d'étape « récompense »), l'activité est abandonnée comme l'entraînement libre (`abandonActivity` : horloge, voix, leçon, écrans, bernard-l'ermite, boutons « passer »), et l'accueil revient avec « jouer » (une autre séance est possible le même jour). Parcours `tests/e2e/pause-parent.mjs`.
3. **Cran « plus facile », additions** (`runner.js`, `warmup.js`) : une réponse avec l'aide affichée d'emblée est enregistrée `aideDEmblee: true` (et non `aide`) et passée comme une aide à `afterFact` : juste, le fait reste dans sa boîte (ni montée, ni voie rapide, ni retour en boîte 1) ; faux, boîte 1 comme toute erreur. **Remplace** la décision de l'étape 6 (« l'aide d'emblée n'est pas comptée comme une aide demandée »). Test unitaire ; guide du parent mis à jour (« consolide sans faire progresser »).
4. **Stagnation du module 2** (`families.js`, `noteNotion` ; réglage `familles2.stagnation.seances` : 6) : chaque fin de notion du jour sur les additions compte une séance pour la famille en cours (`seancesNotion`) ; à 6, si elle n'est pas acquise, elle est « dépassée » (`depassees`) : `currentFamily` passe à la famille ouverte suivante non acquise ; s'il n'y en a pas, la famille suivante s'ouvre (notée `stagnation`). Sa leçon se joue à sa première notion du jour (règle existante). La famille dépassée reste dans l'échauffement et parmi les « autres familles », et peut encore être acquise (étoile arc-en-ciel). Espace parent : « (en révision) » dans le tableau des familles, et la règle expliquée. Tests unitaires ; simulation ci-dessous.

**Décisions prises (corrections) :**

- Le compteur de stagnation ne compte que les séances où la famille était **la famille en cours** de la notion du jour (une séance de ligne graduée ne compte pas ; les séances d'avant cette version non plus : le compteur part de zéro).
- Une famille dépassée ne redevient jamais la famille en cours ; quand toutes les familles sont acquises ou dépassées, la famille en cours est le mélange (qui, lui, n'est jamais dépassé).
- Après « passer l'aide » du coquillage, la consigne est redite (comme après l'aide non passée) ; l'appui compte quand même comme aide demandée (le fait ne monte pas).
- « Terminer la séance » n'apparaît que pendant une pause de séance (ni pendant l'entraînement libre, que la maison quitte déjà, ni hors séance).

**Fait :**

- Décisions du parent du 27 septembre reportées (SPEC-LOT2 section 5 et points ouverts, JOURNAL-CONCEPTION, GUIDE-PARENT). Brillantes : `cartes.json` (`brillanteNouvelle` 0,2, `brillanteDoublon` 0,05 ; `brillante` et `brillanteHasard` retirés), `rewards.js` (`shinyChance`, `addCard` sans règle du 3e doublon ; une carte déjà brillante le reste : aucun changement de schéma, donc pas de migration), phrase « Ta carte devient brillante ! » retirée (voix refabriquée). Tests `cartes.test.mjs`, `rewards.test.mjs`.
- Étape 7 (défi record, grille des additions, progression du module 2) : voir ci-dessous.
- Étape 8 (nombres jusqu'à 1 000) : voir ci-dessous.

**Étape 9, fait :** `docs/archives/BILAN-LOT2.md` (bilan, corrections, recette complète) ; guide du parent relu (lot 2, cran « plus facile » qui consolide sans faire progresser, aide passable, « Terminer la séance », famille « en révision », défauts corrigés retirés) ; `recette-durees.mjs` étendue (niveaux 9 à 13, aides, plus longue attente sans commande) ; option `--defi` de `recette.mjs` ; parcours `aide-passer.mjs` et `pause-parent.mjs` ; simulation : familles dépassées et leçons jouées sur l'année. L'erreur « Cannot read properties of undefined (reading '0') » de `centaines.mjs` ne s'est pas reproduite (un passage propre de plus). Recette complète : tous les critères tenus (voir le bilan).

**Ce qui était prévu pour l'étape 9 (pour mémoire) :** `docs/archives/BILAN-LOT2.md` ; relecture du guide du parent ; recette complète (section 8 de la SPEC-LOT2 : `sim-seances` tous profils à 2 et 5 séances, `recette.mjs --delai 4.5` (ligne et `--module 2`, avec une séance où le défi a lieu : la cible devient 9 à 11 min), `recette-durees.mjs` avec et sans `--passer` (y compris niveaux 9 à 13), tous les parcours Playwright) ; donner le nombre de brillantes en juin par profil (mesure provisoire ci-dessous, étape 8) ; mettre à jour la ligne « Où en est-on », le JOURNAL-CONCEPTION (état), puis finir la demande de fusion https://github.com/js2c/Maths-CE1/pull/17 (description complète, sortir du brouillon). Surveiller une erreur « Cannot read properties of undefined (reading '0') » vue une fois dans `centaines.mjs` et jamais reproduite (trois passages propres).

**Décisions prises (étape 8) :**

- **Niveaux 9 à 13** (`module1.json`) : 9, ligne 0 à 1 000 pas de 100 (0, 500, 1 000 écrits) ; 10, une centaine pas de 10 (départs 100 à 900, extrémités écrites) ; 11, 20 graduations de 1 (douze lignes fixes, de 120-140 à 890-910, dizaines écrites) ; 12, dictée (78 nombres fixes : les neuf centaines rondes, des zéros au milieu comme 307, des dizaines rondes, des « dix-… » comme 317, et d'autres) ; 13, estimer sur 0 à 1 000 (11 cibles, ±60 puis ±40). Ils s'enchaînent après le niveau 8 (voie rapide et montée 8 sur 10 comme ailleurs) ; ligne d'école (k = 1) comme les niveaux 5 à 8.
- **Voix** : seulement les nombres que ces réglages peuvent produire (`levelValues`), d'où les lignes du niveau 11 et la dictée en listes fixes : 2 004 phrases de plus, **26,9 Mo** de voix en tout (estimation avant fabrication : 27,2 Mo), sous le plafond de 40 Mo ; pas de solution de repli nécessaire.
- **Pièges** : E6 remplace E2 et E5 au-delà de 100 (70 pour 700, 37 pour 370, 37 ou 370 pour 307, 437 pour 347) ; E7 (3007 pour 307, 30017 pour 317, 40040 pour 440) seulement en dictée (ces nombres ne sont pas sur la ligne) ; E3 garde son sens (340 au lieu de 347 sur 340-360 donne 7).
- **Petits chaluts** : les niveaux 9 à 13 sont des lignes d'école, sans bouées ; la « bouée géante à chalut » de la SPEC devient un petit chalut (sac de mailles et flotteur orange) au-dessus de chaque graduation de centaine.
- **Dictée** : la voix dit « Écris le nombre 307. » (ou « Tape le nombre 307 sur le pavé. ») ; le pavé des additions, l'ardoise ne montre que le nombre tapé (jusqu'à 5 chiffres, pour reconnaître 3007 ou 30017) ; exemple guidé : le nombre décomposé et dit, puis écrit ; correction : la phrase E7 (ou E6, NSP, autre), puis la décomposition en chaluts, filets et poissons avec les chiffres dessous (le chiffre de la place vide en rouge), le nombre sur l'ardoise, « C'était 307. ». Pas de coquillage d'aide en dictée.
- **E6 sur la ligne** : la décomposition (sans les chiffres) au-dessus de la ligne pendant 2,8 s, puis la suite habituelle.
- **L10** : le texte de la SPEC ; le comptage des filets est dit filet par filet (« dix, vingt, … cent ! »), le compteur à côté du chalut ; « trois-cents » : 300 écrit en grand, le 3 en rouge ; 307 : le 0 clignote. Jouée à l'entrée du niveau 9 et quand E6 revient deux fois (comme L1 à L3 pour leurs erreurs) ; sans le bernard-l'ermite (la SPEC-COMPLÉMENTS confie les centaines à la tortue ; la leçon se joue sur le calque des aides, la pieuvre à côté).
- **Arcs de saut** : un nombre à trois chiffres ne tient pas entre deux graduations serrées (niveau 11) ; l'arc n'a alors pas d'étiquette, la voix compte toujours.
- **Mémoire** : le chalut (11 images) est sur une planche « centaines » (19 Mo décodés en @2x) chargée seulement pour L10, la dictée et la correction E6, pas sur « aides » (chargée au démarrage).
- **Textes nouveaux, à valider** : « Écris le nombre 307. », « Tape le nombre 307 sur le pavé. », « Regarde d'abord comment on fait. » (exemple guidé de la dictée), « 307 : 3 centaines, 0 dizaine, 7 unités. » (E6, singulier pour 0 et 1 comme dans la SPEC), « On n'écrit pas 300 puis 7 : le 7 prend la place des unités. » / « … puis 17 : le 17 prend la place des dizaines et des unités. » (E7).

**Écarts avec la spécification (étape 8) :**

- Les quatre cartes rares « liées aux nouveaux décors » (SPEC-COMPLÉMENTS, Récompenses) ne sont pas ajoutées (contenu à générer par le parent ; hors du tableau de l'étape 8).
- Réglage « Modules activés » de la SPEC-COMPLÉMENTS : sans objet (la partie A est une extension du module 1, ouverte par le niveau 8 ou le point de départ).
- Petits chaluts au-dessus des graduations au lieu de « bouées géantes » (voir les décisions).

**Brillantes en juin (décision du parent du 27 septembre, mesure provisoire de l'étape 8, simulation sur l'année, zones 3 et 4 prêtes) :**

| Profil | 2 séances par semaine | 5 séances par semaine |
| --- | --- | --- |
| sait | 13 | 17 |
| reel | 17 | 19 |
| diff | 10 | 30 |
| très dur | 17 | 25 |
| plus facile | 18 | 22 |

(avant la décision : 56 à 57 à 5 séances par semaine, 13 à 42 à 2 séances). Refait à la recette complète de l'étape 9 (avec les corrections) : sait 13 / 17, reel 17 / 19, diff 13 / 30, très dur 17 / 25, plus facile 14 / 25 (2 / 5 séances par semaine) ; voir `docs/archives/BILAN-LOT2.md`.

**Recette allégée de l'étape 8 (27 septembre 2026) :**

| Critère | Mesure | État |
| --- | --- | --- |
| Tests unitaires | 168 sur 168 (dont 7 nouveaux : niveaux 9 à 13, E6 et E7, dictée, estimer, chaluts, décomposition dite, nombres possibles ; L10) ; voix 26,9 Mo, sous 40 Mo | tenu |
| Simulation sur l'année | niveau 9 atteint à la 9e séance (« sait »), 25e (« reel »), 51e (« diff ») ; niveau 13 à la 13e, 55e (47e à 5 par semaine), jamais pour « diff » à 2 par semaine (93e séance à 5) ; « plus facile » reste au niveau 2 (règle inchangée, parade du parent) ; 60 cartes le 17 juin (15 juin à 5 par semaine), quota jamais dépassé ; alternance jamais rompue | tenu |
| Parcours `centaines.mjs` | L10 jusqu'au bout ; niveau 9 avec erreur E6 ; niveau 10 placer ; niveau 11 lire ; dictée avec erreur E7 et réponse juste ; niveau 13 estimer ; chaque phrase dite a son fichier | tenu |
| Parcours `parent.mjs` | point de départ 1 à 13 (rangée resserrée pour tenir dans la carte), le reste inchangé | tenu |
| Captures regardées | planche de l'atelier (filet, chalut 0, 3 et 10 filets, petits chaluts sur la ligne), L10 (chalut qui se remplit, 307 et son zéro), ligne 0 à 1 000, correction E6, dictée et sa correction ; corrigés : L10 invisible dans les captures (elles venaient après la leçon, jouée en voix accélérée), chaluts trop petits et chiffres sur la ligne pendant E6, anneau décalé sur l'ardoise, étiquettes « 891 892… » qui se chevauchaient, colonnes de la décomposition trop serrées, neuf chaluts sur une rangée | tenu |

**Décisions prises (étape 7) :**

- **Défi record, déroulement** : après la notion du jour (ordre de `seance.json`), une minute de chronomètre (`dureeS`), faits en boîte 3 ou plus mélangés (tous les faits avant d'en reposer un, jamais deux fois de suite le même), formes à trou comme à l'échauffement au cran conseillé ; **pas de consigne lue par question** (la voix ralentirait tout ; l'ardoise suffit, et la consigne du défi est dite avant le départ), pas d'aide ; « je ne sais pas » reste disponible (il passe la question). Une erreur : bruitage doux, l'ardoise tremble, la bonne réponse reste écrite 0,9 s (`apresErreurMs`), sans correction ; le temps continue. La question en cours quand la bulle est vide n'est pas notée.
- **Score et record** : le score est le nombre de bonnes réponses ; le premier défi avec au moins une bonne réponse fait le premier record (5 étoiles, « C'est ton premier record ! ») ; ensuite seul un score plus haut le bat (5 étoiles, `etoiles.nouveauRecord`) ; égalé : « Autant que ton record ! Bravo ! » ; en dessous : « Ton record, c'est 12. Tu le battras peut-être la prochaine fois ! » ; aucune bonne réponse : « Ce n'est pas grave, on réessaiera la prochaine fois ! ». Chaque bonne réponse rapporte une étoile (multipliée par le cran, comme partout).
- **Révision espacée** : les réponses du défi comptent comme les autres (une boîte au plus par séance, une erreur renvoie en boîte 1), conformément à la SPEC-LOT2 (« échauffement, notion du jour et défi confondus »). Pas de protection du cran pendant le défi (elle dirait « On essaie un peu moins dur ? » au milieu de la minute).
- **Écran** : la bulle-sablier (une bulle de verre pleine d'eau qui baisse, 30 niveaux fabriqués dans l'atelier) à la place du coquillage d'aide ; une perle d'or par bonne réponse sous l'ardoise ; le record est un petit drapeau rouge planté après la perle du record ; à la fin, l'ardoise est rangée et la rangée reste pendant l'annonce. La frise montre un pictogramme de bulle à moitié pleine, seulement pour les séances où le défi aura lieu.
- **Textes nouveaux, à valider** : « C'est le défi ! Tape le plus de bonnes réponses possible avant que la bulle se vide. Chaque bonne réponse te donne une perle. » (premier défi), « C'est le défi ! Essaie de dépasser le drapeau de ton record. », « Attention… Partez ! », « Fini ! », « 12 bonnes réponses ! » / « Une bonne réponse ! », « C'est ton nouveau record ! Bravo ! », « C'est ton premier record ! Tu essaieras de le battre la prochaine fois. », « Autant que ton record ! Bravo ! », « Ton record, c'est 12. Tu le battras peut-être la prochaine fois ! », « Ce n'est pas grave, on réessaiera la prochaine fois ! ».
- **Espace parent** : grille des additions 11 × 11 (boîte en couleur et en chiffre, anneau vert « rapide » : temps médian des réponses justes sous le seuil ; « + 0 » en gris avec le temps de base de chaque question ; toucher une case : l'historique du fait) ; tableau des familles (ouverte le, faits bien sus, acquise le, formes à trou ; famille en cours) ; courbe des faits bien sus semaine par semaine (en plus de la réussite et du temps médian) ; bloc « Défi record » ; détail d'une séance : famille du jour, défi et ses réponses à part ; colonnes CSV. Le point de départ du parent n'est plus compté comme une erreur ni un passage d'un fait (défaut trouvé en passant : « faits qui résistent » et export des faits).

**Écarts avec la spécification (étape 7) :**

- Étape « defi » : `minutes` porté à 2 dans `seance.json` (durée maximale de l'étape, consignes et annonce du score comprises) ; le chronomètre lui-même dure 60 s (`dureeS`).
- La SPEC dit « faits mélangés » ; le défi pose aussi les formes à trou des familles qui les ont ouvertes (comme l'évaluation, qui a les trois formes).

**Points à observer (étape 7) :**

- Records battus rarement dans la simulation (2 à 4 dans l'année) : l'enfant simulé ne gagne pas en vitesse, contrairement à une vraie enfant. À observer : si le record plafonne, la phrase « Ton record, c'est … » revient souvent ; parade possible plus tard : un record par période.

**Recette allégée de l'étape 7 (27 septembre 2026) :**

| Critère | Mesure | État |
| --- | --- | --- |
| Tests unitaires | 161 sur 161 (dont 11 nouveaux : défi record, grille, familles, faits bien sus, brillantes) | tenu |
| Défi dans la simulation (2 séances par semaine, sur l'année) | premier défi à la 6e séance pour les 5 profils ; « reel » : 59 défis sur 64 séances, scores 5 à 14 ; « sait » 16 à 20 ; « diff » 3 à 8 (19 défis sautés faute de 8 faits bien sus) ; séances avec défi : 9,4 à 10,5 min estimées | tenu |
| Parcours `defi.mjs` | la bulle se vide en 60,0 s ; erreur notée, le défi continue ; score = bonnes réponses notées ; premier record ; record de 20 non battu ; chaque phrase a son fichier ; aucune erreur | tenu |
| Parcours `parent.mjs` | grille (66 cases dont 21 « + 0 »), historique d'une case, bloc « Défi record », familles avec la famille en cours ; tout le reste inchangé ; aucune erreur | tenu |
| Captures regardées | planche de l'atelier (bulle à 6 niveaux, perles, drapeau, pictogramme), défi (début, erreur, perles, bulle à moitié, fin avec le drapeau), grille des additions ; corrigés : eau sombre au-dessus de la surface, eau trop proche du fond de la mer, question restée sur l'ardoise à la fin, perles qui se chevauchaient | tenu |

### Reprise des étapes 4 à 6

Pour reprendre si la session s'est arrêtée : branche `claude/loving-tesla-rtv3o5` (nom imposé par l'environnement), demande de fusion en brouillon « Lot 2, étapes 4 à 6 (en cours) » (https://github.com/js2c/Maths-CE1/pull/16).

**Étape en cours :** aucune : étapes 4 à 6 terminées, recette complète faite, demande de fusion prête.

**Fait :**

- Étape 4 (son, intégration) : sons choisis copiés dans `app/assets/son/` (`node tools/son/fabriquer.mjs app`), moteur `app/js/engine/son.js`, mixage `app/content/son.json`, bruitages branchés (réponses, étoiles, coquillage, carte, brillante, bouton, zone), musique tirée à chaque séance et notée (`rec.musique`), baisse sous la voix et en pause, arrêt dans l'espace parent, ligne « Son » des réglages du parent. Tests `tests/unit/son-app.test.mjs` ; parcours `seance.mjs` (son) et `parent.mjs` (réglages).

- Étape 5 (atelier) : bernard-l'ermite (`art/src/canvas-core/sea/hermit.ts`, planche de modèle `hermitSheet`, gestes repos, sortir, montrer, se réjouir, changer de coquille ; export en deux calques, planche « ermite » ; `app/js/engine/hermit.js`) ; aides visuelles (`sea/aids.ts`, planche « aides », `aidsSheet` ; `app/js/modules/facts/aids.js`). Tests `tests/unit/ermite.test.mjs`, parcours `tests/e2e/ermite.mjs` (captures regardées).

**Reste :** étape 6 ; recette complète à la fin.

- Étape 6 (module 2 comme notion du jour) : familles 3 à 7 (`module2.json`, règles dans `facts.js`, `families.js` : ouverture, famille acquise, formes à trou définitives) ; alternance séance après séance et module imposé (`session.js`, `chooseModule`) ; `modules/facts/runner.js` (notion du jour des additions) ; écran des additions (exemples guidés, appui de chaque famille, correction avec l'appui, aide d'emblée du cran « plus facile ») ; bernard-l'ermite pendant la notion du jour ; leçons L4 à L6 (`lecons.json`, `lessons/player2.js`), aussi dans la revue de l'entraînement libre ; espace parent (notion du jour de la prochaine séance, point de départ familles 1 à 7, additions de la notion du jour à part dans le détail d'une séance) ; 5 phrases nouvelles et leurs variantes (38 fichiers son) ; simulation et recette (`sim-recette.mjs`, `sim-seances.mjs`, `recette.mjs --module 2`, `recette-durees.mjs`, parcours `notion2.mjs`) ; tests `tests/unit/module2-notion.test.mjs`.

**Où j'en suis :** terminé ; demande de fusion https://github.com/js2c/Maths-CE1/pull/16 prête (sortie du brouillon). Étape suivante : 7 (défi record, grille des additions, progression du module 2), après fusion.

**Décisions prises (étape 6) :**

- **Ouverture des familles** : règle de la SPEC (80 % des faits introduits en boîte 2 ou plus), au plus une famille par séance. Comme l'introduction suit l'ordre du catalogue, une famille ouverte tôt n'introduit ses faits nouveaux qu'après ceux des familles 1 et 2 ; mais elle compte pour la famille en cours, les formes à trou et les crans « plus dur ». Mesure (simulation, 2 séances par semaine) : les 7 familles sont ouvertes dès la 5e séance pour les profils « sait » et « reel », à la 40e pour « diff ».
- **Point de départ du parent** : marquer une famille connue ouvre cette famille et celles d'avant, et la compte comme acquise par le parent (sans étoile arc-en-ciel) ; la suivante s'ouvre ensuite d'elle-même par la règle des 80 %.
- **Leçons d'appui jamais vues** (ajout à la SPEC, **à valider**) : une famille est souvent acquise (par les faits des familles 1 et 2) avant d'être la notion du jour ; sans règle, la leçon L6 (maison des nombres) n'était jamais jouée, et L4 rarement. Les maisons de 8 et 9 jouent donc L6 si elle n'a jamais été vue, les presque-doubles L4 (puis L6), le mélange la première leçon d'appui qui manque (réglage `leconSiPasVue` de `module2.json`). Avec cette règle, sur l'année : L4, L5 et L6 pour « sait » ; L5 et L6 pour « reel » (2 par semaine) ; aucune pour « diff », qui reste sur la famille 1 (voir les points à observer).
- **Choix des faits** en notion du jour : une question sur deux sur la règle de la famille en cours (toutes au cran « plus facile »), l'autre sur les faits les plus faibles des autres familles ; un fait nouveau une question de famille sur deux, tant que la limite de la séance (6) et la boîte 1 (8) le permettent ; aux crans « plus dur » et « très dur », les faits nouveaux alternent entre la famille en cours et la suivante.
- **Appui de chaque question** : celui de la famille en cours si le fait relève de sa règle, sinon celui de la famille du fait ; pour le mélange, l'appui le plus parlant (`aidFor` : ami de 10 → cadre, double → reflet, presque-double → double + 1, + 1 et + 2 → la tortue, sinon la maison).
- **Exemple guidé** : l'appui avec la réponse, « 3 plus 7, ça fait 10. », « À toi ! Tape la réponse. » ; l'appui est rangé quand le pavé revient (il occupe la même place). Correction en notion du jour : l'appui avec la réponse, puis la phrase de correction ; « passer » comme partout.
- **Cran « plus facile »** : l'aide « affichée d'emblée » est montrée au début de chaque question (appui sans la réponse, avec sa phrase), puis le pavé revient ; elle n'est pas comptée comme une aide demandée (la séance « plus facile » compte normalement ; sinon aucun fait ne monterait jamais de boîte). **Remplacé le 27 septembre** (décision du parent, correction 3 de l'étape 9) : un fait réussi avec l'aide d'emblée ne change plus de boîte.
- **Difficulté persistante** (3 erreurs sur 5) : la leçon de la famille si elle en a une et qu'elle n'a pas été jouée dans la séance, puis un fait déjà bien su.
- **Nombres de questions** : la durée prime. Avec 30 à 38 questions, la séance d'additions jouée à vitesse réelle (`recette.mjs --delai 4.5 --module 2`) durait 6 min 39 s (39 questions en 4 min 21 s, environ 6,7 s par question) ; relevé à **50 à 60** (`seance.json`, `notion.module2`), c'est la limite de 6 minutes qui arrête l'étape : 8 min 23 s, 56 questions.
- **Frise** : pendant la notion du jour des additions, le pictogramme est le « + » de l'échauffement.
- **Textes nouveaux, à valider** : « Maintenant, les additions, avec le bernard-l'ermite ! » (ou « Au tour des additions ! Le bernard-l'ermite va t'aider. »), « Regarde la boîte à dix places : 7 poissons. », « Regarde la maison : les deux pièces, ensemble, font le nombre du toit. », « 3 plus 3, c'est un double. Et une bulle de plus ! », « À toi ! Tape la réponse. » ; leçon L4 : les bulles de chaque côté du miroir sont les bulles dorées de l'atelier ; L5 : « Six et quatre. », « Huit et deux. » (les deux exemples rapides de la SPEC dits à voix haute) ; L6 : le bernard-l'ermite change de coquille pendant « Voici la maison du sept. ».

**Écarts avec la spécification (étapes 4 à 6) :**

- Son : 3,6 Mo (trois musiques à 64 kbit/s) au lieu des 3 Mo visés ; 48 kbit/s ramènerait à 2,7 Mo (choix du parent attendu, `tools/son/reglages.json`).
- SPEC : « 12 à 16 questions » en notion du jour ; relevé à 50 à 60 pour les additions (la durée prime, voir plus haut).
- Leçons L4 et L6 jouées aussi par les familles qui reprennent leur appui (`leconSiPasVue`) : ajout à la SPEC, voir les décisions de l'étape 6.
- Le bernard-l'ermite n'est pas un visiteur de la surprise de l'accueil (planche de 55 Mo à charger pour quelques secondes).

**Points à observer ou à décider (recette des étapes 4 à 6) :**

- Profil « en difficulté » (simulation) : la famille 1 (« + 1 et + 2 », 30 faits) n'est jamais acquise dans l'année (80 % en boîte 3) ; la notion du jour des additions reste donc sur la famille 1 toute l'année (avec les autres familles en révision), sans leçon L4 à L6. À observer ; parade possible : le point de départ du parent.
- L'ouverture des familles est rapide pour une enfant à l'aise (les 7 ouvertes dès la 6e séance), car la règle ne compte que les faits déjà introduits.
- Écouter les phrases nouvelles et le mixage sur la tablette (je n'ai rien pu écouter).

**Recette complète des étapes 4 à 6 (27 septembre 2026) :**

| Critère | Mesure | État |
| --- | --- | --- |
| Tests unitaires | 150 sur 150 (dont 21 nouveaux : son, bernard-l'ermite, module 2) ; `precache.mjs --check` à jour | tenu |
| Durée d'une séance complète (`recette.mjs --delai 4.5`), 8 à 10 min tant que le défi record n'existe pas | ligne graduée (première séance) : **8 min 58 s** ; additions (`--module 2`, première séance) : **8 min 23 s** (6 min 39 s avant le relèvement des questions) | tenu |
| Attente sans rien pouvoir faire, hors consigne orale (`recette-durees.mjs --passer`) | au plus **2,5 s** après une question, niveaux 1 à 8 de la ligne et familles 1 à 5 des additions ; avant la première question : 4 à 5 s (ligne), 7,4 à 8,7 s (additions : accueil et « Maintenant, les additions… », consigne orale). Sans « passer » : corrections jusqu'à 24 s (après « je ne sais pas », la tortue compte), leçons L4 à L6 de 13 à 17 s | tenu |
| Faits nouveaux (profil « reel », 2 séances par semaine) | 6, 6, 6, 6, 1, 5, 6 jusqu'aux 33 faits (le 1 : boîte 1 à 7 faits sur 8) ; « diff » : 0 à 6, bloqué quand la boîte 1 est pleine | tenu |
| Familles 1 et 2 (profil « sait ») | les 33 faits vus à la **6e séance** (2 et 5 par semaine) ; les 45 à la 8e | tenu |
| Cartes (2 séances par semaine, zones 3 et 4 prêtes) | 60 cartes (5 légendaires) le 17 juin pour les 5 profils (le 15 juin à 5 par semaine) ; quota jamais dépassé | tenu |
| Tirage des brillantes | inchangé (test unitaire 20 % ± 3 points) ; sur l'année : 17 à 42 à 2 par semaine, 56 à 57 à 5 par semaine (point ouvert inchangé) | tenu |
| Alternance | jamais deux fois de suite le même module (5 profils, 2 et 5 par semaine) : 32 + 32 et 80 + 80 séances ; module imposé : parcours `notion2.mjs` et test unitaire | tenu |
| Module 2 en notion du jour (simulation) | 35 à 39 questions par séance d'additions, 8,1 à 9,1 min estimées ; leçons L4 à L6 vues dans l'année (« sait », « reel » à 5 par semaine, « très dur », « plus facile ») ; une famille acquise = une étoile arc-en-ciel | tenu (voir « diff ») |
| Son | bruitages décodés et joués dans Chromium, contexte à 48 kHz, musique tirée et notée, arrêtée à la fin (`seance.mjs`) ; réglages du parent (`parent.mjs`) | tenu (écoute à faire) |
| Écrans nouveaux ou modifiés | captures regardées : réglages du son, bernard-l'ermite (gestes, planche de modèle, visage en grand), cadre de 10, maison, double + 1, leçons L4 à L6, exemple guidé, corrections avec l'appui (tortue, cadre, reflet, maison), fin de la notion avec la nouvelle coquille ; corrigés : proportions et visage du bernard-l'ermite, coquille retrouvée après « changer », appui qui chevauchait le pavé, coquille à moitié hors de l'écran | tenu |
| Erreurs dans la page | aucune (pwa, voix, séance, leçons, récompenses, sélecteur, cartes, ergonomie, frise, parent, perf, ermite, notion2 et `--famille 3`, `--famille 6`, deux recettes à vitesse réelle, recette-durees) | tenu |
| Performance (`perf.mjs`, processeur ÷4, densité 2) | la machine de l'environnement est plus lente depuis un redémarrage : mesuré le même jour, `main` donne 2,75 s au démarrage à froid et 44,7 ms d'intervalle moyen ; cette branche 2,9 à 3,1 s et 42,9 à 46,5 ms : pas d'écart significatif ; planches décodées 180 Mo (+5 Mo, « aides ») ; « ermite » (55 Mo) seulement pendant le module 2 | à vérifier sur la tablette |

**Décisions prises (étape 5) :**

- Bernard-l'ermite : de profil vers la droite, bulot crème rayé de brun (comme la carte du lagon), grands yeux blancs à pupille au bout des pédoncules (comme la pieuvre), joue rose et sourire ; grosse pince devant. Rentré dans sa coquille, sa grosse pince reste à l'ouverture (c'est ainsi qu'un pagure ferme sa maison). « Changer de coquille » : une turbo rose plus grande l'attend à droite ; il sort (on voit son abdomen mou), marche, y entre à reculons, se réjouit ; l'ancienne reste posée.
- Mémoire : rendu en images entières, le personnage coûtait 139 Mo décodés (@2x) ; en deux calques (coquilles fixes, corps seul) et avec moins d'images (8 images/s), 55 Mo, chargés seulement pendant le module 2.
- Aides : le cadre de 10 reçoit les poissons de l'application (le petit poisson jaune du décor), la maison des nombres s'empile (un toit Saint-Jacques avec le total, un étage par paire, un seuil), le double + 1 reprend le poisson et son reflet et ajoute une bulle dorée ; les nombres sont écrits en direct avec les chiffres de la scène.
- Le bernard-l'ermite n'est pas (encore) un visiteur de la surprise de l'accueil : il faudrait charger sa planche (55 Mo) pour quelques secondes.

**Décisions prises (étape 4) :**

- Débit des musiques : 64 kbit/s (choix par défaut, le parent n'ayant pas demandé 48 kbit/s) ; 3,6 Mo de sons en tout, au-delà des 3 Mo visés (noté comme écart).
- Niveaux : bruitages 4 dB sous leur niveau de fabrication (la voix mesure environ -16 LUFS : elle reste devant) ; musique 18 dB sous les bruitages ; volume du parent : douce -6 dB, moyenne, plus forte +4 dB ; baisse de 10 dB sous la voix (fondu 0,25 s) ; pendant la pause, 14 dB de moins (« très bas ») ; fondu d'entrée 3 s, de sortie 2 s. Tout est dans `app/content/son.json`.
- Musique aussi pendant l'entraînement libre (tirée à son ouverture) ; pas de musique dans le récif ni dans l'album (visite libre, hors séance), ni sur l'écran « à demain ».
- « Je ne sais pas » ne fait pas le bruitage d'erreur (ce n'est pas une erreur pour l'enfant ; la voix rassure).
- Bruitage « étoile » : une fois par vol d'étoiles (à la première arrivée), pas à chaque étoile (jusqu'à 10 d'affilée).
- Bruitage « bouton » : tous les boutons de l'écran de l'enfant (pavé compris), sauf les bulles-réponses (elles ont la bulle claire ou douce) et le coquillage à ouvrir (il a le sien).

### Reprise de l'étape 3

Pour reprendre si la session s'est arrêtée : branche `claude/tender-volta-20rhlz` (nom imposé par l'environnement), demande de fusion https://github.com/js2c/Maths-CE1/pull/14.

**Fait :**

- Synthétiseur `tools/son/` (JavaScript pur, déterministe, sans enregistrement ni banque de sons) : `synth.mjs` (corde pincée, sons modaux de marimba, de cloche et de perle, bulle de Minnaert, nappe, filtres, réverbération, limiteur, sonie BS.1770), `bruitages.mjs`, `musiques.mjs`, `fabriquer.mjs`, réglages `reglages.json`.
- Échantillons dans `docs/son-echantillons/` : 3 musiques (harpe 64 bpm, marimba 68 bpm, cloches douces 60 bpm ; boucles de 2 min 21 à 2 min 30), 10 bruitages (les 8 de la SPEC, avec deux variantes pour la bonne réponse et l'erreur), chacun en Opus et en MP3 ; `LISEZMOI.md` ; page d'écoute `index.html`, publiée : https://claude.ai/artifact/QAmobN6rrwNExcEe3PrwBE (musiques, « écouter le raccord », bruitages, scène « comme dans l'application » avec le mixage prévu, ligne de choix à copier).
- Tests `tests/unit/son.test.mjs` (déterminisme, durées, niveaux, crêtes, fin sans clic, tempo, gamme pentatonique, aucune mesure répétée, raccord de la boucle, échantillons à jour, poids, étalonnage de la sonie).
- Documentation : `docs/ARCHITECTURE.md` (« Le son (lot 2) »).

**Choix du parent (27 septembre 2026)** : bruitages, les variantes « a » (`bruitage-bonne-a`, `bruitage-erreur-a`) ; musique, **les trois**, l'une tirée au hasard au début de chaque séance et gardée en boucle toute la séance (reprise après une pause comprise). Noté dans `docs/archives/SPEC-LOT2.md`, section 6. À faire à l'étape 4 :

- intégrer `bruitage-*-a` (les variantes « b » restent dans les échantillons, hors de l'application) et les trois musiques ;
- tirer la musique au début de la séance et l'enregistrer avec la séance (une séance reprise après la maison garde sa musique) ;
- **poids** : les trois musiques font 3,6 Mo en Opus à 64 kbit/s, plus 0,08 Mo de bruitages, au-delà des 3 Mo visés par la SPEC. Deux possibilités, à trancher par le parent : garder 64 kbit/s (3,7 Mo en tout, soit environ 20 % de plus que la voix déjà en cache), ou encoder les musiques à 48 kbit/s (environ 2,7 Mo en tout, sous l'objectif ; pour une musique douce, la différence devrait être peu audible, à confirmer à l'écoute). Par défaut, l'étape 4 garderait 64 kbit/s ;
- ne charger que la musique tirée (décodée, une boucle stéréo de 2 min 30 à 48 kHz occupe environ 58 Mo en mémoire ; les trois ensemble : 170 Mo).

**Reste à faire :** l'étape 4 (intégration), dans une nouvelle session, après fusion.

**Où j'en suis :** étape terminée, choix du parent reçu et noté.

**Décisions prises :**

- Deux variantes (a, b) pour la bonne réponse et l'erreur, les deux sons qu'elle entendra le plus souvent ; un seul son pour les autres (ajout à la SPEC, qui ne demandait qu'une série).
- Erreur : une ou deux bulles graves, attaque adoucie (12 ms), filtrées ; ni descente de hauteur, ni intervalle mineur, ni bourdonnement ; 2 dB plus bas que les autres bruitages.
- Niveaux des fichiers : bruitages à -16 LUFS (sonie momentanée maximale ; erreur -18, toucher d'un bouton -23 car il revient sans cesse), musiques à -23 LUFS (sonie intégrée), crête au plus -1,5 dBFS. Le mixage (-18 dB, baisse de 10 dB sous la voix) sera fait par l'application à l'étape 4 ; la page d'écoute l'applique déjà.
- Musiques jamais limitées (un limiteur casserait le régime périodique de la boucle) : l'excitation de la harpe est un triangle (forme d'une corde tirée), ce qui a supprimé les crêtes qui demandaient 5 à 8 dB de limitation.
- Formats : Opus 64 kbit/s (stéréo pour les musiques, mono pour les bruitages) ; MP3 96 kbit/s pour l'écoute. La nappe : une voix juste et deux voix désaccordées plus faibles (deux voix égales produisaient un battement d'amplitude complet, visible au spectrogramme).

**Écarts avec la spécification (étape 3) :**

- La page d'écoute charge une police de Google Fonts (titres) ; c'est un document pour le parent, hors de l'application, qui reste sans ressource tierce.
- **Je n'ai pas pu écouter les sons.** Vérifications faites à la place : spectrogrammes (raccords des boucles invisibles, attaques, battements corrigés), sonie et crêtes mesurées, fichiers décodés dans Chromium à la bonne longueur, erreur d'encodage Opus pas plus grande au début et à la fin de la boucle qu'au milieu, justesse de la corde pincée mesurée (à moins de 6 cents). Le jugement à l'oreille (naturel de la harpe, douceur de l'erreur, calme de la musique) revient au parent.
- À prévoir à l'étape 4 : jouer la musique dans un `AudioContext` à 48 kHz (sur un contexte à 44,1 kHz, Chromium rééchantillonne et la boucle perd au plus un échantillon, inaudible mais évitable).

**Recette de l'étape 3 (27 septembre 2026, allégée à la demande du parent : tests, simulation, capture de chaque écran nouveau ou modifié ; ni séance réelle ni mesure des durées) :**

| Critère | Mesure | État |
| --- | --- | --- |
| Tests unitaires | 130 sur 130 (dont 10 nouveaux pour le son) ; `precache.mjs --check` à jour | tenu |
| Simulation (`sim-seances.mjs`, sait, reel, diff ; 2 et 5 séances par semaine, sur l'année) | résultats identiques à l'étape 2 (l'application n'a pas changé) : 60 cartes le 15 ou le 17 juin, quota jamais dépassé, familles 1 et 2 vues à la 6e séance (« sait »), aucune leçon revue deux fois | tenu |
| Écrans nouveaux ou modifiés | un seul, la page d'écoute (hors de l'application) : captures à 1280 × 800, 400 px de large et en thème sombre, regardées ; tuiles étirées corrigées ; aucune erreur dans la page (hors police bloquée par le proxy de l'environnement) | tenu |
| Poids (SPEC : moins de 3 Mo) | musique la plus lourde 1,28 Mo + bruitages 0,08 Mo = 1,36 Mo en Opus | tenu |
| Musique : 60 à 72 battements par minute, pentatonique, boucle de 2 à 3 min sans raccord | 60, 64 et 68 ; toutes les notes dans la gamme (test) ; 2 min 21 à 2 min 30 ; raccord vérifié par construction, test et spectrogramme | tenu (à confirmer à l'oreille) |
| Bruitages : moins d'une seconde sauf le coquillage | 0,09 à 0,98 s ; coquillage 2 s | tenu |
| Durée d'une séance, attentes, faits nouveaux, alternance | — | sans objet (recette allégée ; application inchangée) |

### Reprise de l'étape 2

Pour reprendre si la session s'est arrêtée : branche `claude/prompt-lot2-section-9xloz0` (nom imposé par l'environnement), demande de fusion https://github.com/js2c/Maths-CE1/pull/13.

**Fait :**

- Échauffement (`modules/facts/`, réglages `content/module2.json`) : 3 places réservées aux faits nouveaux (dans la limite de la boîte 1), faits dus les plus en retard d'abord, voie rapide (première rencontre juste, rapide, sans aide : boîte 3 ; si tous les faits nouveaux prévus passent ainsi, jusqu'à 3 autres à la fin), limite commune de 6 faits nouveaux par séance, une boîte au plus par séance, questions triviales « a + 0 » une séance sur cinq, formes à trou (ardoise et consignes) selon le cran. Tests : `tests/unit/echauffement-lot2.test.mjs`, `facts.test.mjs`.
- Ligne graduée (`modules/numberline/runner.js`) : la voie rapide enchaîne plusieurs niveaux dans une séance (leçon d'entrée de chaque niveau) ; une même leçon au plus une fois par séance, ensuite niveau inférieur et correction à vitesse 1 ; cran du sélecteur (niveau joué, validation au-dessus du conseillé, jamais de baisse). Tests : `tests/unit/ligne-lot2.test.mjs`.
- Sélecteur de difficulté : atelier (`sea/selector.ts`, planche « selecteur », `selectorSheet`), écran (`session/selector.js`), voix (6 phrases nouvelles + 4 sans étoiles + « On essaie un peu moins dur ? »), séance (`setCran`, multiplicateur, protection), entraînement libre sans étoiles. Tests : `tests/unit/selecteur.test.mjs`, parcours `tests/e2e/selecteur.mjs`.
- Séance (`content/seance.json`) : durées 3 et 6 min, nombres de questions relevés (la durée prime), défi record actif mais sauté tant qu'il n'est pas construit (conditions : 5e séance terminée, 8 faits en boîte 3, réglage du parent) ; la frise ne montre que les étapes construites.
- Graphisme : la pieuvre montre la cible (gestes `montrer`, `montrerBasDroite`, `montrerBas`) ; calque d'effets au-dessus de la pieuvre ; la pieuvre s'écarte pendant les exemples et corrections.
- Espace parent : point de départ (niveaux 1 à 8, familles 1 et 2 ; `parent/depart.js`), crans autorisés, défi record activé ou non, cran dans l'historique et les exports.
- Recette : simulation (profils `tresdur` et `facile`), `recette.mjs --delai 4.5`, `recette-durees.mjs` avec et sans `--passer` ; documentation (ARCHITECTURE, GUIDE-PARENT).

**Reste à faire :** rien pour l'étape 2. Étape suivante : étape 3 (son, échantillons), dans une nouvelle session, après fusion.

**Où j'en suis :** étape terminée, demande de fusion prête.

**Décisions prises :**

- Défi record « activé à partir de la 5e séance terminée » : compris comme « au moins 5 séances déjà terminées » (réglage `aPartirDeSeance`).
- Liste d'échauffement trop courte (peu de faits dus, par exemple à la première séance) : complétée d'abord par d'autres faits nouveaux (dans la limite de 6 et de la boîte 1), puis par des révisions en avance (faits pas encore dus, sans montée de boîte), enfin par un second passage des faits de la boîte 1 ; ce second passage est sauté si le fait vient d'entrer en boîte 3 par la voie rapide (c'était « 1 + 1, 2 + 1, 1 + 2 deux fois » à la première séance).
- Réussir au-dessus du conseillé (sélecteur) : le niveau joué est validé et le conseillé passe au niveau suivant (au dernier niveau : ce niveau) ; le cran reste le même écart pour la suite de la séance. Échouer au-dessus : ces questions ne comptent pas dans le taux de la séance (donc jamais de redescente).
- Protection : 3 erreurs sur les 5 dernières réponses (échauffement et notion du jour confondus, « je ne sais pas » compris), il faut donc 5 réponses au nouveau cran avant une seconde descente ; pas de relance de leçon au-dessus du conseillé (la protection s'en charge) ; les faits nouveaux « bonus » du cran pas encore posés sont retirés ; pas de protection en entraînement libre.
- Textes nouveaux, **à valider** : « Plus facile : une demi-étoile par bonne réponse. », « Le niveau fait pour toi : une étoile par bonne réponse. », « Plus dur : une étoile et demie par bonne réponse ! » (la SPEC ne donnait que « Très dur : deux fois plus d'étoiles ! ») ; sans étoiles (entraînement libre) : « Choisis ton niveau. », « Plus facile. », « Le niveau fait pour toi. », « Plus dur ! », « Très dur ! ».
- Écran du sélecteur : quatre bulles à droite de la pieuvre, la bulle choisie à sa taille avec un anneau doré, les autres un peu réduites ; la lueur marque le conseillé ; la coche en dessous. Le parent peut restreindre les crans ; un seul cran autorisé : pas d'écran.
- Point de départ, famille connue : ce sont les faits de la **règle** de la famille (les doubles 1 + 1 à 5 + 5), pas seulement ceux que la famille introduit ; un fait déjà plus haut que la boîte 3 y reste.

**Écarts avec la spécification (étape 2) :**

- **Nombres de questions** : la SPEC donne 10 à 14 faits et 12 à 16 questions ; mesurée avec ces nombres, la première séance durait **4 min 32 s** (7 s environ par question). Relevés selon la règle « la durée prime » à 12 à 16 faits et **36 à 44 questions** de notion du jour : la séance dure **8 min 56 s** ; c'est la limite de 6 minutes de la notion du jour qui l'arrête (vers la 40e question). À revoir avec l'essai réel : une enfant qui se trompe davantage fera moins de questions dans le même temps.
- **Cran « plus facile » à l'échauffement** : « seulement des faits dus » donnait un échauffement vide (aucun fait connu) à une enfant qui choisit toujours « plus facile ». Au plus 3 faits nouveaux complètent donc une liste trop courte (`complementMax`).
- **« Très dur » : faits de la famille suivante** : sans objet à cette étape (les familles 1 et 2 sont déjà ouvertes toutes les deux, les suivantes arrivent à l'étape 6) ; le mécanisme existe (`familleSuivante`).
- **Tortue devant la pieuvre** : la tortue était déjà dans un calque au-dessus ; ce sont le calque d'effets (arcs, filets de bulles) qui passait derrière. En plus, la pieuvre s'écarte de 60 px vers la gauche pendant les exemples et corrections (la remonter, comme dans les leçons, lui faisait cacher la frise).
- **Mémoire** : les deux gestes « montrer » nouveaux font passer la planche des gestes de la pieuvre de 62 à 81 Mo décodés (@2x). L'ondulation de leur pointe est quantifiée pour limiter cette hausse.
- **Défi record** : l'étape est active dans `seance.json`, mais sans écran (étape 7) : elle est toujours sautée et notée « pas encore construite ».

**Points à décider par le parent (constats de la simulation) :**

- Une enfant qui choisit **toujours « plus facile »** reste au niveau 2 de la ligne graduée toute l'année (ses questions sont au niveau inférieur, qui ne fait jamais monter le conseillé) ; faute d'étoiles arc-en-ciel, elle ne gagne que 30 cartes. C'est la règle de la SPEC ; parade possible dès maintenant : interdire « plus facile » dans l'espace parent, ou décider qu'une réussite en « plus facile » compte pour le niveau.
- Une enfant qui choisit **toujours « très dur »** gagne environ 50 % d'étoiles en plus, donc plus de doublons : 40 brillantes sur 60 à 2 séances par semaine (34 pour le profil « reel » au cran conseillé), 55 à 5 séances. Point ouvert des brillantes (SPEC-LOT2, section 5) à trancher avant l'étape 9.

**Recette de l'étape 2 (27 septembre 2026) :**

| Critère | Mesure | État |
| --- | --- | --- |
| Durée d'une séance complète (`recette.mjs --delai 4.5`, première séance) ; cible 8 à 10 min tant que le défi record n'existe pas | **8 min 56 s** (accueil et sélecteur 15 s, échauffement 1 min 18 s, notion du jour 6 min 06 s avec les leçons L1, L3 et L2 et la voie rapide du niveau 1 au niveau 5, récompense 1 min 13 s) ; 4 min 32 s avec les nombres de la SPEC, d'où le relèvement | tenu |
| Attente sans rien pouvoir faire, hors consigne orale (`recette-durees.mjs --passer`) | au plus **2,4 s** après une question, sur les niveaux 1 à 8 (sans « passer » : jusqu'à 18 s pendant une correction, qui a toujours son bouton « passer ») | tenu |
| Faits nouveaux (profil « reel », 2 séances par semaine) | 6, 6, 3, 6, 3, 6, 3 par séance jusqu'aux 33 faits (minimum 3) ; profil « diff » : 0 à 6, bloqué quand la boîte 1 est pleine (8 faits) | tenu |
| Familles 1 et 2 (profil « sait ») | les 33 faits vus à la **6e séance** (2 et 5 séances par semaine) | tenu |
| Cartes (2 séances par semaine, zones 3 et 4 prêtes) | 60 cartes (5 légendaires) le 17 juin pour « sait », « reel », « diff » et « très dur » ; quota jamais dépassé. « Plus facile » toujours : 30 cartes (voir les points à décider) | tenu (sauf « plus facile » toujours) |
| Tirage des brillantes | inchangé (test unitaire : 20 % ± 3 points) ; sur l'année à 2 séances par semaine : 21 à 40 brillantes selon le profil | tenu |
| Alternance | — | sans objet (étape 6) |
| Sélecteur : profils « très dur » et « plus facile » (10 premières séances, 2 par semaine) | très dur : réussite 71 %, 2,3 « je ne sais pas » par séance, 16 descentes de cran en 10 séances, 56 étoiles par séance ; plus facile : réussite 92 %, 1,1 « je ne sais pas », 29 étoiles par séance ; « reel » au cran conseillé : 77 %, 1,6, 39 étoiles | mesuré |
| Leçon au plus une fois par séance | aucune leçon revue deux fois dans une séance, tous profils, sur l'année | tenu |
| Erreurs dans la page | aucune (recette, séance, leçons, récompenses, cartes, frise, pwa, voix, perf, ergonomie, parent, sélecteur) | tenu |
| Performance (`perf.mjs`, processeur ÷4, densité 2) | démarrage 1,6 s à froid ; intervalle moyen 18,7 ms (95e centile 33 ms) ; 175 Mo de planches décodées (156 avant l'étape) | tenu |

**Correctif trouvé par la recette :** le service worker aurait mis en cache, sur la tablette, la planche @1x des gestes de la pieuvre en plus de la @2x (la planche @2x a désormais deux pages : `pieuvre-gestes@2x-0.webp`, `-1.webp`) ; `sw.js` et `tests/e2e/pwa.mjs` reconnaissent maintenant les planches en plusieurs pages.

**À vérifier sur la tablette :** le confort du sélecteur (lisibilité des vagues et des demi-étoiles, 15 s d'attente), la longueur réelle d'une séance avec l'enfant (environ 40 questions de ligne graduée à la première séance : est-ce trop ?), la voix des 11 phrases nouvelles, la pieuvre qui montre la cible, la fluidité (planches un peu plus lourdes).

### Reprise de l'étape 1

Pour reprendre si la session s'est arrêtée : branche `lot2-etape1`, demande de fusion en brouillon « Lot 2, étape 1 (en cours) ».

**Fait :**

- Branche créée, demande de fusion en brouillon ouverte (https://github.com/js2c/Maths-CE1/pull/11), étapes du lot 2 inscrites ci-dessus.
- Moteur des cartes (`app/js/session/rewards.js`) : calendrier (`app/content/calendrier.json`), quota (base enregistrée au premier lancement, fiche `quota`), doublons au-dessus du quota (de préférence pas encore brillants), tirage des brillantes (20 %, `brillanteHasard`), ouverture des zones (fiche `zones`, étoile arc-en-ciel dépensée : `arcDepensees`), semaines réussies et étoile dorée toutes les 4, légendaires et coquillage doré (`doreesDepensees`), étoile arc-en-ciel de l'entraînement libre (`arcLibre`), cadeaux (fiche `cadeaux`). Tests : `tests/unit/cartes.test.mjs`.
- Contenu : `cartes.json` (quota, brillantes, semaines, surprise, anecdotes de la zone 2, `ouvertureLu`), `textes.json` (phrases nouvelles), voix fabriquée (72 phrases).
- Atelier : coquillage doré (`coquillage.or`), reflet irisé (`carte.reflet`), cadeaux (`cadeau.corail|gorgone|etoile|coquille`) ; planche `node tools/still.mjs giftsSheet`.
- Application : récompense (`screens.js` : cérémonie d'ouverture de zone, coquillage doré, annonce des brillantes, carte « dans ton album »), effet des brillantes (`cards.js`, `shine`, en grand et dans l'album), album selon les zones ouvertes, surprise (`session/surprise.js`, à l'accueil), cadeaux dans le récif, étoile arc-en-ciel gardée en entraînement libre (`free.js`), espace parent : bloc « Cartes » (Progression ; `data.js`, `cardsSummary`).

- Parcours `tests/e2e/cartes.mjs` (ouverture d'une zone, brillantes, doublon au quota, coquillage doré, surprise, bloc parent), captures regardées et corrigées (visiteurs passés derrière la pieuvre et attendus avant la première question, cadeaux replacés dans le récif, cadeau montré au moins 2,5 s).
- Simulation de l'année (`node tests/sim-seances.mjs <profil> <2|5> annee`, zones 3 et 4 prêtes) ; recette complète ; documentation (ARCHITECTURE, GUIDE-PARENT).

**Reste à faire :** rien pour l'étape 1. Étape suivante : étape 2 (séance et progression), dans une nouvelle session, après fusion.

**Où j'en suis :** étape terminée, demande de fusion prête.

**Décisions prises :**

- Semaine d'école : au moins un jour de classe du lundi au vendredi. Après la fin de l'année du calendrier, plus aucune semaine d'école : à compléter pour 2027-2028 (sans toucher au moteur).
- Étoile arc-en-ciel dépensée pour ouvrir une zone : compteur à part (`arcDepensees`) ; `arcEnCiel` garde le total gagné (le parent voit toujours les niveaux franchis).
- Une carte brillante l'est pour de bon ; un doublon d'une carte déjà brillante ne relance pas l'annonce. « Oh ! Elle est brillante ! » pour le tirage de 20 %, « Ta carte devient brillante ! » (phrase existante) pour le 3e doublon.
- Surprise : `hasard` 0,25 (avec « jamais deux de suite », cela fait une séance sur cinq en moyenne). Visiteurs : la tortue ou un banc de poissons (déjà dessinés et chargés ; les créatures du lagon demanderaient de charger la planche du récif, 43 Mo). Cadeaux : 4 décors, chacun offert une fois, puis seulement des visites.
- Cartes des zones 2 à 4 : pas de créature dans le récif (lot 4) ; la voix dit « Tu la retrouveras dans ton album ! » au lieu de « Cette créature va vivre dans ton récif ! ».
- Texte de l'étoile dorée changé (l'ancien disait « cinq fois cette semaine ») : « Et une étoile dorée ! Tu as joué souvent, semaine après semaine. » (à valider).

**Écarts avec la spécification (étape 1) :**

- Surprise : les visiteurs sont la tortue ou un banc de poissons (pas le bernard-l'ermite, dessiné à l'étape 5, ni une créature du lagon, dont la planche pèse 43 Mo décodés) ; `hasard` vaut 0,25 pour obtenir une séance sur cinq malgré « jamais deux de suite ».
- Ouverture d'une zone : la cérémonie se joue sur l'écran de la récompense (le dos de la zone, assombri, s'éclaire quand l'étoile arc-en-ciel l'atteint, puis file vers un livre de l'album posé pour l'occasion), puisque l'album lui-même n'est pas ouvert à ce moment.
- Coquillage doré : il passe avant les coquillages ordinaires dès qu'il est possible (pas seulement quand il ne reste qu'une place sous le quota) ; c'est la même règle vue autrement, au plus un par séance.
- Les illustrations et anecdotes des zones 3 et 4 manquent : dans la réalité, le grand large attend son contenu (à livrer avant début février), les abysses avant fin avril.

**Recette de l'étape 1 (27 septembre 2026) :**

| Critère | Mesure | État |
| --- | --- | --- |
| Cartes : 60 avant le 25 juin 2027, jamais plus que le quota (2 séances par semaine, zones 3 et 4 prêtes) | 60 cartes (5 légendaires) le 17 juin pour les trois profils ; 15 le 30 novembre, 30 le 4 février, 45 le 26 avril ; quota jamais dépassé. À 5 séances par semaine : 60 le 15 juin | tenu |
| Tirage des brillantes | 20 % ± 3 points sur 1 000 tirages (test unitaire) ; sur l'année : 13 à 22 brillantes à 2 séances par semaine, 56 à 57 à 5 séances | tenu |
| Durée d'une séance (`recette.mjs --delai 4.5`) | 3 min 40 s (première séance, leçon L1 comprise) | sans objet (étape 2) |
| Attente sans rien pouvoir faire | inchangée par cette étape ; avec « passer », au plus 2,5 s après une question (recette-durees) | inchangé |
| Faits nouveaux, familles 1 et 2 | profil « sait » : 13 faits sur 33 avant la 7e séance ; « reel » : 1,5 par séance environ | sans objet (étape 2) |
| Alternance | — | sans objet (étape 6) |
| Erreurs dans la page | aucune (recette, cartes, récompenses, séance, ergonomie, leçons, frise, parent, pwa, voix) | tenu |

## Lot 1 bis — correctifs du 27 septembre

Demandés par le parent après essai sur la tablette (27 septembre 2026). Une session, branche `claude/ergonomie-lecons-exercices-dsrvra`, demande de fusion vers `main`.

| Correctif | Ce qui a été fait |
| --- | --- |
| Leçons : « rejouer » et « passer » | `lessons/player.js` : plus de « phrase précédente » (le bouton et son dessin `precedent` sont retirés de l'atelier) ; « rejouer » (en bas à droite) reprend au début ; « passer » arrête la leçon, la séance enchaîne sur « À toi ! » et l'exercice guidé. Une leçon passée ne rapporte pas ses 3 étoiles et reste notée « passée » (l'enregistrement de la leçon est désormais fait par `session/notion.js`). |
| « Passer » dès la première vue | La règle « à partir de la deuxième vue » est abandonnée partout (leçons, exemples guidés, revue des leçons de l'entraînement libre) ; le réglage `vues` n'est plus lu ni écrit. |
| Corrections passables | Ligne graduée (`answer`) et additions (`submit`), après une erreur comme après « je ne sais pas » : le bouton apparaît dès le début de la correction ; un toucher coupe la voix et l'animation, laisse la bonne réponse en place environ 1 s (nombre écrit et graduation allumée, poisson posé dessus, tortue sur la bonne bouée au format « sauter » ; résultat entouré sur l'ardoise), puis la question suivante. La question revient comme avant. Réponse notée `correctionPassee` : historique du parent (« correction passée », « Corrections passées : n ») et colonne « correction passée » de l'export CSV des réponses. |
| Un seul bouton « passer » | `engine/ui.js`, `skipKey` : les deux triangles jaunes, en haut à droite (140 × 140 px), créés sans attente ; mesuré dans `tests/e2e/ergonomie.mjs` : 2 ms après le toucher pour une correction, 5 ms après le début d'une leçon. Le bouton s'efface dès qu'on l'a touché. |
| Rythme | `app/content/seance.json`, `vitesseAnimations` : 1,5. Accélère les sauts et la nage de la tortue et les pauses des exemples guidés et des corrections (y compris l'attente maximale entre deux sauts comptés, 750 ms → 500 ms). Voix inchangée. |
| Frise | Redessinée dans l'atelier (`sea/ui.ts`) : pictogrammes plats d'environ 36 px (au lieu de disques blancs de 60 px en relief), sans contour épais ni ombre, sur une corde fine couleur sable (`drawCord`, dessinée en direct car sa longueur dépend du nombre de questions) ; lueur douce (`frise.lueur`) derrière l'étape en cours ; étapes à venir estompées ; petites bulles des questions inchangées. Toujours `pointer-events: none`. |
| Documents | `docs/SPEC.md` (« Leçons animées », « Ergonomie et voix »), `docs/GUIDE-PARENT.md`, `docs/ARCHITECTURE.md`, ce fichier. |

Tests : `tests/unit/correctifs.test.mjs` (correction passée sur la ligne et au pavé : aucune étoile en plus, la question revient, colonne CSV ; leçon passée dès la première vue : pas de 3 étoiles, « À toi ! » et exercice guidé, notée dans la séance ; plus de règle de vues ni de « phrase précédente » ; réglage 1,5), `tests/unit/parent.test.mjs` (nouvelle colonne) ; parcours `tests/e2e/ergonomie.mjs` et `tests/e2e/lecons.mjs` mis à jour, nouveau `tests/e2e/frise.mjs` (captures avant / après en densité 2). Aucune phrase nouvelle n'est dite par la voix : pas de fichier son à fabriquer.

**Écarts et remarques.**

- La vitesse ne s'applique qu'aux exemples guidés et aux corrections, comme demandé : les leçons animées et le petit retour « bravo » du format « sauter » (la tortue refait les sauts après une bonne réponse) gardent la vitesse d'origine, ainsi que l'aide du coquillage au pavé.
- Au pavé, la correction n'a pas d'animation : « passer » y coupe la phrase de correction et garde le résultat écrit une seconde.
- Pendant la seconde où la bonne réponse reste montrée, rien ne se touche (les réponses sont verrouillées) ; la maison reste disponible.
- Le mot « passer » n'est pas dit par la voix (bouton sans consigne orale, comme avant).
- Non vérifié sur la tablette : le confort de la vitesse 1,5 avec la vraie voix (les tests jouent la voix accélérée) ; si les sauts semblent trop rapides pour suivre le comptage, baisser `vitesseAnimations` (par exemple 1,25) dans `seance.json`.

## Lot 1 bis — ergonomie et voix

Spécification : `docs/SPEC.md`, « Ergonomie et voix (lot 1 bis) » ; prompt : `docs/archives/PROMPT-LOT1BIS.md`. Une étape par session.

| Étape | Contenu | État |
| --- | --- | --- |
| 1 | Échantillons de voix : Piper installé, voix françaises de `rhasspy/piper-voices` (siwis, upmc Jessica et Pierre, tom), licence de chacune notée, trois phrases (consigne, correction, anecdote) à deux vitesses, dans `docs/voix-echantillons/` avec un tableau (`LISEZMOI.md`) et le script qui les refait | fait (`54f5130`) ; le parent a choisi **siwis, vitesse normale** |
| 2 | Voix générée à l'avance : `tools/voix/` (inventaire de 1 496 phrases tiré de `app/content/`, nombres et symboles en lettres, synthèse Piper, Opus mono 24 kbit/s, fichiers nommés par leur empreinte dans `app/assets/voix/` avec `index.json`, fabrication incrémentale) ; moteur `engine/voice.js` : une phrase = un fichier, synthèse du navigateur en secours, « réécouter » rejoue le fichier ; le service worker reprend les fichiers son déjà en cache ; tests `tests/unit/voix.test.mjs` et `tests/e2e/voix.mjs`, contrôle « aucune phrase sans fichier » dans les parcours séance, leçons et récompenses ; 9,0 Mo | fait (`2772862`) |
| 3 | Ergonomie : maison (pause et reprise exacte, `engine/clock.js`, pause de la voix), frise d'avancement (`session/frieze.js`), « passer » dès la deuxième vue d'une leçon ou d'un exemple guidé, « je ne sais pas » (code NSP) sur la ligne et au pavé, lune « à demain » en décor, « Encore ! » et entraînement libre (`session/free.js` : ligne, additions, revue des leçons ; ni étoiles ni coquillages), prix du coquillage ajusté (au moins un coquillage par séance complète), une seule résolution d'images en cache (`sw.js?r=`), historique du parent (NSP à part, exemples et leçons passés, pauses, entraînement libre). Cartes : mise en page pleine image (cadre nacre, argent ou or, bandeau du nom), les 15 illustrations du lagon et les 5 dos intégrés, **album** (`session/album.js`) depuis l'accueil et le récif ; les 60 cartes dans `cartes.json` (noms des zones 2 à 4). Décisions du parent intégrées (formes à trou, E5 au singulier). Nouveaux dessins de l'atelier : `sea/ui.ts`, cadres et bandeau dans `sea/treasure.ts`. Tests `tests/unit/ergonomie.test.mjs`, `tests/e2e/ergonomie.mjs`, album dans `tests/e2e/recompenses.mjs`, une seule résolution dans `tests/e2e/pwa.mjs` ; voix : 1 517 phrases, 9,4 Mo | fait (`e717694`) |
| 4 | Bilan : `docs/archives/BILAN-LOT1BIS.md` (fait, écarts avec la SPEC, mesures, points à valider et à vérifier sur la tablette) ; `docs/GUIDE-PARENT.md` mis à jour (voix enregistrée, maison, frise, « je ne sais pas », « passer », « Encore ! », album, coquillage à 25 étoiles, historique du parent) ; lien dans le `README` ; `origin/main` (journal de conception) fusionné ; demande de fusion vers `main` | fait |

**Le lot 1 bis est terminé.** Suite : fusion de la demande par le parent, publication, essais de plusieurs soirs sur la tablette (écouter la voix, regarder les cartes en grand, mesures réelles), puis bilan en conception et préparation du lot 2 (voir `docs/JOURNAL-CONCEPTION.md`).

### Décisions et remarques du lot 1 bis

- Étape 1 : Hugging Face est accessible depuis l'environnement. Voix essayées : les trois modèles français « medium » (siwis, upmc à deux locuteurs, tom) ; `fr_FR-mls-medium` (125 locuteurs d'un corpus de livres audio) et les modèles « low » ont été écartés (qualité moindre ou choix trop large pour un échantillon).
- Licences relevées (MODEL_CARD) : siwis CC-BY 4.0, upmc CC-BY-SA 4.0, tom AGPLv3. Piper (`piper-tts` 1.8.0) est sous GPL-3.0 et ne sert qu'à fabriquer les sons, hors de l'application. La voix choisie sera créditée (`app/assets/voix/`, étape 2).
- Vitesse « un peu ralentie » : `length_scale` 1,15 (1,0 = vitesse du modèle).
- Piper n'est pas déterministe (un peu de hasard dans le rythme) : à l'étape 2, les fichiers son seront fabriqués une fois et versionnés, et l'outil ne refabriquera que les phrases nouvelles ou modifiées. Écart avec la règle « même source, mêmes images » de l'atelier, qui ne vaut ici que pour les images.
- Format des échantillons : MP3 mono 64 kbit/s (lisible partout pour l'écoute par le parent). Le format de l'application (Opus ou MP3) sera choisi à l'étape 2 selon le poids total.
- Voix choisie par le parent (26 septembre 2026) : `fr_FR-siwis-medium`, vitesse normale (`length_scale` 1). Crédit CC-BY 4.0 dans `app/assets/voix/CREDITS.txt`.
- **Défaut trouvé et corrigé (lot 1)** : `text.pick()` remplissait les gabarits avant que les nombres soient fournis et effaçait les variables inconnues. L'échauffement disait donc « plus ? » au lieu de « 0 plus 6 ? », et le bilan « Regarde tout ce que tu as gagné ce soir : ! ». C'est le défaut que `docs/SPEC.md` attribue à la synthèse du navigateur (« 0 plus 6 ? » lu « plus ») : la synthèse n'y était pour rien. `fill` laisse désormais intacte une variable non fournie. Trouvé par le nouveau contrôle « aucune phrase dite sans fichier ».
- **Défaut trouvé et corrigé (lot 1)** : au format « sauter », l'erreur E3 (oublier le point de départ) faisait dire « La ligne commence à 0, pas à zéro. ». Nouveau texte `erreur.E3sauter` : « La tortue part de {a}, pas de zéro. » (proposition à valider).
- Une phrase = un fichier ; un texte de plusieurs phrases joue plusieurs fichiers à la suite (140 ms entre deux). Les nombres ne sont jamais recollés à l'intérieur d'une phrase (SPEC respectée) ; le découpage entre phrases entières réduit l'inventaire (par exemple, « À toi ! » n'est pas refabriqué devant chaque consigne).
- Écart avec la SPEC : si une phrase d'un texte n'a pas de fichier, **tout le texte** est lu par la synthèse du navigateur (pour ne pas mêler deux voix). Cela arrive seulement pour un nom de pieuvre tapé par le parent (les six noms proposés ont leurs fichiers) et pour un bilan de plus de 60 étoiles dans une séance (inventaire de 0 à 60 ; d'après le déroulé d'une séance, estimation : une trentaine au plus, bonus de fin de séance non compris puisqu'ils sont annoncés à part).
- Domaines des nombres (`tools/voix/inventaire.mjs`) : 0 à 100 pour « placer », « estimer », « C'était n. », le départ de l'exemple guidé et les nombres comptés à voix haute ; les départs et sauts réellement possibles pour « sauter », E3 et E5 ; les 66 additions (0 compris) sous leurs trois formes et leur correction. Les deux formes à trou n'avaient pas de texte : ajout de `faitTrouDroite` (« 3 plus combien font 7 ? ») et `faitTrouGauche` (« Combien plus 4 font 6 ? »), **propositions à valider**, utilisées à partir du lot 2.
- « 1 dizaines et 2 unités. » (erreur E5) reste écrit ainsi dans `textes.json` ; la voix dit « une dizaines », qui se prononce comme « une dizaine ». Le féminin est géré pour étoile, dizaine, unité (« vingt et une étoiles »).
- Format : Ogg Opus mono 24 kbit/s (lu par Chrome sur Android) plutôt que MP3 : deux à trois fois plus léger à qualité égale pour la voix. 9,0 Mo pour 1 496 phrases (objectif : moins de 15 Mo). Je n'ai pas pu écouter le résultat : la vérification est automatique (décodage, durées, enchaînement dans Chromium) ; l'écoute sur la tablette reste à faire.
- Le débit est celui des fichiers (vitesse normale choisie) ; le réglage 0,9 ne vaut plus que pour la synthèse de secours.
- Mise à jour de l'application : les fichiers son étant nommés par l'empreinte de leur contenu, le service worker reprend ceux déjà en cache au lieu de retélécharger 9 Mo à chaque nouvelle version.

**Étape 3 (ergonomie et cartes).**

- Décisions du parent (26 septembre 2026) intégrées : formes à trou « 3 plus combien, ça fait 7 ? » et « Combien plus 4, ça fait 6 ? » (`faitTrouDroite`, `faitTrouGauche`) ; erreur E5 accordée au singulier (« 1 dizaine et 3 unités. », « 2 dizaines et 1 unité. ») par quatre fragments de `textes.json` (`uneDizaine`, `desDizaines`, `uneUnite`, `desUnites`). La voix des 150 phrases concernées a été refabriquée.
- **Coquillage à 25 étoiles au lieu de 40** (`cartes.json`, sans toucher au moteur), **à valider**. Constat : une première séance complète rapporte bien moins que les « 35 à 50 étoiles » de la SPEC : le test `tests/unit/session.test.mjs` simule la séance la plus courte (5 faits, 8 questions, leçon L1 regardée) avec une réponse sur deux juste : 28 étoiles ; toutes justes, une trentaine. À 40 étoiles, la première séance ne donnait donc aucun coquillage. À 25 : un coquillage dès la première séance, environ un par séance ensuite, parfois deux (au plus 2 par séance, règle inchangée).
- **Pause** : la maison n'est visible que pendant l'échauffement, la notion du jour (leçons comprises) et l'entraînement libre, pas pendant l'accueil ni la récompense (la séance y est déjà terminée). Pendant la pause, l'écran d'accueil ne montre que la bulle « continuer » et le logo du parent (pas le récif ni l'album : ils partagent la scène avec la séance). Écart avec la SPEC (« ramène à l'accueil ») : c'est un accueil réduit. La reprise est exacte à une animation près : un saut de tortue déjà commencé (moins d'une seconde) se termine pendant la pause ; la phrase interrompue est redite depuis son début ; si la séance attendait une réponse, la voix dit « On continue ! » puis la consigne. Le temps de pause n'est compté ni dans le plafond de 12 minutes, ni dans la durée d'étape, ni dans la durée enregistrée (il est noté à part : `pauses`, `pauseS`).
- **« Je ne sais pas »** : une bulle de parole avec un « ? » corail, en bas à droite (ligne) ou à droite du pavé. Correction animée : la méthode de l'exemple guidé (la tortue compte depuis 0 ou depuis le nombre écrit le plus proche ; le milieu de la corde pour « estimer » ; les sauts pour « sauter ») ; au pavé, la voix rassure puis donne la réponse. La voix dit la phrase de la SPEC : « Ce n'est pas grave, regardons ensemble. »
- **« Passer »** (deux triangles jaunes, en haut à droite) : les vues sont comptées à partir de cette version (réglage `vues`) ; une leçon vue au lot 1 comptera donc encore une vue obligatoire. Une leçon passée ne rapporte pas ses 3 étoiles, mais elle est suivie comme les autres de « À toi ! » et de l'exercice guidé, et n'est plus relancée comme leçon d'entrée du niveau (proposition à valider).
- **Entraînement libre** : trois bulles (la ligne, les additions, les leçons déjà vues ; les leçons sont reconnues aux nombres que la tortue y écrit : « 1 2 3 », « 10 20 », « 30 31 »). Pas de frise (pas de fin prévue). Un niveau franchi en entraînement libre compte, mais ne donne pas d'étoile arc-en-ciel (« ni étoiles »). Additions : les faits dus d'abord ; s'il n'y en a pas, des faits déjà rencontrés, qui ne montent pas de boîte (une erreur les fait redescendre). Les réponses vont dans une séance marquée « libre », visible dans l'historique du parent, absente du calendrier.
- **Lune** : un croissant dans son halo, sans bulle, qui flotte en haut de l'écran ; le toucher ne fait rien. La phrase « Tu as déjà bien travaillé aujourd'hui… » (dite avant en touchant la lune) n'est plus utilisée.
- **Cartes** : 330 × 440 (3:4). L'illustration remplit la carte ; cadre fin (9 px) en nacre (commune, avec une perle à chaque coin), argent (rare, étincelles) ou or (légendaire, étoiles) ; bandeau d'eau sombre à 58 % d'opacité avec le nom écrit au feutre crème. Les dessins provisoires des 15 créatures ont quitté la planche des cartes (toutes les illustrations du lagon existent) ; une carte sans image montrerait un fond d'eau. Les images sont décodées à la taille affichée et libérées en quittant le récif ou l'album. Relecture des 20 images sur une planche réduite : aucun texte, rien d'aberrant repéré à cette taille ; la relecture détaillée de l'anatomie demandée par la SPEC reste à faire en grand.
- **Album** : une page par zone, onglets à droite (le dos de chaque zone, assombri et fermé d'un coquillage si la zone n'est pas ouverte) ; 15 vignettes sans nom (l'enfant ne lit pas encore ; le nom apparaît sur la carte en grand) ; 15 perles sous la zone. Dans le récif, le livre est en bas à gauche, au-dessus de la maison.
- **Écart de texte** : pour une zone fermée, la SPEC propose « Le grand large s'ouvrira quand tu auras gagné une étoile arc-en-ciel. » Or l'enfant gagne déjà des étoiles arc-en-ciel au lot 1 alors que les zones ne s'ouvriront qu'au lot 4 : la phrase deviendrait fausse. Texte retenu, **à valider** : « Le grand large s'ouvrira un jour, grâce à tes étoiles arc-en-ciel. » (idem pour le récif de corail et « Les abysses et les mers glacées s'ouvriront… »). Ajout hors SPEC : toucher le dos doré d'une légendaire dit « C'est une carte légendaire ! Elle se gagne avec les étoiles dorées. »
- **Cartes des zones 2 à 4** : les 45 noms de la SPEC (avec l'article pour la voix), `anecdote`, `illustration` et `recif` à `null` : elles ne se gagnent pas encore (zones fermées ; légendaires jamais tirées d'un coquillage) et leurs noms ne sont pas encore dits par la voix.
- **Une seule résolution en cache** : `main.js` enregistre `sw.js?r=1` ou `?r=2` selon l'échelle d'affichage (le même choix que `sprites.js`) ; sur la tablette (densité 2), les 9 planches @1x (5,7 Mo) ne sont plus téléchargées. Limite : si l'échelle change (fenêtre redimensionnée), les planches de l'autre résolution sont téléchargées et gardées à la première utilisation, donc pas disponibles hors ligne avant.
- Mesure du 26 septembre 2026 (processeur ÷4, densité 2, sans leçon ni échauffement) : démarrage 1,2 à 1,3 s ; intervalle moyen 17,5 ms, 95e centile 16,8 ms, 10 images au-delà de 33 ms ; 156 Mo de planches décodées. Le parcours `perf.mjs` saute désormais la leçon L1 (avec la voix fabriquée, elle dure plus d'une minute avant la première question).
- Voix : 1 517 phrases, 9,4 Mo (148 fichiers remplacés : formes à trou, E5 au singulier). L'écoute des nouvelles phrases sur la tablette reste à faire.

## Lot « Lagon en fond d'exercices » (fusionné, PR #30)

- Branche `claude/clever-euler-p678bp`, demande de fusion https://github.com/js2c/Maths-CE1/pull/30.
- **Fait** : décisions du parent du 4 octobre (le lagon partout, rien de l'ancien décor, algues et poissons sous la ligne) ; `art/tools/export-lagon.mjs` (extraction reproductible, maquette non modifiée ; liseré des 6 premières colonnes du panorama masqué comme dans la maquette) ; `app/js/engine/lagon.js` ; ancien fond, rayons, algues, reflets, poissons et bulles du décor retirés ; récif en pages sur le lagon ; tests `tests/unit/lagon.test.mjs`, parcours `tests/e2e/lagon.mjs` (1280 × 800 et 1920 × 1200 : tout est bon) ; parcours `seance`, `recompenses`, `recif-pages`, `pause`, `choix` : tout est bon.
- **Mesure** (`tests/e2e/perf.mjs --webgl`, conteneur sans processeur graphique, processeur ÷4, même écran : une question de la ligne) : allègement automatique, les deux versions au niveau 2, intervalle moyen 37,6 ms avant, 44,9 ms après, travail du fil principal 1,8 ms dans les deux cas ; niveau 0 tenu : 60,1 ms avant, 110,6 ms après (4,2 et 4,8 ms de travail) : le surcoût est dans la composition à l'écran, faite ici en logiciel. Mesures aux niveaux 1 et 2 faussées (lancées en même temps que les captures) ou en échec (avant, niveau 2) : non refaites, le parent ayant dit que la consommation n'était pas sa question. Images décodées : 175,3 Mo au lieu de 189,6.
- **Reste** : l'essai sur la tablette (fluidité réelle, miroitement en WebGL) ; les chevauchements relevés dans `docs/IDEES.md`, section 2, sont laissés tels quels (décision du parent : pas d'adaptation de lisibilité).

## Reprise du lot « Récif vivant et récompenses sans doublon »

- Branche `claude/clever-euler-p678bp` (repartie de `main` après la fusion de la PR #30), demande de fusion https://github.com/js2c/Maths-CE1/pull/31.
- **Décisions du parent (4 et 5 octobre)** : le récif est la maquette du récif vivant ; on y entre par le lagon, on glisse vers les autres zones (les zones fermées se visitent, sans créature) ; les créatures se déplacent au doigt, oublié d'une visite à l'autre ; les créatures dessinées en code sont remplacées par les images ; jamais de doublon : au-dessus du quota, une créature possédée devient brillante (option C), la chance de 20 % qu'une créature nouvelle sorte brillante reste ; décors et cadeaux supprimés (les fiches restent dans la base, ignorées).
- **Fait** :
  - correctif : les boutons de l'accueil invisibles après le récif (défaut présent depuis le lot 3, étape 5 : le récif libérait les planches du démarrage) ; planches permanentes (`sprites.keep`), test `planches-permanentes.test.mjs` ;
  - récompenses sans doublon (`pickShell`, `Rewards.shine`, coquillage qui attend) ; simulées puis codées ; test `recompenses-sans-doublon.test.mjs` ;
  - le récif vivant (`art/tools/export-recif.mjs`, `app/js/recif/recif-vivant.js` généré, `session/reef.js`) ; test `recif-vivant.test.mjs`, parcours `tests/e2e/recif-vivant.mjs` (nouveau) ; parcours `recompenses`, `cartes`, `lagon`, `pause`, `perf`, `lot3bis`, recette fonctionnelle mis à jour ;
  - `docs/SPEC.md` (section 10), `docs/ARCHITECTURE.md`, `docs/JOURNAL-CONCEPTION.md`, `docs/IDEES.md` (coquillages qui attendent, chevauchements du récif), `CLAUDE.md`.
- **Recette** (détail dans la demande de fusion) : `npm test` 262 verts ; simulation sans doublon ; séquences sans défaut ; séance réelle 8,6 min ; attentes hors voix 1,3 s au plus ; `recif-vivant`, `lagon` et 21 autres parcours : tout est bon. `lot3bis` vert depuis la correction de son contrôle du double toucher à 60 ms (le toucher émulé de Chromium était trop lent pour l'éprouver ; échouait déjà sur `main`). Échecs qui existent aussi sur `main` : `pwa`, `defi`, `lot3ter` (étiquettes trop lentes dans ce conteneur sans processeur graphique). Propre à la branche : dans `lot3ter`, l'étiquette d'appui long de la maison et de l'album du récif arrive après 0,8 s (le récif dessine lentement ici ; allègement corrigé pour se déclencher quand même).
- **Réponses du parent après la recette (5 octobre)** : étoiles qui s'accumulent, acceptées ; maison et album qui couvrent une créature, acceptés ; baudroie d'ambiance dans les abysses fermées, acceptée ; nageuses du grand large réparties sur toute la hauteur : fait (`art/tools/grand-large.mjs`, profondeurs appliquées par l'export ; pire grappe de 9 à 5 nageuses).
- **Reste** : l'essai sur la tablette (fluidité du récif vivant en WebGL, mémoire).

## Reprise du lot « Mascotte »

- Branche `claude/nifty-knuth-g0r17e` (partie de `main` après la PR #33). Demande de fusion : https://github.com/js2c/Maths-CE1/pull/34 (brouillon).
- **Fiche** : `docs/LOTS.md`, lot 1 ; spécification `docs/SPEC.md`, section 11 ; maquette `art/mascotte/`.
- **Fait** :
  - le moteur de la mascotte (`engine/mascotte.js`, repris de la maquette), ses 17 clips WebM, ses raccords (voix, pause, récif, mode accéléré, allègement, journal) ; la bulle (`engine/bulle.js`, places et obstacles) ; la flèche (atelier `sea/fleche.ts`, `engine/fleche.js`) ; la relance ; la bienvenue sans nom ;
  - la pieuvre retirée (moteur, planches, fabrication, choix et réglage du nom) ; export de l'atelier refait (seule « petits » change) ;
  - tests unitaires `tests/unit/mascotte.test.mjs` ; parcours `tests/e2e/mascotte.mjs` (nouveau) ; parcours qui visaient la pieuvre ou le nom adaptés ;
  - `docs/SPEC.md` (sections 2, 3, 8, 11, 12), `docs/ARCHITECTURE.md`, `docs/GUIDE-PARENT.md`, `docs/IDEES.md`, `docs/JOURNAL-CONCEPTION.md`.
- **Recette** (détail dans la demande de fusion) : `npm test` 271 sur 272 (les 6 phrases sans fichier) ; séquences sans défaut ; séance réelle 8,5 min ; attentes hors voix 1,1 s au plus ; parcours `mascotte` vert aux deux tailles, 0 fondu forcé ; relecture indépendante, 22 constats traités (`tests/recette-fonctionnelle/out-mascotte/RELECTURE.md`). Propre à la branche : dans `lot3ter`, des étiquettes d'appui long encore à moitié visibles après 0,8 s (9 échecs contre 2 sur `main`, 3 en masquant la mascotte : la charge de la vidéo dans ce conteneur sans processeur graphique) ; à vérifier sur la tablette.
- **Reste** : la fabrication des 6 phrases par le parent, la fusion, l'essai sur la tablette.
- **Connu** : `npm test` échoue sur les 6 phrases nouvelles sans fichier (attendu, le parent les fabrique). L'export de l'atelier signale un saut au raccord de `ermite.repos` : il existe déjà sur `main`.

## Reprise du lot « Les voiliers »

- Branche `claude/pensive-bardeen-yc0m7j` (partie de `main` après la PR #34 ; `main` fusionnée ensuite, après les PR #37 et #38, documents seulement). Demande de fusion : https://github.com/js2c/Maths-CE1/pull/36.
- **Fiche** : `docs/LOTS.md`, lot 2 ; spécification `docs/SPEC.md`, section 7 bis ; maquette `art/voiliers/` (jamais modifiée).
- **Fait** :
  - les règles du module 4 (`modules/voiliers/voiliers.js`, `runner.js`, `content/module4.json`), comparées tirage par tirage à la maquette (`tests/unit/voiliers.test.mjs`) ; simulation (`tests/sim-seances.mjs --choix 4:N`) et séquences (`b-sequences.mjs`, voiliers compris) sans défaut ; textes et inventaire de la voix (835 phrases nouvelles, `tests/recette-fonctionnelle/out-voiliers/PHRASES.md`) ;
  - l'export de la maquette (`art/tools/export-voiliers.mjs` -> `app/js/voiliers/voiliers-scene.js`, `app/assets/voiliers/`), l'écran du module 4 (`modules/voiliers/screen.js`), la notion du jour, « choisir », l'entraînement libre, le module imposé, la pause, la bulle (le nombre en lettres, jamais sur le bateau ni sur les bouées) ;
  - les pictogrammes de l'atelier (`art/src/canvas-core/sea/voiliers.ts`) ; l'espace parent (bloc des voiliers, journal V1 à V4, point de départ, légende) ;
  - le parcours `tests/e2e/voiliers.mjs` (vert aux deux tailles) ; les mesures (`perf.mjs --webgl --voiliers`, `recette-durees.mjs`, `recette.mjs --module 4`) ;
  - la relecture indépendante (22 constats et 4 écarts nouveaux, traités : `tests/recette-fonctionnelle/out-voiliers/RELECTURE.md`) ;
  - un correctif du moteur de voix trouvé par la recette : « passer » arrête aussi une phrase lue par la synthèse (phrase pas encore fabriquée).
- **Recette** (détail dans la demande de fusion) : `npm test` 283 sur 284 (les phrases sans fichier) ; séquences sans défaut ; séance réelle 8,4 min, séance des voiliers 8,4 min (étape de 6,1 min, 32 bateaux) ; attentes sans commande 6,4 s au plus aux voiliers (hors voix 2,0 s), et après « passer » 6,1 s au plus au niveau 9 (15,1 s avant le correctif de la voix).
- **Reste** : la fabrication des phrases par le parent (835, avec les 6 du lot « Mascotte »), la fusion, l'essai sur la tablette (fluidité de la mer, geste, bulle).
- **Connu** : dans le conteneur sans processeur graphique, la mer tourne à environ 700 ms par image (la maquette seule aussi) : la fluidité ne se juge que sur la tablette. Les échecs de parcours déjà présents sur `main` (`aide-passer`, `calcul` C1, `lot3ter`, `mascotte` « grande joie », `pwa` et `video` par délai dépassé) sont inchangés.

## Reprise du lot « Correctifs »

- **Branche** : `claude/friendly-pascal-ylq8p1`, partie de `main` après la fusion des voiliers (PR #36). Demande de fusion en brouillon « Lot : Correctifs ».
- **Fiche** : `docs/LOTS.md`, 2 bis ; rapport : `docs/ECARTS-SPEC.md`.
- **Fait** : les 7 correctifs du code, testés (`tests/unit/lot-correctifs.test.mjs`) ; 6.2 simulé (5 profils × 2 rythmes, et `--deux-par-jour`) ; la spécification, `docs/IDEES.md`, le journal, l'architecture, le guide du parent ; la ligne en tête du rapport ; le cache ; le parcours du lot (`tests/e2e/correctifs.mjs`, captures dans `tests/recette-fonctionnelle/out-correctifs/`) ; `b-sequences --test` (0 en défaut).
- **Reste** : la fabrication des 8 phrases par le parent, sa réponse sur la mascotte (11.1), la fusion.
- **Mesures de départ** (sur `main`) : 283 tests sur 284 (seul échec : 841 phrases sans voix des lots « Mascotte » et « Les voiliers ») ; `perf.mjs` à processeur ÷ 4 dépasse ses délais dans le conteneur, même sur `main` : mesure faite à ÷ 1 (démarrage 1,4 s à froid, image moyenne 18,6 ms, allègement niveau 2).
- **Recette** (détail dans la demande de fusion #39) : `npm test` 293 sur 294 (les phrases sans fichier) ; séquences sans défaut ; simulation des familles identique avant et après, plus jamais deux familles le même jour ; séance réelle 8,4 min ; parcours du lot vert aux deux tailles ; échecs déjà présents sur `main` : `calcul` (C1, C4), `lot3ter`, `video` ; relecture indépendante de la spécification, 14 constats traités (`tests/recette-fonctionnelle/out-correctifs/RELECTURE.md`).

## Reprise du lot « Les leçons »

- **Branche** : `claude/upbeat-ramanujan-tvcxot` ; demande de fusion en brouillon « Lot : Les leçons ».
- **Prérequis** : vérifiés sur `origin/main` le 7 octobre 2026 (« Mascotte », « Les voiliers » et « Correctifs » marqués « fait »).
- **Fait** : la maquette (`art/lecons/`, ses dessins dans `art/src/canvas-core/sea/lecons.ts`, la grille `drawAddTable` dans `sea/runtime.ts`, le chalut corrigé de L10 dans `sea/hundreds.ts`), ses captures, ses phrases et ses questions (`docs/maquettes/lecons/README.md`), en tête de la demande de fusion.
- **Validé par le parent** le 7 octobre 2026 (« validé » : les douze questions à leur valeur par défaut), reporté dans `docs/JOURNAL-CONCEPTION.md` et `docs/SPEC.md`.
- **Fait** : sprites exportés (planches « lecons », « lecons-atoi », bulle de l'accueil dans « petits », chalut corrigé dans « centaines ») ; `app/js/session/lessons.js` (menu, « À toi ! », table) ; `main.js` (cinq bulles, pause, séance après une leçon, entraînement libre) ; leçons retirées de « choisir » et de l'entraînement libre ; textes, légende, inventaire des voix ; tests unitaires (`tests/unit/lecons-menu.test.mjs`) ; parcours `tests/e2e/lecons-menu.mjs` (vert aux deux résolutions) ; parcours `choix`, `pause`, `lot3ter`, `lot3bis-b` mis à jour.
- **Recette faite** (7 octobre 2026) : `npm test` (seul échec : les phrases sans voix, attendu) ; `node tools/precache.mjs --check` (liste régénérée) ; les 36 parcours `tests/e2e` (relancés seuls quand ils avaient échoué sous la charge ; restent en échec, **aussi sur `main`** : `calcul` (erreurs C1 ou C4 non reconnues, au hasard), `video` (délai dépassé), `lot3ter` (étiquettes encore en fondu à la mesure, 10 à 13 selon le passage), et ceux qui signalent les phrases sans voix des lots précédents : `cartes`, `centaines`, `defi`, `notion2`, `recompenses`, `seance`) ; `pwa` a échoué deux fois sous la charge puis passé seul ; `perf.mjs` (scénario par défaut périmé sur `main` aussi : mesuré avec `--query "?sans=echauffement&sansLecon&cran=conseille&module=1" --niveau 0`, travail par image 8,4 ms avant, 5,2 ms après, planches décodées 63,4 puis 63,9 Mo ; menu 6,2 ms, table 7,2 ms, toucher d'une case 34 à 114 ms au processeur ÷ 4) ; simulation d'une année, 5 profils, 2 et 5 séances par semaine : identique à `main` ; `b-sequences --test` : 152 combinaisons, 608 séances, 0 en défaut ; séance réelle `recette.mjs --delai 4.5` : 504,7 s (`main` : 510,6 s : l'écart à la cible de 9 à 11 min est antérieur au lot).
- **Recette arrêtée à la demande du parent (7 octobre 2026). Reste exactement :**
  1. `node tests/e2e/recette-durees.mjs`, puis `node tests/e2e/recette-durees.mjs --passer` (attentes sans commande ; seuls, sans autre test en parallèle) ;
  2. la relecture indépendante (`docs/LOTS.md`, « La recette », point 4) : un agent relecteur qui reçoit la section « Les deux personnes à incarner » de `docs/archives/PROMPT-RECETTE-LOT3.md`, les captures de `tests/e2e/out/lecons-menu/` (régénérées par `node tests/e2e/lecons-menu.mjs`) et les phrases dites (`tests/e2e/out/lecons-menu/1280-phrases.json`), puis les sections 3 et 8 de `docs/SPEC.md` ; rapport dans `tests/recette-fonctionnelle/out-lecons/RELECTURE.md`, constats bloquants et gênants corrigés ou expliqués ;
  3. ensuite : mettre la demande de fusion à jour (mesures des durées, constats de la relecture), passer le lot à « fait » dans `docs/LOTS.md`, déplacer cette rubrique dans l'archive.
- **Constat hors lot** : l'étoile de mer (ou la tortue) de la ligne reste visible dans l'accueil en pause ; c'est déjà le cas sur `main` (vérifié), non corrigé ici.
- **Recette finie** à l'étape 0 du bloc « Sommes jusqu'à 30 » et « Multiplication » (8 octobre 2026, PR #42) : durées des attentes mesurées sur `main` ; relecture indépendante dans `tests/recette-fonctionnelle/out-lecons/RELECTURE.md`, avec la suite donnée ; la tortue en pause et l'étoile d'une leçon vue en base neuve corrigées.

## Reprise du bloc « Sommes jusqu'à 30 » puis « Multiplication »

- **Branche** : `claude/amazing-clarke-n9lyc7` ; demande de fusion en brouillon « Lot : Sommes jusqu'à 30 et Multiplication ». Bloc fait d'un seul tenant, sans arrêt pour validation (décision du parent du 7 octobre 2026, `docs/LOTS.md`, fiche « 4 et 5 »).
- **Prérequis** : vérifiés sur `origin/main` le 7 octobre 2026 (« Les leçons » construit et fusionné, #40 ; « Correctifs » fait).
- **Étape 0, fin de la recette des leçons** : faite (durées des attentes sur `main`, avec et sans « passer » ; relecture indépendante, `tests/recette-fonctionnelle/out-lecons/RELECTURE.md` : 21 constats, 4 corrigés, 2 alignements de la spécification, le reste expliqué) ; la rubrique du lot est dans l'archive.
- **Étape 1, « Sommes jusqu'à 30 »** : faite (proposition, maquette, code, tests unitaires, parcours `tests/e2e/sommes30.mjs` vert aux deux résolutions, documents) ; reste la relecture indépendante et la recette commune du bloc.
- **Étape 2, « Multiplication »** : faite (proposition, maquette, code, tests unitaires, parcours `tests/e2e/multiplication.mjs` vert aux deux résolutions, `b-sequences` étendu, documents) ; reste la relecture indépendante et la recette commune du bloc.
- **Reste (fin du bloc)** : tous les parcours `tests/e2e/*.mjs` (échecs relancés sur `main`, dans le worktree `wt-mesure` du bloc-notes de la session ou un clone de `main`) ; `perf.mjs` avant/après ; `b-sequences --test` complet ; `recette.mjs --delai 4.5` ; `recette-durees` avec et sans `--passer`, seuls ; les deux relectures indépendantes (`tests/recette-fonctionnelle/out-sommes30/`, `out-multiplication/`) ; `docs/LOTS.md` (les deux lots « fait ») ; la demande de fusion #42 complète, hors brouillon ; cette rubrique dans l'archive.
- **Fini le 8 octobre 2026** : recette commune faite (PR #42, sortie du brouillon) ; les deux lots « fait » dans `docs/LOTS.md`.

## Reprise du lot « Correctifs de la tablette »

- **Branche** : `claude/sweet-ptolemy-3g82xl` ; demande de fusion en brouillon « Lot : Correctifs de la tablette ».
- **Fiche** : `docs/LOTS.md`, fiche 6 ; d'un seul tenant, sans arrêt pour une validation (les choix de la session vont dans `docs/JOURNAL-CONCEPTION.md`).
- **Ordre des étapes** : 8 (fins de ligne), 5 (phrases sans fichier, contrôle des parcours), 4 (ardoise vide), 6 (clavier), 7 (toucher la mascotte), 1 (écran de démarrage, bienvenue), 2 (choisir en deux touchers), puis la recette.
- **Fait** : les huit points de la fiche (le point 3, la fluidité des voiliers, est hors du lot), leurs tests unitaires et le parcours du lot (`tests/e2e/correctifs-tablette.mjs`), la documentation.
- **Fini le 9 octobre 2026** : recette complète faite (tous les parcours, mesures avant/après, séance à vitesse réelle, attentes avec et sans « passer », relecture indépendante : `tests/recette-fonctionnelle/out-correctifs-tablette/RELECTURE.md`) ; demande de fusion https://github.com/js2c/Maths-CE1/pull/46 complète, sortie du brouillon ; lot « fait » dans `docs/LOTS.md`.

## Reprise du lot « L'étal du pêcheur »

- **Branche** : `claude/sleepy-einstein-pr9k77` ; demande de fusion en brouillon « Lot : L'étal du pêcheur ».
- **Réglages de la maquette** : le parent a demandé les **valeurs de départ** de la maquette (prompt du 10 octobre 2026), reportées dans `app/content/etal.json`.
- **Étapes** : 0 branche et mesures avant ; 1 export de la scène (`art/tools/export-etal.mjs`) et `etal.json` ; 2 règles du module 6 (`modules/etal/`, `module6.json`) et tests unitaires ; 3 l'écran et son branchement (choisir, entraînement libre, frise, espace parent) ; 4 textes, voix, leçons L15 à L18, pictogrammes ; 5 recette, documents, demande de fusion prête.
- **Fini le 10 octobre 2026** : recette complète faite (tous les parcours, comparés à `main` quand ils échouent ; mesures de fluidité avant et après, beau temps et orage, la maquette seule ; simulation par profil ; séquences ; séance à vitesse réelle ; attentes avec et sans « passer » ; relecture indépendante, `tests/recette-fonctionnelle/out-etal/RELECTURE.md`, et ses correctifs). Demande de fusion #49 sortie du brouillon ; 394 phrases à fabriquer par le parent.

## Reprise du lot « Correctifs : passage de l'échauffement aux voiliers »

- **Branche** : `claude/practical-franklin-gr2y0x`, partie de `main` (167eec50, étal fusionné) ; demande de fusion https://github.com/js2c/Maths-CE1/pull/52 (GitHub injoignable depuis la session pendant le lot : ouverte à la fin, sortie du brouillon).
- **Fiche** : `docs/LOTS.md`, fiche 8 ; d'un seul tenant (choix de la session dans `docs/JOURNAL-CONCEPTION.md`).
- **Fait** : points 1 à 14, tests unitaires, parcours `tests/e2e/passages.mjs`, `tests/e2e/mise-a-jour.mjs`, `tests/e2e/correctifs-2.mjs` (captures), documentation, relecture indépendante (`tests/recette-fonctionnelle/out-correctifs-2/RELECTURE.md`) et ses correctifs.
- **Fini le 10 octobre 2026** : recette complète (tous les parcours, comparés à `main` quand ils échouent ; mesures avant et après, dont un correctif du démarrage trouvé par la mesure ; simulation par profil ; séquences ; séance à vitesse réelle ; attentes avec et sans « passer »). 12 phrases à fabriquer par le parent.

## Reprise du lot « La boutique du récif »

- **Branche** : `claude/busy-knuth-rt90r6`, partie de `main` (0d0206f0, maquette de la boutique fusionnée) ; demande de fusion https://github.com/js2c/Maths-CE1/pull/54.
- **Fiche** : `docs/LOTS.md`, fiche 10 ; d'un seul tenant (choix de la session dans `docs/JOURNAL-CONCEPTION.md`).
- **Fait le 11 octobre 2026** : règles et contenu (`cartes.json`, `textes.json`, inventaire), `rewards.js` (achat en une transaction), atelier (pictogrammes, étoile et coquillage de diamant, tuiles), écran de la boutique, récif (bouton, arrivée à la nage par l'export du récif), récompense (occasions, arrivages, bouton de fin), espace parent, simulation de l'année, parcours `tests/e2e/boutique.mjs`, anciens parcours adaptés, documents, relecture indépendante (`tests/recette-fonctionnelle/out-boutique/RELECTURE.md`) et son traitement. 321 phrases à fabriquer.

## Reprise du lot « Recette de l'enfant et nettoyage des couches »

- **Branche** : `claude/magical-fermi-6tvdn7`, partie de `main` (dfcd34fb) ; demande de fusion https://github.com/js2c/Maths-CE1/pull/56.
- **Fait** : point 0 en entier (barre noire, phrases « … », contrôle des durées des voix, qualité des voiliers, lampe de l'étal, parcours qui échouaient sur `main`) ; règle de sortie unique ; enfant imprévisible (`tests/e2e/enfant.mjs`, version courte dans les tests de GitHub) ; premier passage de l'agent et son traitement (`tests/recette-fonctionnelle/out-enfant/`) ; inventaire des couches (sections 1 et 2) et premiers retraits ; journal de conception et guide du parent.
- **Fini le 13 octobre 2026** : bilan de couverture et section 3 de `docs/COUCHES.md`, second passage de l'agent et son traitement, longues séries de l'enfant imprévisible (6 défauts trouvés, corrigés, chacun avec son parcours), recette complète ; demande de fusion sortie du brouillon.

## Reprise du lot « Correctifs de l'installation et de la veille »

- **Branche** : `claude/dreamy-heisenberg-9qb80z`, partie de `main` (7779eed2) ; demande de fusion https://github.com/js2c/Maths-CE1/pull/61.
- **Fini le 17 octobre 2026** : les cinq points de la fiche 12 (relance, veille, poissons, leçons de la monnaie, journal technique), leurs parcours (`installation.mjs`, `veille.mjs`, `poissons.mjs`, `lecons-monnaie.mjs`, `correctifs-installation.mjs`), la recette de la méthode commune, la relecture indépendante et son traitement.

## Reprise du lot « Banc Android et recette en conditions réelles »

- **Branche** : `ccr-3e7c2366-pv8vt6`, partie de `main` (398d794e, PR #62) ; demande de fusion https://github.com/js2c/Maths-CE1/pull/63.
- **Fini le 19 octobre 2026** : les échecs laissés par la PR #61 ; le banc (`tests/e2e/appareils.mjs`, conditions par défaut, raccourcis déclarés) ; les budgets ; la journée d'usage sur les quatre profils, l'enfant imprévisible sur le banc, l'agent qui joue l'enfant (48 minutes sur `s5e`, `tests/recette-fonctionnelle/out-banc-android/agent/`), les temps de démarrage ; les smartphones (« tourne ton téléphone », zones sûres, cibles) et la décision du parent (option A) ; le banc devenu la règle (CLAUDE.md, méthode commune, travail `android`) ; les demandes du parent du 17 octobre (plus de rechargement quand la fenêtre change, reprise à la question près) ; la décision du 19 octobre sur le sélecteur ; relectures indépendantes et leur traitement.

## Reprise du lot « Netteté du récif »

- **Branche** : `claude/upbeat-shannon-brp4dg`, partie de `main` (18971432, PR #63) ; demande de fusion https://github.com/js2c/Maths-CE1/pull/68.
- **Fiche** : `docs/LOTS.md`, fiche 14 ; lot court, d'un seul tenant.
- **Fini le 1er novembre 2026** : `app/js/recif/reduction.js` (créatures réduites une fois, par moitiés, au double de leur taille d'affichage) ; `lagBlit` remplacé par l'outil d'export (`LAGBLIT`, `art/tools/export-recif.mjs`, la maquette n'est pas modifiée) ; `reef.js` : seuil 33 ms, quatre crans, chaque cran noté au journal technique ; mesures avant/après et captures sur `s5e` et `petit-smartphone` (`docs/maquettes/recif-nettete/`) ; documentation ; relecture indépendante ; recette complète (un défaut de mémoire du lot trouvé et corrigé ; trois défauts de parcours, sur `main` aussi, corrigés ; les échecs hérités et leur cause : `docs/JOURNAL-CONCEPTION.md`, points 7 à 9). Aucune phrase nouvelle.

## Reprise du lot « Réserves d'étoiles et étoiles arc-en-ciel »

- **Branche** : `claude/beautiful-goodall-30h3pg` ; demande de fusion https://github.com/js2c/Maths-CE1/pull/70.
- **Fiche** : `docs/LOTS.md`, fiche 17 ; point d'arrêt « maquette » (`art/reserves/`, `docs/maquettes/reserves/`), validée par le parent le 2 novembre 2026 avec des corrections.
- **Fini le 3 novembre 2026** : `session/reserves.js` (les réserves, ce qu'elles disent) ; `rewards.js` (`arcBrillees`, la règle de réserve, `acheter(…, { arc })`, `prixAnnonce`) ; la boutique (deux coches, l'étoile gardée, les phrases courtes, le genre des cartes) ; la récompense (les vols vers les réserves et depuis elles) ; l'espace parent ; la documentation de la voix ; la simulation par le code (`tests/sim-boutique.mjs`) ; tests unitaires et `tests/e2e/reserves.mjs` ; la recette sur le banc Android et la relecture indépendante (`tests/recette-fonctionnelle/out-reserves/RELECTURE.md`).
- **Échecs hérités de `main`** : `etal` et `installation` (corrigés par la PR #64), `notion2` (`docs/IDEES.md`).

## Reprise du lot « Correctif : l'étal resté actif à l'accueil »

- **Branche** : `claude/awesome-sagan-0v5slw`, partie de `main` (c26546a0, PR #65) ; demande de fusion https://github.com/js2c/Maths-CE1/pull/72.
- **Fiche** : `docs/LOTS.md`, fiche 18 ; lot court, d'un seul tenant.
- **Fini le 3 novembre 2026** : la cause (l'installation de la scène de l'étal n'était pas interruptible ; la sortie inscrite après elle), le correctif (`modules/etal/screen.js`, `modules/voiliers/screen.js`, `main.js`, `session/free.js`, `lessons/etal.js`), le second défaut de la même famille (le portefeuille touché pendant l'installation), le parcours `tests/e2e/etal-quitte-installation.mjs`, `enfant.mjs --images-lentes`, la pile d'appels dans les fichiers de défaut, les archives des tests de GitHub (14 jours), la recette (cause, correctif et mesures : `docs/JOURNAL-CONCEPTION.md`). Aucune phrase nouvelle.

## Reprise du lot « Correctifs des relectures »

- Branche `claude/loving-ritchie-oqan39`, demande de fusion #64 (sortie du brouillon). Fiche 19 de `docs/LOTS.md`, écrite après coup. `main` fusionné dans la branche le 3 novembre 2026 (fiches 14 à 18 ; les deux contenus gardés). D'un seul tenant, sans phrase nouvelle ni modifiée.
- Contenu (les points des relectures qui ont une valeur par défaut, `docs/IDEES.md`, section 3) : R8 (l'argent qui arrive déclaré à la bulle dans les leçons de la monnaie) ; R9 (les encoches claires du triangle « jouer » / « continuer ») ; l'outil des séquences (en-tête, famille acquise annoncée, « trou ») ; la mesure du temps de démarrage sur le banc (proposition, non appliquée). Non traités, listés dans la demande de fusion : R7 (l'argent sur les ardoises), la bulle sur les écrans pleins.
- Fait : R8 (`lessons/etal.js`, `boitesSortie` ajouté par `art/tools/export-etal.mjs`) ; R9 (`sea/decor.ts`, `drawPlayIcon` : pointes arrondies) ; l'outil des séquences (`b-texte.mjs`, test `b-sequences-texte`) ; le parcours de mesure `tests/e2e/demarrage-temps.mjs`.
- Fait aussi : la mesure du démarrage et la proposition (`tests/recette-fonctionnelle/out-correctifs-relectures/DEMARRAGE.md`) ; le parcours du lot `correctifs-relectures.mjs` (85 contrôles, quatre tailles) ; la relecture indépendante et son traitement (`RELECTURE.md` : R14, la bulle de l'étal dans le ciel en dernier recours, corrigé) ; la documentation.
- Recette faite sur le code final (`tests/e2e/out/recette-lot/BILAN.txt`). Elle a trouvé, hors du contenu du lot et aussi sur `main` : la boutique vide pendant les vacances dans quatre parcours (ils comptent désormais en semaines d'école), le portefeuille de l'étal qui se refermait encore quand la question commençait (corrigé dans `art/tools/export-etal.mjs`), et des attentes du banc trop justes (étal, multiplication, installation), chacune mesurée et corrigée. Restent à expliquer ou à décider : `etat-quitte` « effets » et `notion2` (`docs/IDEES.md`, section 7).
- **Fusionné le 3 novembre 2026** (PR #64) ; rubrique archivée le 4 novembre 2026 (lot « Correctifs de la confrontation 2 » puis « Problèmes »).

## Reprise du bloc « Correctifs de la confrontation 2 » puis « Problèmes »

- Branche `claude/clever-lovelace-aqsfk1`, demande de fusion #73 (prête). Fiches 21 puis 20 de `docs/LOTS.md`.
- **Les deux lots sont faits** (code, contenu, tests, simulations, spécification, journal, guide, architecture ; relecture indépendante et son traitement : `tests/recette-fonctionnelle/out-problemes/RELECTURE.md` ; mesures : `out-problemes/MESURES.md`, `out-confrontation2/MESURES.md`).
- **Recette du bloc faite** sur le code final (`tests/recette-fonctionnelle/out-problemes/RECETTE.md`).
- **Réponses du parent du 4 novembre appliquées** (journal de conception) : prix « 3 séances » et « 4 séances » baissés (64/160, 88/220 ; `out-problemes/BOUTIQUE.md`) ; le problème du jour s'ajoute aux séances de l'étal et des voiliers (`out-problemes/ETAL-VOILIERS.md`) ; l'échec isolé du parcours `mascotte` expliqué et corrigé (la grande joie perdue à la fin de la parole).
- **Reste** : les 972 phrases à fabriquer par le parent (`out-problemes/PHRASES.md`), les images des 21 lieux, sa relecture des rôles (`docs/maquettes/problemes/ENONCES.md`). À la fusion, cette rubrique va dans l'archive.
- **Fusionné** (PR #73) ; rubrique archivée le 5 novembre 2026 (lot « Correctifs du 5 novembre »).

## Reprise du lot « Correctifs du 5 novembre »

- Branche `claude/practical-einstein-us3eme`, demande de fusion #75. Fiche 22 de `docs/LOTS.md`.
- Fait : les sept points (musique hors séance, boutique en pause, consigne de la mascotte, prononciation, compteurs, récif, accueil), leurs tests unitaires, les parcours `consignes-mascotte.mjs` et `correctifs-5-novembre.mjs`, la spécification, le guide, le journal, l'architecture.
- Recette faite le 6 novembre 2026 (`tests/recette-fonctionnelle/out-correctifs-5-novembre/RECETTE.md`), relecture indépendante (`RELECTURE.md`).
- Reste : les 4 phrases à fabriquer par le parent. Rubrique archivée à la fin du lot.

## Reprises des lots suivants

(Les rubriques « Reprise » de `docs/AVANCEMENT.md`, déplacées ici une fois leur lot terminé.)

### Reprise du lot « Mise en scène des problèmes » (fiche 24)

- **Branche** `claude/sweet-davinci-vwkk2u`, **PR #76** (la maquette validée le 6 novembre, puis le lot dans la même demande de fusion) ; mise à jour avec `main` après la fusion de la PR #75.
- **Fait** : la maquette (`art/problemes/mise-en-scene/`, `docs/maquettes/problemes-scene/`) ; les deux premiers lieux générés (chambre, cuisine) vérifiés.
- **Étapes** : 0, la fiche et ces notes ; 1, l'outil d'export (lieux recadrés, objets détourés) et `contextes.json` ; 2, la scène de chaque énoncé et sa composition ; 3, l'écran ; 4, la recette sur le banc Android et les documents.
- **Fait** (6 novembre) : étape 0 ; étape 1 (`art/tools/export-problemes.mjs` : lieux recadrés collés en bas, objets détourés vert/magenta, `index.json` avec taille et catégorie ; `contextes.json` revu) ; étape 2 (le champ `scene` des 200 énoncés, écrit par `art/problemes/mise-en-scene/scenes.mjs`, contrôlé par `verifier.mjs` ; le moteur `app/js/modules/problemes/scene.js`, testé sur les 200 énoncés) ; étape 3a (l'écran, `modules/problemes/screen.js` ; la leçon L19 ; 3 phrases nouvelles du partage : `problemeMettre.pot`, `etagere`, `enfants`).
- **Images d'essai** : `tests/e2e/fixtures/problemes-objets/` (les dessins provisoires), servies par les parcours à la place des objets ; jamais dans `app/`.
- **Reste** : vérifier l'aide par bonds, la correction (unités), le cran « plus facile », la leçon L19, le petit smartphone ; étendre `tests/e2e/problemes.mjs` (il lit encore `prob.objets`) ; puis l'étape 4 (recette sur le banc, documents).
- **Terminé le 7 novembre** : tout le « Reste » ci-dessus est fait ; les images du parent exportées et contrôlées (`docs/maquettes/problemes-scene/CONTROLE-IMAGES.md`) ; recette dans `tests/recette-fonctionnelle/out-mise-en-scene-des-problemes/RECETTE.md`.

### Reprise du lot « Nouveaux boutons, mascotte du récif et étoiles » (fiche 25)

- Branche `claude/vibrant-ride-i3za2a`, partie de `main` (e37af2bd).
- **Terminé le 8 novembre 2026** : tout est fait (PR #79) : l'outil des boutons et leur branchement, les prompts des boutons restants, la mascotte du récif (boucle d'images, mesure), la phrase de l'arc-en-ciel, les étoiles, la recette sur le banc et la relecture (`tests/recette-fonctionnelle/out-nouveaux-boutons/`).

### Reprise du lot « Double toucher qui valide, étoiles après la séance du jour » (fiche 26)

- Branche `claude/admiring-planck-qni026`, partie de `main` (f0860f4c, après la PR #80).
- **Terminé le 1er décembre 2026** : tout est fait (PR #81) : le double toucher (sélecteur, boutique, faire briller, rebond de « passer l'échauffement »), les étoiles de l'entraînement libre (paliers, réglage, historique), la simulation (`tests/sim-libre.mjs`), les documents, la recette sur le banc et la relecture indépendante avec ses corrections (`tests/recette-fonctionnelle/out-double-toucher/`).
