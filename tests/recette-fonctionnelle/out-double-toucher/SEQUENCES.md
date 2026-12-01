# Ce que l'enfant voit, touche et entend (lot « Double toucher qui valide, étoiles après la séance du jour »)

Relevé par le parcours `tests/e2e/double-toucher.mjs` (captures dans `captures/`). Chaque ligne : ce que fait l'enfant → ce qui se passe → ce que dit la mascotte.

## 1. Le choix de la difficulté (les quatre vagues), au début d'un exercice

- L'écran paraît (capture `01-selecteur`) → la mascotte : « Choisis ton niveau. Plus c'est dur, plus tu gagnes d'étoiles ! Touche une vague : je te dis ce qu'elle rapporte. Touche-la encore pour commencer. »
- Un toucher sur la 3e vague (capture `02-selecteur-une-vague`) → la vague a l'anneau jaune, rien ne démarre → « Plus dur : une étoile et demie par bonne réponse ! »
- Un second toucher sur la même vague → l'exercice commence (comme avec la coche verte, en bas, qui reste).
- La vague conseillée, entourée au départ, n'est pas encore touchée : il faut la toucher deux fois, comme les autres (ou la coche).
- Un toucher sur une vague, puis sur une autre → la seconde est choisie, rien ne démarre.
- Après « jouer », sans toucher pendant 15 s → l'exercice commence sur la vague choisie (comme avant). Après « choisir », « Encore ! », « À toi ! » → rien ne démarre sans la coche ou deux touchers sur la même vague.

## 2. La boutique du récif

- À l'entrée → « Touche une créature : je te dis son prix. Pour l'acheter, touche encore son image, ou la coche verte. »
- Un toucher sur le crabe, assez d'étoiles (capture `03-boutique-premier-toucher`) → bordure corail, croix et coche sous la tuile, bulle → « C'est le crabe ! Pour l'avoir, il faut 40 étoiles. Si tu es d'accord, touche encore son image, ou la coche verte. »
- Un second toucher sur le crabe, même pendant que la mascotte parle (captures `04`, `05`) → l'achat : les étoiles volent du compteur au crabe, le crabe grandit au milieu de l'écran → « Bravo ! Cette créature va vivre dans ton récif ! » (une créature achetée sort brillante une fois sur cinq : alors « Oh ! Elle est brillante ! » ; le compteur ne perd que son prix)
- Un troisième toucher très rapide → rien de plus (un seul achat).
- Pas assez d'étoiles (capture `06-boutique-pas-assez`) : un toucher → « C'est le crabe ! Pour l'avoir, il faut 40 étoiles. Il te manque 28 étoiles. » ; un second toucher → la même phrase, rien n'est acheté.
- Une créature déjà dans le récif, assez d'étoiles (capture `07`) : deux touchers → elle devient brillante → « C'est le poisson-clown ! Oh ! Elle est brillante ! »
- Une créature du récif, assez d'étoiles de mer **et** une étoile arc-en-ciel à donner (capture `08-boutique-deux-coches`) : un toucher → deux coches (étoile de mer, étoile arc-en-ciel) et la croix → « C'est le poisson-clown ! Il est déjà dans ton récif. Pour le faire briller : 150 étoiles, ou une étoile arc-en-ciel. Touche la coche de l'étoile que tu veux donner. » ; un second toucher sur la tuile → la même phrase, rien n'est payé : l'enfant choisit l'étoile par sa coche.
- Seulement une étoile arc-en-ciel à donner (pas assez d'étoiles de mer) : deux touchers → l'étoile arc-en-ciel part de sa réserve, la créature brille.
- Une créature pas encore arrivée : deux touchers → « Cette créature arrive bientôt à la boutique ! » (deux fois), rien n'est acheté.

## 3. Ce qui ne change pas : les réponses

- Le pavé des additions : deux touchers sur « 3 » → « 33 » s'écrit, rien n'est validé (il faut toujours la coche verte du pavé).
- L'étal : deux touchers sur une pièce → elle va dans la soucoupe, rien n'est payé (il faut toujours la coche « j'ai payé »).
- « Passer l'échauffement » : deux touchers sur le bouton → l'échauffement est passé (la coche vient se poser à la place du bouton, sous le doigt).

## 4. « Encore ! », la séance du jour faite

- Toucher « Encore ! » (capture `10-encore`) → « Tu veux encore jouer ? Choisis ! Tu gagnes encore des étoiles. » puis « Qu'est-ce que tu veux faire ? Touche une bulle : je te dis ce que c'est. Touche-la encore pour commencer. »
- Les vagues (capture `10-selecteur-libre`) : sans étoiles ; « Choisis ton niveau. Plus c'est dur, plus tu gagnes d'étoiles ! Touche une vague : je te dis ce que c'est. Touche-la encore pour commencer. » ; une vague touchée : « Le niveau fait pour toi. » (sans nombre d'étoiles).
- Une bonne réponse → de temps en temps, une étoile vole vers le compteur en haut à droite, qui avance (capture `10-libre-etoiles` : 7 étoiles après 10 bonnes réponses). La première fois du jour, environ 7 étoiles pour 10 bonnes réponses ; la deuxième fois, 5 ; ensuite, 3. Une partie qui dure plus de 10 minutes passe à la part suivante. Après 10 minutes : « Tu t'entraînes depuis longtemps ! Tu peux t'arrêter quand tu veux : touche la maison. »
- Avec le réglage du parent « aucune » (captures `11-aucune-…`) : « Tu veux encore jouer ? Choisis ! Ici, on s'entraîne pour le plaisir. » ; vagues sans étoiles ; aucune étoile.

## 5. L'espace parent

- **Données et réglages** > **Étoiles après la séance du jour** : deux boutons, « aucune » et « dégressif 70 % · 50 % · 30 % » (coché par défaut), avec le texte : « Une fois la séance du jour faite, « Encore ! » peut rapporter des étoiles. Aucune : il n'en rapporte pas (comme avant). Dégressif (par défaut) : de moins en moins à chaque « Encore ! » du jour (de « Encore ! » au retour à l'accueil) ; pour 10 bonnes réponses au niveau conseillé, 7 étoiles la première fois, 5 la deuxième, puis 3 (au lieu de 10 en séance) ; une partie de plus de 10 minutes compte comme un « Encore ! » de plus. Jamais de coquillage ni de carte. Les créatures arrivent toujours au même rythme : les étoiles en plus servent à les faire briller ; si son stock devient très grand, choisissez des prix plus hauts (réglage ci-dessus). »
- **Historique**, un entraînement libre : « Étoiles de l'entraînement libre : 7 étoiles de mer pour 10 bonnes réponses (70 % de ce qu'elles rapportent en séance) » ; une partie longue : « … (70 %, puis 50 % de ce qu'elles rapportent en séance : la partie a duré) » ; avec le réglage « aucune » : « aucune (réglage « aucune ») ».
