# Guide du parent

L'essentiel pour installer l'application, la suivre et la faire évoluer. L'ancien guide détaillé, avec l'historique de chaque lot, est dans `docs/archives/GUIDE-PARENT-complet.md`.

## L'application

- Adresse : **https://js2c.github.io/Maths-CE1/**
- Chaque modification fusionnée dans `main` est publiée toute seule (onglet **Actions**, ligne « Publier l'application », verte au bout d'une à deux minutes). Si des phrases attendent encore leur voix, la publication attend aussi : la tablette garde la version précédente.
- Le dépôt est public, mais aucune donnée de l'enfant n'en sort : tout reste sur la tablette.

## Sur la tablette

- **Installer** : dans Chrome, ouvrir l'adresse avec le Wi-Fi, attendre l'écran de démarrage, menu **⋮** > **Installer l'application**. Ouvrir ensuite l'application par son icône.
- **Sans Internet** : après la première ouverture avec le Wi-Fi, tout est gardé sur la tablette.
- **Mises à jour** : la tablette télécharge la nouvelle version à l'ouverture avec le Wi-Fi ; elle s'affiche à l'ouverture suivante. Les données sont gardées.
- Tenir la tablette en paysage ; monter le volume « multimédia ».

## L'espace parent

- **Y entrer** : le bouton de l'espace parent, en bas à gauche de l'accueil ; garder le doigt dessus 2 secondes, puis taper le code à 4 chiffres (choisi la première fois). Code oublié : répondre à l'opération proposée, puis choisir un nouveau code ; rien n'est effacé.
- **Calendrier, Séances, Progression** : les jours travaillés, chaque séance question par question, le niveau atteint dans chaque exercice et les erreurs fréquentes.
- **Données et réglages** : durée d'une séance, difficultés proposées, échauffement, son, notion de la prochaine séance, point de départ, rythme et prix de la boutique (choisir les prix qui correspondent au nombre de séances par semaine), étoiles de l'entraînement après la séance.
- **Sauvegarder chaque semaine** : **Sauvegarde complète (JSON)**, ou **Envoyer la sauvegarde…** vers Drive ou par e-mail. Les données ne sont que sur la tablette : effacer les données de Chrome ou désinstaller l'application les perdrait. **Restaurer une sauvegarde** remet tout.
- **Incidents techniques** et **Phrases sans voix**, en bas de **Données et réglages** : si un problème revient, joindre une sauvegarde complète à la demande de correction.

## Faire évoluer l'application

**Un correctif ou une petite évolution.** Ouvrir une session Claude Code sur le dépôt et décrire la demande en une ou deux phrases, par exemple :

```
Dans l'étal du pêcheur, la monnaie rendue s'affiche trop vite : laisse-la 2 secondes de plus.
```

La session modifie, lance la vérification rapide et ouvre une demande de fusion qui dit ce qui change, ce qu'il faut regarder sur la tablette et les phrases de voix à fabriquer. La fusionner quand la coche en bas est verte, puis essayer sur la tablette.

**Un nouvel exercice ou un gros changement.** Faire d'abord la maquette dans une conversation (comme pour l'étal ou les voiliers), l'essayer sur la tablette, puis demander à une session Claude Code de l'intégrer, avec le prompt préparé dans la conversation.

**Annuler une modification.** Sur la page de la demande de fusion déjà fusionnée, bouton **Revert** : GitHub prépare une demande qui défait la modification ; la fusionner. La tablette revient à l'état d'avant à la publication suivante.

## La voix

Les phrases nouvelles se fabriquent sur votre ordinateur, quand vous voulez, pour plusieurs modifications d'un coup : `node tools\voix\publier.mjs` (marche à suivre : `docs/VOIX.md`). Tant qu'une phrase n'a pas sa voix, la publication attend.
