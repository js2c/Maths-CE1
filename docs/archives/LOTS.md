# Les lots à lancer, dans l'ordre

Préparé en conception le 6 octobre 2026 (décision du parent : intégrer la mascotte et le jeu des voiliers dans l'application, puis enchaîner les lots suivants, chacun lancé à son tour dans Claude Code, avec sa recette faite par la session elle-même).

Ce document a trois parties : **pour le parent**, comment lancer un lot ; **pour la session**, la méthode commune à tous les lots ; puis **la fiche de chaque lot**. Le prompt de la session de contrôle (confrontation de la spécification avec le code) est dans `docs/PROMPTS.md`. La fabrication des voix se fait à part, sur l'ordinateur du parent (`docs/VOIX.md`).

## Pour le parent : lancer un lot

1. Vérifier dans le tableau ci-dessous que les lots précédents sont marqués « fait ». C'est le cas dès que leur demande de fusion a été fusionnée.
2. Ouvrir une nouvelle session Claude Code sur le dépôt, réflexion « élevé », et coller (en changeant le nom du lot) :
   ```
   Lis CLAUDE.md puis docs/LOTS.md, et réalise le lot « Mascotte » en suivant sa fiche et la méthode commune.
   ```
3. La session s'arrête d'elle-même dans trois cas, et le dit :
   - **une maquette à valider** (lot « Les leçons » ; plus pour « Sommes jusqu'à 30 » et « Multiplication », faits d'un seul bloc sans arrêt, décision du 7 octobre) : regarder les captures et la maquette indiquées dans la demande de fusion, puis répondre **dans la même session** (« validé », ou les corrections). Elle reprend et code ;
   - **une règle qui pose problème en simulation** : elle décrit le problème ; répondre dans la même session ;
   - **le lot est fini** : la demande de fusion liste les phrases dont la voix est à fabriquer. La fusionner quand la coche en bas est verte (les tests sont relancés par GitHub à chaque poussée ; les phrases sans voix y sont seulement signalées). Les voix se fabriquent ensuite, **quand vous voulez, pour plusieurs lots d'un coup**, avec une seule commande sur votre ordinateur : `node tools\voix\publier.mjs` (`docs/VOIX.md`, « En une commande »). Tant qu'elles manquent, GitHub ne publie rien : la tablette garde la version précédente (décision du parent du 6 octobre 2026).
4. Si la session s'est arrêtée en cours de route (contexte plein, coupure), en ouvrir une nouvelle avec :
   ```
   Lis CLAUDE.md puis docs/LOTS.md, et reprends le lot « Mascotte » là où il s'est arrêté (docs/AVANCEMENT.md, rubrique « Reprise »).
   ```
5. Un seul lot à la fois : ils modifient les mêmes fichiers. La session de confrontation (`docs/PROMPTS.md`), qui ne touche pas à l'application, peut tourner en même temps qu'un lot ; elle doit être faite, et ses écarts tranchés, avant le lot « Sommes jusqu'à 30 ».

## L'ordre

| Ordre | Lot (son nom dans le prompt) | Ce qui est prêt | Maquette à valider en début de lot | Voix à fabriquer (estimation) | État |
| --- | --- | --- | --- | --- | --- |
| 1 | « Mascotte » | tout : maquette validée (`art/mascotte/`), spécification (`docs/SPEC.md`, section 11) | non | 6 phrases, quelques secondes | fait (PR #34, à fusionner après la fabrication des 6 phrases) |
| 2 | « Les voiliers » | tout : maquette validée (`art/voiliers/`), spécification (section 7 bis) | non (une capture de contrôle du placement de la mascotte) | environ 800 phrases, environ 1 h | fait (PR #36, à fusionner après la fabrication de ses 835 phrases) |
| 3 | « Les leçons » (avec la table d'addition) | la spécification (section 3, « Les leçons ») ; les écrans sont à maquetter | oui (validée le 7 octobre 2026) | 126 phrases (la table d'addition, 121), environ 10 min | fait (PR #40 ; recette finie dans la PR #42 : durées des attentes, relecture indépendante) ; 126 phrases à fabriquer |
| 4 | « Sommes jusqu'à 30 » | le principe (section 13) et une proposition par défaut ; le contenu est à concevoir | non (bloc sans arrêt, décision du 7 octobre) | 384 phrases, environ 2,7 Mo | fait (PR #42, avec « Multiplication ») ; 384 phrases à fabriquer |
| 5 | « Multiplication » (et les tables) | le principe (`docs/IDEES.md`, phase 2) ; tout est à concevoir | non (bloc sans arrêt, décision du 7 octobre) | 561 phrases, environ 4 Mo | fait (PR #42, avec « Sommes jusqu'à 30 ») ; 561 phrases à fabriquer |
| 6 | « L'étal du pêcheur » (la monnaie) | tout : maquette validée (`art/etal/`, 10 octobre 2026), règles de la fiche 7 | non (d'un seul tenant) | 394 phrases, environ 2,7 Mo (moins de 600 demandées) | fait (PR #49) ; 394 phrases à fabriquer |

**« Sommes jusqu'à 30 » et « Multiplication » : d'un seul bloc, sans arrêt** (décision du parent du 7 octobre 2026) : la colonne « Maquette à valider » ne vaut plus pour eux ; la session fait la proposition et la maquette, puis les applique elle-même (fiche « 4 et 5 »).

Les lots portent un nom, pas un numéro : les numéros 1 à 3 ter désignent déjà les lots passés.

**Entre « Les voiliers » et « Les leçons » : le lot « Correctifs »** (décision du parent du 6 octobre 2026, fiche 2 bis). La confrontation de la spécification avec le code est faite (`docs/ECARTS-SPEC.md`, #37) et ses écarts sont tranchés ; ce lot les applique. Il ne peut pas tourner en même temps qu'un autre lot (il modifie `docs/SPEC.md`). Il n'est pas dans le tableau ci-dessus : son état est tenu ici. **État : fait** (PR #39, à fusionner ; 8 phrases nouvelles, à fabriquer avec celles des lots « Mascotte » et « Les voiliers »).

**Ensuite : le lot « L'étal du pêcheur »** (la monnaie, avancée par le parent le 8 octobre 2026 ; maquette validée le 10 octobre, `art/etal/`, PR #47 ; fiche 7). **État : fait** (PR #49, à fusionner ; 394 phrases nouvelles, environ 2,7 Mo, à fabriquer : `docs/maquettes/etal/PHRASES.md` ; avec elles, la voix pèsera environ 79,3 Mo, tout près de la limite de 80 Mo).

**Après les cinq lots : le lot « Correctifs de la tablette »** (premier essai du parent sur la tablette, 8 octobre 2026 ; fiche 6). **État : fait** (PR #46, fusionnée ; ses 282 phrases sont fabriquées).

**Puis (essai du parent du 10 octobre 2026) : le lot « Correctifs : passage de l'échauffement aux voiliers »** (fiche 8 : les défauts vus sur la tablette, le nouveau démarrage, l'accueil en deux touchers, la voix de secours, les icônes), **puis le lot « Recette de l'enfant et nettoyage des couches »** (fiche 9). « L'étal du pêcheur » est fusionné (PR #49) : ces deux lots partent de `main` qui le contient, et couvrent aussi l'étal (sa tuile, ses niveaux et ses leçons sont des écrans en deux touchers ; l'enfant imprévisible y joue aussi). Ils ne peuvent pas tourner en même temps qu'un autre lot. **État** : « Correctifs : passage de l'échauffement aux voiliers » **fait** (PR #52, fusionnée le 11 octobre 2026 ; 12 phrases nouvelles, à fabriquer avec celles de l'étal) ; « Recette de l'enfant et nettoyage des couches » **fait** (PR #56, le 13 octobre 2026 ; 2 phrases nouvelles et 50 à refaire).

**Ensuite (décision du parent du 11 octobre 2026) : le lot « La boutique du récif »** (fiche 10), **avant** « Recette de l'enfant et nettoyage des couches ». La maquette est arrêtée (`art/boutique/`, PR #51, à fusionner avant de lancer le lot). Le lot remplace le coquillage tiré tous les 25 étoiles par une boutique où l'enfant achète ses créatures. La fiche 9 couvrira donc aussi la boutique. Les voix de l'étal, du lot 8 et de la boutique seront fabriquées d'un coup par le parent, après ce lot (727 phrases ; la limite de la voix passe à 85 Mo). **État : fait** (PR #54 ; 321 phrases nouvelles, environ 2,2 Mo, à fabriquer avec celles de l'étal et du lot 8).

**Puis (décision du parent du 13 octobre 2026) : le lot « Décisions sur les constats de l'agent »** (fiche 11). Ce sont les réponses du parent aux questions laissées par le second passage de l'agent qui joue l'enfant (`docs/IDEES.md`, section 3), dont la reprise d'une séance après un rechargement. La boutique et la recette de l'enfant sont faites et fusionnées (PR #54 et #56). **État : fait** (PR #59, à fusionner ; elle remplace la PR #58 ; 4 phrases nouvelles, à fabriquer avec les 2 nouvelles et les 50 à refaire du lot précédent).

**Puis (essai du parent du 16 octobre 2026, premier essai de l'application installée) : le lot « Correctifs de l'installation et de la veille »** (fiche 12). Le lot « Décisions sur les constats de l'agent » est fait et fusionné (PR #59), et toutes les voix sont fabriquées. **État : fait** (PR #61, le 17 octobre 2026 ; aucune phrase nouvelle ; causes trouvées et choix : `docs/JOURNAL-CONCEPTION.md`).

**Puis (décision du parent du 17 octobre 2026) : le lot « Banc Android et recette en conditions réelles »** (fiche 13), après le lot « Correctifs de l'installation et de la veille » (PR #61). Les défauts du 16 octobre sont passés à travers toutes les recettes, parce que le banc d'essai neutralisait les conditions réelles : sans service worker, sans voix ni son, avec le Chromium d'un ordinateur. Ce lot construit un banc qui reproduit un vrai Android et en fait le banc par défaut de tous les lots. **État : fait** (PR #63, le 19 octobre 2026 ; aucune phrase nouvelle ; décisions du parent du 19 octobre : les téléphones restent tels quels, option A, la mise en page « téléphone » notée comme évolution possible ; le sélecteur de difficulté ne part plus seul quand l'enfant a choisi l'exercice).

**Puis (constat du parent du 31 octobre 2026) : le lot court « Netteté du récif »** (fiche 14) : sur la tablette, les créatures du récif vivant deviennent très pixelisées quelques secondes après l'entrée. **État : fait** (PR #68 ; aucune phrase nouvelle).

**Puis (décision du parent du 2 novembre 2026) : le lot court « Prix de la boutique réglables »** (fiche 15) : dans l'espace parent, les prix de la boutique selon le nombre de séances par semaine (2, 3 ou 4), calibrés par la simulation. **État : fait** (PR #69 ; 8 phrases nouvelles, les nouveaux prix).

**Puis (décisions du parent du 2 novembre 2026) : le lot « Réserves d'étoiles et étoiles arc-en-ciel »** (fiche 17), avec un point d'arrêt « maquette » : montrer à l'enfant ses réserves d'étoiles arc-en-ciel et de diamant, un usage pour les étoiles arc-en-ciel en surplus (faire briller une créature), les réponses du parent aux questions du lot « Prix de la boutique réglables », et la documentation du Python unique de la voix. **État : fait** (maquette validée le 2 novembre 2026, avec des corrections ; 110 phrases nouvelles à fabriquer, 6 qui ne servent plus).

**Puis (constat du 2 novembre 2026, tests de GitHub) : le lot court « Correctif : l'étal resté actif à l'accueil »** (fiche 18) : le travail « enfant » a échoué une fois (graine 1 : « étal actif à l'accueil ») sur une demande de fusion qui ne touchait que la documentation ; une course de vitesse dans l'application. **État : fait** (PR #72 ; aucune phrase nouvelle).

**Puis (demande du parent du 29 octobre 2026) : le lot « Correctifs des relectures »** (fiche 19, écrite après coup : le lot avait été lancé sans fiche ; fusionné après le lot 18) : les points des relectures qui avaient une valeur par défaut (`docs/IDEES.md`, section 3 : R8, R9, l'outil des séquences) et la mesure du temps de démarrage sur le banc, avec une proposition non appliquée ; R7 et la bulle sur les écrans pleins restent à décider. **État : fait** (PR #64 ; aucune phrase nouvelle).

**Puis (décisions du parent du 3 novembre 2026) : le lot « Correctifs de la confrontation 2 »** (fiche 21) : les écarts de la deuxième confrontation (`docs/ECARTS-SPEC-2.md`), tranchés, et la version lisible à l'écran de démarrage ; dans le même bloc que le lot « Problèmes », qui le suit. **État : fait** (branche `claude/clever-lovelace-aqsfk1`, PR #73 ; la recette se fait à la fin du bloc ; plafond et moment des révisions choisis par la simulation demandée par le parent le 3 novembre, `docs/JOURNAL-CONCEPTION.md` ; 57 phrases nouvelles).

**Puis (décisions du parent du 30 octobre 2026) : le lot « Problèmes »** (fiche 20 : les problèmes de la vie courante, une étape fixe « Problème du jour » à chaque séance et un septième exercice). La maquette est validée (`art/problemes/`, PR #66) ; la banque compte 200 énoncés ; le plafond de la voix passe à 95 Mo. D'un seul tenant. Environ 868 phrases à fabriquer, environ 7,6 Mo ; les illustrations des 22 lieux sont générées par le parent, à part. **État : fait** (branche `claude/clever-lovelace-aqsfk1`, PR #73, après le lot « Correctifs de la confrontation 2 » ; 911 phrases à fabriquer, 4 pour les nouveaux prix de la boutique, avec les 57 du lot 21 : 972, environ 8,4 Mo ; l'étape fixe n'est jamais sautée en simulation ; à 2 séances par semaine, les 9 niveaux ne se parcourent pas dans l'année : rien ne change, décision du parent du 4 novembre 2026 ; même jour : les prix « 3 séances » et « 4 séances » baissés, le problème du jour ajouté aux séances de l'étal et des voiliers, sans prendre sur leur notion du jour).

**Puis (constats et décisions du parent du 5 novembre 2026) : le lot court « Correctifs du 5 novembre »** (fiche 22) : la musique hors séance, la boutique pendant une pause, la mascotte qui redit la consigne de l'écran visible, la prononciation de « plus », les trois compteurs sur une ligne, les compteurs et la petite tête de la mascotte dans le récif, l'accueil sans galet de l'album. **État : fait** (PR #75 ; 4 phrases à fabriquer, 2 qui ne servent plus).

**Puis (réponses du parent du 6 novembre 2026 aux questions ouvertes de la PR #75) : le lot court « Suites des correctifs du 5 novembre »** (fiche 23) : la réserve arc-en-ciel montrée à 0, le livre de cartes de l'album et sa sortie par le récif ; la musique d'ambiance et la phrase du diamant à 0 restent. **État : fait** (PR #77 ; aucune phrase nouvelle).

**Puis (constat du parent du 5 novembre 2026, maquette validée le 6 novembre) : le lot « Mise en scène des problèmes »** (fiche 24) : la scène des problèmes agrandie et remplie par les objets de l'histoire, posés en nombre exact, les unités cachées jusqu'à la correction ; l'outil qui recadre les lieux et détoure les objets générés par le parent. **État : fait** (PR #76 ; 3 phrases à fabriquer).

**Puis (décisions du parent du 7 novembre 2026) : le lot « Nouveaux boutons, mascotte du récif et étoiles »** (fiche 25) : les 13 images de boutons générées par le parent (Nano Banana) remplacent les tuiles des exercices, les galets de l'accueil, les boutons du récif, de l'album, de la boutique et la maison ; la mascotte vivante à la place de sa petite tête dans le récif ; la phrase de la réserve arc-en-ciel vide quand toutes les zones sont ouvertes ; les étoiles arc-en-ciel et de diamant qui se distinguent en petit. **État : fait** (PR #79 ; 1 phrase à fabriquer ; la boucle de la mascotte gardée au lieu de la vidéo, mesure à l'appui ; un défaut ancien trouvé par la recette et corrigé : la correction qui parlait encore après « passer l'échauffement »).


**Puis (décisions du parent des 27 et 30 novembre 2026) : le lot « Double toucher qui valide, étoiles après la séance du jour »** (fiche 26) : sur les écrans de choix, deux touchers valent la coche verte, boutique comprise ; l'entraînement libre rapporte des étoiles, de façon dégressive, réglable par le parent. **État : fait** (PR #81 ; 5 phrases à fabriquer).

**Puis (demandes et décisions du parent des 2 et 3 décembre 2026) : le lot « Quitter, bas du cou et réglages de décembre »** (fiche 27) : un bouton « Quitter » à l'accueil ; le bas du cou de la mascotte, un fondu et des bulles (maquette validée : `docs/maquettes/mascotte-cou/`) ; trois crans de difficulté au lieu de quatre ; pas d'échauffement quand l'enfant a choisi l'exercice ; + 19, + 29 et − 9 au niveau 6 du calcul rapide ; « Il est brillant ! », la carte du crabe, les ardoises de l'étal, la plaque des problèmes. **État : à lancer.**

**Puis (décision du parent du 3 décembre 2026) : le lot « Les fractions »** (fiche 28), avec un point d'arrêt « maquette », après le lot 27. **État : à lancer, après le lot 27.**

**À faire par le parent, à part** (pas un lot) : les illustrations des 30 cartes du grand large et des abysses, et celle du crabe, avec les prompts de `docs/maquettes/cartes/PROMPTS.md` ; les 30 anecdotes (grand large avant début février 2027, abysses avant fin avril 2027 : une zone sans contenu ne s'ouvre pas).

**Pourquoi cet ordre.**

- Les correctifs de la confrontation avant les leçons et les sommes : ces lots s'appuient sur les règles du module 2 telles qu'elles seront écrites.

- La mascotte d'abord : le jeu des voiliers se branche sur celle de l'application.
- Les leçons avant les sommes et la multiplication : les leçons nouvelles de ces deux lots arrivent dans le menu refait, suivies de leur exercice. La table de multiplication à consulter rejoint celle d'addition.
- Les sommes avant la multiplication : la multiplication s'introduit comme une addition répétée.

**Pas encore dans la liste** (`docs/IDEES.md`, section 1) :

- la pêche, suites et rangs ;
- les bilans périodiques.

Chacun deviendra un lot de ce tableau quand le parent le décidera.

## Pour la session : la méthode commune

### Avant de commencer

- Lire `CLAUDE.md`, la fiche du lot, les sections de `docs/SPEC.md` qu'elle cite, plus les sections 9 (règles communes) et 14 (recette), puis `docs/ARCHITECTURE.md` et `docs/AVANCEMENT.md`. Les anciennes spécifications (`docs/archives/`) ne servent qu'à retrouver l'origine d'une règle : en cas d'écart, `docs/SPEC.md` fait foi.
- **Prérequis** : sur `origin/main`, les lots qui précèdent dans le tableau sont marqués « fait », ainsi que le lot « Correctifs » (son état est sous le tableau) pour « Les leçons » et les lots suivants. Sinon, s'arrêter et le dire au parent : le lot précédent n'est pas fusionné.
- Partir de `origin/main` à jour. Pousser la branche dès le début. Ouvrir tout de suite une demande de fusion en brouillon, intitulée « Lot : <nom du lot> ». Tenir une rubrique « Reprise du lot … » dans `docs/AVANCEMENT.md`. Pousser les commits après chaque étape, au moins toutes les 30 à 45 minutes. Un commit par étape, message en français.
- S'arrêter proprement si le contexte dépasse environ la moitié : tout pousser, noter où reprendre, et le dire.

### Le point d'arrêt « maquette » (lots qui en ont un)

Avant toute modification de `app/` :

1. Fabriquer la maquette du rendu final dans `art/<lot>/` : une page autonome qu'on ouvre comme `art/voiliers/`, avec la mascotte de l'application.
2. Y joindre :
   - les captures des écrans clés en 1280 × 800 dans `docs/maquettes/<lot>/` ;
   - le texte exact de chaque phrase dite.
3. Pour un lot pédagogique (« Sommes jusqu'à 30 », « Multiplication »), y joindre aussi une note dans `docs/maquettes/<lot>/PROPOSITION.md` :
   - le programme officiel de CE1 sur le sujet, cité avec sa source (texte officiel, pas une reformulation) ;
   - la proposition : niveaux ou familles, règles, ordre, leçons, aides, codes d'erreur ;
   - une simulation de l'année pour chaque profil (`tests/sim-seances.mjs`, étendu au lot) et des séquences lues ;
   - le nombre de phrases nouvelles et leur poids estimé ;
   - les questions ouvertes, chacune avec une valeur par défaut.
4. Mettre le tout en tête de la demande de fusion, avec la mention « en attente de la validation du parent ». S'arrêter.

Ne reprendre qu'après la réponse du parent. Ses décisions vont dans `docs/JOURNAL-CONCEPTION.md`, les règles qui en découlent dans `docs/SPEC.md`.

### Pendant le lot

- Toute règle pédagogique nouvelle est d'abord simulée (`tests/sim-seances.mjs`), et ses séquences sont lues (`tests/recette-fonctionnelle/b-sequences.mjs`). Si elles montrent un défaut, s'arrêter et le décrire au parent.
- Tout ce qui se règle va dans `app/content/`. Chaque règle nouvelle a ses tests unitaires.
- Après chaque étape : lancer les tests, faire les captures, les regarder, et corriger ce qui est laid ou illisible avant de continuer (`CLAUDE.md`, « Méthode de travail »).
- **Voix** : ne fabriquer aucun son (`CLAUDE.md`, « Voix »). Quand les tests échouent sur des phrases sans fichier, continuer le reste : c'est attendu, y compris au départ du lot si les voix des lots précédents ne sont pas encore faites (le parent les fabrique en une fois, `tools/voix/publier.mjs`). Ne jamais modifier le test de la voix, ni `app/assets/voix/`, pour faire passer les tests. À la fin, donner dans la demande de fusion la liste exacte des phrases nouvelles du lot, leur nombre et leur poids estimé. Sur GitHub, ces phrases ne sont que signalées (`VOIX_A_FABRIQUER=tolere`) ; une croix rouge y signale donc un autre échec, à corriger.
- **Sauvegardes** : migrations non destructives seulement. Une sauvegarde faite avec la version en ligne doit se restaurer.

### La recette, faite par la session avant de rendre la main

1. **Technique**
   - Lancer `npm test`. Seul échec admis : les phrases sans fichier, listées.
   - Lancer `node tools/precache.mjs --check`.
   - Lancer tous les parcours, **l'un après l'autre**, sur le banc Android (lot « Banc Android et recette en conditions réelles », fiche 13) : `node tests/e2e/tous.mjs` (bilan dans `tests/e2e/out/tous/bilan.md`). Rien d'autre de lourd ne tourne pendant ce temps. Un échec est relancé une seule fois, sur `main` (`--racine` sur une copie de `main`), pour savoir s'il y existe déjà : il est alors signalé comme tel ; un échec propre à la branche est corrigé. **Aucun échec intermittent n'est accepté sans cause trouvée.**
   - Sur le banc Android (`tests/e2e/appareils.mjs`) : la journée d'usage courte sur la tablette de référence (`node tests/e2e/journee.mjs --court`), l'enfant imprévisible sur le banc (`node tests/e2e/enfant.mjs --android --graines 5`), et le parcours du lot aussi sur le profil `petit-smartphone` pour les écrans qu'il touche (taille réelle des cibles : `tests/e2e/cibles.mjs`). Un parcours nouveau qui prend un raccourci (voix rapide, sans service worker…) le déclare en tête de son fichier, avec sa raison (`tests/unit/banc.test.mjs`).
   - Mesurer le temps d'image avec `tests/e2e/perf.mjs`, avant et après le lot.
2. **Fonctionnelle** (`docs/SPEC.md`, section 14) :
   - lancer la simulation par profil ;
   - lancer `tests/recette-fonctionnelle/b-sequences.mjs --test`, étendu aux exercices nouveaux ;
   - jouer une séance à vitesse réelle (`tests/e2e/recette.mjs --delai 4.5`) ;
   - mesurer les attentes (`tests/e2e/recette-durees.mjs`, avec et sans `--passer`).
3. **Parcours du lot** : un parcours nouveau, `tests/e2e/<lot>.mjs`, qui passe par chaque situation nouvelle et en fait les captures en 1280 × 800 et 1920 × 1200.
4. **Relecture indépendante**
   - Lancer un agent relecteur qui n'a pas vu le travail. Lui donner seulement :
     - la section « Les deux personnes à incarner » de `docs/archives/PROMPT-RECETTE-LOT3.md` ;
     - les captures et les séquences du lot ;
     - après son premier jugement, les sections de `docs/SPEC.md` citées par la fiche.
   - Il juge ce que l'enfant voit et entend, puis ce que le parent comprend. Il rend des constats numérotés, avec leur gravité : bloquant, gênant ou cosmétique.
   - Corriger les constats bloquants et gênants, ou expliquer pourquoi ils restent, puis relancer les parcours concernés.
   - Le rapport va dans `tests/recette-fonctionnelle/out-<lot>/RELECTURE.md`.
5. **Demande de fusion**
   - La compléter avec :
     - ce qui change pour l'enfant et pour le parent ;
     - le tableau de recette, avec les mesures ;
     - les constats de la relecture et leur traitement ;
     - les phrases à fabriquer (liste exacte, nombre, poids) ;
     - ce qui reste à vérifier sur la tablette ;
     - les questions restées ouvertes.
   - Dans ce tableau, passer le lot à « fait ».
   - Mettre à jour `docs/SPEC.md` (retirer « à construire » de ce qui est fait), `docs/ARCHITECTURE.md`, `docs/GUIDE-PARENT.md` et, si besoin, `CLAUDE.md`.
   - Déplacer la rubrique « Reprise » de `docs/AVANCEMENT.md` dans l'archive.
   - Sortir la demande de fusion du mode brouillon, puis s'arrêter en disant au parent ce qu'il lui reste à faire.

**Ce que la recette ne remplace pas**, et qui reste au parent :

- la fabrication et l'écoute des voix ;
- l'essai sur la tablette : fluidité, toucher, mémoire ;
- la réaction de l'enfant.

## Les fiches

### 1. Lot « Mascotte »

**But** : la mascotte (le capitaine, en vidéo) remplace la pieuvre partout, à sa place sur chaque écran. Elle a la bulle le temps de parler, une flèche à la place du tentacule, pas de nom, et une phrase de bienvenue à l'accueil. Spécification : `docs/SPEC.md`, section 11, « La mascotte », et les mentions « à construire » des sections 2, 3, 8 et 12 qui la concernent. Le jeu des voiliers est le lot suivant : ne pas y toucher.

**Déjà fait et validé**, à reprendre sans le réinventer (`art/mascotte/`) :

- `index.html`, la maquette du comportement ;
- `mascotte-moteur.js`, le moteur ;
- `v/`, les 17 clips ;
- `README.md`, les mesures et les règles.

Le moteur entre tel quel dans `app/js/engine/` : même table de clips, mêmes règles, mêmes délais. Il imite l'interface de la pieuvre (`play`, `hold`, `release`) pour que les exercices ne changent pas. Seuls ses raccords sont nouveaux : voix, toucher, pause, bulle, mode accéléré des tests. Les clips vont dans `app/assets/mascotte/` en WebM (le Chromium des tests ne lit pas le H.264).

**Points d'attention**

- **Placement** : là où était la pieuvre, écran par écran.
  - Faire les captures avant et après de chaque écran et de chaque type d'exercice (`tests/e2e/lagon.mjs` les produit toutes), et les regarder.
  - La bulle ne couvre jamais ce que l'enfant touche pour répondre.
  - Ce que la mascotte cacherait pendant un exemple, une correction ou une leçon est déplacé, pas elle.
- **La pieuvre disparaît entièrement** :
  - `engine/octopus.js`, ses planches (pieuvre, pieuvre-gestes) et leur fabrication dans l'atelier ;
  - le choix du nom au premier lancement, et le réglage de l'espace parent ;
  - `{mascotte}` et la liste des noms dans le contenu ;
  - la liste du service worker ;
  - les parcours qui la visent.

  Le nom déjà enregistré reste dans la base, sans être montré.
- **La flèche** est dessinée dans l'atelier, en style A, et contrôlée sur agrandissement.
- **Voix** : salutations de l'accueil sans nom, avec « bienvenue » ; phrase de relance ; suppression des phrases du nom.
- **Fluidité** : la mascotte ajoute un contexte WebGL. Mesurer le temps d'image sur les écrans les plus chargés. L'allègement automatique doit continuer de fonctionner.
- **Recette en plus de la méthode commune** :
  - une séance simulée où l'on relève le journal des raccords de la mascotte (combien de fondus forcés) ;
  - une capture de chaque réaction : salut, joie, grande joie, déception, encouragement, relance, flèche.

**Documents** : remplacer, dans `docs/ARCHITECTURE.md`, « La pieuvre : des pièces et une frise » par la mascotte. Mettre à jour `docs/GUIDE-PARENT.md`, et `CLAUDE.md` (« Personnages », « Animation »).

### 2. Lot « Les voiliers »

**But** : le jeu de la maquette `art/voiliers/` devient le module 4 de l'application. Spécification : `docs/SPEC.md`, section 7 bis, et les mentions « à construire » des sections 3, 11, 12 et 13 qui le concernent. Lire aussi `art/voiliers/README.md` et `art/mascotte/README.md`.

**Méthode d'intégration**, celle du récif vivant (section 10, « Fabrication ») :

- un outil de l'atelier, `art/tools/export-voiliers.mjs`, extrait les images de la maquette dans `app/assets/voiliers/` et fabrique le module à partir du script de la maquette ;
- seuls les raccords avec l'application sont retouchés : séance, voix, mascotte, toucher, pause, enregistrement, frise, placement. Chaque retouche est contrôlée par l'export ;
- la maquette n'est jamais modifiée ;
- les branchements de la mascotte, déjà dans la maquette, sont gardés, sur la mascotte de l'application.

**Points d'attention**

- **Placement de la mascotte** (décision du parent du 6 octobre 2026, pour faire comme sur les autres écrans) :
  - la mascotte est en haut à gauche, sous la maison, et non en haut à droite comme dans la maquette ; sa bulle s'ouvre à sa droite ;
  - « réécouter », « passer » et « je ne sais pas » sont à leur place habituelle dans l'application ;
  - pour que la bulle ne cache jamais la voile et son nombre, le point d'attente du bateau (`WAIT`, au centre gauche dans la maquette) passe à droite du centre ; l'export le règle, et la pointe de la bulle est retournée ;
  - vérifier sur captures : arrivée du bateau, poussée du vent, poursuite des pirates, recul de la caméra au niveau 9 ;
  - si ce déplacement abîme le jeu, garder la mascotte à droite comme dans la maquette, mettre les deux captures dans la demande de fusion et le dire.
- **Les règles de l'application appliquées au jeu** : niveaux et adaptation, mer selon le cran, erreurs et corrections, « je ne sais pas », « passer », « réécouter », pause, durée de la partie, étoiles, exemple guidé. Les simuler d'abord.
- **Voix**
  - Rédiger les phrases comme la section 7 bis les donne, avec peu de gabarits à nombre. L'inventaire (`tools/voix/inventaire.mjs`) reçoit le domaine de chaque gabarit.
  - Les nombres en lettres de la bulle suivent l'écriture de l'application (traits d'union, `engine/phrases.js`), pas celle de la maquette.
- **Fluidité** : mesurer le coût de la mer en WebGL et de la mascotte réunies, et alléger avec les trois qualités de mer de la maquette.
- **Enregistrement et espace parent** : réponses, codes V1 à V4 et NSP, progression, point de départ, légende des 9 niveaux.
- **Recette en plus de la méthode commune** :
  - des parties à chaque cran ;
  - une capture de chaque situation : calme, vent, pirates, double encadrement, erreur, « je ne sais pas », exemple guidé, pause et reprise.

### 2 bis. Lot « Correctifs » (entre « Les voiliers » et « Les leçons »)

**But** : appliquer les décisions du parent du 6 octobre 2026 sur le rapport de confrontation (`docs/ECARTS-SPEC.md`, demande de fusion #37). Le parent a accepté toutes les propositions de la conception (liste ci-dessous). Les numéros sont ceux du rapport.

**Prérequis** : « Les voiliers » est marqué « fait » sur `main`, et `docs/ECARTS-SPEC.md` y est. **À la fin**, passer son état (sous le tableau) à « fait », au lieu d'une ligne du tableau.

**Pas de maquette** : rien de nouveau à l'écran, sauf la forme à trou du niveau 9 du calcul rapide, qui suit celle des niveaux 4 à 8.

**Dans le code** (chaque correctif avec son test unitaire, simulé d'abord quand il touche une règle pédagogique) :

- **10.1 et 12.3** : retirer de l'espace parent la ligne « cadeaux de la surprise dans le récif ».
- **4.2** : à la ligne, une réponse au cran « plus facile » ne compte jamais pour la montée ni pour la voie rapide, même quand le niveau joué est le conseillé (décision du 27 septembre).
- **6.2** : au plus une famille d'additions ouverte par jour, toutes voies confondues (notion du jour, échauffement, stagnation). Seuls le choix du parent et le point de départ y échappent. À simuler avant de coder : la montée des familles chez les 5 profils ne doit pas ralentir au-delà d'une séance.
- **7.3** : niveau 9 du calcul rapide, forme à trou au cran « très dur » (`trou: true`), avec ses phrases (« {a} moins combien ? Ça fait {n}. ») dans l'inventaire. Ne pas fabriquer leur voix : le parent les fabrique avec celles des autres lots.
- **5.4** : la tolérance d'« estimer » se resserre d'après les estimations justes du **niveau joué**, conseillé ou non.
- **6.9** : difficulté persistante aux maisons de 8 et de 9, relancer L6 ; aux presque-doubles, relancer L4 (les doubles). Toujours au plus une fois par séance.
- **7.6** : au mur, l'erreur non reconnue dit « Hmm, regardons ensemble. » (phrase de la ligne, qui a déjà sa voix), et non « Regardons le chemin ensemble. ».

**Dans `docs/SPEC.md`** :

- les 23 écarts « Spéc. datée » : réécrire la règle comme le code l'applique, selon la proposition du rapport (2.2, 3.1, 4.1, 5.1, 5.2, 5.3, 6.1, 6.3, 6.4, 6.6, 6.7, 6.8, 7.1, 7.2, 7.4, 7.5, 8.1, 9.1, 10.2, 10.3, 10.4, 12.1, 12.2) ;
- les 7 correctifs ci-dessus, comme règles ;
- les questions tranchées, code gardé et règle écrite :
  - 2.1 : le défi à partir de la 6e séance (5 déjà terminées) ;
  - 2.3 : l'échauffement déjà fait vaut pour toute séance du même jour ; un échauffement interrompu est refait ;
  - 2.4 et 11.2 : musique très basse pendant une visite du récif ou de l'album depuis la pause, coupée hors séance (les deux sections mises d'accord) ;
  - 2.5 : séances plus courtes acceptées avec « choisir » aux niveaux étroits ; noter dans `docs/IDEES.md` (à observer) de les mesurer à l'usage ;
  - 3.2 : l'étoile d'un niveau de la ligne veut dire « dépassé » ;
  - 3.3 : laissé tel quel ;
  - 6.5 : les formes à trou du mélange suivent l'ouverture de celles des familles de chaque fait ;
  - 9.2 : la redescente n'existe qu'à la ligne ; aux additions et au calcul, on ne perd jamais rien (la révision espacée suffit) ;
  - 9.3 : la difficulté persistante ne compte que sur le niveau conseillé (ligne) ou un niveau pas encore acquis (calcul) ;
  - 9.4 : une erreur corrigée rapporte 2 étoiles en tout (1 pour la bonne réponse, 1 pour l'erreur corrigée), multipliées par le cran ;
  - 11.1 : la mascotte est déçue à la première erreur après une réussite, puis encourage aux erreurs suivantes ;
- les 24 comportements de la dernière partie du rapport, chacun dans sa section.

**Ensuite** : en tête de `docs/ECARTS-SPEC.md`, une ligne « Tranché par le parent le 6 octobre 2026, appliqué par le lot « Correctifs » (demande de fusion #…) ». La question 2 de la demande de fusion #34 (l'encouragement) est réglée par 11.1.

**Recette** : la méthode commune. Pas de relecture indépendante des écrans (rien ne change à l'écran, sauf la forme à trou du niveau 9, à capturer) ; à la place, une relecture indépendante de la spécification modifiée, confrontée de nouveau au code sur les seules sections touchées.

### 3. Lot « Les leçons » (avec la table d'addition)

**But** : `docs/SPEC.md`, section 3, « Les leçons », et section 8 (correction de la leçon L10).

- la bulle « les leçons » à l'accueil ;
- le menu des leçons refait : tuiles numérotées, rangées par exercice, chacune avec une vignette du moment clé de la leçon ;
- la leçon suivie de son exercice (« À toi ! ») ;
- la table d'addition à consulter ;
- dans L10, un filet qui montre 10 poissons.

**Maquette à valider** :

- le menu des leçons, avec ses vignettes ;
- l'écran de fin de leçon (« À toi ! » et la maison) ;
- la table d'addition : une grille où toucher une case dit et montre le calcul ;
- la leçon L10 corrigée.

Taille de la table proposée par défaut : de 0 + 0 à 10 + 10, à confirmer au point d'arrêt.

**Les tables dans le menu des leçons** (décision du parent du 6 octobre 2026) : la table d'addition et la table de multiplication y figurent toutes deux. Ce lot fait la table d'addition et prévoit, dans le menu, la place de la table de multiplication, que le lot « Multiplication » remplira.

**Voix** : une phrase par case de la table (« 7 plus 5, 12 »), « À toi ! », et les noms du menu s'ils changent.

**Recette en plus de la méthode commune** :

- les enchaînements : leçon regardée, puis « À toi ! », puis l'exercice ; leçon passée, puis « À toi ! » ;
- « À toi ! » en séance du jour et en entraînement libre ;
- la pause pendant la leçon et pendant l'exercice qui suit ;
- la table touchée vite et deux fois de suite.

### 4 et 5. Le bloc « Sommes jusqu'à 30 » puis « Multiplication », sans interruption

**Décision du parent du 7 octobre 2026** : les deux lots sont réalisés **d'un seul tenant, par une seule session, sans aucun arrêt pour une validation**. Le parent ne pourra pas répondre pendant le travail. Pour ce bloc, cette décision remplace :

- le point d'arrêt « maquette » de la méthode commune ;
- l'arrêt quand une règle simulée montre un défaut ;
- la règle de `CLAUDE.md` « en cas de doute sur un choix pédagogique, demander plutôt que d'inventer » ;
- l'arrêt à la moitié du contexte : continuer, en tenant la rubrique « Reprise » de `docs/AVANCEMENT.md` à jour après chaque étape, pour qu'une nouvelle session puisse reprendre si celle-ci est coupée.

**À la place des arrêts, décider, et tout consigner.**

1. **La proposition est faite, puis appliquée sans attendre.**
   - Tout ce que la méthode commune demande pour un point d'arrêt est fait de la même façon : maquette dans `art/<lot>/`, captures dans `docs/maquettes/<lot>/`, note `PROPOSITION.md` avec le programme officiel cité, simulation de l'année par profil, séquences lues, nombre de phrases.
   - Ensuite seulement, elle est appliquée.
2. **Chaque choix pédagogique non tranché par le parent est pris par la session.** La session décide selon :
   - le programme officiel de CE1 (texte officiel, cité), en premier ;
   - les propositions par défaut ci-dessous ;
   - ce que montrent la simulation et les séquences.

   Chaque choix est inscrit dans `docs/JOURNAL-CONCEPTION.md` avec sa raison et marqué « choix de la session, à revoir par le parent ».
3. **Un défaut montré par la simulation est corrigé**, avec la meilleure solution trouvée, puis simulé de nouveau. Il est décrit dans le journal.
4. **Ce qui demanderait un dessin, un personnage ou un réglage que le parent n'a pas vu** reste sobre et réutilise ce qui existe : décor, personnages, appuis visuels déjà validés. Pas de personnage nouveau.

**Déroulé**

0. **D'abord, finir la recette du lot « Les leçons »**, écourtée à la demande du parent le 7 octobre 2026 : le lot a été fusionné (#40) avec ses tests unitaires et son parcours `lecons-menu`, mais sans la recette complète.
   - Faire ce qui reste, d'après sa rubrique « Reprise » dans `docs/AVANCEMENT.md` : tous les parcours, la fluidité avant et après, la simulation, `b-sequences`, la séance réelle, les durées, et la relecture indépendante de ses écrans.
   - Corriger ce qui en sort, comme un défaut de la branche, même si l'échec existe aussi sur `main`, puisque c'est ce lot qui l'a introduit. La comparaison se fait avec le `main` d'avant la #40.
   - Archiver ensuite sa rubrique « Reprise ».
   - Dans la demande de fusion du bloc, une section « Recette du lot Les leçons » donne les mesures et les corrections.
1. « Sommes jusqu'à 30 » : proposition, maquette, code, recette complète de la méthode commune, documents.
2. « Multiplication » : la même chose, sur la même branche, à la suite.
3. **Une seule demande de fusion**, intitulée « Lot : Sommes jusqu'à 30 et Multiplication ».
   - Les deux lots passent à « fait » dans le tableau.
   - En tête de la demande de fusion, une section « **Choix faits sans le parent** » : la liste courte de chaque décision pédagogique prise, avec sa raison et le lien vers la note, pour qu'il les relise après coup.
   - Puis, comme toujours, les phrases à fabriquer : liste, nombre, poids. Le poids total de la voix doit rester sous 80 Mo : sinon, réduire les phrases (gabarits plus économes) plutôt que dépasser.
4. Si la session est coupée malgré tout, le parent relance : « Lis CLAUDE.md puis docs/LOTS.md, et reprends le bloc « Sommes jusqu'à 30 » puis « Multiplication » là où il s'est arrêté (docs/AVANCEMENT.md, rubrique « Reprise »). »

**Prérequis** : « Les leçons » et « Correctifs » sont marqués « fait » sur `main` (même si la recette des leçons n'est pas finie : c'est l'étape 0).

### 4. Lot « Sommes jusqu'à 30 »

**But** : la suite du module 2 (`docs/SPEC.md`, section 13, « Sommes jusqu'à 30 » ; question ouverte dans `docs/IDEES.md`, section 3). **Jusqu'à 30** : décision du parent du 30 septembre, confirmée le 6 octobre 2026.

**Prérequis supplémentaire** : le lot « Correctifs » est fait (son état, sous le tableau, dit « fait » sur `main`). Sinon, s'arrêter et le dire.

**Proposition par défaut**, à vérifier contre le programme officiel puis à appliquer sans arrêt (bloc ci-dessus) :

- **les faits jusqu'à 9 + 9 = 18 sont à mémoriser** : nouvelles familles du module 2, avec révision espacée et formes à trou. On y trouve les doubles jusqu'à 10 + 10, les presque-doubles, et le passage de la dizaine par 10 (8 + 5 = 8 + 2 + 3) ;
- **les sommes de 19 à 30 se calculent par procédure** : calcul réfléchi, à rapprocher du niveau 7 du calcul rapide pour ne pas faire double emploi ;
- les leçons nouvelles de ces familles, suivies de leur exercice (lot « Les leçons ») ;
- l'effet sur l'échauffement et sur le défi record.

**Maquette** (faite et appliquée sans arrêt, bloc ci-dessus) : les aides visuelles nouvelles (passage de la dizaine, presque-doubles), les leçons nouvelles, et la note de proposition (méthode commune).

### 5. Lot « Multiplication » (et les tables)

**But** : la multiplication du programme de CE1 (`docs/IDEES.md`, section 1, phase 2) :

- le sens : addition répétée, rangées, groupes égaux ;
- le signe × et la commutativité ;
- les tables qu'attend le programme officiel de CE1, à établir sur le texte officiel, cité ;
- la table de multiplication à consulter dans le menu des leçons, à la place que le lot « Les leçons » lui a prévue (décision du parent du 6 octobre 2026) ;
- les liens avec doubles et moitiés.

**Maquette** (faite et appliquée sans arrêt, bloc ci-dessus) :

- l'exercice : la scène, les gestes, l'image des rangées ;
- les leçons ;
- la table à consulter ;
- la note de proposition (méthode commune), avec la place dans la séance et dans la rotation de « jouer ».

Pas de personnage nouveau : la scène réutilise le décor et les personnages existants (bloc ci-dessus).

### 6. Lot « Correctifs de la tablette »

**Origine** : le premier essai du parent sur la tablette, le 8 octobre 2026, après la publication des cinq lots. Les captures sont dans `docs/maquettes/correctifs-tablette/`.

**Comme le bloc 4 et 5 : d'un seul tenant, sans arrêt pour une validation.** La session décide elle-même. Chaque choix va dans `docs/JOURNAL-CONCEPTION.md`, marqué « choix de la session, à revoir par le parent », et dans une section « Choix faits sans le parent », en tête de la demande de fusion. Pour ce lot, cela remplace la règle « demander plutôt que d'inventer » de `CLAUDE.md`.

**Prérequis** : les lots « Sommes jusqu'à 30 » et « Multiplication » sont marqués « fait » sur `main`.

**Ce qui est demandé** (décisions du parent du 8 octobre 2026, à reporter dans `docs/SPEC.md`) :

1. **Le lancement de l'application**
   - **Écran de démarrage** : au lieu de l'écran bleu, un écran avec le logo « Maths CE1 » (dessiné dans l'atelier, style A) et, dessous, de petites lignes d'information : 2026, js2c, la version. Pas de prénom d'enfant (le dépôt est public).
   - **Une barre de chargement** qui avance réellement, selon ce qui est chargé : planches, vidéos de la mascotte, index de la voix.
   - **Un toucher sur l'écran le fait disparaître**, quand le chargement est fini. Ce toucher sert aussi de « premier toucher » qui autorise la voix.
   - **À l'arrivée sur l'accueil, la mascotte souhaite la bienvenue**, une fois par lancement : salut et phrase courte, quelques variantes. C'est distinct de la bienvenue qui suit « jouer », qui reste.
2. **Choisir en deux touchers** : ceci remplace la décision du 28 septembre (« validation simple en un toucher ») pour les écrans de choix :
   - l'écran « choisir », au niveau des exercices puis des niveaux ;
   - le menu des leçons, tables comprises ;
   - les écrans de choix de l'entraînement libre.

   Le fonctionnement :
   - **Premier toucher** sur une tuile : elle est **sélectionnée**, avec une bordure bien visible et distincte du halo du niveau conseillé.
   - La mascotte dit son nom et une courte description. La description est celle de la légende du parent (`legendes.json`), adaptée si besoin pour être dite à une enfant.
   - Le même texte s'écrit dans une **bulle de BD qui part d'un coin de la tuile**. La bulle est placée selon la position de la tuile, de façon à rester dans l'écran et à ne cacher ni la tuile ni ses voisines immédiates si possible.
   - **Second toucher sur la même tuile : elle se lance.** Un toucher sur une autre tuile la sélectionne à la place. Un toucher hors des tuiles désélectionne.
   - L'appui long continue de ne rien lancer.
   - Le petit livre de la légende reste, pour le parent.
3. **Les voiliers rament sur la tablette : hors de ce lot** (décision du parent du 8 octobre 2026). Ne rien changer au rendu ni à la fluidité du jeu des voiliers. Les mesures faites sur la tablette et les remèdes envisagés sont gardés dans `docs/IDEES.md`, pour un lot ultérieur.
4. **L'ardoise vide derrière la bulle** (capture 01, calcul rapide en entraînement) : l'ardoise de l'opération apparaît vide, en arrière-plan, pendant que la bulle parle. Reproduire, trouver la cause et corriger dans tous les exercices et dans l'entraînement libre :
   - jamais d'ardoise vide visible ;
   - la bulle évite l'ardoise quand elle peut (règle du lot « Mascotte »).
5. **« +10 » dit par l'ancienne voix** (capture 02, ponts du chemin au calcul rapide). Une phrase dite sans fichier passe par la synthèse du navigateur, une autre voix.
   - Trouver toutes ces phrases, dans tout le jeu : les pas des ponts, et toute phrase composée à la volée qui échappe à l'inventaire (`tools/voix/inventaire.mjs`).
   - Les ajouter à l'inventaire, ou les dire avec des phrases qui existent déjà.
   - Ajouter un contrôle durable : chaque parcours `tests/e2e` relève les phrases dites sans fichier (`voice.misses`). Le parcours échoue s'il y en a une, sauf phrase volontairement absente comme un nom tapé.
6. **Le clavier de l'ordinateur** : dans tout exercice où l'on tape un nombre au pavé, les touches du clavier font la même chose :
   - les chiffres, pavé numérique compris ;
   - « Retour arrière » efface ;
   - « Entrée » vaut la coche.

   Rien ne change sur la tablette.
7. **Plus de bouton « réécouter » en haut à droite** : on **touche la mascotte** pour la faire répéter.
   - Mêmes effets qu'avant : redit la consigne, compteur d'écoutes, refait la bulle.
   - La zone à toucher couvre toute la tête et fait au moins 64 px.
   - Un petit signe discret indique la première fois que la mascotte se touche : par exemple la relance de 25 s, « Touche-moi pour réécouter la consigne. », qui remplace « Tu peux réécouter la consigne. ».
   - Là où la mascotte n'est pas affichée, comme le récif, rien ne change.
   - Mettre à jour `CLAUDE.md` (« bouton réécouter toujours visible ») et `docs/SPEC.md`.
8. **Les fins de ligne sous Windows** : ajouter un `.gitattributes` (`* text=auto eol=lf`, binaires marqués comme tels). La liste du mode hors ligne fabriquée sur l'ordinateur du parent doit être identique à celle de GitHub : plus d'avertissement « sw-files.json n'était pas à jour ».

**Voix** : les phrases nouvelles sont listées dans la demande de fusion, avec leur nombre et leur poids :
- les bienvenues ;
- les descriptions des tuiles ;
- « Touche-moi… » ;
- les phrases trouvées au point 5.

Le parent les fabrique ensuite avec `node tools\voix\publier.mjs`. Rester sous 80 Mo.

**Recette** : la méthode commune. En plus :
- un parcours du choix en deux touchers sur chaque écran de choix, avec les bulles capturées dans les quatre coins de l'écran ;
- l'écran de démarrage capturé ;
- le clavier essayé dans chaque exercice à pavé ;
- le contrôle des phrases sans fichier sur tous les parcours.

### 7. Lot « L'étal du pêcheur » (la monnaie)

**But** : la maquette `art/etal/` (décor, pêche du jour, orage, portefeuille, soucoupe ; validée par le parent le 10 octobre 2026) devient le **module 6** de l'application : un exercice de monnaie à l'étal du pêcheur, avec ses niveaux, ses crans, ses corrections, ses leçons, son enregistrement et son espace parent. Avancé à la demande du parent (8 octobre 2026) : la monnaie est une notion de la vie courante qu'il veut faire acquérir. Concept et décisions : `docs/IDEES.md`, section 2, « L'étal du pêcheur » ; ce qui en reste dans `docs/SPEC.md`, section 13, « L'heure et la monnaie », est remplacé par une section **7 quater** (le module 6). Lire `art/etal/README.md`, `art/etal/PHRASES.md`, `art/mascotte/README.md`, et la fiche du lot « Les voiliers » (même méthode d'intégration).

**Comme le bloc 4 et 5 : d'un seul tenant, sans arrêt pour une validation** (la maquette visuelle est validée ; les règles ci-dessous sont celles du parent ou proposées par la conception). Si une règle pose problème en simulation, la session tranche elle-même ; chaque choix va dans `docs/JOURNAL-CONCEPTION.md`, marqué « choix de la session, à revoir par le parent », et dans une section « Choix faits sans le parent » en tête de la demande de fusion.

**Prérequis** : la demande de fusion de la maquette (#47) et le lot « Correctifs de la tablette » sont fusionnés sur `main`.

**Méthode d'intégration** (celle des voiliers et du récif vivant) :

- un outil de l'atelier, `art/tools/export-etal.mjs`, reprend les images de `art/etal/img/` dans `app/assets/etal/` et fabrique le module de la scène à partir du script de la maquette ; la maquette n'est jamais modifiée ; les retouches (raccords avec l'application) sont faites et contrôlées par l'export ;
- **gardé tel quel** : le décor et ses animations (ciel, mer en trois bandes, oiseaux, bateaux et leurs versions réduites, phare, pluie, lampe, lumière cuite dans l'étal), la pêche du jour et ses ardoises de prix écrites par le code, le portefeuille (vidéo d'ouverture, portefeuille ouvert en deux calques, argent rangé entre les deux, sortie et rangement en un toucher, fermeture d'un toucher à côté), la soucoupe, le glisser et le toucher de l'argent ;
- **retiré** : les boutons de la maquette, le panneau de réglages et le compteur. Les valeurs des réglages deviennent des constantes de `app/content/etal.json` : celles que le parent donne dans son prompt (« Copier les réglages » de la maquette), sinon les valeurs de départ de la maquette ;
- **la mascotte** : celle de l'application, à sa place (la fenêtre de la cabane tombe sur sa place, `art/etal/README.md`), abaissée et rognée au rebord de la fenêtre comme dans la maquette ; sa bulle, sa flèche, ses réactions comme partout ; le voile de l'orage sur elle ;
- **les boutons de l'application** (maison, pause, « passer », « je ne sais pas », la coche) à leur place habituelle, sauf s'ils tombent sur le portefeuille, la soucoupe ou les produits : alors les placer sur le comptoir ou le décor, captures à l'appui, et le dire. La coche de validation (« J'ai payé ») est grande et près de la soucoupe.
- **Fluidité** : 60 images/s mesurées par le parent sur la tablette avec la maquette (beau et mauvais temps). Mesurer avec `tests/e2e/perf.mjs` avant et après ; garder l'allègement automatique de la pluie ; si l'intégration coûte plus que la maquette, le dire.

**Le déroulement d'une question** (« acheter ») :

1. Un produit de l'étal s'allume (léger soulèvement, halo, son ardoise de prix aussi). Le pêcheur : « Achète les sardines. » puis « Elles coûtent 3 euros. » (deux phrases enchaînées, voir « Voix »). Le prix est écrit sur l'ardoise : la voix le redit, l'ardoise le montre.
2. L'enfant ouvre le portefeuille, sort l'argent, dépose billets et pièces dans la soucoupe (toucher ou glisser) ; elle peut en reprendre (toucher dans la soucoupe).
3. Elle touche la coche. Le pêcheur compte ce qu'il y a dans la soucoupe, à voix haute, objet par objet, du plus gros au plus petit (« 2… 3 euros »), avec un halo sur l'objet compté (en « plus facile », ce compte est montré et dit à chaque objet posé).
4. Juste : il prend l'argent (qui glisse vers sa fenêtre), emballe le produit (le produit glisse hors de l'étal, un nouveau prend sa place à la question suivante), réaction de la mascotte. S'il doit rendre la monnaie (niveaux de rendu), il pose la monnaie dans la soucoupe en comptant à partir du prix (« 13… 14, 15… 20 ») : l'argent rendu revient ensuite dans le portefeuille de l'enfant.
5. Faux : correction (voir plus bas), puis la question revient plus loin, comme partout (section 9).

**Les niveaux** (dans `app/content/module6.json` ; les prix et le contenu du portefeuille sont tirés par le code à chaque question, jamais écrits dans les images) :

| Niveau | Contenu | Portefeuille | Prix | Exemple |
| --- | --- | --- | --- | --- |
| 1 | Pièces et billets : poser la pièce ou le billet demandé | 1 € à 50 €, un de chaque | — | « Pose un billet de 10 euros. » |
| 2 | Payer juste avec des pièces | pièces de 1 € et 2 € | 2 à 10 € | 7 € = 2 + 2 + 2 + 1 |
| 3 | Payer juste avec billets et pièces | billets de 5 et 10 €, pièces de 1 et 2 € | 6 à 20 € | 17 € = 10 + 5 + 2 |
| 4 | Payer juste jusqu'à 50 € | billets de 5 à 50 €, pièces de 1 et 2 € | 11 à 50 € | 34 € = 20 + 10 + 2 + 2 |
| 5 | Payer juste avec un portefeuille restreint : le compte juste existe, mais il faut le trouver | tiré pour qu'il n'y ait qu'une ou deux façons (par exemple sans pièce de 1 €) | 3 à 30 € | 7 € sans pièce de 1 € : 5 + 2 |
| 6 | Le compte juste est impossible : payer sans pièce de trop ; le pêcheur rend la monnaie et compte | tiré pour que le compte juste soit impossible | 3 à 20 € | 13 € avec un billet de 20 € et des pièces de 2 € : donner 20 € |
| 7 | Rendre la monnaie : le paiement est montré (le billet est déjà dans la soucoupe) ; « Combien je te rends ? » au pavé | — | 1 à 19 €, billet de 5, 10 ou 20 € | 13 € payés avec 20 € → 7 |
| 8 | Deux produits : « Achète les sardines et le maquereau. » ; payer juste le total | billets de 5 à 20 €, pièces | total 5 à 30 € | 3 + 4 = 7 € |
| 9 | Les centimes : prix ronds ou en 50 c, écriture à virgule sur l'ardoise | ajoute les pièces de 50 c | 1,50 à 10 € | 3,50 € = 2 + 1 + 50 c |
| 10 | Les centimes : prix en 10 c, 20 c, 50 c | ajoute les pièces de 10 et 20 c | 0,30 à 10 € | 2,70 € = 2 + 50 c + 20 c |

- **Ordre et montée** : règles communes (section 9). Le niveau 1 est court (une poignée de questions, voie rapide). Les centimes (9 et 10) sont attendus par le programme au plus tard en période 2 ; ils restent accessibles par « choisir » dès le départ.
- **Le contenu du portefeuille** est tiré à chaque question selon le niveau ; ce qui a été dépensé ne manque pas à la question suivante (le portefeuille est regarni à chaque question). Contrôle automatique : au niveau 5, le compte juste existe toujours ; au niveau 6, il n'existe jamais, et un paiement sans pièce de trop existe toujours.
- **La règle de validation** : quand le compte juste est possible (niveaux 2 à 5, 8 à 10), il est exigé. Quand il est impossible (niveau 6), le paiement est juste s'il suffit et si on ne peut retirer aucun objet sans qu'il ne suffise plus (« aucune pièce de trop »).
- **La réponse qui varie** (section 9) : prix, produits et contenus tirés sans remise ; contrôlé par `b-sequences.mjs`, étendu au module 6 (la « réponse » est le prix).

**Les crans** (section 4 ; avec « jouer » comme avec « choisir », le cran ne change pas le niveau, comme aux voiliers) :

- **plus facile** : le total de la soucoupe est affiché et dit à chaque objet posé ; la valeur s'écrit sur chaque pièce et billet sortis ; au niveau 7, la ligne de l'aide est montrée d'emblée ;
- **conseillé** : le total est montré au moment du compte (après la coche) ;
- **plus dur** : pas de total ; prix dans le haut de la fourchette du niveau ;
- **très dur** : pas de total, prix en haut de fourchette, et un portefeuille plus garni de petites pièces (le chemin le plus long n'est pas le bon).

**Erreurs, corrections, aides** :

- **M1 « pas assez »** : le pêcheur compte, puis « Il manque 2 euros. » ; l'argent reste dans la soucoupe, l'enfant peut compléter **une fois** (deuxième essai, comme aux voiliers), sinon correction ;
- **M2 « trop » quand le compte juste existe** : « Tu peux faire le compte juste. » ; il rend ce qui est en trop, deuxième essai ;
- **M3 « une pièce de trop »** (niveau 6) : il rend la pièce inutile (« Celle-là, garde-la ! ») ;
- **M4 « le nombre au lieu de la valeur »** : la soucoupe contient autant d'objets que le prix en euros (heuristique) : correction qui compte les valeurs ;
- **M5 « rend le prix au lieu de la différence »** et **M6 « erreur de rendu »** (niveau 7) ;
- **M7 « mauvaise pièce ou mauvais billet »** (niveau 1) ;
- **NSP** comme partout.
- **La correction** montre une bonne façon de payer : l'argent de l'enfant revient au portefeuille, puis les objets d'une solution glissent un par un dans la soucoupe pendant que le pêcheur compte. Au niveau 7 : le saut sur une ligne graduée, du prix à la somme donnée (les primitives de la ligne de l'application), « 13… 20, ça fait 7 ».
- **L'aide (coquillage)** : le total affiché et dit à chaque objet posé, plus la valeur sur chaque objet ; au niveau 7, la ligne.

**Les leçons** (section 8 ; menu des leçons : une rangée « monnaie ») :

- **L15 « Pièces et billets »** : une pièce de 2 € vaut deux pièces de 1 € ; un billet de 5 € vaut cinq pièces de 1 € ; on compte la valeur, pas le nombre (trois pièces de 2 € : 2, 4, 6) ;
- **L16 « Payer juste »** : du plus gros au plus petit (17 € : 10, 15, 16, 17) ;
- **L17 « Rendre la monnaie »** : on compte à partir du prix jusqu'à ce qu'on a donné (13… 20 : 7 euros) ;
- **L18 « Les centimes »** : 100 centimes font 1 euro ; 3,50 € c'est 3 euros et 50 centimes ; deux pièces de 50 c font 1 € ; « deux euros cinq » et « deux euros cinquante » ne sont pas la même chose.

Chacune suivie de « À toi ! » vers son niveau (section 3). Relancées selon les règles communes (difficulté persistante, même erreur deux fois).

**L'orage** (décision du parent du 10 octobre 2026) : à l'entrée de l'exercice, mauvais temps une fois sur deux (`etal.json`) ; sinon, une fois sur deux, il arrive en cours de partie (entre 2 et 6 min, tiré au hasard) : la mascotte dit une des quatre répliques de `art/etal/PHRASES.md` (jamais deux fois de suite la même), à un moment où elle ne parle pas d'une question (entre deux questions). Le temps ne change rien à l'exercice. Par mauvais temps, la lampe s'allume et éclaire l'étal, les produits, le portefeuille et la soucoupe comme dans la maquette.

**Récompenses** : les règles de la section 10 (étoiles selon le cran, erreur corrigée, niveau franchi). La monnaie de l'exercice n'est **jamais** celle des étoiles.

**Accès** : une tuile de l'écran « choisir » (un portefeuille ou une pièce, dessinés dans l'atelier, style A), ses 10 niveaux (légende du parent), l'entraînement libre ; pictogramme de frise. **Hors de la rotation de « jouer »**, comme les voiliers (`seance.json`, `alternance.horsRotation`) ; le parent peut l'imposer pour la prochaine séance « jouer ». Question ouverte pour le parent (valeur par défaut : hors rotation).

**Espace parent** : réponses, codes M1 à M7 et NSP, progression, légende des 10 niveaux, notes de la séance (prix, contenu de la soucoupe, rendu).

**Voix** — **aucune voix n'est fabriquée dans ce lot** (`CLAUDE.md`, « Voix ») ; le parent les fabrique plus tard, sur son ordinateur, avec Chatterbox (`docs/VOIX.md`). La session :

- écrit les phrases dans `app/content/textes.json` (et les leçons) et les fait entrer dans l'inventaire (`tools/voix/inventaire.mjs`) ;
- limite leur nombre par des phrases enchaînées : le produit (« Achète les sardines. », 12 phrases, avec le bon article et l'accord : « Elles coûtent » / « Il coûte ») puis le prix (« 3 euros. », « 3 euros 50. », « 2 euros 70. »…, autant que de prix possibles), les montants comptés (« 2… », « 3 euros. »), les manques et les rendus ; viser moins de 600 phrases nouvelles ; les prix tirés seulement parmi ceux qui ont une phrase ;
- reprend les quatre répliques de l'orage de `art/etal/PHRASES.md` ;
- donne dans la demande de fusion la liste exacte des phrases nouvelles, leur nombre et leur poids estimé.

**Recette, en plus de la méthode commune** :

- tests unitaires des règles : tirage des portefeuilles (existence ou absence du compte juste), validation « aucune pièce de trop », rendu, tirage des prix parmi ceux qui ont une phrase ;
- simulation par profil (`tests/sim-seances.mjs`, étendu au module 6) et séquences lues ;
- un parcours `tests/e2e/etal.mjs` avec les captures (1280 × 800 et 1920 × 1200) de chaque situation : beau temps, mauvais temps, arrivée de l'orage et réplique, portefeuille fermé, ouvert, argent sorti, paiement juste, « pas assez », « trop », pièce de trop, rendu de monnaie par le pêcheur, niveau 7 au pavé, deux produits, centimes, « je ne sais pas », correction, exemple guidé, pause et reprise, chaque leçon ;
- mesure du temps d'image, beau et mauvais temps, portefeuille ouvert ;
- relecture indépendante (méthode commune).

### 8. Lot « Correctifs : passage de l'échauffement aux voiliers »

(et autres défauts vus sur la tablette le 10 octobre 2026 : points 1 à 8 ; le nouveau démarrage, l'accueil, la voix et les icônes, demandés le même jour : points 9 à 14)

**Origine** : essai du parent sur la tablette, le 10 octobre 2026. Les captures sont dans `docs/maquettes/correctifs-2/`.

**Comme les lots 4, 5 et 6 : d'un seul tenant, sans arrêt pour une validation.** Les choix de la session vont dans le journal, marqués « choix de la session, à revoir par le parent », et dans une section « Choix faits sans le parent » de la demande de fusion.

**Les défauts à corriger**

1. **L'écran de l'échauffement reste par-dessus les voiliers** (capture 01, tablette). Après « passer l'échauffement », le jeu des voiliers démarre, mais il reste par-dessus :
   - le pavé de l'échauffement (chiffres, effacer, coche) ;
   - le coquillage d'aide ;
   - le bernard-l'ermite ;
   - un second bouton « je ne sais pas », celui de l'échauffement, en plus de celui des voiliers.

   **Le défaut est certain : le parent l'a eu sur la tablette.** La session de conception ne l'a pas reproduit en passant l'échauffement depuis la première question, après une erreur ou après avoir touché le coquillage. Il dépend donc du moment où l'on passe, du chemin d'entrée, ou de la lenteur de la tablette, par exemple une minuterie qui se déclenche après le passage à l'étape suivante.
   - **Reproduire en essayant chaque chemin** : « jouer », « choisir » avec le choix en deux touchers, « Encore ! ».
   - **Et chaque moment de l'échauffement** : pendant la phrase d'introduction, pendant une question, chiffres tapés, pendant l'aide, pendant une correction avec le bernard-l'ermite, pendant l'exemple guidé, confirmation par la coche, confirmation automatique après 5 s.
   - **Corriger la cause, pas le symptôme** : à la fin de l'échauffement, quelle que soit la façon dont il finit, tout ce qu'il a posé à l'écran est retiré, et ses minuteries sont arrêtées.
   - **Vérifier les autres passages entre étapes** de la même façon : échauffement vers chaque exercice (ligne, additions, calcul rapide, voiliers, multiplication), notion du jour vers le défi, défi vers la récompense, pause et reprise.
2. **Un contrôle durable.** Un parcours `tests/e2e` passe par chaque exercice précédé d'un échauffement passé, à chacun des moments ci-dessus. Il échoue si un élément d'une étape précédente reste visible : pavé, coquillage, personnage guide, double bouton.

   Le parcours actuel des voiliers désactive l'échauffement : c'est pourquoi ce défaut n'a pas été vu.
3. **Le texte qui déborde de la bulle** (capture 02, conteneur) : « trois-cent-soixante-neuf » sort de la bulle, dans les voiliers. Dans toute l'application, la bulle s'agrandit ou passe à la ligne pour contenir son texte. Le long mot composé peut se couper aux traits d'union.
4. **Une bulle vide visible** (capture 03, conteneur) : pendant une question de l'échauffement, une bulle vide et pâle reste à côté de la mascotte. Une bulle sans texte ne s'affiche jamais.
5. **À vérifier** :
   - **Le clavier pendant l'échauffement.** En conception, des chiffres tapés au clavier ne se sont pas inscrits. Le moment n'était peut-être pas le bon : la question était peut-être encore en train d'apparaître.
   - **Le cadrage à la taille exacte de la tablette** (écran 1138 × 711, densité 2,25). Sur la capture 01, la maison et la mascotte semblent coupées à gauche. Faire les captures à cette taille sur les écrans de jeu.
6. **L'ancienne mer calculée des voiliers apparaît un instant** (vue par le parent sur la tablette).
   - Depuis la mer illustrée (#48), le module garde la mer procédurale « en secours » (`app/js/voiliers/voiliers-scene.js`, `render`, « repli : la mer procédurale »). Elle est dessinée tant que l'illustration n'est pas prête : c'est le flash du début.
   - **La retirer de l'application**, par l'outil d'export, jamais à la main : son programme, son contexte de dessin, ses réglages.
   - Tant que la mer illustrée n'est pas prête, montrer sa première image fixe, ou le dégradé fixe de la mer, sans calcul.
   - Si la mer illustrée ne peut pas fonctionner (pas de WebGL), une image fixe de la mer.
   - La maquette `art/voiliers/` garde sa mer à elle : seule l'application l'abandonne.
   - Mesurer le gain : poids du module, mémoire, temps de démarrage du jeu.
7. **Plus d'étiquette d'appui long dans les menus** (capture 04) : sur les écrans de choix (exercices, niveaux, leçons, tables, entraînement), l'appui long faisait apparaître une étiquette rectangulaire.
   - Depuis le choix en deux touchers, cette étiquette **double** la bulle de la mascotte, avec un autre texte : deux descriptions à la fois.
   - La supprimer sur ces écrans : seule la bulle reste. L'appui long n'y fait plus rien de particulier ; il ne lance toujours rien.
   - Ailleurs (maison, coquillage, « je ne sais pas », etc.), ne rien changer.
   - Mettre `docs/SPEC.md` à jour (appui long).
8. **L'entourage de sélection ne suit pas la tuile** (captures 04 et 05) : sur les tuiles carrées à coins arrondis (niveaux, leçons), l'entourage rouge est décalé dans les angles. Il doit :
   - suivre exactement la forme de chaque tuile : cercle pour les exercices, carré aux coins arrondis du même rayon pour les niveaux et les leçons ;
   - être centré, à distance régulière du bord.

   Vérifier sur agrandissement, à 1280 × 800, 1920 × 1200 et à la taille de la tablette (1138 × 711, densité 2,25).

**Et une amélioration**

9. **Le nouveau logo de l'écran de démarrage** (décision du parent du 10 octobre 2026 ; maquette validée : `art/logo/`, lire son `README.md`).
   - **Remplacer le logo dessiné** (`demarrage.logo`, `art/src/canvas-core/sea/demarrage.ts`) par les calques de la maquette : texte, étoile, ombre, et leurs places (`art/logo/images/position.json`).
   - **Les images vont dans `app/assets/logo/`**, copiées par un outil d'export, `art/tools/export-logo.mjs`, comme pour le récif et les voiliers. On ne les copie jamais à la main, et l'outil ne modifie jamais la maquette.
   - **Reprendre les mouvements de la maquette tels quels**, avec ses valeurs : le va-et-vient du logo et de son ombre, le tour de l'étoile puis 2 s d'arrêt, les bulles qui montent, les étincelles, les faisceaux du lagon, le fond d'eau. S'il faut changer un mouvement, on change d'abord la maquette.
   - **« Toucher pour continuer »** (demande du parent du 10 octobre, midi) : une fois la barre pleine, ce texte apparaît dessous, en blanc et en gras, cerné de bleu nuit, et avance et recule doucement. Il est dans la maquette, avec sa police (Shantell Sans, celle de la bulle) ; la ligne « 2026 · js2c · version » descend pour lui laisser la place.
   - **Garder sans changement** la barre de chargement (qui avance réellement), la ligne « 2026 · js2c · version » (seule sa place change), le toucher qui ferme l'écran et autorise la voix, et le fondu de sortie.
   - **Le logo s'affiche dès l'ouverture.** Ses images (environ 165 Ko en @2x) sont chargées les toutes premières, comme l'est aujourd'hui la planche `demarrage`. Le démarrage tient toujours en moins de 3 s.
   - **Retirer de la planche `demarrage` le logo dessiné**, qui ne sert plus, par `export-app.mjs`. La barre reste.
   - **À la fermeture de l'écran**, arrêter la boucle d'animation et libérer les images.
   - **Mesurer le temps d'image sur cet écran.** Si la moyenne dépasse 20 ms, alléger : moins de bulles, puis faisceaux figés. C'est la règle de `CLAUDE.md`.
   - **L'icône de l'application et le bouton de l'espace parent** : points 13 et 14.
   - **Mettre à jour** `docs/SPEC.md` (section 2, l'écran de démarrage) et `docs/ARCHITECTURE.md`, avec l'outil d'export.

10. **L'accueil en deux touchers, avec des boutons plus grands et en forme de galet** (demande du parent du 10 octobre ; capture 06).
   - **Les cinq boutons de l'accueil** (jouer ou « Encore ! », choisir, les leçons, le récif, l'album) deviennent **plus grands**, aussi grands que la place le permet (au moins 200 px de large), et **patatoïdes** : chacun a sa forme de galet, irrégulière, différente des autres. Ces formes sont dessinées dans l'atelier, dans le style A ; les pictogrammes restent, agrandis avec elles.
   - **Même principe que les écrans de choix** (`session/selection.js`) :
     - un toucher sélectionne le bouton : entourage rouge épais, qui suit exactement la forme du galet (comme au point 8), bulle qui part du bouton, et la mascotte dit ce que c'est ;
     - un second toucher entre dans le menu ;
     - un toucher ailleurs désélectionne.
   - **Les phrases** (nouvelles, à fabriquer ; proposées par la conception, validées par le parent le 10 octobre) :
     - jouer : « Jouer. Je choisis les exercices du soir pour toi. » ;
     - « Encore ! » : « Encore ! Tu rejoues autant que tu veux. » ;
     - choisir : « Choisir. C'est toi qui choisis l'exercice. » ;
     - les leçons : « Les leçons. Je t'explique avec des images. » ;
     - le récif : « Le récif. Viens voir tes créatures. » ;
     - l'album : « L'album. Toutes tes cartes sont rangées ici. »
     - La consigne de l'accueil, redite quand on touche la mascotte, devient : « Touche une bulle : je te dis ce que c'est. Touche-la encore pour y aller. » ; celle de la séance finie, de même.
   - La bienvenue au lancement ne change pas. Elle s'arrête dès que l'enfant sélectionne un bouton.
   - **Vérifier les captures à la taille de la tablette** : rien ne chevauche la mascotte, le bouton de l'espace parent ni la lune.
11. **Le double toucher rapide lance aussitôt** (demande du parent du 10 octobre). Sur tous les écrans en deux touchers (l'accueil, les exercices, les niveaux, les leçons, les tables, l'entraînement libre), deux touchers rapides sur la même tuile la lancent directement, sans s'arrêter sur la sélection. La mascotte se tait, et la bulle ne s'ouvre pas, ou se referme aussitôt.
   - **La cause est connue** : dans `session/selection.js`, un second toucher arrivé moins de 0,3 s après le premier est ignoré (`secondToucherMs`). C'était un choix de la relecture du lot « Correctifs de la tablette », contre le doigt qui rebondit ; le parent le remplace.
   - **Ne garder qu'un filtre très court contre le rebond** (de l'ordre de 60 ms, à mesurer avec les événements réels de Chrome sur Android). Vérifier aussi que Chrome ne prend pas le double toucher pour un zoom (`touch-action`).
   - Le test de la règle (`Selection`) couvre : double toucher rapide, double toucher trop lent (deux touchers ordinaires), rebond.
12. **La voix de secours entendue, et la purge des anciennes voix** (« les multiplications », dit avec l'ancienne voix dans le menu des exercices ; capture 07).
   - **Ce que la conception a vérifié sur `main`** (10 octobre) :
     - les 10 660 fichiers de `app/assets/voix/` viennent tous des fabrications du parent avec Chatterbox (8 et 10 octobre). Aucun n'existait avant le passage à Chatterbox (4 octobre) : il ne reste aucun fichier Piper ;
     - les deux phrases de cette tuile, « La multiplication. » et « Des rangées de poissons, et les tables. », ont leur fichier. La hauteur de voix mesurée sur ces fichiers est celle du parent ;
     - la voix entendue est donc la **synthèse du navigateur**, la voix de secours de `engine/voice.js`. Elle parle quand la phrase n'est pas dans l'index que la page a chargé, ou quand son fichier ne se lit pas (`audio.onerror`).
   - **La cause la plus probable : la mise à jour de l'application sur la tablette** (`app/sw.js`).
     - Le cache sert d'abord : le premier lancement après une mise à jour tourne encore avec la version précédente.
     - La nouvelle version s'installe en arrière-plan, puis prend la main **en cours de partie** (`skipWaiting`, `clients.claim`), et supprime l'ancien cache. La page en cours garde l'ancien index ; un fichier qu'il nomme et que la nouvelle version a retiré n'est plus nulle part : la synthèse prend le relais.
     - L'installation met en cache plus de 10 000 fichiers d'un seul bloc (`cache.addAll`) : un seul échec réseau la fait échouer entière, et la tablette reste sur l'ancienne version.
   - **D'abord, reproduire et prouver la cause** : servir deux versions de l'application en local, ouvrir la première, publier la seconde (un son changé ou retiré, une phrase nouvelle), puis rouvrir et jouer. Noter chaque phrase lue par la synthèse et pourquoi. Si la cause est ailleurs, la trouver, puis la corriger.
   - **Corriger la mise à jour** :
     - une page ne mélange jamais deux versions ;
     - une nouvelle version ne prend la main qu'au lancement suivant, ou pendant l'écran de démarrage, avant le toucher ;
     - l'installation se fait par paquets, avec des reprises, et un échec ne bloque pas les mises à jour suivantes ;
     - l'ancien cache n'est supprimé qu'une fois la nouvelle version complète et active.
   - **Purger les anciennes voix (demande du parent)** :
     - **retirer la synthèse du navigateur de l'application.** Une phrase sans fichier lisible n'est plus dite par une autre voix : la bulle l'écrit le temps que la phrase aurait duré, et l'incident est noté ;
     - **noter ces incidents dans l'espace parent**, sous un titre « Phrases sans voix » : la phrase, la date, la version, la cause (absente de l'index, ou fichier illisible). Le parent voit ainsi ce qui manque, au lieu d'entendre une autre voix ;
     - **retirer Piper de l'outil de fabrication** (`PIPER`, `piper_lot.py`, les modèles), pour qu'aucune fabrication ne puisse mêler les deux voix ;
     - **mettre à jour `CLAUDE.md`** (« Voix » : la Web Speech API n'existe plus), `docs/VOIX.md`, `docs/ARCHITECTURE.md` et `docs/SPEC.md`.
   - **Un contrôle durable** : le parcours des deux versions ci-dessus devient un test (`tests/e2e/mise-a-jour.mjs`). Il échoue si une phrase n'est pas lue depuis son fichier.
13. **Le nouveau bouton de l'espace parent** (image donnée par le parent ; découpée dans `art/boutons/`, `decoupe.py`, déterministe).
   - Remplacer l'image du bouton (aujourd'hui l'icône de l'application, la pieuvre, `parent/parent.js`, `parentLogo`) par `art/boutons/images/parents@1x.webp` et `@2x.webp`, copiés par un outil d'export (comme au point 9), dans `app/assets/boutons/`.
   - Même place, en bas à gauche de l'accueil, 108 px de large (au lieu de 92).
   - **L'appui long ne change pas.** L'anneau qui se remplit pendant l'appui suit la forme du bouton, un carré aux coins arrondis, et non plus un cercle. Le bouton n'a plus le cadre et l'ombre en CSS d'avant : l'image a les siens.
14. **L'icône de l'application** (sur l'écran de la tablette, quand l'application est installée) : le logo de démarrage, au lieu de la pieuvre.
   - Les icônes sont faites par `art/logo/icone.py` (déterministe) dans `art/logo/icone/` :
     - `icone-512.png` et `icone-192.png` (« any ») ;
     - `icone-maskable-512.png` : Android la découpe en rond ou en carré arrondi, et le logo tient dans le cercle central ;
     - `icone-180.png` (iPhone, iPad).
   - Les copier dans `app/icons/` par l'outil d'export ; mettre à jour `manifest.webmanifest` (les trois usages) et `index.html` (icône de l'onglet, `apple-touch-icon`).
   - **Validé par le parent** : le nom affiché sous l'icône devient « Maths CE1 » (`name` et `short_name`, aujourd'hui « L'océan des nombres » et « Océan »), pour aller avec le logo.
   - Sur la tablette, une icône déjà installée ne change souvent qu'après avoir désinstallé puis réinstallé l'application. Le dire dans `docs/GUIDE-PARENT.md` : désinstaller ne perd pas la progression tant qu'on ne vide pas les données du site, mais faire d'abord un export par sécurité.

**Voix** : les phrases du point 10 (six descriptions et deux consignes). Les lister exactement dans la demande de fusion, avec leur poids.

**Recette** : la méthode commune, avec :
- le parcours du point 2 ;
- des captures à 1138 × 711, densité 2,25 ;
- une capture de chaque écran de choix avec une tuile sélectionnée ;
- le démarrage des voiliers filmé image par image, sans aucune image de l'ancienne mer.
- l'écran de démarrage, à 1280 × 800 et à 1138 × 711 (densité 2,25), comparé à la maquette `art/logo/` : une capture fixe, puis une suite d'images sur 4 s (le va-et-vient, le tour de l'étoile, les bulles qui montent, « Toucher pour continuer ») ; le temps d'image mesuré sur cet écran ;
- l'accueil : chaque bouton sélectionné, à la taille de la tablette ; un double toucher rapide sur chaque écran en deux touchers ;
- le parcours des deux versions (point 12), et la liste des phrases lues par la synthèse avant et après le correctif ;
- le bouton de l'espace parent pendant l'appui long, et les icônes (dont la maskable découpée en rond).

### 9. Lot « Recette de l'enfant et nettoyage des couches »

**Origine** : le parent, le 10 octobre 2026 : « le jeu est devenu un oignon, c'est-à-dire un empilement de couches dont les anciennes sont encore présentes sous la surface, et peuvent créer des bugs ». Il demande une recette où l'on se met dans la peau de l'enfant et où l'on teste tout, y compris les actions inattendues : toucher à côté, passer l'entraînement, revenir au menu en pleine partie pour changer de jeu, etc.

**Quand** : après la fusion du lot « Correctifs : passage de l'échauffement aux voiliers » (fiche 8), dont il prolonge le point 1, et donc après « L'étal du pêcheur » (PR #49), qu'il couvre aussi. **Après « La boutique du récif »** (fiche 10 ; décision du parent du 11 octobre 2026, qui fait passer la boutique en premier) : ce lot **couvre aussi la boutique**. Dans l'inventaire, il faut y ajouter l'écran de la boutique, le bouton du récif, la fin de séance qui y mène, et l'achat en cours d'animation comme façon de sortir. L'enfant imprévisible y joue aussi : tuiles touchées en rafale, coche et croix, maison pendant le vol des étoiles. Ce lot passe avant tout autre lot nouveau qui ajoute un écran.

**Comme les lots 4 à 8 : d'un seul tenant, sans arrêt pour une validation.** Ce lot ne change pas ce que fait l'application ; il retire ce qui ne sert plus et corrige ce qui déraille. Tout changement de comportement visible va dans le journal (« choix de la session, à revoir par le parent ») et dans la demande de fusion.

**0. D'abord : les défauts vus par le parent sur la tablette, et sa demande, le 11 octobre 2026 au soir**

C'est le premier essai depuis l'étal, avec le lot 8, la boutique et toutes les voix fabriquées. Les défauts sont **bloquants** : les corriger avant le reste du lot, chacun avec un test de non-régression. Captures : `docs/maquettes/fiche9/`.

- **0.1 Une barre noire au milieu de l'écran, dans tous les exercices** (captures : la multiplication, le sélecteur de difficulté, les voiliers). C'est une bande sur toute la largeur, de y = 300 à y = 610 dans la scène, posée au-dessus du décor de l'exercice mais sous la mascotte, sa bulle et le pavé. Elle apparaît vite en cours de séance. **Elle disparaît dès qu'on touche la maison**, quand la séance se met en pause. **Le parent l'a vue aussi sur un Xiaomi 14**, bien plus puissant que la tablette : ce n'est pas un manque de mémoire.
  - **La piste, forte** : la bande est **exactement** celle de la ligne graduée, `BAND = [300, 310]` dans `engine/line.js` (haut 300, hauteur 310). Deux calques l'occupent : `#line` et `#fx`, tous deux cachés à la pause (`app.css`, `#stage.paused …`).
    - `#line` est un canvas **`bitmaprenderer`**. `LineView.clear()` le vide par `transferFromImageBitmap(null)`, et `show()` y transfère des images qui ne s'affichent qu'une fois.
    - Hypothèse : sur Chrome et Brave Android, avec le rendu par la carte graphique, ce canvas vidé, ou dont l'image a été libérée, s'affiche en **noir opaque** au lieu de transparent. Le Chromium sans carte graphique des parcours ne le montre pas.
  - **Le vérifier**, par exemple avec un parcours qui relève les pixels de la bande après chaque `clear()` et chaque changement d'exercice, avec la carte graphique activée si possible (`--use-gl`, `--enable-gpu-rasterization`). Sinon, le raisonner sur le code et le dire.
  - **Corriger sans dépendre du navigateur** : quand aucune ligne n'est montrée, le canvas `#line` est **caché** (`visibility: hidden` ou `display: none`) au lieu d'être vidé par `transferFromImageBitmap(null)`. Plus largement, aucun canvas `bitmaprenderer` ne reste visible sans image. Même vérification pour `#bg` (le fond du lagon, aussi en `bitmaprenderer`) et pour `#fx`.
  - Le parent utilise **Brave** sur la tablette : dire si le défaut dépend du navigateur.
- **0.2 La voix de l'étal : des mots incompréhensibles autour des nombres dits « entre trois petits points »** (leçons de la monnaie, par exemple « … 15… », « … 16, 17 ! »).
  - **La cause est trouvée** :
    - plusieurs répliques des leçons L15 à L17 commencent par « … » (`app/content/lecons.json` : « … vaut autant que deux pièces de 1 euro. », « … 15… », « … 16, 17 ! », « … jusqu'au billet que tu as donné : 20. ») ;
    - `engine/phrases.js` (`sentences`) coupe après « … », si bien que « … » devient **une phrase à lui seul** ;
    - cette phrase a été fabriquée : son fichier (`5d214c023b85.ogg`) dure **5 s**, en quatre morceaux de « paroles ». C'est ce qu'entend le parent.
  - **Corriger** :
    - une phrase sans lettre ni chiffre n'est jamais dite, et n'entre pas dans l'inventaire de la voix (`tools/voix/inventaire.mjs`) ;
    - les répliques qui commencent par « … » sont réécrites sans eux ;
    - un test unitaire vérifie qu'aucune phrase de l'inventaire n'est faite seulement de ponctuation.
- **0.3 Le compte des pièces : « 2, 4, 2, 6 »**, avec un « 2 » en trop (trois pièces de 2 € à l'étal).
  - **La cause probable est trouvée** : le code dit bien « 2 », « 4 », « 6 euros » (`modules/etal/screen.js`, `compter`), mais **le fichier de la phrase « 4 » est défectueux**.
    - Il dure 1,6 s, en deux morceaux de paroles séparés par 0,7 s de silence, alors que « 2 », « 3 », « 6 » et « 8 » durent de 0,5 à 0,8 s, en un seul morceau.
    - **« 0 » (1,9 s) et « 9 » (1,9 s) ont le même défaut.**
    - Ces fichiers datent du 4 octobre : le défaut existe donc dans **toute l'application**, partout où un nombre est dit seul. Le contrôle par retranscription ne l'a pas vu.
  - **Corriger l'outil, pas les sons** (les sons, seul le parent les refait) :
    - ajouter à `tools/voix/` un contrôle des **durées anormales**. Une phrase courte faite de plusieurs morceaux de paroles, ou bien plus longue que les phrases du même genre, est refusée et listée pour la réécoute (`a-reecouter.html`), comme les refus de la retranscription ;
    - passer ce contrôle sur **toutes les phrases existantes** ;
    - donner dans la demande de fusion la liste des phrases à refaire, à mettre dans `tools/voix/a-refaire.txt` (« 0 », « 4 », « 9 », et toutes celles que le contrôle trouve). Le parent les refait avec `node tools\voix\fabriquer.mjs --ref ..\ref-posee.wav --refaire` (`docs/VOIX.md`, « De nouveaux tirages »).
- **0.4 Les voiliers deviennent flous** : le bateau paraît flou sur la tablette, alors que le parent avait trouvé le bon réglage le 10 octobre : mer, bateaux et bouées en 1,5×, à 57 images/s, la qualité 1 de `voiliers-scene.js` (`QMER`, `QBAT`).
  - **La cause probable, lue dans le code** (`modules/voiliers/screen.js`, `qualiteSuivante`) :
    - la qualité descend d'un cran dès que l'intervalle moyen dépasse 20 ms sur 10 images, en comptant les images très lentes : l'entrée dans la scène, le chargement des images, l'arrivée d'un bateau ;
    - elle ne **remonte** que sous **14 ms** en moyenne (`module4.json`, `remonteSousMs`), soit plus de 71 images/s. À 57 images/s (17,5 ms), elle ne remonte donc **jamais** ;
    - un seul à-coup suffit ainsi à passer en qualité 0 pour toute la partie : bateaux et bouées en 1×, d'où le flou.
  - **Corriger** (propositions de la conception, à appliquer sauf avis contraire du parent) :
    - **bateaux et bouées gardent toujours la qualité choisie par le parent (1,5×)** ; seule la mer s'allège ;
    - les images de l'entrée dans la scène, du chargement et des transitions ne comptent pas dans la mesure ;
    - la qualité remonte sous **18 ms** (55 images/s) ;
    - chaque changement de qualité est noté dans l'espace parent (journal de la séance), comme les phrases sans voix.
  - **Le contrôler** : à la taille de la tablette, rejouer une partie, dire si la qualité a changé et pourquoi, et mesurer le temps d'image avant et après.
- **0.5 Une demande du parent : toucher la lampe à huile de l'étal change le temps.** C'est la seule nouveauté du lot ; la fiche demande par ailleurs de ne rien changer à ce que fait l'application.
  - Par beau temps, l'orage arrive ; par mauvais temps, il s'en va. La transition de la maquette dure 3 s (`meteo` de 0 à 1). Le retour au beau temps se fait par la transition inverse.
  - La lampe (crochet en `ACCROCHE`, `etal-scene.js`) reçoit une zone de toucher d'au moins 64 px.
  - Un toucher pendant une transition ne fait rien. Toucher la lampe ne compte jamais comme une action de l'exercice : ni argent posé, ni réponse.
  - Quand l'orage arrive par la lampe, la mascotte dit une réplique de l'orage, comme en cours de partie, jamais deux fois de suite la même. Quand il s'en va, elle ne dit rien.
  - La modification passe par l'export (`art/tools/export-etal.mjs`) ; le module généré n'est jamais modifié à la main. La maquette `art/etal/` peut recevoir le même geste, pour que les deux restent d'accord.
  - Un test du parcours de l'étal : toucher la lampe deux fois change le temps deux fois, et ne change rien à la question en cours.
- **0.6 Les parcours qui échouent déjà sur `main`** (relevés par le lot de la boutique, PR #54). Chacun est remis au vert ou, s'il ne sert plus, retiré en disant pourquoi :
  - `aide-passer` : délais du pavé après « passer » ;
  - `calcul` : erreurs C1 et C4 reconnues. **À examiner en premier** : c'est peut-être un vrai défaut de l'exercice, pas du parcours ;
  - `correctifs-2` : une vérification qui varie, bulle vide, largeur des galets en 1920 ;
  - `lot3ter` : étiquettes d'appui long ;
  - `mascotte` : plante sur la position de la flèche ;
  - `pwa` et `video` : attente dépassée ;
  - `multiplication` et `selecteur`, qui ne passent qu'au second passage.

  **But** : à la fin du lot, tous les parcours passent sur `main`, et chaque lot suivant n'a plus à les relancer sur `main` pour trier les échecs.

**1. L'inventaire des couches** (avant de modifier le code), dans `docs/COUCHES.md` :
- Pour chaque écran et chaque étape, lister ce qu'il pose et ce qu'il lance, puis chaque façon d'en sortir.
  - Les écrans et étapes : démarrage, accueil, choisir, niveaux, leçons, tables, chaque étape de la séance (échauffement, notion du jour, défi, récompense, fin), pause, entraînement libre, récif, album, espace parent, et l'écran de chaque exercice, l'étal compris.
  - Ce qu'il pose : éléments, canvas, planches d'images.
  - Ce qu'il lance : minuteries, boucles d'animation, écouteurs posés sur le document, phrases dites, ambiance et bulle de la mascotte, flèche, sons.
  - Les façons d'en sortir : fin normale, maison, pause, espace parent, « passer », écran mis en veille, rechargement.
- **Chercher ce qui ne sert plus** :
  - le code jamais exécuté, mesuré par la couverture du code pendant les parcours et les simulations (Playwright, `coverage`) ;
  - les fichiers de `app/` jamais chargés ;
  - les images des planches jamais dessinées ;
  - les règles CSS qui ne visent plus rien ;
  - les clés de contenu et les réglages jamais lus ;
  - les anciens modes encore codés (la validation simple, le mode « double », les restes de la pieuvre dans le code, les anciens fonds).
- **Pour chacun** : le retirer, ou le garder en écrivant pourquoi.
- **Les petites pieuvres encore visibles** (bouton « je ne sais pas », frise) ne sont pas du code mort : leur remplacement attend une décision du parent (`docs/JOURNAL-CONCEPTION.md`). Les lister, sans les retirer.

**2. Une seule règle de sortie** : chaque étape inscrit ce qu'elle crée auprès d'un même propriétaire : éléments, minuteries, écouteurs, phrases, état de la mascotte. Quitter l'étape, de quelque façon que ce soit, retire tout. Généraliser ainsi le correctif du point 1 du lot 8 à tous les écrans et étapes de l'inventaire, et retirer les nettoyages au cas par cas qu'elle remplace.

**3. L'enfant imprévisible** : un parcours automatique, `tests/e2e/enfant.mjs`, tiré au hasard mais reproductible (une graine). Il enchaîne des centaines d'actions d'enfant :
- toucher la cible, ou juste à côté (de 10 à 60 px), ou l'eau vide ;
- deux ou trois touchers rapides, un appui long, deux doigts ;
- toucher pendant une animation ou une phrase ;
- toucher la mascotte encore et encore ;
- « je ne sais pas » plusieurs fois de suite ;
- passer l'échauffement à n'importe quel moment ;
- la maison en pleine question, puis un autre jeu par « choisir » ;
- une leçon quittée en route ;
- aller-retours rapides entre les menus ;
- pause, puis reprise ;
- l'écran mis en veille, puis repris 5 minutes plus tard ;
- l'espace parent ouvert pendant une pause ;
- la page rechargée en pleine séance.

**Après chaque action, et chaque seconde, il vérifie** :
- aucun élément d'une étape quittée n'est visible (grâce au propriétaire du point 2) ;
- une seule mascotte, au plus une bulle, un seul « je ne sais pas » ;
- aucune phrase d'une étape quittée n'est dite, et aucune phrase n'est dite sans son fichier ;
- aucune erreur dans la console, aucune promesse rejetée sans être traitée ;
- jamais d'impasse : un élément à toucher apparaît en moins de 20 s ;
- pas de fuite : après 20 tours accueil, jeu, accueil, le nombre d'éléments, de canvas, de minuteries et d'écouteurs revient à celui du départ ;
- le temps d'image.

**Le faire tourner aussi sur une tablette lente simulée** : processeur ralenti de 4 à 6 fois (`Emulation.setCPUThrottlingRate`), à 1138 × 711 et densité 2,25. Les minuteries qui arrivent en retard sont la cause soupçonnée du point 1 du lot 8.

**Graines et réductions** : une version courte (quelques graines) entre dans les tests de GitHub. La version longue, au moins 200 graines de 300 actions, ralentie et non ralentie, tourne pendant le lot. Chaque défaut trouvé est réduit à la plus courte suite d'actions qui le montre, puis devient un test de non-régression.

**4. L'enfant joué par un agent** : un agent indépendant, qui n'a vu ni le code ni le travail, joue au moins 30 minutes à vitesse réelle, par Playwright, avec des captures.
- Il reçoit seulement la section « Les deux personnes à incarner » de `docs/archives/PROMPT-RECETTE-LOT3.md` et le mode d'emploi du parcours.
- Il fait exprès des actions inattendues, en plus de jouer normalement.
- Il rend des constats numérotés (bloquant, gênant, cosmétique), chacun avec sa capture et la suite d'actions qui le reproduit.
- Corriger les bloquants et les gênants, puis le relancer une seconde fois sur la version corrigée.
- Son rapport va dans `tests/recette-fonctionnelle/out-enfant/`.

**5. Pour le parent** : une courte liste d'essais à faire sur la tablette (10 minutes), dans `docs/GUIDE-PARENT.md`, pour ce que l'automatique ne voit pas : le toucher réel, la fluidité, le son.

**Voix** : seulement les quelques phrases des répliques réécrites des leçons L15 à L17 (point 0.2), et les phrases à refaire trouvées par le nouveau contrôle des durées (point 0.3). Les lister toutes dans la demande de fusion. Les phrases qui ne servent plus, dont « … », seront effacées à la prochaine fabrication du parent ; les lister aussi.

**Recette** : la méthode commune, avec, dans la demande de fusion :
- `docs/COUCHES.md` ;
- ce qui a été retiré, et le poids de l'application avant et après (code, fichiers, images) ;
- pour l'enfant imprévisible : le nombre de graines et d'actions, les défauts trouvés, leurs tests de non-régression ;
- le rapport de l'agent et le traitement de chaque constat ;
- le temps d'image, avec et sans ralentissement ;
- pour le point 0 :
  - la cause trouvée de la barre noire (ou, si elle n'est pas reproduite, ce qui a été essayé et ce qui a été changé par précaution) ;
  - la liste exacte des phrases à refaire par le parent ;
  - l'état de chaque parcours qui échouait sur `main` ;
  - la qualité des voiliers sur une partie entière, avant et après ;
  - la capture du changement de temps par la lampe.

### 10. Lot « La boutique du récif »

**Origine** : décisions du parent des 10 et 11 octobre 2026. L'enfant achète les créatures du récif avec ses étoiles de mer, au lieu du coquillage tiré tous les 25 étoiles. La maquette est arrêtée : `art/boutique/` (PR #51), version 3. Son `README.md` contient les décisions du parent (section « Les décisions du parent »), le calibrage par la simulation, les phrases et la liste de ce que l'intégration change. **Le lire en entier avant de commencer**, ainsi que `docs/SPEC.md`, section 10, et la fiche du lot « L'étal du pêcheur » pour la façon de travailler.

**Quand** : après le lot « Correctifs : passage de l'échauffement aux voiliers » (PR #52, fusionnée) et **avant** « Recette de l'enfant et nettoyage des couches » (fiche 9). Décision du parent du 11 octobre 2026, au lieu de l'ordre que proposait la fiche 9. La fiche 9 couvrira donc aussi la boutique.

**Prérequis** : la maquette (PR #51) est fusionnée sur `main`. Sinon, s'arrêter et le dire au parent.

**Comme les lots 4 à 8 : d'un seul tenant, sans arrêt pour une validation.** Les règles sont celles du parent. Les choix laissés à la session vont dans `docs/JOURNAL-CONCEPTION.md`, marqués « choix de la session, à revoir par le parent », et dans une section « Choix faits sans le parent » en tête de la demande de fusion.

**Ce qui fait foi**

- **Les règles** : le tableau « Les décisions du parent » de `art/boutique/README.md`. Il prime sur `docs/SPEC.md`, section 10, que le lot réécrit.
- **Le comportement à l'écran** : la maquette elle-même (`art/boutique/source.html`). Elle fixe ce que l'enfant voit, entend et touche, l'ordre des animations, les tailles des tuiles, de la coche et de la croix, et la vitesse des étoiles qui volent. Ce qui y est **simplifié** (la mascotte en trois boucles, le récif fixe, la fin de séance réduite à la boutique, les zones 3 et 4 montrées comme prêtes) est remplacé par ce qu'a déjà l'application.
- **Ce qui change dans le code** : la section « Ce que l'intégration changerait » du README, comme point de départ. La session peut s'en écarter si le code le demande, en le disant.

**Méthode d'intégration** — différente de l'étal : la maquette de la boutique n'est pas une scène à exporter, mais un écran de l'application. **Pas d'outil d'export** : l'écran est écrit dans l'application avec ses modules :
- la sélection d'une tuile et la bulle qui part de la tuile : `session/selection.js`, comme l'écran « choisir » ;
- la mascotte, sa bulle et ses réactions : comme partout ;
- les boutons : ceux de l'application ;
- le double toucher rapide (lot 8) : **il ne s'applique pas aux tuiles de la boutique**. Seule la coche achète, et c'est une cible à part (voir « Les situations à tenir »).

**L'écran de la boutique** (`session/boutique.js`)

- La vitrine de la zone (15 places, dans l'ordre de l'album), les onglets des 4 zones, le compteur d'étoiles, le retour au récif, la mascotte.
- Chaque place selon son état : à vendre, pas encore arrivée, déjà dans le récif (faire briller), brillante, légendaire, zone fermée. Le tableau « Une place de la vitrine, selon son état » du README donne ce que dit la mascotte dans chaque cas.
- La coche verte et la croix rouge (88 px), sous la tuile, ou au-dessus pour la dernière rangée. Elles n'apparaissent que si l'enfant a assez d'étoiles.
- L'achat et « faire briller », animés comme dans la maquette. Les étoiles volent, le compteur descend avec elles, jamais d'un coup.
- À la première visite : « Bienvenue à la boutique ! ». À l'entrée et quand on touche la mascotte : la consigne.

**Le récif** (`session/reef.js`, et les raccords de `art/tools/export-recif.mjs`)

- Un bouton de la boutique au-dessus de l'album. Il se balance quand un achat est possible. Il est **absent pendant une séance en pause**.
- L'arrivée à la nage de la créature achetée, avec son halo.
- **La maquette du récif vivant n'est pas modifiée.** Le module généré (`app/js/recif/recif-vivant.js`) non plus, à la main : on modifie l'outil d'export, puis on relance l'export (`CLAUDE.md`).

**La récompense de fin de séance** (`session/screens.js`)

- Plus de coquillages ordinaires.
- **Ordre** : bilan des étoiles, 10 étoiles de la séance, série, coquillage de la série, étoile de diamant, étoiles arc-en-ciel, ouverture de zone et son premier habitant, coquillage de diamant, arrivages de la semaine, invitation à la boutique.
- Le bouton de fin mène **à la boutique quand un achat est possible**, sinon au récif.
- **Pas de bouton de la boutique à l'accueil.**

**Les règles** (contenu dans `app/content/cartes.json`, bloc `boutique` et `serie`, jamais en dur dans le code)

- Prix : commune 40 étoiles, rare 100. Faire briller : 150 et 300. Brillante par chance à l'achat : une fois sur cinq.
- Rythme : **Arrivages par défaut**. Ce sont 2 créatures nouvelles par semaine d'école, le lundi, cumulées depuis la base du quota d'aujourd'hui, sans les légendaires. Le mode **Libre** se choisit dans l'espace parent.
- Coquillage de la série : toutes les 10 séances de la série, il fait briller une créature possédée tirée au hasard. Si toutes brillent déjà : 20 étoiles. Les 5 étoiles toutes les 3 séances restent.
- Ouverture d'une zone : règle d'aujourd'hui, plus un premier habitant **tiré au hasard parmi les communes** de la nouvelle zone.
- Légendaires : la règle ne change pas. Seul le nom change : **étoile de diamant**, **coquillage de diamant**.
- **On ne perd jamais rien.** Un achat est définitif. Les étoiles au compteur ne baissent que par un achat ou « faire briller ».

**Le diamant dans toute l'application**

- « Étoile dorée » devient **« étoile de diamant »** et « coquillage doré » devient **« coquillage de diamant »** partout : les phrases, l'album (le dos des légendaires et sa phrase), l'espace parent, le guide du parent et `docs/SPEC.md`.
- Les noms internes des données (`dorees`, `doreesDepensees`) restent.
- **Le dessin** : l'étoile et le coquillage des légendaires sont redessinés dans l'atelier, d'après la maquette (`svgDiamant` dans `source.html`), au niveau de la craft bar. Le rendu doit être le plus précieux de l'application : blanc irisé, facettes, reflet, étincelles. Le reflet qui passe et les étincelles peuvent être dessinés en direct, comme les brillantes (`CLAUDE.md`, « Animation », niveau 3).
- **Les pictogrammes** de la maquette (la boutique, la coche, la croix, l'étincelle « briller », le sablier, le cadenas) sont des dessins rapides. Ils sont redessinés dans l'atelier (`art/src/canvas-core/sea/boutique.ts`), en style A.

**Les sauvegardes déjà sur la tablette** : la section du README s'applique. Rien n'est perdu ni converti :
- les créatures, les brillantes et la série restent ;
- les étoiles au compteur deviennent dépensables ;
- les étoiles dorées deviennent des étoiles de diamant ;
- la base du quota devient celle des arrivages.

Migration non destructive (méthode commune). **Test obligatoire** : une sauvegarde faite avec la version actuelle, avec des cartes, des brillantes, un coquillage qui attendait et des étoiles accumulées, se restaure, et la boutique s'ouvre dessus avec la bonne vitrine.

**L'espace parent**
- Le réglage du rythme (Arrivages ou Libre).
- La liste des achats : date, créature, prix, « briller » ou non.
- L'export, qui la contient.
- « Étoiles de diamant ».

**Les situations à tenir** (tests unitaires et parcours ; c'est ici que la boutique peut dérailler)

- **Un achat ne se fait jamais à moitié, ni deux fois.** L'achat est enregistré avant l'animation. Les cas à tenir :
  - toucher la coche deux ou trois fois très vite : un seul achat ;
  - la maison, ou la page rechargée, pendant le vol des étoiles : au retour, la créature est achetée et les étoiles débitées une seule fois, ou rien du tout ;
  - le compteur n'est jamais négatif.
- **Toucher une tuile deux fois n'achète rien.** Toucher ailleurs, ou la croix, annule.
- La coche n'apparaît jamais sans assez d'étoiles, ni sur une créature pas encore arrivée, légendaire ou d'une zone fermée.
- **Arrivages** :
  - une semaine sans séance n'en perd aucune ;
  - les vacances (semaines sans école, `calendrier.json`) n'en apportent pas ;
  - le passage du dimanche au lundi en pleine visite ne casse rien ;
  - les arrivées déjà vues ne sont pas réannoncées.
- **Zone** : une zone dont le contenu n'est pas prêt ne s'ouvre pas, même si la précédente est complète. La boutique le dit (« Une nouvelle zone va bientôt s'ouvrir. »).
- **Coquillage de la série** : au bon rang (10, 20…), et 20 étoiles quand tout brille.
- **« Il te manque N étoiles. »** : N est toujours entre 1 et 299 et a sa phrase.

**Voix** — **aucune voix n'est fabriquée dans ce lot** (`CLAUDE.md`, « Voix ») :
- Les phrases nouvelles sont celles du README, section « Les phrases » : 23 phrases, plus la série « Il te manque une étoile. » à « Il te manque 299 étoiles. ». Cela fait environ **322 phrases, environ 2,2 Mo**.
- Elles entrent dans `textes.json` et dans l'inventaire (`tools/voix/inventaire.mjs`).
- Les phrases qui ne servent plus sont retirées de l'inventaire et listées dans la demande de fusion.
- **La limite de poids de la voix passe de 80 à 85 Mo** (`tests/unit/voix.test.mjs`), décision du parent du 10 octobre 2026. C'est la seule modification admise de ce test. Elle ne touche pas la règle « chaque phrase a son fichier ».
- La demande de fusion donne la liste exacte, le nombre et le poids estimé. Elle donne aussi **le total des phrases en attente de voix sur `main` après la fusion** (l'étal, le lot 8 et la boutique), et le poids prévu de la voix.

**La simulation** : `tests/sim-seances.mjs` remplace le bilan des coquillages par celui de la boutique, avec la règle d'achat de `art/boutique/outils/simulation.mjs`.
- Le résultat avec le code réel de l'application doit retrouver, à quelques jours près, les dates du tableau du README pour le mode Arrivages à 2 séances par semaine : toute la collection en juin, même pour le profil « en difficulté ».
- Un écart de plus de deux semaines est décrit dans la demande de fusion, avec sa cause.

**Recette, en plus de la méthode commune** :
- les tests unitaires des règles : prix, vitrine, arrivages, achat, faire briller, coquillage de la série, premier habitant, sauvegarde ancienne ;
- un parcours `tests/e2e/boutique.mjs`, avec les captures (1280 × 800, 1920 × 1200, et 1138 × 711 densité 2,25) de chaque situation :
  - la vitrine de chaque zone ;
  - chaque état de place ;
  - la coche et la croix, en haut et en bas de la vitrine ;
  - « il te manque » ;
  - l'achat, faire briller, une brillante par chance ;
  - l'arrivée dans le récif ;
  - la fin de séance qui mène à la boutique, et celle qui mène au récif ;
  - le coquillage de la série, l'ouverture d'une zone et son premier habitant, l'étoile et le coquillage de diamant, l'album des légendaires ;
  - l'espace parent ;
  - la pause sans bouton de boutique ;
- les situations à tenir, ci-dessus, en parcours ;
- le temps d'image de la boutique et du récif, avec `perf.mjs` ;
- la relecture indépendante (méthode commune).

### 11. Lot « Décisions sur les constats de l'agent »

**Origine** : le second passage de l'agent qui joue l'enfant (lot « Recette de l'enfant et nettoyage des couches », `tests/recette-fonctionnelle/out-enfant/RAPPORT-PASSAGE-2.md`) a laissé huit questions au parent (`docs/IDEES.md`, section 3, « Après le second passage de l'agent »). Ses décisions, le 13 octobre 2026, suivent les recommandations de la conception. Les reporter dans `docs/JOURNAL-CONCEPTION.md`, retirer les questions tranchées de `docs/IDEES.md`, et mettre à jour `docs/SPEC.md`.

**Comme les lots 4 à 10 : d'un seul tenant, sans arrêt pour une validation.** Les détails laissés à la session vont dans le journal, marqués « choix de la session, à revoir par le parent », et dans une section « Choix faits sans le parent » de la demande de fusion.

**Prérequis** : les PR #54 (boutique) et #56 (recette de l'enfant) sont fusionnées. Les voix des 2 phrases nouvelles du lot précédent, et les 50 phrases à refaire (`tools/voix/a-refaire-durees.txt`), peuvent manquer : le parent les fabrique après ce lot, avec les siennes.

**Les décisions**

1. **Reprendre une séance après un rechargement de la page** (constat 1). C'est ce qui arrive quand Android ferme le navigateur pendant que la tablette est posée, ou quand une nouvelle version prend la main au lancement suivant.
   - **Le jour même seulement.** Le lendemain, la séance de la veille reste « interrompue », comme aujourd'hui.
   - **Au début de l'étape en cours** (échauffement, notion du jour, défi), pas à la question près.
   - **Gardés** : les réponses déjà données, les étoiles déjà gagnées, le cran choisi, l'ordre des étapes.
   - **Une leçon déjà vue n'est pas rejouée.**
   - **Le bilan de fin compte toute la séance**, avant et après le rechargement.
   - À l'accueil, « continuer » reparaît comme pour une pause. La mascotte peut dire une phrase courte de reprise : en réutiliser une qui existe si possible.
   - L'état nécessaire à la reprise est enregistré dans IndexedDB à chaque changement d'étape, avec une migration non destructive (méthode commune). L'espace parent note la reprise dans l'historique de la séance.
   - Les cas suivants sont tenus, chacun en parcours :
     - rechargement pendant chaque étape, y compris pendant une leçon, une correction ou le vol des étoiles ;
     - rechargement pendant une pause ;
     - deux rechargements de suite ;
     - rechargement après minuit ;
     - rechargement avec une nouvelle version de l'application.
2. **La fin de séance qui mène à la boutique** (constat 2) : la maison s'ajoute au bouton de la boutique, et l'attente avant « à demain » passe de 30 à **15 s** (`cartes.json`, `boutique.finAttenteS`).
3. **« Continuer » en deux touchers** (constat 11), comme les galets de l'accueil. Le double toucher rapide le lance aussitôt. Toutes les bulles de l'accueil en pause passent en deux touchers. Parcours : le second toucher de l'enfant ne tombe plus jamais dans le pavé, aucune réponse n'est enregistrée par mégarde.
4. **La bulle de la mascotte évite aussi ce dont parle la voix** (constat 6) :
   - les zones à éviter : l'égalité de l'aide, le chemin du calcul rapide, la bouée nommée aux voiliers, l'article allumé de l'étal et son ardoise ;
   - l'exercice déclare ces zones auprès de la bulle (`engine/bulle.js`), comme la bande de la ligne ;
   - sans place, une bulle plus courte, ou pas de bulle : un objet caché est pire qu'une phrase non écrite ;
   - captures de chaque cas.
5. **La répétition des additions** (constat 13) : dans un bloc, **au plus deux fois le même fait**, et **au moins quatre autres questions** entre deux passages du même fait.
   - Réglages dans le contenu (`module2.json`), jamais en dur.
   - Simulation par profil et séquences lues (`b-sequences.mjs`), avant et après : nombre de répétitions par bloc, et effet sur le calendrier des familles. S'il est sensible (une famille acquise plus de deux semaines plus tard pour le profil « en difficulté »), le dire, chiffres à l'appui.
6. **Les voiliers** (constat 7) :
   - on garde le glisser. Un toucher sur un passage fait dire « Fais glisser le bateau jusqu'au passage ! », avec la flèche qui montre le geste du bateau au passage touché. Au plus une fois par bateau ;
   - aux niveaux où le bateau peut aller hors des bouées (« partout »), son nombre reste **à moins d'un intervalle** de la première ou de la dernière bouée. Contrôle automatique sur les tirages.
7. **La boutique : le prix pour faire briller n'est jamais écrit sur la tuile** (constat 9). Le petit récif dans le coin suffit. Le prix est dit, et montré avec la coche, seulement quand l'enfant touche la tuile.
8. **La finition** :
   - le compteur d'étoiles reste lisible dans l'étal par temps d'orage ;
   - la bulle n'est plus coupée par le cadre de la cabane (constat 14) ;
   - l'étoile arc-en-ciel annoncée à la récompense **vole vers l'album**, comme le prévoit `docs/SPEC.md`, section 10 (constat 15).
   - Les cartes du crabe et de l'anémone (constat 16) : rien dans ce lot, le parent regénère lui-même leurs illustrations.

**Voix** — **aucune voix n'est fabriquée dans ce lot** :
- phrases nouvelles attendues : « Fais glisser le bateau jusqu'au passage ! », peut-être une phrase de reprise ;
- les lister dans la demande de fusion, avec le total des phrases en attente sur `main` après la fusion : les 2 du lot précédent, les 50 à refaire de `a-refaire-durees.txt` et celles de ce lot.

**Recette, en plus de la méthode commune** :
- tests unitaires de chaque règle : reprise, limite de répétition, tirages des voiliers ;
- un parcours `tests/e2e/decisions-agent.mjs` qui passe par chaque décision, avec les captures (1280 × 800, 1920 × 1200, et 1138 × 711 densité 2,25) ;
- l'enfant imprévisible, version courte, plus une série d'une vingtaine de graines où l'action « page rechargée » est fréquente ;
- la relecture indépendante (méthode commune).

### 12. Lot « Correctifs de l'installation et de la veille »

**Origine** : le premier essai du parent avec l'application **installée** sur la tablette (icône sur l'écran d'accueil d'Android, lancement en plein écran), le 16 octobre 2026. Captures : `docs/maquettes/fiche12/`.

**Comme les lots précédents : d'un seul tenant, sans arrêt pour une validation.** Ces défauts ne se voient que sur un vrai Android. La session ne pourra probablement pas tous les reproduire. Pour chacun :
- chercher la cause dans le code, la corriger là où elle est plausible, et le dire ;
- ajouter ce qui permettra au parent de voir la cause au prochain essai (point 5).

Les choix vont dans le journal et dans « Choix faits sans le parent ».

**1. Bloquant : l'application installée ne se relance plus.** Le premier lancement a marché. Après une fermeture, chaque relance reste sur l'écran de lancement d'Android (fond bleu, icône au milieu, nom en bas), sans fin. Le parent n'a jamais pu la relancer.
- Cet écran est celui d'Android : il reste tant que la page n'a rien affiché. La page ne se charge donc pas, ou se bloque avant sa première image.
- **Pistes, à vérifier dans l'ordre** :
  - **`app/sw.js`, la réponse aux requêtes** : `cache.match(e.request, { ignoreSearch: true })`, pour chaque fichier, sur un cache de plus de 11 800 fichiers (environ 140 Mo). Avec `ignoreSearch`, le navigateur peut avoir à parcourir tout le cache à chaque requête. Le démarrage demande des centaines de fichiers : sur la tablette, cela peut durer des minutes. Mesurer le temps d'une requête servie par le cache, avec et sans `ignoreSearch`, puis ne l'utiliser que pour une adresse qui a des paramètres, ou enlever les paramètres avant de chercher.
  - **L'installation de la nouvelle version en arrière-plan.** L'installation par paquets de 140 Mo, son activation au lancement suivant (`engine/miseajour.js` : « activer », puis `controllerchange` et rechargement), et l'effacement de l'ancien cache par `activate`. Un lancement qui tombe pendant l'activation, une activation qui n'aboutit pas, ou une page servie par un cache en cours d'effacement, ne doivent jamais bloquer.
    - Le parcours `tests/e2e/mise-a-jour.mjs` échoue déjà environ une fois sur trois (`docs/IDEES.md`). Le traiter comme un symptôme possible de ce défaut, pas comme une instabilité du banc d'essai.
  - **L'adresse de lancement** (`manifest.webmanifest`, `start_url: "./"`) : elle doit être servie par le cache, hors ligne compris. Vérifier qu'elle y est sous la même clé que `index.html`.
  - **Un secours** : si la page n'a rien affiché au bout de quelques secondes, elle doit l'écrire. Par exemple un texte simple, servi sans le service worker, qui dit « Chargement… » puis « Toucher pour réessayer ». Jamais un écran figé.
- **Le contrôler** : un parcours qui installe l'application, la ferme, la relance dix fois de suite, avec et sans réseau, et pendant qu'une nouvelle version s'installe. Mesurer le temps jusqu'à la première image à chaque relance.

**2. Bloquant : après quelques minutes d'inactivité, l'application ne répond plus** (application ouverte, l'enfant ne touche rien ; **l'écran ne s'est pas mis en veille**, précision du parent).
- Plus de musique, plus de voix ; les boutons font encore leur bruit (le son de `engine/son.js`, en Web Audio).
- Un double toucher sur un galet n'ouvre plus rien. La capture 02 montre sans doute cet état : un écran sans contenu, avec la maison, le capitaine et le compteur.
- **Piste principale, à vérifier : l'épuisement des lecteurs de médias d'Android.** Ce qui s'arrête, ce sont les éléments `<audio>` et `<video>` ; le Web Audio continue.
  - La voix (`engine/voice.js`) crée un **nouvel élément `Audio` pour chaque phrase** (`new Audio(p.src)`, `preload = "auto"`). Elle ne libère jamais sa source : pas de `removeAttribute("src")` suivi de `load()`.
  - Pendant l'inactivité, les relances (25 s sans toucher) continuent d'en créer.
  - La mascotte garde en même temps une vingtaine de `<video>` WebM chargées (`engine/mascotte.js`, `loadVideo`).
  - Sur Android, les lecteurs et les décodeurs sont des ressources limitées. Une fois épuisés, `play()` échoue, et le refus est ignoré (`.catch(() => {})`). Un écran qui attend un chargement de média (`loadeddata`) ou la fin d'une phrase peut rester bloqué.
  - **À corriger quelle que soit la cause** :
    - un petit nombre d'éléments `Audio` réutilisés, dont la source est libérée après chaque phrase ;
    - le nombre de vidéos de la mascotte chargées en même temps, limité au nécessaire ;
    - aucune attente sur un média sans délai de secours ;
    - un `play()` refusé noté dans le journal (point 5), et la phrase redite au toucher suivant.
- **Pistes secondaires** :
  - l'application n'écoute ni `visibilitychange`, ni `pagehide`/`pageshow`, ni l'état de l'`AudioContext` (`suspended`, `interrupted`). Les traiter aussi, pour la veille et le verrouillage ;
  - une horloge en pause (`engine/clock.js`) que rien ne relance.
- **Le contrôler** :
  - compter les éléments `<audio>` et `<video>` vivants, et leurs sources, au départ puis après 30 minutes d'inactivité sur l'accueil et sur chaque écran. Le nombre doit rester borné et faible ;
  - l'enfant imprévisible avec de longues inactivités, des `play()` refusés et des pages cachées puis montrées. Après chaque retour : une phrase est dite, et un galet touché deux fois ouvre son écran.

**3. Les poissons du fond coupés** (capture 02 : un poisson coupé net, à l'horizontale).
- Pistes : le canvas de l'acteur (`engine/actor.js`) trop petit pour le poisson incliné (l'inclinaison est dessinée dans son canvas, `engine/lagon.js`) ; ou une image mal découpée par l'export (`art/tools/export-lagon.mjs`).
- Comparer chaque image de chaque poisson, à chaque inclinaison, avec sa boîte. Contrôle automatique : aucun pixel opaque sur le bord d'un canvas d'acteur.

**4. Les leçons de la monnaie (L15 à L18) ont un fond complètement noir.**
- Piste : le décor de l'étal est un canvas opaque (`etal-scene.js`, `getContext('2d', { alpha: false })`). Il reste noir tant que rien n'y est dessiné. Quand la leçon installe sa propre scène (`lessons/etal.js`, `this.own`), le décor n'est peut-être jamais peint : images pas encore chargées, ou boucle de dessin pas lancée.
- Vérifier les quatre leçons depuis chaque entrée : menu des leçons, entraînement libre, accueil en pause, et leçon relancée pendant l'exercice. Aussi avec le processeur ralenti, et sur la taille de la tablette.
- Parcours : aucune image de leçon n'a plus de 20 % de pixels noirs.

**5. Le journal technique, pour le prochain essai** : dans l'espace parent, « Données et réglages », un journal des 300 derniers événements, gardé sur la tablette et compris dans l'export. Il contient :
- les lancements, avec le temps jusqu'à la première image ;
- le service worker : version, installation, activation, erreurs ;
- les passages au premier plan et en arrière-plan ;
- l'état de l'`AudioContext` ;
- les `play()` refusés ;
- les erreurs non traitées et les promesses rejetées ;
- les écrans ouverts.

Le parent pourra l'exporter et le donner à la conception.

**Voix** : en principe aucune phrase nouvelle. Si le secours du point 1 parle, le texte reste écrit, sans voix.

**Recette** : la méthode commune, plus :
- les parcours des points 1 à 4 ;
- le temps jusqu'à la première image, au premier lancement et aux suivants, avant et après le lot ;
- dans la demande de fusion, pour chaque point : la cause trouvée, ou ce qui a été essayé, et ce que le parent doit regarder dans le journal au prochain essai.

### 13. Lot « Banc Android et recette en conditions réelles »

**Origine** : le parent, le 17 octobre 2026 : « Il ne devrait plus y avoir ce genre de bugs au stade où nous en sommes. » L'application doit être robuste sur la tablette de référence, une **Samsung Galaxy Tab S5e**, ancienne, et sur **tous les supports Android, smartphones compris**.

**Ce qui a manqué** (`docs/JOURNAL-CONCEPTION.md`, lot « Correctifs de l'installation et de la veille ») : les défauts du 16 octobre ne pouvaient pas apparaître sur le banc d'essai, car les tests :
- ouvraient l'application **sans service worker** (`?nosw`) et dans un navigateur neuf : jamais de relance d'une application installée ;
- **sans voix ni son** (`voix=rapide`, `son=non`) : aucun lecteur audio n'était créé ;
- avec la lecture automatique permise (`--autoplay-policy=no-user-gesture-required`), alors qu'Android la refuse ;
- dans le Chromium d'un ordinateur, sans ses limites de lecteurs, de mémoire et de processeur ;
- avec un enfant simulé qui touche sans arrêt et ne laisse jamais l'application vingt minutes sans rien faire.

En plus, un parcours qui échouait une fois sur trois (`mise-a-jour.mjs`) avait été classé comme une instabilité du banc : c'était le symptôme du défaut de relance.

**But du lot, en deux parties** :
1. construire un **banc Android** et en faire le banc **par défaut** de tous les parcours, de la recette commune et des tests de GitHub ;
2. passer sur ce banc la **recette en conditions réelles** de toute l'application, et corriger ce qu'elle trouve.

**Comme les lots précédents : d'un seul tenant.** S'arrêter seulement si une correction demande une décision du parent (point 6).

**Prérequis** : la PR #61 (« Correctifs de l'installation et de la veille ») est fusionnée (le 17 octobre 2026).

**Partir de ce que la PR #61 a construit, sans le refaire** :
- les parcours `installation.mjs` (relances avec service worker, avec et sans réseau, pendant une mise à jour), `veille.mjs` (limite de 8 lecteurs, 30 minutes sans toucher, page cachée puis montrée), `lecons-monnaie.mjs` (part de noir à l'écran) et `poissons.mjs` : les passer sur les profils du banc et les rattacher à ses conditions par défaut ;
- **le journal technique** et sa ligne « état de la page » (mémoire, lecteurs de sons et de vidéos, calques), qui est écrite toutes les 10 minutes : **les budgets du point 3 se mesurent avec le même code**, pour qu'un dépassement vu dans le journal de la tablette et un dépassement vu par le banc soient le même chiffre. Le banc vérifie aussi les lignes du journal : « première image en … s », « lecture refusée », « contexte WebGL perdu » ;
- `veille.mjs` lance encore Chromium avec `--autoplay-policy=no-user-gesture-required` et `son=non`, et `installation.mjs` avec `son=non&nosw` pour une partie de ses cas : ils passent aux conditions par défaut du point 2, ou déclarent leur exception.

**Les échecs laissés par la PR #61, à régler en premier** (point 4, « aucun échec intermittent accepté sans cause ») :
- `decisions-agent` échoue aussi sur `main`, deux fois sur deux : la flèche de « continuer » n'est pas vue 300 ms après le rechargement, **en voix accélérée**. Vérifier d'abord si l'échec vient du raccourci lui-même ;
- `passages` est intermittent (« un seul bouton passer l'échauffement » : 2 échecs sur 4) ;
- `aide-passer`, `crans` et `lot3bis` échouent quand d'autres parcours lourds tournent en même temps. **Le banc fixe la règle** : soit les parcours lourds tournent l'un après l'autre, soit chaque parcours tient sous la charge. Dire lequel, et pourquoi.

**1. Les appareils à reproduire** (profils dans `tests/e2e/appareils.mjs`, un seul endroit) :

| Profil | Ce qu'il représente | Fenêtre (px CSS), densité | Processeur |
| --- | --- | --- | --- |
| `s5e` (**référence**) | Galaxy Tab S5e : écran 2 560 × 1 600, Snapdragon 670, 4 Go de mémoire, Android 11 au plus (à vérifier par la session) | 1 138 × 711, 2,25 | ralenti × 4 |
| `tablette-entree` | tablette Android d'entrée de gamme | 1 280 × 800, 1,5 | ralenti × 6 |
| `smartphone` | smartphone récent, en paysage | 915 × 412, 2,625 | ralenti × 2 |
| `petit-smartphone` | petit smartphone ancien, en paysage | 640 × 360, 2 | ralenti × 6 |

Chaque profil a l'écran tactile seulement (`hasTouch`, `isMobile`, pas de souris ni de clavier) et l'identifiant d'un Chrome Android. Pour les smartphones, aussi en **portrait** : la page ouverte dans un onglet, avant l'installation.

**2. Les conditions par défaut**, pour tous les profils et tous les parcours :
- **le service worker actif, l'application installée** : un profil de navigateur persistant (`launchPersistentContext`), cache plein, puis des **relances** : fermer le navigateur, le rouvrir sur le même profil ;
- **la vraie voix et le vrai son**, aux vraies durées : plus de `voix=rapide` ni de `son=non` par défaut ;
- **la lecture automatique refusée**, comme sur Android (`--autoplay-policy=user-gesture-required`) : c'est le toucher de l'écran de démarrage qui l'autorise ;
- **les lecteurs de médias limités** (`--max-web-media-player-count`), à 8 ;
- **le cycle de vie d'Android** : la page cachée puis montrée (`visibilitychange`), gelée puis dégelée (`Page.setWebLifecycleState`), et **tuée puis relancée**, comme quand Android ferme Chrome ;
- **le réseau** : hors ligne après l'installation, et lent ou coupé pendant une mise à jour ;
- **le stockage** : un quota limité (`Storage.overrideQuotaForOrigin`), dont un cas où le cache entier ne tient pas. L'application doit le dire au parent et rester utilisable.
- **Les raccourcis restent possibles mais doivent être explicites.** Un parcours qui a vraiment besoin de la voix rapide, ou sans service worker, le déclare et dit pourquoi en tête du fichier. Un test unitaire liste ces exceptions ; il échoue si une nouvelle apparaît sans raison écrite.

**3. Ce qui ne s'émule pas, tenu par des budgets mesurés.** La mémoire graphique, les décodeurs vidéo et la mémoire réelle d'un appareil ne se reproduisent pas dans Chromium. Ils deviennent des **budgets**, vérifiés après chaque action par l'enfant imprévisible et par la journée d'usage (point 4). La session fixe les valeurs d'après les mesures, avec une marge, et les écrit dans `docs/ARCHITECTURE.md`. Chaque budget dépassé fait échouer le test.
- **éléments `<audio>` et `<video>` vivants** : un nombre fixe et faible ;
- **surface totale des canvas** (en mégapixels) et **nombre de contextes WebGL** ;
- **images décodées en mémoire** ;
- **mémoire de la page** (`performance.measureUserAgentSpecificMemory` ou CDP), qui ne doit pas croître sur la durée ;
- **minuteries et écouteurs**, qui reviennent à leur niveau de départ.

**4. La recette en conditions réelles**, sur les quatre profils, la référence `s5e` d'abord :
- **la journée d'usage**, sur un seul profil persistant, à la vraie vitesse, sans rien remettre à zéro entre les étapes :
  - une installation ;
  - trois séances « jouer » complètes ;
  - chaque exercice par « choisir » ;
  - chaque leçon ;
  - la boutique et un achat ;
  - le récif et l'album ;
  - l'espace parent ;
  - **trente minutes sans toucher** sur l'accueil, puis sur un exercice, relances comprises ;
  - dix relances, dont une pendant une séance (la reprise) et une pendant l'installation d'une nouvelle version ;
  - une heure en arrière-plan, puis un retour.
  
  Après chaque étape : une phrase est bien jouée par un vrai lecteur, un galet touché deux fois ouvre son écran, aucun écran n'est noir (part de pixels noirs mesurée), les budgets du point 3 sont tenus ;
- **l'enfant imprévisible sur le banc Android** : la version longue (au moins 50 graines sur `s5e`, 20 sur chaque autre profil), avec la vraie voix, de longues inactivités, des gels, des relances et des pertes de réseau tirés au hasard ;
- **l'agent qui joue l'enfant**, une fois, au moins 30 minutes, sur le profil `s5e`, avec la vraie voix ;
- **le temps jusqu'à la première image et jusqu'à « prêt »**, au premier lancement et aux relances, sur chaque profil.

Chaque défaut trouvé est corrigé et devient un test de non-régression. **Aucun échec intermittent n'est accepté sans cause trouvée.** Un parcours qui échoue parfois est un défaut à expliquer, de l'application ou du banc, jamais à relancer jusqu'à ce qu'il passe.

**5. Les smartphones**, en plus des défauts :
- **l'orientation** : installée, l'application est en paysage (`manifest`, `orientation`). Ouverte dans un onglet en portrait, elle montre un écran clair qui demande de tourner le téléphone, avec un dessin et sans texte long, jamais une scène écrasée ;
- **les écrans très allongés** (19,5:9) **et les encoches** : la scène reste entière et centrée, rien d'important sous l'encoche ni sous les barres d'Android (`env(safe-area-inset-*)`) ;
- **la taille réelle des cibles** : la scène fait 1 280 × 800 et se réduit sur un téléphone. Une cible de 64 px de la scène ne mesure plus qu'environ 29 px CSS sur le petit smartphone, soit environ 5 mm, sous les 9 mm conseillés pour un doigt d'enfant. Mesurer, pour chaque écran et chaque profil, la taille réelle de chaque cible en millimètres.

**6. S'arrêter pour le parent seulement si** les cibles des smartphones sont trop petites, ce qui est attendu. Rendre l'application vraiment utilisable sur un téléphone demande alors une décision : par exemple une mise en page « téléphone » avec des cibles agrandies, ou le téléphone déclaré non pris en charge pour l'enfant. Décrire le constat, les options et leur coût dans la demande de fusion, **sans refaire les écrans dans ce lot**. Tout le reste se corrige sans attendre.

**7. Le banc devient la règle** :
- `CLAUDE.md` (« Méthode de travail ») et la méthode commune de ce fichier : la recette de chaque lot se fait sur le banc Android, profil `s5e`, et sur `petit-smartphone` pour les écrans touchés par le lot ;
- **les tests de GitHub** : un travail `android` court, environ 15 minutes au plus, à chaque demande de fusion. Il installe, relance trois fois, joue une séance courte avec la vraie voix, fait une inactivité de 5 minutes et un gel, et contrôle les budgets. Une demande de fusion qui le fait échouer ne se fusionne pas.

**Voix** : aucune phrase nouvelle attendue. Si l'écran « tourne ton téléphone » parle, c'est une phrase à lister.

**Recette du lot** : ce lot **est** une recette. La demande de fusion donne :
- les profils et les conditions du banc, et ce qui ne s'émule pas ;
- les budgets et leurs valeurs mesurées ;
- les défauts trouvés, profil par profil, leur cause et leur test de non-régression ;
- les temps de démarrage par profil ;
- la taille réelle des cibles sur les smartphones, et les options du point 6 ;
- les parcours qui gardent un raccourci, avec leur raison.

### 14. Lot « Netteté du récif » (lot court)

**Origine** : le parent, le 31 octobre 2026 : sur la tablette, les créatures du récif vivant sont très pixelisées ; nettes les premières secondes, floues ensuite (confirmé le 31 octobre). Cause probable, reproduite sur le banc : l'allègement automatique du récif (`app/js/session/reef.js`, `alleger` et `densite`) : passé 3 s, si l'intervalle moyen entre deux images dépasse 20 ms, la densité tombe à 1 pour toute la visite ; le récif est dessiné en 1 138 × 711 puis étiré sur un écran de densité 2,25.

**D'un seul tenant**, avec la recette sur le banc Android (profil `s5e`, puis `petit-smartphone`).

1. **Mesurer** sur le banc (profil `s5e`, processeur ralenti) l'intervalle moyen des images dans le récif, par zone ; donner les chiffres dans la demande de fusion.
2. **Seuil** : aligner l'allègement du récif sur le budget de `CLAUDE.md` (30 images/s au minimum : 33 ms) au lieu de 20 ms.
3. **Allègement** : ne plus diviser la définition en premier. Commencer par réduire ce qui coûte (l'ondulation des créatures à cadence réduite, moins de bandes de déformation) ; ne passer en densité 1 qu'en dernier recours, après une densité intermédiaire (1,5).
4. **Journal** : chaque allègement du récif est noté dans le journal technique de l'espace parent (densité, intervalle mesuré).
5. **Qualité de réduction** : chaque créature est une image d'environ 600 px réduite 4 à 8 fois à chaque image, par bandes (`lagBlit`). Préparer une fois par créature une version déjà réduite à sa taille d'affichage, avec un rééchantillonnage de qualité. Ne pas modifier `app/js/recif/recif-vivant.js` à la main : passer par `art/tools/export-recif.mjs` (la maquette `art/recif-vivant/` n'est pas modifiée).
6. **Captures** avant/après du poisson-clown, de l'hippocampe et du crabe, à la densité 2 et en mode allégé, regardées et jointes à la demande de fusion.

**Voix** : aucune phrase nouvelle.

**Recette du lot** : `tests/e2e/recif-nettete.mjs` (mesures par zone et par niveau, visite libre, captures, contrôles avec `--test`), sur `s5e` et `petit-smartphone`, contre une copie de `main` pour les chiffres « avant » ; les parcours du récif (`recif-vivant.mjs`, `boutique.mjs`) et la recette commune.

### 15. Lot « Prix de la boutique réglables » (lot court)

**Origine** : décision du parent du 2 novembre 2026. Les prix de la boutique sont calibrés pour 2 séances par semaine ; à 3 ou 4 séances, l'enfant gagne plus d'étoiles, mais les créatures arrivent au même rythme (2 par semaine d'école) : elle achète tout dès le lundi et la vitrine reste vide le reste de la semaine.

**D'un seul tenant.**

1. **Le réglage** : dans l'espace parent, à côté du « rythme de la boutique », un réglage en un toucher : « Prix pour 2 séances par semaine » (par défaut : les prix d'avant, commune 40, rare 100, faire briller 150 et 300), « 3 séances par semaine », « 4 séances par semaine ». Sous chaque choix, une phrase simple qui dit ce qu'il suppose.
2. **Ce qu'il fait** : le niveau change les prix immédiatement ; les étoiles gagnées restent ; il vaut aussi en mode Libre.
3. **Contenu, pas code** : les niveaux sont des réglages de `app/content/cartes.json` (bloc `boutique`, `niveauxPrix`).
4. **Calibrage** par la simulation d'une année (`tests/sim-seances.mjs`, mode Arrivages, profils `reel`, `sait`, `diff`) : pour chaque niveau, au rythme qu'il annonce, l'enfant au profil `reel` achète presque exactement les arrivées de la semaine (le moins possible de séances où la vitrine n'a rien de nouveau) et la collection est complète en juin. Point de départ pour « 3 séances » : 70 / 175, faire briller 250 / 500. Garder le rapport de 2,5 entre rare et commune. Le tableau complet (chaque niveau à 2, 3 et 4 séances par semaine, pour les trois profils) dans la demande de fusion.
5. **Documents** : `docs/SPEC.md` (section 10, « Prix » et « Calibrage », et les réglages de l'espace parent, section 12), le guide du parent, le journal de conception.

**Voix** : les phrases des nouveaux prix (« Pour l'avoir, il faut 70 étoiles. »…), à fabriquer par le parent.

**Recette du lot** : tests unitaires (niveaux, changement de prix, étoiles gardées, mode Libre, rechargement), `tests/e2e/prix-boutique.mjs` (1280 × 800, 1920 × 1200, `s5e`, `petit-smartphone`), `tests/e2e/boutique.mjs`, la recette commune.

### 16. Lot « Correctifs : la carte graphique perdue » (lot court)

**Origine** : le parent, le 2 novembre 2026 (trois captures de la tablette) : l'application laissée ouverte longtemps, l'enfant a déjà fait une première partie puis lance un autre jeu ; **la mascotte et le bouton de la maison ont disparu**, et **des poissons du fond sont coupés net**, à l'horizontale (le compteur d'étoiles avait aussi disparu). Le contrôle des poissons coupés du lot 12 (le dessin touchait-il le bord de son canvas ?) ne trouvait rien : ce n'était pas la cause.

**Cause, reproduite sur le banc** : Android reprend la mémoire de la carte graphique d'une page restée longtemps ouverte, et Chrome peut alors arrêter son processus graphique. Le banc le provoque pour de vrai en tuant ce processus. Alors : chaque canvas 2D est rendu **vide** par Chrome ; ce qui est redessiné à chaque image s'en remet, mais ce qui n'avait été dessiné qu'une fois reste vide pour toujours (présent, touchable, invisible : la maison, le compteur d'étoiles, les tuiles de l'écran en cours, les poissons figés par l'allègement) ; les contextes WebGL sont perdus et, après la mort du processus, **Chrome refuse WebGL à la page** : la mascotte, en WebGL, ne revenait jamais. Sur `main`, le parcours du lot échoue exactement sur ces points (la maison, le compteur, les tuiles, la mascotte, un poisson figé vide). Les poissons coupés à moitié ne sont pas reproduits tels quels sur le banc (sans carte graphique, les images des planches ne s'abîment pas) : la cause la plus probable est la même perte, qui abîme les images décodées des planches, d'où le rechargement des planches.

**D'un seul tenant** :

1. `engine/restauration.js` : chaque canvas dessiné une fois s'inscrit avec son dessin (`spriteBox`, l'entourage, les acteurs) ; un canvas rendu vide est redessiné aussitôt ; après la rafale, les planches sont décodées à nouveau, le lagon refait (fond, miroitement, un canvas neuf pour chaque poisson), la mascotte reprise, puis tout est redessiné ; perte et reprise notées dans le journal technique (« carte graphique »).
2. La mascotte : un contexte WebGL non rendu en 3 s, ou encore perdu après la reprise, est remplacé par un canvas neuf, en WebGL si possible, sinon en 2D (détourage par le processeur) ; le clip en cours est rechargé dans son lecteur.
3. Parcours `tests/e2e/carte-graphique.mjs` (vraie perte : le processus graphique tué ; accueil, écran « choisir », lagon figé, perte de la mascotte non rendue), qui échoue sur `main` (`RACINE_APP`).

**Voix** : aucune phrase nouvelle.

**À vérifier sur la tablette** : après une longue inactivité, le journal technique dit si la perte a eu lieu (« carte graphique · carte graphique perdue », puis « … rendue : tout est redessiné ») et si la mascotte a dû passer en 2D (« mascotte · canvas de la mascotte refait », `rendu : 2D`) ; en 2D, la mascotte coûte plus au processeur jusqu'au lancement suivant.

### 17. Lot « Réserves d'étoiles et étoiles arc-en-ciel » (avec un point d'arrêt « maquette »)

**Origine** : décisions du parent du 2 novembre 2026. Les étoiles arc-en-ciel et de diamant volent vers l'album à la récompense, puis disparaissent : l'enfant ne sait pas combien elle en a. Et la simulation d'une année (profil `reel`, 3 séances par semaine) donne 44 étoiles arc-en-ciel gagnées pour 3 utilisées (les trois zones à ouvrir) : 41 ne servent à rien.

**Point d'arrêt « maquette »** (méthode commune) : la maquette (`art/reserves/`, posée sur l'application elle-même), les captures en 1280 × 800 et sur `petit-smartphone` (`docs/maquettes/reserves/`), la règle de réserve proposée et sa justification, la liste des phrases nouvelles et leur poids ; puis l'arrêt pour la validation du parent.

1. **Les réserves montrées à l'enfant** : près du compteur d'étoiles de mer (là où il est affiché) et dans la boutique, une petite étoile arc-en-ciel et une petite étoile de diamant, chacune avec son nombre (masquée à 0). La toucher fait dire combien il y en a et ce qu'elles débloquent, en phrases courtes, selon l'état (zone en cours, légendaires possibles ou non). À la récompense, les étoiles gagnées volent jusqu'à leur réserve, qui se met à jour. La règle de la bulle (elle ne couvre jamais ce que l'enfant touche) et la taille des cibles (64 px) sont tenues.
2. **Faire briller avec une étoile arc-en-ciel** : à la boutique, sur une créature déjà dans le récif, « faire briller » se paie soit en étoiles de mer (le prix du niveau choisi), soit avec 1 étoile arc-en-ciel. L'ouverture d'une zone ne doit jamais en être retardée : la session propose la règle la plus simple qui le garantit, et la justifie. Les brillantes ainsi obtenues suivent les règles actuelles.
3. **Les réponses du parent au lot « Prix de la boutique réglables »** : quand le niveau de prix change, la mascotte le dit une seule fois, à la première visite de la boutique qui suit (« Les prix de la boutique ont changé ! », sans le pourquoi) ; pas de niveau intermédiaire pour l'enfant en difficulté à 3 séances par semaine (dans `docs/IDEES.md`, à rouvrir si une collection prend du retard) ; « Il te manque N étoiles. » reste dit de 1 à 299, au-delà le prix seul. Reportées dans le journal de conception.
4. **Simulation finale** (`tests/sim-boutique.mjs`) : pour chaque niveau de prix (2, 3 et 4 séances), chaque profil (`reel`, `sait`, `diff`), à 2, 3 et 4 séances par semaine : créatures, date de la collection complète, séances sans rien de nouveau en vitrine, étoiles arc-en-ciel gagnées, utilisées pour les zones et pour faire briller, restantes en fin d'année, étoiles de diamant gagnées et utilisées. Le tableau dans la demande de fusion.
5. **La voix, documentation** (indépendant du reste, même demande de fusion) : le Python unique de la voix (Python 3.11, sans environnement virtuel, la variable `PYTHON`) dans `docs/VOIX.md` (« Le Python de la voix », tableau d'installation, fabrication à la main), les en-têtes de `tools/voix/essais/` (`& $env:PYTHON …`), l'ordre de recherche de `tools/voix/publier.mjs` (la variable `PYTHON`, puis `py -3.11`, puis `python`, et un message qui dit quoi vérifier) ; la règle : un seul Python pour toutes les voix, un nouvel outil s'y installe, une incompatibilité est dite au parent avant toute installation, un environnement d'essai est supprimé à la fin de l'essai. Aucun chemin personnel dans le code.

**Après la validation** : le code, `docs/SPEC.md` (section 10), le guide du parent, le journal de conception ; les phrases à fabriquer dans la demande de fusion.

**Recette** : la méthode commune, sur le banc Android (profil `s5e`, et `petit-smartphone` pour les écrans touchés) ; tests unitaires (la règle de réserve, le paiement en étoile arc-en-ciel, l'annonce du changement de prix, les phrases des réserves selon l'état) ; un parcours `tests/e2e/reserves.mjs` (le compteur et ses réserves, chaque phrase, la boutique dans les trois cas, l'achat jamais à moitié ni deux fois, la récompense, l'ouverture d'une zone).

### 18. Lot « Correctif : l'étal resté actif à l'accueil » (lot court)

**Origine** : sur GitHub, le 2 novembre 2026, le travail « enfant » (`node tests/e2e/enfant.mjs --graines 3 --actions 60`) a échoué une fois, sur une demande de fusion qui ne changeait qu'un fichier de `docs/` : « ÉCHEC graine 1 : 60 actions en 77 s, image 32.3 ms (95e centile 50) ; incohérence : étal actif à l'accueil ; incohérence : à l'accueil : etal-scene keep ». Relancé sur `main` : les trois graines passent, la graine 1 quatre fois (normal, `--lent 2`, `--lent 0.5`). Une course de vitesse intermittente dans l'application.

**D'un seul tenant.**

1. **Trouver la cause** : rejouer la graine 1 de nombreuses fois, en variant la vitesse (`--lent`, `--tablette`), puis des centaines de graines courtes, jusqu'à reproduire le défaut ; `--rejouer` et `--reduire` pour la plus courte suite d'actions. Lire le code de sortie de l'étal (sa portée, `engine/portee.js` ; `docs/COUCHES.md`) : la maison touchée pendant que l'étal s'ouvre, se ferme, pendant l'orage, pendant le portefeuille. Si le défaut ne se reproduit pas, raisonner sur le code et démontrer la course par un parcours qui la force.
2. **Corriger** dans l'outil d'export de l'étal ou dans le code de l'application (jamais dans le module généré à la main), selon la règle de sortie unique.
3. **Un parcours de non-régression** qui force cette course.
4. **Tests de GitHub** : quand le travail « enfant » ou « android » échoue, garder ses fichiers de défaut et ses captures comme archive téléchargeable (`actions/upload-artifact`, 14 jours), pour rejouer un échec vu sur GitHub ; le dire dans `docs/ARCHITECTURE.md`.
5. **Recette** : l'enfant imprévisible en version longue (au moins 200 graines) sur le code corrigé, sur le banc. Cause, correctif et mesures dans la demande de fusion et le journal de conception.

**Voix** : aucune phrase nouvelle.

**Recette du lot** : `tests/e2e/etal-quitte-installation.mjs` (échoue sur `main`), l'enfant imprévisible en version longue, la recette commune.

### 19. Lot « Correctifs des relectures » (lot court)

**Fiche écrite après coup** (3 novembre 2026) : le lot a été lancé le 29 octobre 2026 sans fiche, sur une demande du parent, avant les lots 14 à 18 ; il est fusionné après eux. Elle dit ce que le lot a fait, pour qu'on le retrouve comme les autres.

**Origine** : la demande du parent du 29 octobre 2026 : faire, d'un seul tenant et sans phrase nouvelle, les points des relectures qui avaient déjà une valeur par défaut (`docs/IDEES.md`, section 3), et mesurer le temps de démarrage sur le banc Android avec une proposition, sans l'appliquer. R7 (l'argent posé sur les ardoises de prix) et la bulle sur les écrans pleins restent à décider.

1. **R8, la bulle sur l'argent des leçons de la monnaie** (L15, L16, L18) : l'argent que la phrase sort du portefeuille est déclaré à la bulle avant que la voix commence (`lessons/etal.js` ; `boitesSortie`, ajouté à la scène par `art/tools/export-etal.mjs`). Après la relecture (R14) : à l'étal, quand aucune place ne reste, la bulle essaie le ciel en dernier recours (`engine/bulle.js`, `CIEL`).
2. **R9, le triangle des galets « jouer » et « continuer »** : pointes arrondies, plus d'encoches claires (atelier, `sea/decor.ts`, `drawPlayIcon`).
3. **L'outil des séquences** (`tests/recette-fonctionnelle/b-sequences.mjs`, `b-texte.mjs`) : les étapes et les événements des familles en mots simples. Rien ne change dans l'application.
4. **Le temps de démarrage**, mesuré sur le banc (profil `s5e`, `tests/e2e/demarrage-temps.mjs`) : où passe le temps, variantes essayées sur des copies, une proposition non appliquée (`tests/recette-fonctionnelle/out-correctifs-relectures/DEMARRAGE.md`).
5. **Trouvé par la recette et corrigé** : `fermer()` de la scène de l'étal attend que le portefeuille soit refermé (la question suivante commençait pendant qu'il se refermait encore ; dans `art/tools/export-etal.mjs`, module refabriqué ; ce n'est pas la course corrigée au lot 18, voir `docs/JOURNAL-CONCEPTION.md`) ; les parcours qui dépendaient de la date comptent en semaines d'école (`recif-commun.mjs`, `ilYaSemaines`) ; des attentes du banc trop justes, chacune mesurée (l'orage de l'étal, les rangées de la multiplication, la place rendue après un stockage plein).

**Voix** : aucune phrase nouvelle.

**Recette du lot** : `tests/e2e/correctifs-relectures.mjs` (s5e, petit-smartphone, 1280 × 800, 1920 × 1200), la relecture indépendante (`tests/recette-fonctionnelle/out-correctifs-relectures/RELECTURE.md`), la recette commune.

### 20. Lot « Problèmes » (les problèmes de la vie courante)

**But** : l'exercice « Problèmes » (`docs/SPEC.md`, section 13, « Problèmes ») devient le **module 7** de l'application, présent de deux façons : une **étape fixe « Problème du jour »** à chaque séance, et un **septième exercice** dans « choisir ». Des énoncés de la vie courante, lus à voix haute, illustrés par le lieu de l'histoire ; les quantités sont portées par le code (étiquettes, objets, schéma en barres), jamais par l'image ; la réponse au pavé. Le lot écrit la section **7 quinquies** de `docs/SPEC.md` (le module 7) et y retire « à construire » de ce qu'il fait.

**À lire** : la maquette validée et sa proposition (`art/problemes/`, son `README.md` ; `docs/maquettes/problemes/PROPOSITION.md` et les captures `00-planche.png` à `09-deux-etapes.png`) ; les décisions du parent du 30 octobre 2026 (`docs/JOURNAL-CONCEPTION.md`, « Décisions du 30 octobre 2026 ») ; la banque (`art/problemes/enonces.json`, à relire dans `docs/maquettes/problemes/ENONCES.md`) ; les phrases (`docs/maquettes/problemes/PHRASES.md`) ; la fiche 5 (la multiplication : un exercice au pavé avec ses aides dessinées en direct) et la fiche 7 (l'étal : l'intégration d'images faites à part).

**D'un seul tenant, sans arrêt pour une validation** : la maquette est validée, les règles ci-dessous sont celles du parent ou proposées par la conception et acceptées. Si une règle pose problème en simulation, la session tranche elle-même ; chaque choix va dans `docs/JOURNAL-CONCEPTION.md`, marqué « choix de la session, à revoir par le parent », et dans une section « Choix faits sans le parent » en tête de la demande de fusion. **Exception** : si la simulation montre que l'étape fixe est sautée plus d'une séance sur vingt, ou que les niveaux ne se parcourent pas dans l'année (voir « Le nombre de problèmes par soir »), s'arrêter et le décrire au parent.

**Prérequis** : la maquette (PR #66) et cette fiche sont fusionnées sur `main`, ainsi que le lot « Correctifs des relectures » (fiche 19, PR #64, fusionné le 3 novembre 2026) ; **le lot « Correctifs de la confrontation 2 » est fait et fusionné** : c'est lui qui tranche avec le parent et applique **la durée des séances d'additions** (`docs/ECARTS-SPEC-2.md`, écart 2.6), dont la décision doit être écrite dans `docs/JOURNAL-CONCEPTION.md` (voir « La place dans la séance »). Sinon, s'arrêter et le dire au parent. Les illustrations ne sont pas un prérequis (voir « Les illustrations »).

**Ce qui a changé sur `main` depuis la maquette** (30 octobre 2026), à prendre en compte : les lots 14 à 19 (le 19, PR #64, fusionné le 3 novembre 2026 : sans phrase nouvelle, il ne change pas le poids de la voix), en particulier les **réserves d'étoiles** à côté du compteur (fiche 17 ; `docs/SPEC.md`, section 10) et les **prix de la boutique réglables** (fiche 15), calibrés par une simulation qui ne connaissait pas encore les problèmes ; la voix pèse désormais 82,2 Mo (voir « Voix »). La maquette et ses captures ne montrent pas les réserves.

**Le contenu** (tout ce qui se règle dans `app/content/`, rien dans le moteur) :

- **La banque** : `art/problemes/enonces.json` (200 énoncés) est reprise dans `app/content/problemes.json`, qui devient la seule source ; ses contrôles (`art/problemes/verifier.mjs` : réponses, calculs, aides, niveaux, difficultés, ponctuation, mots des corrections) deviennent un test unitaire qui lit `app/content/problemes.json`. Chaque énoncé a son identifiant, sa structure, son niveau, sa difficulté, son contexte, son objet (et son contenant), ses phrases (énoncé, question, correction), ses données, sa réponse, son calcul et son aide (`barres`, `comparaison`, `groupes`, `etapes`).
- **Les niveaux et les réglages** : `app/content/module7.json`.

**Les niveaux** (`art/problemes/verifier.mjs`, fonction `niveau` ; nombre d'énoncés de la banque) :

| Niveau | Ce qui est travaillé | Énoncés |
| --- | --- | --- |
| 1 | ajouter, enlever (réunion et transformation, le tout ou la fin inconnus), jusqu'à 10 | 20 |
| 2 | les mêmes, jusqu'à 20 (**niveau de départ**) | 20 |
| 3 | groupes égaux et partage, petits nombres, **en manipulant les objets** | 14 |
| 4 | chercher une partie ou le changement, jusqu'à 20 | 14 |
| 5 | comparer (« de plus », « de moins »), jusqu'à 20 | 24 |
| 6 | les structures des niveaux 1, 2 et 4, jusqu'à 100 | 35 |
| 7 | groupes égaux et partage, jusqu'à 50 | 35 |
| 8 | le début inconnu ; comparer au-delà de 20 | 22 |
| 9 | deux étapes | 16 |

- **Le niveau de départ** est le **niveau 2** (décision du parent : 2,5/3 aux problèmes à l'évaluation de septembre ; le niveau 1 l'ennuierait), **réglable dans l'espace parent** (1 à 9), comme le point de départ des autres exercices (section 12) ; le niveau 1 reste accessible par « choisir ».
- **La montée** : la règle commune (section 9 : 8 bonnes réponses sur les 10 dernières du niveau, au plus une aide), **sur deux jours au moins**, comme la multiplication. Pas de voie rapide (la vitesse n'est pas l'objet de l'exercice). **Les réponses de l'étape fixe comptent** pour la montée (décision du parent : sinon le niveau ne bouge jamais quand l'exercice n'est pas choisi), comme celles de l'exercice choisi.
- **La répétition** (décision du parent ; simulée avant le code) : un énoncé ne revient pas dans la même séance, ni avant que tous ceux de son niveau soient passés ; un énoncé manqué revient à une séance suivante, avant les autres. La règle « une réponse qui varie » (section 9) s'applique à l'exercice choisi ; `tests/recette-fonctionnelle/b-sequences.mjs` est étendu au module 7.

**La place dans la séance** (décision du parent : les deux) :

- **L'étape fixe « Problème du jour »**, déjà prévue dans `seance.json` (`{ "id": "probleme", "actif": false }`, entre le défi et la récompense) : activée, **1 à 2 problèmes en 1 min 30** (la durée prime, comme partout), au niveau de l'enfant, au cran de la séance. **Ses 1 min 30 sont prises sur la notion du jour** (6 min aujourd'hui, donc 4 min 30), pour que l'étape ne soit presque jamais sautée faute de temps : une étape pas encore commencée quand le temps est écoulé est sautée (section 2). **Mesure à donner dans la demande de fusion** : la proportion de séances où l'étape est sautée, par profil et par rythme (`tests/sim-seances.mjs`, étendu), et la durée de la séance avant et après ; au-delà d'une séance sur vingt, s'arrêter (voir plus haut). **Avec la décision sur l'écart 2.6** (prise et appliquée par le lot « Correctifs de la confrontation 2 », avant ce lot) : dans les séances d'additions des petites familles, la notion du jour s'arrêtait avant ses 6 min quand la famille était épuisée (séances de 5 à 9 min avec « jouer » pour l'enfant en difficulté, mesure de `docs/ECARTS-SPEC-2.md`) ; la session part de la règle telle que ce lot l'a laissée (sans la rouvrir), puis mesure, dans ces séances en particulier, la durée de la séance et celle de l'étape fixe, avant et après le lot ; un écart à la durée visée (9 à 11 min avec « jouer », section 2) que la décision n'a pas prévu est décrit au parent dans la demande de fusion, sans changer la règle. Elle a sa place sur la frise (un pictogramme nouveau, dessiné dans l'atelier). Elle n'a pas lieu quand la séance du jour est déjà l'exercice « Problèmes », ni en entraînement libre. Elle est désactivable dans l'espace parent, comme le défi record (activée par défaut).
- **Le septième exercice** dans « choisir » (après l'étal) : sa tuile, ses 9 plaques de niveau, sa légende pour le parent, l'entraînement libre ; **hors de la rotation de « jouer »** (`alternance.horsRotation`) : l'étape fixe donne déjà un problème chaque soir ; le parent peut l'imposer pour une séance, comme les voiliers.
- **Le nombre de problèmes par soir** : simulé par la conception (`art/problemes/sim-niveaux.mjs`, départ au niveau 2, règle commune) : l'enfant de référence (2,5/3), à deux séances par semaine, parcourt les niveaux 2 à 9 en environ **58 semaines à un problème par soir** (il atteint le niveau 6 fin juin), **29 semaines à deux** (fin juin) ; à cinq séances par semaine, 23 et 12 semaines. La session refait cette simulation avec la vraie séance (le nombre moyen de problèmes que tient l'étape en 1 min 30, les séances « choisir ») et donne dans la demande de fusion **le temps pour parcourir les 9 niveaux** à 1 et à 2 problèmes par soir, par profil.

**L'écran** (la maquette, `art/problemes/index.html`) : l'illustration du lieu dans un cadre de nacre en haut (620 × 350, de x 496 à 1116 et de y 116 à 466) ; au bas de l'illustration, une **étiquette par donnée** (le nombre et l'objet dessiné) et la **plaque de la réponse** (« ? » rouge, puis ce qui est tapé, verte quand c'est juste) ; dessous, le pavé, le coquillage et « je ne sais pas » à leurs places habituelles (`modules/facts/screen.js`) ; la mascotte, sa bulle, la maison, les étoiles comme partout, **avec les réserves d'étoiles** (fiche 17 : deux cases de 68 × 100 px à droite du compteur, x 1136 à 1276, y 22 à 122, `session/reserves.js`, `CASE`), absentes de la maquette : elles restent hors du cadre de l'illustration (qui s'arrête à x 1116), **visibles mais inertes pendant le problème**, à l'étape fixe comme dans l'exercice (comme pendant les autres exercices : le seul toucher hors réponse reste la mascotte), et les étiquettes, le partage glissé et l'aide ne s'en approchent pas ; à vérifier aussi sur `petit-smartphone`. Trois données : les étiquettes rétrécissent pour tenir sur une ligne (capture 09). L'aide prend la place du pavé.

**Le déroulement d'une question** :

1. La voix dit l'énoncé phrase par phrase ; **chaque étiquette s'allume quand sa phrase est dite** (décision du parent), puis la question ; le pavé répond dès le début.
2. **Toucher une étiquette redit sa phrase** (sans phrase nouvelle) ; toucher la mascotte redit l'énoncé entier et la question (réécouter, compté comme partout). La relance (12 s, 25 s) comme partout.
3. Juste : la plaque passe au vert, réaction de la mascotte, la correction n'est pas dite (une phrase courte de bravo, celles qui existent).
4. Faux : le code d'erreur, sa phrase s'il en a une, puis **l'aide** : le schéma en barres (problèmes additifs ; deux schémas numérotés pour les deux étapes) ou les objets groupés (groupes égaux, partage) ; puis la correction dite dans l'histoire (le champ `correction` de l'énoncé, décision du parent) et le calcul écrit sur une plaque (« 23 − 9 = 14 ») ; la question revient plus loin (section 9).
5. « Je ne sais pas », « passer » (exemple, correction, aide), la pause et la reprise à la question près : comme partout (sections 2 et 9).

**Les objets** (décision du parent) :

- **Au niveau 3**, les objets sont la question elle-même : au **partage**, l'enfant fait glisser les objets un à un dans les contenants (capture 07), puis tape la réponse ; aux **groupes égaux**, les groupes sont montrés formés, l'enfant les compte ; la correction compte par bonds (5, 10, 15, 20, capture 06).
- **Aux niveaux suivants**, les objets ne viennent qu'en aide (au coquillage, ou après une erreur).

**Les crans** (section 4 ; décision du parent) :

- **plus facile** : pas de schéma d'emblée (il montrerait l'opération avant que l'enfant ait cherché, et c'est justement la compétence travaillée) ; l'énoncé est **redit phrase par phrase avec ses étiquettes**, et **les données sont dessinées en objets** (une collection par étiquette, sans disposition qui suggère l'opération ; au-delà de 20, par dizaines : un paquet de dix et les objets seuls) ; le schéma au coquillage et après une erreur, comme au cran conseillé ;
- **conseillé** : les étiquettes ; le schéma (ou les objets) au coquillage et après une erreur ;
- **plus dur** : sans coquillage ; l'aide seulement après une erreur ;
- **très dur** : sans coquillage, et les énoncés des mêmes structures pris une difficulté au-dessus (au niveau 2, ceux du niveau 6 de même structure ; là où il n'y a pas de difficulté au-dessus, les plus difficiles du niveau).

**Les erreurs** (décision du parent ; comptées dans l'espace parent, comme NSP) :

| Code | Erreur | Exemple | Ce qui est dit avant l'aide |
| --- | --- | --- | --- |
| P1 | la mauvaise opération (a ajouté au lieu d'enlever, ou l'inverse) | 23 et 9 → 32 | rien de plus (le schéma le montre) ; pour une comparaison : « Attention : « de plus » ne veut pas dire qu'il faut ajouter. » |
| P2 | a redit un nombre de l'énoncé | → 23 | « Tu as redit un nombre de l'histoire. Il faut calculer. » |
| P3 | la bonne opération, une erreur de compte (à 1 ou à 10 près) | 23 − 9 → 15 | « Le bon calcul, mais une petite erreur de compte. » |
| P4 | deux étapes : la réponse de la première étape | → 6 au lieu de 12 | « C'est la réponse de la première étape. Il en reste une. » |

La même erreur deux fois dans une séance relance la leçon (une fois), comme partout.

**La leçon « Le schéma en barres »** (L19, la suivante des numéros ; fait partie du lot, décision du parent) : une histoire courte, ses deux données, le tout et ses deux parties qui se dessinent ; « on connaît les deux parties : on les ajoute » ; puis une histoire où l'on enlève (« on connaît le tout et une partie : on enlève la partie ») ; le « ? » à sa place, trouvé. Suivie de « À toi ! » vers le niveau 2. Dans le menu des leçons, une rangée « problèmes ». Son texte et ses images sont faits par la session (choix de la session, à revoir par le parent).

**Les dessins** (style A ; `art/src/canvas-core/sea/problemes.ts`, la planche `node art/tools/still.mjs problemesSheet`) :

- **fabriqués à l'avance**, dans les planches de l'application (`art/tools/export-app.mjs`) : les 13 objets, les 5 contenants et l'anneau de corde, le cadre de l'illustration ; **à dessiner dans le lot** : la tuile de l'exercice, le pictogramme de la frise (l'étape et l'exercice), les 9 plaques de niveau, la rangée et la tuile de la leçon ;
- **dessinés une fois par question** dans un canvas mis en cache, avec les primitives de `runtime.ts` (comme la ligne graduée) : les étiquettes, la plaque de la réponse, la plaque du calcul, le schéma en barres, la comparaison, la disposition des objets ;
- **la bulle** déclare à `engine/bulle.js` (`eviter`) les étiquettes, la plaque de la réponse et l'aide : elle peut couvrir le haut de l'illustration (le décor), jamais ce dont parle la voix.

**Les illustrations** (décision du parent : une par lieu, 22 lieux ; `art/problemes/contextes.json`) : **générées par le parent**, avec le prompt de chaque lieu et l'image de l'étal en référence, et déposées dans `art/problemes/sources/<lieu>.png` (ou `.jpg`, 1920 × 1080). Un outil de l'atelier, `art/tools/export-problemes.mjs`, les recadre et les réduit en WebP (@1x et @2x) dans `app/assets/problemes/`, et les ajoute à la liste du service worker. **L'étal** reprend l'image de l'étal du pêcheur (`art/etal/sources/etal-beau-temps.jpg`), déjà là. **Un lieu sans image** (le parent ne les a pas toutes faites au moment du lot) : une image de remplacement neutre (le papier du cadre, sans texte), et la liste des lieux qui manquent dans la demande de fusion ; l'image arrivera par une petite demande de fusion, sans toucher au moteur.

**Récompenses** : les règles de la section 10 (étoiles selon le cran, erreur corrigée, niveau franchi), à l'étape fixe comme dans l'exercice. Le module 7 change ce que l'enfant gagne dans l'année : jusqu'à 8 étoiles arc-en-ciel de plus (un niveau franchi, du niveau 2 au niveau 9), qui suivent la règle de réserve (une gardée par zone fermée) ; des étoiles de mer gagnées au problème du jour au lieu de 1 min 30 de notion du jour. **Les prix de la boutique ne sont pas changés par le lot** (une décision du parent, fiche 15) : la session refait la simulation finale de la fiche 17 (`tests/sim-boutique.mjs`, étendu au module 7 : chaque niveau de prix, profils `reel`, `sait`, `diff`, à 2, 3 et 4 séances par semaine ; créatures, date de la collection complète, séances sans rien de nouveau en vitrine, étoiles arc-en-ciel gagnées, utilisées pour les zones et pour faire briller, restantes) et la compare à celle de la fiche 17 (`docs/maquettes/reserves/simulation.md`). **Ce qui peut bouger** (hypothèse de la conception, à mesurer) : un problème demande bien plus de temps qu'un fait d'addition (l'énoncé lu, puis la recherche), donc le problème du jour rapportera vraisemblablement **moins d'étoiles de mer** que les 1 min 30 de notion du jour qu'il remplace (1 à 2 bonnes réponses au lieu d'une dizaine) ; la demande de fusion donne les étoiles de mer gagnées par séance, avant et après, par profil et par cran. La ligne la plus serrée de la fiche 17 est le niveau de prix « 2 séances », profil `reel`, à 2 séances par semaine (collection complète le 14 juin 2027) : c'est elle qu'il faut regarder en premier ; les étoiles arc-en-ciel de plus, elles, ne peuvent que desserrer les zones et faire briller. Si un niveau ne tient plus ses critères (fiche 15, point 4 : presque exactement les arrivées de la semaine, la collection complète en juin), le tableau et une proposition vont en tête de la demande de fusion, pour le parent.

**Espace parent** : un bloc « Module 7 · Les problèmes » (niveau, niveaux acquis, historique, semaine par semaine), les codes P1 à P4 et NSP dans le journal des erreurs, l'énoncé de chaque réponse (son identifiant et sa question) dans le détail de la séance ; les réglages : **niveau de départ** (1 à 9, 2 par défaut), **étape « Problème du jour »** (oui par défaut) ; le module 7 parmi les notions qu'on peut imposer.

**Voix** — **aucune voix n'est fabriquée dans ce lot** (`CLAUDE.md`, « Voix ») :

- le **plafond de la voix passe de 85 à 95 Mo** (décision du parent du 30 octobre 2026) : le test `tests/unit/voix.test.mjs` est modifié pour cela, avec la décision citée dans son titre (c'est une décision du parent, pas un moyen de faire passer les tests). **Elle ne vaut que tant que la voix reste Chatterbox** : si le parent change de voix (essais Gemini, `tools/voix/essais/`), toute la voix sera refaite et le plafond recalculé ;
- les phrases : les énoncés, les questions et les corrections de la banque, les phrases communes proposées (`art/problemes/phrases.mjs`, `COMMUNES` : la consigne, les objets, le schéma, les deux étapes, les erreurs), plus celles du lot (noms de l'exercice et des niveaux, la leçon L19, la frise, les réglages) ; estimation de la conception : **868 phrases, environ 7,6 Mo** (`docs/maquettes/problemes/PHRASES.md`, refait le 3 novembre 2026 sur la voix de `main`) ; la voix pèse aujourd'hui **82,2 Mo** (toutes les phrases des lots 15 et 17 fabriquées ; 81,2 Mo le 30 octobre) : après le lot, environ **89,8 Mo**, soit **5,2 Mo de marge** sous 95 Mo (6,2 Mo le 30 octobre), avant les phrases propres au lot (noms, niveaux, L19, frise, réglages) ; la demande de fusion donne le poids réel restant ;
- l'énoncé est dit **phrase par phrase** (une phrase, un fichier) ; les nombres en chiffres dans le texte, écrits en lettres par l'outil de la voix ;
- la demande de fusion donne la liste exacte des phrases nouvelles, leur nombre et leur poids estimé.

**Recette, en plus de la méthode commune** :

- tests unitaires : la banque (les contrôles de `art/problemes/verifier.mjs`), les niveaux, la montée (étape fixe comprise), la répétition, le classement des erreurs P1 à P4, le cran « plus facile » (jamais de schéma avant une erreur ou le coquillage) ;
- la simulation de la boutique (`tests/sim-boutique.mjs`, voir « Récompenses ») ;
- la simulation (`tests/sim-seances.mjs`, étendu au module 7) : **la proportion de séances où l'étape est sautée** et **le temps pour parcourir les 9 niveaux** à 1 et 2 problèmes par soir, par profil, à 2 et 5 séances par semaine ; les séquences lues ;
- un parcours `tests/e2e/problemes.mjs`, captures en 1280 × 800 et 1920 × 1200 : l'étape fixe dans une séance « jouer » ; l'exercice choisi ; l'énoncé et ses étiquettes qui s'allument ; toucher une étiquette ; la réponse juste ; chaque erreur P1 à P4 et son aide (barres, comparaison, deux étapes) ; le partage manipulé et les groupes égaux au niveau 3 ; chaque cran ; « je ne sais pas » ; la pause et la reprise ; la leçon L19 ; un lieu avec image et un lieu sans image ; l'espace parent ;
- sur le banc Android (profil `s5e`, et `petit-smartphone` pour l'écran de l'exercice : les étiquettes et le glisser du partage) ;
- relecture indépendante (méthode commune).

**Questions ouvertes, avec leur valeur par défaut** (à confirmer par le parent, dans `docs/IDEES.md` à la fin du lot) :

- **Deux problèmes par soir, ou un ?** Par défaut : 1 à 2 en 1 min 30, la durée prime. À un problème par soir, l'enfant de référence n'atteindrait que le niveau 6 en fin d'année (simulation de la conception) ; si la vraie séance n'en tient qu'un en moyenne, la demande de fusion le dit et propose : plus de temps pour l'étape, ou une règle de montée plus courte pour les problèmes (4 bonnes sur les 5 dernières : 24 semaines à un problème par soir, mais une enfant en difficulté passe plus souvent un niveau par chance).
- **Les rôles familiaux** : le parent relit `docs/maquettes/problemes/ENONCES.md` et signale ceux à changer (décision du 30 octobre 2026) ; le changement d'un rôle ne touche que le contenu et la voix de la phrase.

### 21. Lot « Correctifs de la confrontation 2 »

**Origine** : la deuxième confrontation de la spécification avec le code (`docs/ECARTS-SPEC-2.md`, 29 octobre 2026), tranchée par le parent le 3 novembre 2026. Lancé dans le même bloc que le lot « Problèmes » (fiche 20), qui le suit dans la même branche et la même demande de fusion : un commit par étape ; entre les deux lots, les tests rapides (`npm test`, la simulation des séances, `b-sequences.mjs --test`) ; la recette complète une seule fois, à la fin du bloc.

1. **Spécification datée (le code a raison)** : la proposition du rapport pour 2.7, 3.4, 3.5, 3.7, 6.13, 7 quater.1 (avec le poids actuel de la voix), 7 quater.2, 8.2, 9.5, 9.6, 9.7, 9.8, 9.10 et 10.5, écrite dans `docs/SPEC.md` ; les 8 comportements de la dernière partie du rapport, tels quels, sauf le n° 2, modifié par 3.8. Vérifier que ces règles n'ont pas changé depuis le rapport (fiches 14 à 20).
2. **Code à revoir** : 9.9, le pavé de l'étal et les cases des tables jugent le rebond à l'heure du toucher (`e.timeStamp`), avec un parcours de non-régression sur le banc ralenti (« 11 » tapé vite reste « 11 ») ; 7 ter.2, pas d'exemple guidé au cran « très dur » à la multiplication.
3. **Décisions** :
   - 2.6 : quand la famille en cours est épuisée avant la moitié du temps de l'étape, la notion du jour se termine sur des révisions de faits déjà vus des autres familles (dus en premier, selon la révision espacée), en respectant l'espacement de 4 questions ; la séance retrouve sa durée visée de 9 à 11 minutes ;
   - 6.10 : l'exception à la limite des faits nouveaux est plafonnée à 8 faits nouveaux par séance au total ; au-delà, révisions comme en 2.6 ;
   - 6.11 : l'espacement de 4 questions est gardé ; la règle devient « environ 80 % des questions sur la famille en cours, moins pour les familles de moins de 10 faits » ;
   - 6.12 : les calculs qui tombent sur la dizaine supérieure (24 + 6, 17 + 3, 45 + 5) entrent au calcul rapide ; la session choisit le niveau (4, 7 ou un niveau nouveau), le justifie et compte leurs phrases ;
   - 7 ter.1 : l'exemple guidé de la multiplication seulement au premier passage d'un niveau, jamais au cran « très dur » ;
   - 3.6 : le défi record est gardé après « À toi ! » ; l'écrire ;
   - 3.8 : l'entraînement libre qui suit une leçon commence par les exemples guidés de l'exercice associé, comme la séance du jour.
4. **Ajouté par le parent le 3 novembre 2026** : l'écran de démarrage écrit la date de la dernière fusion à la place de l'année et le numéro de la demande de fusion divisé par 100 à la place de l'empreinte (« 03/11/2026 · js2c · version 0.72 » ; la 100 donnera 1.00).

**Mesures avant et après dans la demande de fusion** : la durée des séances d'additions, la part de la famille en cours, les faits nouveaux par séance ; profils `reel`, `sait`, `diff`, à 2 et 3 séances par semaine (`tests/recette-fonctionnelle/mesure-additions.mjs`). `docs/ECARTS-SPEC-2.md` marqué « tranché le 3 novembre 2026, appliqué par ce lot ».

### 22. Lot « Correctifs du 5 novembre » (lot court)

**Origine** : les constats et décisions du parent du 5 novembre 2026, après l'essai sur la tablette du bloc « Correctifs de la confrontation 2 » puis « Problèmes » (PR #73).

**D'un seul tenant**, avec la recette sur le banc Android (profil `s5e`, et `petit-smartphone` pour les écrans touchés).

1. **La musique hors séance** (change la décision du parent du 6 octobre 2026, 2.4 et 11.2) : une musique d'ambiance démarre au toucher de l'écran de démarrage (le premier son permis par Android) et joue à l'accueil, à l'écran de choix, au menu des leçons, dans la boutique, le récif et l'album ; la séance garde sa propre musique, tirée au hasard ; les enchaînements se font en fondu, sans trou ni superposition ; pas de musique dans l'espace parent ; mêmes réglages du parent (musique oui/non, volume), même baisse sous la voix.
2. **La boutique pendant une séance en pause** : le bouton de la boutique est aussi dans le récif visité depuis l'accueil en pause (avant : hors séance seulement). L'achat ne touche pas à la séance en pause ; la reprise par « continuer » reste exacte.
3. **La mascotte redit la bonne consigne dans les problèmes** : au partage manipulé (niveau 3, les pommes dans les assiettes), la mascotte touchée redisait la consigne précédente (« Choisis ton niveau… ») parce que `voice.instruction` n'était posé qu'après le partage (`modules/problemes/screen.js`, `raconter`). La consigne (l'histoire et la question) est posée dès le début de l'histoire, pour toutes les formes de problème. Les autres exercices sont vérifiés : à chaque instant où l'enfant peut toucher la mascotte, elle redit la consigne de l'écran visible. Un parcours de non-régression touche la mascotte à chaque phase.
4. **La prononciation** : « Plus c'est dur, plus tu gagnes d'étoiles ! » était dit « plusse c'est dur, plu… ». L'écriture « Plu c'est dur, plu tu gagnes d'étoiles ! » est ajoutée à `tools/voix/ecritures.json`. Toutes les phrases de l'inventaire où « plus » n'est pas l'addition (« plus … plus », « le plus », « ne … plus », « de plus » sans nombre) sont listées dans la demande de fusion, pour que le parent les écoute.
5. **Les compteurs en haut à droite** : les trois (étoiles de mer, arc-en-ciel, diamant) sur une seule ligne, chaque étoile à gauche de son nombre, à la même hauteur et à la même taille ; l'étoile de diamant affichée même à 0. Captures à 1280 × 800 et sur `petit-smartphone`, regardées.
6. **Le récif** : les trois compteurs y sont affichés aussi (à la même place, sans couvrir une créature touchable ni un bouton) ; le bouton « réécouter » du récif devient une petite tête de la mascotte (une image tirée de ses clips), au lieu du haut-parleur.
7. **L'accueil** : le galet de l'album est retiré (l'album reste ouvert depuis le récif) ; de même à l'accueil en pause ; les galets restants se répartissent.

**Documents** : `docs/SPEC.md`, le guide du parent, le journal de conception ; les phrases à fabriquer dans la demande de fusion.

**Recette du lot** : la méthode commune, sur le banc Android ; un parcours `tests/e2e/correctifs-5-novembre.mjs` (la musique et ses enchaînements, la boutique en pause et la reprise, les compteurs, le récif, l'accueil ; 1280 × 800, 1920 × 1200, `s5e`, `petit-smartphone`) et un parcours `tests/e2e/consignes-mascotte.mjs` (la mascotte touchée à chaque phase).

### 23. Lot « Suites des correctifs du 5 novembre » (lot court)

**Origine** : les réponses du parent, le 6 novembre 2026, aux questions ouvertes de la PR #75 (lot « Correctifs du 5 novembre »).

**D'un seul tenant**, avec la recette sur le banc Android (profil `s5e`, et `petit-smartphone` pour les écrans touchés).

1. **La réserve arc-en-ciel est montrée à 0, comme le diamant** : les trois compteurs sont toujours visibles (accueil, récif, boutique, séance). Touchée à 0, la mascotte dit quelque chose de juste, sans « Tu as 0 étoiles ».
2. **L'album** : son bouton, dans le récif, devient un dessin de livre de cartes (dessiné dans l'atelier, dans le style des autres boutons) ; la sortie de l'album, qui ramène au récif, devient un dessin du récif au lieu de la maison.
3. **La musique d'ambiance reste « Les profondeurs »** (rien à changer ; la spécification le dit comme une décision du parent).
4. **La phrase du diamant à 0 reste « Viens jouer souvent : tu en gagneras une ! »** : pas de règle exacte pour l'enfant (rien à changer).

**Documents** : `docs/SPEC.md`, le guide du parent, le journal de conception ; les phrases à fabriquer dans la demande de fusion (normalement aucune).

**Recette du lot** : la méthode commune, sur le banc Android ; un parcours `tests/e2e/suites-5-novembre.mjs` (les trois compteurs à 0 à l'accueil, dans le récif, la boutique et la séance ; la réserve arc-en-ciel à 0 touchée ; le livre de cartes ; la sortie de l'album par le récif ; 1280 × 800, 1920 × 1200, `s5e`, `petit-smartphone`).

### 24. Lot « Mise en scène des problèmes »

**Origine** : le constat du parent du 5 novembre 2026 (l'écran des problèmes vide à 80 % : le grand cadre de l'illustration, encore un fond de papier ; « 3 sachets de 6 gourmandises » ne montrant qu'un petit biscuit). **Maquette validée le 6 novembre 2026**, avec les douze recommandations : `docs/maquettes/problemes-scene/PROPOSITION.md` (section 6), `art/problemes/mise-en-scene/` ; précision du même jour : les lieux sont générés en 16:9 (Nano Banana ne propose pas le 21:9), le cinquième du haut sans détail, et recadrés par le haut.

**D'un seul tenant**, après la fusion de la PR #75, dans la PR #76, avec la recette sur le banc Android (profil `s5e`, et `petit-smartphone` pour l'écran des problèmes).

1. **La scène** : 884 × 374 (x 244 à 1128, y 106 à 480), l'image du lieu 860 × 350 ; le pavé, le coquillage et « je ne sais pas » à leur place ; la bande de la bulle (en haut à gauche) ne reçoit que le décor.
2. **Les objets de l'histoire** (`art/problemes/mise-en-scene/objets.json`) posés par l'application : personnages et animaux qui agissent une fois, contenants et groupes en nombre exact, fermés et marqués de ce qu'ils contiennent, dépôts nommés ; « tu » jamais dessiné ; les objets d'une phrase apparaissent avec elle. La scène de chaque énoncé est écrite dans la banque. **Un objet sans image** : son étiquette seule ; **un lieu sans image** : le papier du cadre.
3. **Les étiquettes** sur les objets qu'elles décrivent (sur le sol du lieu quand il n'y a pas d'objet) ; **la plaque de la réponse** sur le dépôt de la réponse.
4. **Les unités** cachées tant qu'il faut les trouver ; montrées à la correction jusqu'à 20 ; au cran « plus facile », sur le sol (une collection par étiquette) ; au partage manipulé, dans les contenants de la scène.
5. **L'aide** : à la place du pavé, comme avant ; les groupes comptés par bonds sur les contenants de la scène ; pendant l'aide et la correction, les étiquettes de la scène aux couleurs de leur barre.
6. **L'outil de l'atelier** (`node art/tools/export-problemes.mjs`, une seule commande) : les lieux (`art/problemes/sources/<lieu>.jpg|png`) recadrés à 860 × 350, collés en bas (le haut retiré, jamais le sol), @1x et @2x ; l'étal recadré autour de sa glace ; les objets (`art/problemes/mise-en-scene/sources/<objet>[-<variante>].png`) détourés (fond vert, ou magenta), cadrés, réduits à leur hauteur dans la scène, @1x et @2x ; la liste de ce qui a son image. Puis `node tools/precache.mjs`.
7. **Les lieux revus** (`lieux.json`) reportés dans `art/problemes/contextes.json`.

**Documents** : `docs/SPEC.md` (section 7 quinquies), `docs/ARCHITECTURE.md`, `docs/GUIDE-PARENT.md` (déposer les images, la commande), `CLAUDE.md` (l'exception des objets des problèmes), le journal.

**Recette du lot** : la méthode commune, sur le banc Android ; le parcours `tests/e2e/problemes.mjs` étendu (la scène de chaque structure, l'aide, la correction, le partage dans la scène, un objet et un lieu sans image ; 1280 × 800, 1920 × 1200, `s5e`, `petit-smartphone`).

### 25. Lot « Nouveaux boutons, mascotte du récif et étoiles »

**Origine** : décisions du parent du 7 novembre 2026. Le parent a généré 13 images de boutons avec Nano Banana (verre bombé, anneau gris épais, fond vert uni), déposées dans `art/boutons/sources/` (01 à 13, jamais modifiées).

**D'un seul tenant**, une seule demande de fusion, avec la recette sur le banc Android (profil `s5e`, et `petit-smartphone` pour les écrans touchés). Les décisions qui peuvent attendre sont prises au plus simple, notées dans la demande de fusion.

1. **Les nouveaux boutons** (nouvelle exception à la règle « tout est dessiné dans l'atelier », écrite dans `CLAUDE.md`) :
   - 01, une planche de 7 boutons : en haut, de gauche à droite, la ligne graduée (tortue), les faits d'addition (ardoise), le calcul rapide (mur orange et poisson), les voiliers ; en bas, la multiplication, l'étal, les problèmes : les tuiles des exercices de l'écran « choisir » ;
   - 02 le récif (galet de l'accueil, et partout où le dessin du récif sert, dont la sortie de l'album) ; 03 la boutique ; 04 l'album (le livre de cartes, dans le récif) ; 05 revenir à l'accueil (partout où la maison sert) ; 06 choisir ; 07 les leçons ; 08 jouer (et « continuer ») ; 09 à 12 les zones de l'album (lagon, récif de corail, grand large, abysses) ; 13 encore ;
   - un outil de l'atelier (`node art/tools/export-boutons.mjs`, sur le modèle de `export-problemes.mjs`) détoure chaque image (le vert du fond mesuré image par image), découpe la planche, recadre chaque bouton sur son cercle exact et produit les images @1x et @2x de l'application, à la taille de chaque bouton ;
   - les boutons sans image nouvelle gardent leur dessin ; ils sont tous relevés, avec pour chacun un prompt Nano Banana prêt à coller (`docs/maquettes/boutons/PROMPTS.md`, un prompt = une image, avec le nom du fichier à rendre) ;
   - les boutons étant ronds : la zone tactile, l'entourage de sélection, le halo, la lueur « invite » et la lueur de l'exercice conseillé suivent un cercle exact, centré sur le bouton, sans déborder sur un voisin ;
   - la lisibilité de chaque bouton vérifiée à sa taille réelle (1280 × 800 et `petit-smartphone`) : planche de captures regardée, avec les écrans entiers (accueil, accueil en pause, choisir, récif, album, boutique).
2. **La mascotte vivante dans le récif** : à la place de la petite tête fixe (`app/assets/tete/tete-mascotte.webp`), d'abord la vraie mascotte (`engine/mascotte.js`, ses deux lecteurs vidéo, sans en créer d'autres), réduite, avec ses gestes d'attente et sa parole quand on la touche. Le temps d'image du récif mesuré dans chaque zone sur le profil `s5e`, avec et sans elle : gardée si le récif reste sous 33 ms et ne s'allège pas plus qu'avant ; sinon, une courte boucle d'images tirée de ses clips, et la vidéo seulement le temps de sa phrase. Elle ne cache ni créature touchable ni bouton.
3. **La phrase « Tu n'as pas encore d'étoile arc-en-ciel. »** pour la réserve arc-en-ciel à 0 quand toutes les zones sont ouvertes.
4. **Les étoiles arc-en-ciel et de diamant se distinguent en petit**, en gardant la forme d'étoile : l'arc-en-ciel à bandes de couleur vives, le diamant bleu pâle à facettes avec un éclat blanc ; partout où elles apparaissent (compteurs, récompense, boutique, récif) ; captures en petit et en grand.
5. **Décisions du parent** : pas de flèche sur la sortie de l'album ; pas d'agrandissement des boutons pour le téléphone.

**Documents** : `docs/SPEC.md`, `docs/ARCHITECTURE.md`, le guide du parent (déposer une image de bouton, la commande), le journal de conception, `CLAUDE.md` (l'exception des boutons) ; mesures, captures, décisions et phrases à fabriquer dans la demande de fusion.

**Recette du lot** : la méthode commune, sur le banc Android ; un parcours `tests/e2e/nouveaux-boutons.mjs` (chaque écran touché, la zone tactile ronde, l'entourage, les lueurs, la mascotte du récif, les étoiles ; 1280 × 800, 1920 × 1200, `s5e`, `petit-smartphone`).

### 26. Lot « Double toucher qui valide, étoiles après la séance du jour »

**Origine** : demandes du parent du 27 novembre 2026, et ses décisions du 30 novembre sur les recommandations de la conception.

**D'un seul tenant**, une seule demande de fusion, avec la recette sur le banc Android (profil `s5e`, et `petit-smartphone` pour les écrans touchés). Les détails laissés à la session vont dans le journal et dans « Choix faits sans le parent ».

**1. Deux touchers valent la coche verte, sur les écrans de choix.**
- **Le principe** : partout où l'enfant **choisit** et confirme avec la coche verte, toucher deux fois le même choix revient exactement à le toucher, puis à toucher la coche. La coche reste, pour l'enfant qui la voit. C'est la règle des tuiles de l'écran « choisir » et des galets de l'accueil, étendue aux écrans qui demandaient encore la coche. La raison : l'enfant peut ne pas voir la coche.
- **Le sélecteur de difficulté** (les vagues et leurs étoiles, section 3) : deux touchers sur une vague la valident, et la séance démarre, comme avec la coche. Cela vaut aussi quand l'exercice a été choisi (« choisir », « Encore ! », « À toi ! ») : la règle « rien ne démarre sans la coche » devient « rien ne démarre sans la coche, ou sans un second toucher sur la même vague ». Un toucher isolé sur une vague ne fait toujours que la sélectionner et dire ce qu'elle rapporte.
- **La boutique : deux touchers sur une tuile achètent** (décision du parent, sans garde-fou), et de même pour « faire briller ». Le second toucher achète **même si la mascotte n'a pas fini de dire le prix**. Il n'achète que s'il y a assez d'étoiles et que la coche aurait été proposée. Sinon, il redit ce que c'est, comme aujourd'hui (« Il te manque N étoiles. », pas encore arrivée, légendaire, zone fermée). Aujourd'hui, toucher encore la tuile redit seulement ce que c'est : c'est cette règle qui change. Les garanties de l'achat restent celles de la fiche 10 : jamais à moitié, jamais deux fois. Un troisième toucher rapide n'achète pas une seconde fois.
- **Tous les autres écrans qui ont une coche de choix** : la session les recense (`docs/SPEC.md`, section 2.x et 3 ; le code) et applique la même règle. Elle donne la liste dans la demande de fusion.
- **Exclues, sans exception : les coches qui valident une réponse.** C'est la coche du pavé (additions, échauffement, calcul rapide, multiplication, dictée, problèmes…) et « J'ai payé » à l'étal. Deux touchers sur une touche du pavé écrivent deux chiffres, ils ne valident jamais la réponse. Deux touchers sur l'argent ne paient jamais.
- **Ce que dit la mascotte** : les consignes qui ne parlent que de la coche disent aussi le second toucher. Par exemple, au lieu de « Si tu es d'accord, touche la coche verte. » : « Si tu es d'accord, touche-la encore, ou touche la coche verte. » Même chose pour la consigne de la boutique et celle du sélecteur. Les phrases nouvelles sont listées (voix).

**2. Des étoiles après la séance du jour.**
- **Aujourd'hui** : l'entraînement libre (« Encore ! », ou « À toi ! » quand la séance du jour est faite) ne rapporte ni étoiles ni coquillages (section 10). Seule exception : une leçon choisie seule rapporte 3 étoiles, une fois par jour.
- **Désormais** : une fois la séance du jour faite (la lune), l'entraînement libre rapporte des étoiles de mer, à un **taux dégressif** :
  - **la 1re séance d'entraînement libre du jour : 70 %** des étoiles qu'elle aurait rapportées en séance ;
  - **la 2e : 50 %** ;
  - **la 3e et les suivantes : 30 %** (palier bas, sans plafond par jour : décision du parent, « si l'enfant veut jouer longtemps et accumuler des étoiles, libre à elle »).
- **Ce qui compte** : seulement les **bonnes réponses** (1 étoile, 2 pour une erreur corrigée), multipliées par le cran choisi, puis par le taux du palier. **Pas** de bonus de séance terminée (10 étoiles), ni de record, ni de série, ni de coquillage, ni de carte. L'étoile arc-en-ciel d'un niveau franchi suit la règle actuelle de l'entraînement libre, inchangée. Les leçons choisies seules gardent leur règle.
- **Les arrondis** : les étoiles s'accumulent en fractions dans un compteur caché, et l'enfant voit gagner une étoile entière dès que le compteur la franchit. Aucune fraction affichée, aucune étoile perdue par arrondi.
- **Ce qu'est une « séance » d'entraînement libre**, pour les paliers : du choix d'un exercice jusqu'au retour à l'accueil. **Choix de la conception, à confirmer par la session sur le code** : une séance libre qui dure, sans retour à l'accueil, passe aussi au palier suivant toutes les **10 minutes** (la durée d'une séance du jour). Sinon, rester des heures dans la même partie garderait 70 %, à l'inverse de l'intention du parent. Le réglage est dans le contenu (`cartes.json`), à 10 minutes par défaut.
- **Ce que voit l'enfant** : les étoiles volent vers le compteur comme en séance. La phrase d'entrée de « Encore ! » change : « Ici, on s'entraîne pour le plaisir » n'est plus vrai. Par exemple : « Tu veux encore jouer ? Choisis ! Tu gagnes encore des étoiles. » On ne parle pas des pourcentages à l'enfant. La phrase des 10 minutes (« Tu t'entraînes depuis longtemps ! ») reste.
- **L'espace parent** :
  - un réglage « **Étoiles après la séance du jour** », avec le choix entre « aucune » (la règle d'avant) et « dégressif 70 % · 50 % · 30 % » (par défaut). Les trois taux sont dans `cartes.json` ; le parent choisit entre ces deux options, sans saisir de pourcentage ;
  - dans l'historique, pour chaque séance libre, les étoiles gagnées et le taux appliqué.
- **La boutique** : en mode « Arrivages » (par défaut), le rythme des créatures nouvelles ne change pas (2 par semaine d'école). Des étoiles en plus n'accélèrent pas la collection : elles vont à « faire briller ». Le guide du parent dit qu'en cas de gros stock d'étoiles, le réglage des prix (2, 3 ou 4 séances par semaine) existe.
- **La simulation** (`tests/sim-seances.mjs`) : ajouter l'entraînement libre après la séance (par exemple 0, 10 et 20 minutes, 2 et 4 jours par semaine). Donner, pour chaque cas et avec ou sans le réglage : la date de la collection complète (hors légendaires), celle des brillantes, et le stock d'étoiles moyen en fin de semaine.

**Voix** : les phrases nouvelles (consignes de la coche, entrée de « Encore ! »), listées avec leur nombre. Aucune voix n'est fabriquée dans le lot.

**Documents** : `docs/SPEC.md` (sections 2, 3, 10 et 12), le guide du parent, le journal de conception.

**Recette du lot** : la méthode commune, sur le banc Android. En plus :
- des tests unitaires des paliers (70, 50, 30, les 10 minutes, le compteur de fractions, aucun bonus) et du réglage ;
- un parcours `tests/e2e/double-toucher.mjs` pour chaque écran de choix recensé, dont la boutique. Il vérifie : achat en deux touchers, sans étoiles assez, troisième toucher rapide, et qu'aucune coche de réponse (pavé, étal) ne se valide par un double toucher ;
- un parcours de l'entraînement libre après la séance du jour : trois séances libres de suite, et une séance libre de plus de 10 minutes, avec les étoiles comptées à chaque palier.

### 27. Lot « Quitter, bas du cou et réglages de décembre »

**Origine** : demandes et décisions du parent des 2 et 3 décembre 2026.

**D'un seul tenant**, une seule demande de fusion, avec la recette sur le banc Android (profil `s5e`, et `petit-smartphone` pour les écrans touchés). **Pas de point d'arrêt « maquette »** : le bas du cou est validé (`docs/maquettes/mascotte-cou/`) ; le reste ne change que des règles. Les questions de la fiche ont chacune une valeur par défaut : la session applique le défaut, et la demande de fusion les rappelle. Les détails laissés à la session vont dans le journal et dans « Choix faits sans le parent ».

**1. Un bouton « Quitter » à l'accueil.**
- **Pourquoi** (constat du parent) : l'application est en plein écran (`app/manifest.webmanifest`, `"display": "fullscreen"`). Pour la quitter, il faut faire glisser depuis le bord pour faire apparaître la barre d'Android, puis revenir à l'écran d'accueil d'Android. Quelqu'un qui n'a pas l'habitude ne le sait pas.
- **Où** : sur l'accueil, dans ses trois états (hors séance, après la séance du jour, en pause), et nulle part ailleurs. **Place proposée** : en haut à droite, sous les compteurs d'étoiles, à la taille du bouton de l'espace parent (108 px) ; c'est la place libre sur les captures en 1280 × 800. La session la vérifie en 1920 × 1200 et sur `petit-smartphone` (ni sur un galet, ni sur la bulle de la mascotte, ni sous les compteurs touchables).
- **En deux touchers, comme les galets** : un premier toucher le sélectionne (l'entourage corail, qui suit son cercle) et la mascotte dit « Quitter. Touche encore pour fermer l'application. » ; un second toucher, ou deux touchers rapides, quitte ; un toucher ailleurs le désélectionne. **Pas d'appui long ni de cadenas** : il doit être évident pour un adulte qui découvre l'application. Une enfant qui quitte par erreur ne perd rien (ci-dessous).
- **Ce que fait « quitter »** :
  1. la mascotte dit « À bientôt ! » ;
  2. tout est enregistré, comme quand l'application est tuée. Une séance en pause se reprend au lancement suivant, comme aujourd'hui après un rechargement (lot « Décisions sur les constats de l'agent ») ;
  3. la musique et la voix s'arrêtent, les lecteurs de médias sont libérés ;
  4. l'application appelle `window.close()`.
- **Une limite technique, à vérifier sur la tablette** : aucune interface du navigateur ne garantit la fermeture d'une application web installée. La norme HTML et MDN permettent à un script de fermer une fenêtre dont l'historique ne compte qu'une page ; l'application n'en ajoute pas (ni `pushState` ni ancre : la session le vérifie et l'ajoute aux tests). La conception n'a trouvé aucune documentation sur le comportement de Chrome Android pour une application installée en plein écran. La session vérifie sur le banc que l'appel est fait et ce qu'il donne ; **le parent vérifie sur la tablette**.
- **Si la fenêtre ne se ferme pas** (la page est encore visible 0,5 s après l'appel) : un écran « au revoir ». Le lagon figé et assombri, la lune, rien qui bouge (ni musique ni animation, pour la batterie). Pour l'adulte, un pictogramme du geste d'Android qui ramène à l'écran d'accueil (glisser depuis le bas de l'écran ; avec la barre à trois boutons, toucher le rond) et **une ligne écrite**, exception à « pas de texte à l'écran » parce qu'elle s'adresse à l'adulte : « Pour fermer, glisse depuis le bas de l'écran. ». Un toucher n'importe où ramène à l'accueil, tout réveillé (musique, voix). *Question au parent, défaut ci-dessus : cet écran et sa ligne écrite.*
- **Le journal technique** note chaque « quitter » : fermé ou non. C'est ce qui dira si `window.close()` marche sur la tablette.
- **L'image du bouton** : générée par le parent (prompt ci-dessous), déposée dans `art/boutons/sources/quitter.png`, ajoutée à `art/boutons/boutons.json`. En attendant, un dessin de l'atelier.

```text
Same style as the two attached button images: one round glossy glass button seen straight from the front, like a domed glass bubble set in a thick dark-grey ring (the same ring thickness, the same grey and the same thin black outline as in the attached images). The glass is a pale bluish white, with soft white reflections at the top left and a light rim reflection at the bottom right. Inside the glass, a small hand-drawn picture in a bold comic marker style: thick dark ink outlines, flat bright colours, one crisp shadow per shape, light from the top left, friendly and simple, like a French children's book.

Inside the button: a small wooden door painted sea blue, half open, seen from the front, with a round brass handle; a bold red curved arrow comes out of the open doorway and points to the right, as a clear "exit" sign.

The picture stays well inside the glass, never over the ring. The button is a perfect circle, centred, entirely visible, about 85 % of the width of the picture, with an even empty margin all around.

Background: one flat uniform pure green (#00FF00) colour from edge to edge: no gradient, no texture, no shadow under the button, nothing else.

Strictly no text, no letters, no numbers, no digits, no labels, no logo, no signature, no watermark.

Square picture (1:1).
```

(Joindre, comme pour les autres boutons, `art/boutons/sources/02.jpg` et `art/boutons/sources/08.jpg` : `docs/maquettes/boutons/PROMPTS.md`, « Méthode ».)

**2. Le bas du cou de la mascotte : un fondu et des bulles.**
- **La maquette validée** : `docs/maquettes/mascotte-cou/`. Son `README.md` donne toutes les valeurs, et `04-fondu-bulles-14s.mp4` est la référence du mouvement. Le parent a choisi le fondu avec des bulles parmi huit habillages, puis l'a fait reprendre trois fois. Les bulles ne doivent jamais sembler tenues dans un rectangle : elles passent derrière la tête, partent parfois plus bas, s'écartent en montant, sont plus nombreuses en bas qu'en haut, et les petites s'estompent d'elles-mêmes.
- **Où** : partout où la tête est montrée entière sur le fond sous-marin : l'accueil, l'écran « choisir », les leçons, les exercices sur le lagon, les problèmes, la récompense, la boutique (la mascotte en entier, à son échelle). **Pas à l'étal** : la mascotte y est rognée par la fenêtre de la cabane.
- **Aux voiliers** (une scène de surface : des bulles dans le ciel n'auraient pas de sens) : le fondu seul, sans la teinte de l'eau ni les bulles. *Question au parent, défaut ci-dessus.*
- **Dans le récif vivant** (la boucle d'images réduite) : le fondu, cuit dans la boucle (`art/mascotte/boucle.py`), sans bulles, trop petites à cette taille. *Question au parent, défaut ci-dessus.*
- **Comment** :
  - le fondu entre dans le traitement qui retire déjà le fond vert (`engine/mascotte.js`). C'est un masque fixe, puisque la coupe ne bouge pas d'un clip à l'autre (mesure dans le `README.md`) ;
  - les bulles sont dessinées en direct, sur deux calques, l'un derrière la mascotte, l'autre devant. Elles ne prennent jamais un toucher : la zone de toucher de la mascotte (« réécouter ») ne change pas ;
  - la bulle de BD passe au-dessus des bulles d'air ;
  - en pause, les bulles font comme le lagon.
- **Le budget** : les bulles sont le premier effet réduit quand la moyenne du temps d'image dépasse 20 ms (d'abord moitié moins, puis aucune). `tests/e2e/perf.mjs` avant et après, sur le profil `s5e`.
- Mettre à jour `art/mascotte/README.md` (« sans fondu du cou ») et la section 11 de `docs/SPEC.md`.

**3. Trois crans de difficulté au lieu de quatre** (décision du parent du 3 décembre 2026).
- **Le cran retiré** : défaut de la conception, à confirmer par le parent : **« très dur »**. Restent « plus facile » (× 0,5), « conseillé » (× 1) et « plus dur » (× 1,5). *Question au parent : retirer « très dur » (défaut) ou « plus facile » ?*
  - « Plus facile » sert à consolider, et c'est le cran où la protection fait redescendre (3 erreurs sur 5).
  - « Très dur » est le cran qui a causé le plus de défauts : les séances courtes aux niveaux étroits, les étoiles gagnées aux voiliers en lâchant les bateaux au hasard (V13), le calcul à réponse fixe (R2).
- **Ce que « très dur » apportait d'utile reste.** Les formes à trou passent dans « plus dur », pour **une question sur trois** (défaut). Cela concerne le calcul rapide (le trou sur le nombre de départ ou sur le second nombre) et la multiplication (« 3 × ? = 12 » dans les deux sens). Aux additions, « plus dur » a déjà ses formes à trou (6.4) : ce qui disparaît, ce sont les familles mêlées. Le reste de « très dur » disparaît aussi : le niveau conseillé + 2 de la ligne avec « jouer », les repères au minimum, la tolérance resserrée. **La session recense, exercice par exercice (sections 4 à 7 quinquies), ce que faisait « très dur »** et dit dans la demande de fusion ce qui passe dans « plus dur ».
- **Les données** : migration non destructive. Un réglage du parent ou une séance en pause au cran « très dur » passe à « plus dur ». L'historique garde « très dur » pour les séances passées. Le réglage « crans autorisés » de l'espace parent passe à trois crans.
- **Le sélecteur** : trois vagues. Les phrases du cran retiré ne servent plus (listées). Son prompt de bouton est retiré de `docs/maquettes/boutons/PROMPTS.md`.
- **La boutique** : la simulation est refaite (les étoiles × 2 disparaissent). Si la collection n'est plus complète en juin au rythme réglé, pour le profil de l'évaluation, la session le signale. **Elle ne change aucun prix sans le parent.**

**4. Pas d'échauffement quand l'enfant a choisi l'exercice** (décision du parent du 3 décembre 2026).
- Avec « choisir » et avec « À toi ! » quand c'est la séance du jour : la séance commence directement par la notion du jour (après le sélecteur). Avec « jouer » : rien ne change.
- **Le temps de l'échauffement va à la notion du jour** (défaut), pour que la séance garde sa durée visée.
- **La conséquence à mesurer** : la révision espacée des faits dus passe surtout par l'échauffement. La simulation mesure le retard des faits dus pour une enfant qui choisit un soir sur deux, et tous les soirs. Si ce retard grandit nettement, la session le décrit au parent avant d'aller plus loin.

**5. Le calcul rapide, niveau 6 : + 9, + 19, + 29 et − 9** (décision du parent du 3 décembre 2026 ; `docs/IDEES.md`, section 3).
- **Aujourd'hui** : « + 9 = + 10 puis − 1 », seulement + 9. **Désormais** : + 9, + 19 et + 29 (on ajoute 10, 20 ou 30, puis on recule d'un pas) ; − 9 (on retire 10, puis on avance d'un pas).
- **L'ordre** (défaut) : + 9 et − 9 dès le niveau 6 ; + 19 et + 29 seulement quand le niveau 3 (les dizaines rondes, + 20 et + 30) est acquis.
- **Le mur** : + 19, le poisson descend de deux rangées puis recule d'une case ; − 9, il monte d'une rangée puis avance d'une case.
- **Les erreurs** :
  - C3 s'étend : « + 19, c'est + 20 puis on recule d'un pas. » ;
  - une erreur nouvelle, C6, l'oubli du « + 1 » de − 9 (43 − 9 = 33) : « − 9, c'est − 10 puis on avance d'un pas. »
  - Le coquillage : le premier pas du poisson, comme aujourd'hui.
- **La leçon L8** est complétée d'une courte scène pour − 9 et pour + 19 (défaut : pas de leçon nouvelle).
- **Le domaine** : tout le domaine sur le mur de 1 à 100, chaque calcul lu avec son fichier de voix.

**6. Les petites corrections.**
- **« Oh ! Il est brillant ! »** pour une créature au masculin (`genre` « m » de `cartes.json` : 38 créatures sur 60). La phrase actuelle reste pour le féminin.
- **La carte du crabe** : elle est verte, alors que le crabe du récif et de la boutique est rouge orangé. Le parent génère la nouvelle image (prompt dans `docs/maquettes/cartes/PROMPTS.md`). Si elle est déposée avant le lot (`app/assets/cards/crabe.webp`, même nom), la session l'intègre ; sinon, rien à faire.
- **L'étal : deux étiquettes de prix qui se chevauchent** (relecture du lot « Banc Android », constat 4 : à certains tirages, l'ardoise des huîtres recouvre celle de la sole). **La maquette `art/etal/` n'est pas modifiée.** La correction passe par les raccords de `art/tools/export-etal.mjs`, ou par le placement des ardoises écrites par l'application. La règle : **aucune ardoise n'en recouvre une autre, à aucun tirage**. Un test unitaire parcourt toutes les pêches possibles (8 produits sur 12).
- **Les problèmes : la plaque après les données** (`docs/IDEES.md`, « la plaque avant les données »). Quand la plaque de la réponse ne peut pas aller au-dessus du dépôt, elle va à droite de la dernière donnée (« 24 5 ? »), jamais avant. Un test parcourt les 200 énoncés de la banque.

**Voix** : phrases nouvelles, listées avec leur nombre et leur poids :
- « Quitter. Touche encore pour fermer l'application. » et « À bientôt ! » ;
- « Oh ! Il est brillant ! » ;
- les calculs du niveau 6 (+ 19, + 29, − 9, et leurs formes à trou) ;
- C3, C6 et la leçon L8.

Estimation de la conception : environ 500 phrases, 3 à 3,5 Mo. **Le plafond de la voix** : le dossier pèse 90,1 Mo pour un plafond de 95 Mo (marge : 4,9 Mo). Ce lot passe, mais le lot des fractions, qui suit, ne tiendra pas sous 95 Mo. *Question au parent : relever le plafond à 105 Mo (défaut), comme il a été relevé pour la boutique puis les problèmes.* Aucune voix n'est fabriquée dans le lot.

**Documents** : `docs/SPEC.md` (sections 2, 3, 4, 6, 7, 7 quater, 7 quinquies, 10, 11), le guide du parent (le bouton « Quitter », les trois crans), le journal de conception, `docs/IDEES.md` (les questions tranchées).

**Recette du lot** : la méthode commune, sur le banc Android. En plus :
- `tests/e2e/quitter.mjs` : les deux touchers, le toucher ailleurs, les trois états de l'accueil ; la séance en pause retrouvée au lancement suivant ; l'écran « au revoir » quand la fenêtre ne se ferme pas, et le retour d'un toucher ; aucune entrée d'historique ajoutée par l'application ;
- les captures du bas du cou sur chaque écran concerné, comparées à `docs/maquettes/mascotte-cou/` ; `perf.mjs` avant et après ;
- les séquences (`b-sequences.mjs`) à trois crans ; une sauvegarde au cran « très dur » restaurée ;
- la simulation : retard des faits dus sans échauffement ; calibrage de la boutique à trois crans ; niveau 6 du calcul rapide ;
- les tests unitaires des ardoises de l'étal et de la plaque des problèmes.

### 28. Lot « Les fractions » (avec un point d'arrêt « maquette »)

**Origine** : décision du parent du 3 décembre 2026 (« oui, il faut prévoir un lot pour ce nouveau programme »). Il l'avait remis à plus tard le 6 octobre 2026.

**Après le lot 27** : les fractions se conçoivent directement avec trois crans, et les deux lots modifient `docs/SPEC.md`. **Avec un point d'arrêt « maquette »** : la règle du 30 septembre (aucun exercice nouveau sans maquette validée de son rendu final) et la méthode commune, « Le point d'arrêt maquette », point 3 (`docs/maquettes/fractions/PROPOSITION.md`).

**Le programme officiel** (programme de mathématiques du cycle 2, annexe 4 : https://www.education.gouv.fr/sites/default/files/ensel135_annexe4.pdf ; à citer dans la proposition, mot pour mot, depuis le texte officiel) :
- « Les fractions rencontrées au CE1 sont les fractions d'un tout. Elles sont, par nature, inférieures ou égales à 1. » ; « Les fractions rencontrées au CE1 ont un dénominateur égal à 2, 3, 4, 5, 6, 8 ou 10. »
- « Le travail sur les fractions commence dès la période 2 par l'introduction des fractions unitaires (de numérateur égal à 1) d'un tout et de leur écriture fractionnaire. » ; « Dès la période 4, les élèves apprennent à comparer des fractions dans des cas simples. »
- Le reste du CE1 :
  - interpréter, représenter, écrire et lire 1/2, 1/3, 1/4, 1/5, 1/6, 1/8 et 1/10 (une part d'une ficelle, d'une bande, d'une figure) ;
  - les fractions inférieures ou égales à 1 (3/8, c'est trois parts d'un tout partagé en huit, et 1/8 + 1/8 + 1/8) ;
  - le numérateur et le dénominateur ;
  - comparer à même dénominateur (2/5 < 3/5), et à numérateur 1 (1/5 < 1/3) ;
  - ajouter et retrancher à même dénominateur ;
  - compléter à 1 (2/5 + 3/5 = 1 ; la part qui reste) ;
  - le vocabulaire « moitié », « demi », « quart », « numérateur », « dénominateur ».
- **Le calendrier** : en zone C, la période 2 finit le 18 décembre 2026 et la période 4 commence le 22 février 2027 (`calendrier.json`). Le lot ne sera pas dans l'application avant Noël. Il vaut la peine de demander à l'enseignante où en est la classe et quels mots elle emploie (`docs/IDEES.md`, section 7).

**Ce que la maquette propose** (propositions de la conception, chacune à confirmer par la maquette et la simulation) :
- **Un huitième exercice**, dans l'écran « choisir » et dans la rotation de « jouer », avec sa tuile et ses niveaux.
- **Les supports** sont ceux du programme, dans le décor marin : une bande (un ruban, une corde à partager), un disque (une galette), une figure quadrillée, et des partages concrets (une bouteille versée dans quatre verres, l'exemple du programme). Les parts sont toujours dessinées par l'application, dans le style de l'atelier.
- **Les formats**, au toucher, sans clavier de lettres :
  - reconnaître (quelle image montre un quart ? avec un partage en parts inégales parmi les choix) ;
  - colorier (toucher les parts pour colorier 3/8) ;
  - lire (une fraction écrite : choisir l'image ; ou entendre « trois huitièmes » : choisir l'écriture) ;
  - écrire au pavé, en deux cases, le numérateur au-dessus du trait, le dénominateur dessous ;
  - partager une bande en parts égales (avec un quadrillage d'aide) ;
  - composer (3/8 = 1/8 + 1/8 + 1/8) ;
  - compléter à 1 ;
  - comparer.
- **Les niveaux, à affiner** :
  1. la moitié et le quart ;
  2. les fractions unitaires (1/2 à 1/10) : reconnaître, lire ;
  3. des parts égales, ou non ;
  4. les fractions jusqu'à 1 : colorier, lire, écrire ;
  5. une fraction comme somme de fractions unitaires ;
  6. compléter à 1 ;
  7. comparer à même dénominateur ;
  8. comparer à numérateur 1 ;
  9. ajouter et retrancher à même dénominateur.

  Avec « jouer », les niveaux 7 à 9 ne viennent pas avant la période 4 (défaut) ; avec « choisir », tous les niveaux sont accessibles, comme ailleurs.
- **Les erreurs à reconnaître** :
  - accepter des parts inégales ;
  - compter les parts non coloriées ;
  - inverser le numérateur et le dénominateur ;
  - croire que 1/6 > 1/3 « parce que 6 > 3 » (le programme le signale) ;
  - ajouter les dénominateurs (1/4 + 1/4 = 2/8).

  Chacune a son retour oral et son code.
- **Les leçons** : la moitié et le quart ; des parts égales ; écrire une fraction (le numérateur, le dénominateur) ; comparer (pour la période 4). Leurs numéros suivent L18.
- **Ce que dit la voix** : un ensemble fini (« un demi », « un tiers », « un quart », « trois cinquièmes »… : 38 fractions de dénominateur 2, 3, 4, 5, 6, 8 ou 10, jusqu'à 1). Le nombre de phrases et leur poids sont donnés dans la proposition. Le plafond de la voix est la question posée par la fiche 27.
- **Le problème du jour** : pas de problèmes de fractions dans ce lot (défaut) ; à proposer ensuite, si le parent le souhaite.

**Voix, documents, recette** : la méthode commune. La simulation de l'année est étendue aux fractions (`tests/sim-seances.mjs`), et les séquences sont lues (`b-sequences.mjs`).
