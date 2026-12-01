# Relecture indépendante du lot « Double toucher qui valide, étoiles après la séance du jour »

Un agent relecteur qui n'avait pas vu le travail (méthode commune, `docs/LOTS.md`, « La recette », point 4). Il a reçu seulement « Les deux personnes à incarner » (`docs/archives/PROMPT-RECETTE-LOT3.md`), les séquences (`SEQUENCES.md`) et les captures (`captures/`). Après son premier jugement, il a lu les sections de `docs/SPEC.md` citées par la fiche et la fiche 26, puis il a dit, pour chaque constat, s'il le maintenait.

## Ce qui fonctionne bien (selon lui)

- Une seule règle partout : un toucher, la mascotte dit ce que c'est ; un second, l'action. Bonne règle pour une enfant qui ne lit pas.
- Aucune réponse ne se valide par deux touchers : « 33 » au pavé, la pièce dans la soucoupe sans payer.
- Un troisième toucher rapide ne fait pas un second achat.
- « Il te manque 28 étoiles. » : clair, et rien n'est acheté au second toucher.
- Avec le réglage « aucune » : « Ici, on s'entraîne pour le plaisir », les vagues sans étoiles.
- Dans l'historique, « aucune (réglage « aucune ») » se comprend tout de suite.

## Les constats et leur traitement

| N° | Constat | Gravité (après lecture de la spécification) | Traitement |
| --- | --- | --- | --- |
| 1 | Deux touchers réflexes achètent avant d'avoir entendu le prix (et font briller pour 150 étoiles) | gênant ; contredit une décision explicite du parent (« sans garde-fou », « même si la mascotte n'a pas fini de dire le prix ») | **gardé tel quel**, décision du parent ; posé en question dans la demande de fusion. Quatre touchers ne font pas l'achat puis le brillant : l'achat verrouille la vitrine jusqu'à la fin de son animation. |
| 2 | « Touche-la encore » après « le crabe » : « touche-la » s'entend comme « touche la (coche) », et « la » ne peut pas être le crabe | gênant ; choix de la session (la phrase de la fiche n'était qu'un exemple) | **corrigé** : « Si tu es d'accord, touche encore son image, ou la coche verte. » et « Pour l'acheter, touche encore son image, ou la coche verte. ». « Oh ! Elle est brillante ! » pour un crabe : phrase d'avant le lot, notée dans `docs/IDEES.md`. |
| 3 | Deux coches proposées : le second toucher paie en étoiles de mer, alors que la mascotte demande de choisir l'étoile | gênant ; choix de la session | **corrigé** : quand les deux coches sont là, le second toucher redit la phrase et n'achète rien (l'enfant choisit par la coche). |
| 4 | La croix et la coche posées sur les tuiles voisines : deux touchers ratés sur la voisine l'achètent | gênant ; place validée dans des lots précédents, risque né du « sans garde-fou » | **gardé**, posé en question au parent (déplacer les coches changerait la maquette validée). |
| 5 | La bulle cache la dernière rangée | levé (la spécification l'accepte) | — |
| 6 | La vague entourée au départ : un toucher la lance-t-il ? | levé sur le fond (elle demande deux touchers) ; l'anneau du départ ressemble à celui d'une vague touchée (cosmétique, d'avant le lot) | **séquences complétées** (la vague conseillée choisie d'avance demande deux touchers). |
| 7 | « Encore ! » rapporte moins sans que l'enfant le comprenne ; les vagues montrent les étoiles d'une séance | gênant ; l'étoile « qui se remplit » contredit « aucune fraction affichée » (décision du parent) ; les étoiles sur les vagues sont un choix de la session | **corrigé pour les vagues** : dans l'entraînement libre, les vagues n'ont plus d'étoiles (elles diraient un gain faux) ; la mascotte dit seulement « Plus c'est dur, plus tu gagnes d'étoiles ! ». **Question au parent** pour l'étoile qui se remplit. |
| 8 | « Je te dis ce qu'elle rapporte », puis « Plus dur ! » (et avec « aucune », rien n'est rapporté) | cosmétique ; choix de la session | **corrigé** : dans l'entraînement libre, « Touche une vague : je te dis ce que c'est. Touche-la encore pour commencer. » |
| 9 | L'entrée de « Encore ! » longue, trois « encore » | cosmétique | gardé (la phrase de la fiche) ; à écouter avec l'enfant. |
| 10 | « Oh ! Elle est brillante ! » après l'achat du crabe à 40 étoiles | à vérifier | **vérifié** : une créature achetée sort brillante une fois sur cinq (`docs/SPEC.md`, section 10, « Brillantes ») ; le compteur n'a perdu que 40 étoiles ; ajouté aux séquences. |
| 11 | Le texte du réglage est long et ne dit pas ce qu'est « la première fois du jour » | gênant (rédaction) | **corrigé** : texte plus court, en nombres d'étoiles pour 10 bonnes réponses, « chaque « Encore ! » du jour » défini. |
| 12 | L'historique « à 70 % des étoiles d'une séance » peut se lire « 70 % d'une séance entière » | cosmétique | **corrigé** : « 7 étoiles de mer pour 10 bonnes réponses (70 % de ce qu'elles rapportent en séance) ». |
| 13 | Pas de plafond d'étoiles | levé (décision du parent) | — ; la simulation est dans la demande de fusion. |
