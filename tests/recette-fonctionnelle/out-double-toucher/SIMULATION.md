# Simulation : l'entraînement libre après la séance du jour (fiche 26)

`node tests/sim-libre.mjs` (profil, séances par semaine, minutes de libre après chaque séance, réglage, niveau de prix entre parenthèses ; mode Arrivages ; le grand large prêt le 1er février, les abysses le 26 avril). « aucune » donne exactement la ligne « 0 min ».

## Aux prix qui vont avec le rythme

| Profil | Séances par semaine (prix) | Réglage | Libre après chaque séance | Collection complète (hors légendaires) | Séances sans rien de nouveau | Brillantes en fin d'année | Toutes brillantes | Stock moyen en fin de semaine | Stock le plus haut | Étoiles du libre (sur l'année) | Étoiles des séances |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| reel | 2 (2) | dégressif | 0 min | 10/06/2027 | 6/64 | 55/55 | 01/07/2027 | 47 | 126 | 0 | 3321 |
| reel | 2 (2) | dégressif | 10 min | 17/05/2027 | 32/64 | 55/55 | 31/05/2027 | 188 | 921 | 1794 | 3457 |
| reel | 2 (2) | dégressif | 20 min | 17/05/2027 | 36/64 | 55/55 | 17/05/2027 | 376 | 1362 | 3092 | 3500 |
| reel | 4 (4) | dégressif | 0 min | 17/06/2027 | 9/128 | 55/55 | 18/06/2027 | 104 | 567 | 0 | 7123 |
| reel | 4 (4) | dégressif | 10 min | 17/05/2027 | 95/128 | 55/55 | 17/05/2027 | 633 | 2609 | 3776 | 7139 |
| reel | 4 (4) | dégressif | 20 min | 17/05/2027 | 99/128 | 55/55 | 17/05/2027 | 923 | 3625 | 6508 | 7173 |
| sait | 2 (2) | dégressif | 0 min | 17/05/2027 | 31/64 | 55/55 | 20/05/2027 | 208 | 940 | 0 | 4070 |
| sait | 2 (2) | dégressif | 10 min | 17/05/2027 | 36/64 | 55/55 | 17/05/2027 | 363 | 1537 | 2478 | 4139 |
| sait | 2 (2) | dégressif | 20 min | 17/05/2027 | 36/64 | 55/55 | 17/05/2027 | 478 | 1878 | 4309 | 4149 |
| sait | 4 (4) | dégressif | 0 min | 21/05/2027 | 37/128 | 55/55 | 24/05/2027 | 251 | 1550 | 0 | 8106 |
| sait | 4 (4) | dégressif | 10 min | 17/05/2027 | 97/128 | 55/55 | 17/05/2027 | 822 | 2879 | 5049 | 8236 |
| sait | 4 (4) | dégressif | 20 min | 17/05/2027 | 99/128 | 55/55 | 17/05/2027 | 1075 | 3931 | 8602 | 8185 |
| diff | 2 (2) | dégressif | 0 min | non (53/55) | 0/64 | 32/55 | non | 42 | 97 | 0 | 2821 |
| diff | 2 (2) | dégressif | 10 min | 20/05/2027 | 26/64 | 39/55 | non | 75 | 148 | 1327 | 2907 |
| diff | 2 (2) | dégressif | 20 min | 20/05/2027 | 27/64 | 50/55 | non | 76 | 136 | 2217 | 2774 |
| diff | 4 (4) | dégressif | 0 min | non (52/55) | 0/128 | 49/55 | non | 97 | 216 | 0 | 6091 |
| diff | 4 (4) | dégressif | 10 min | 28/05/2027 | 52/128 | 55/55 | 28/06/2027 | 137 | 346 | 2708 | 5890 |
| diff | 4 (4) | dégressif | 20 min | 18/05/2027 | 76/128 | 55/55 | 03/06/2027 | 289 | 1411 | 4372 | 5695 |

## 4 séances par semaine aux prix par défaut (« 2 »)

| Profil | Séances par semaine (prix) | Réglage | Libre après chaque séance | Collection complète (hors légendaires) | Séances sans rien de nouveau | Brillantes en fin d'année | Toutes brillantes | Stock moyen en fin de semaine | Stock le plus haut | Étoiles du libre (sur l'année) | Étoiles des séances |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| reel | 4 (2) | dégressif | 0 min | 17/05/2027 | 100/128 | 55/55 | 18/05/2027 | 411 | 1633 | 0 | 7013 |
| reel | 4 (2) | dégressif | 10 min | 17/05/2027 | 100/128 | 55/55 | 17/05/2027 | 687 | 2760 | 3729 | 7111 |
| reel | 4 (2) | dégressif | 20 min | 17/05/2027 | 100/128 | 55/55 | 17/05/2027 | 1221 | 4051 | 6476 | 7155 |

## Prix plus hauts avec l'entraînement libre

| Profil | Séances par semaine (prix) | Réglage | Libre après chaque séance | Collection complète (hors légendaires) | Séances sans rien de nouveau | Brillantes en fin d'année | Toutes brillantes | Stock moyen en fin de semaine | Stock le plus haut | Étoiles du libre (sur l'année) | Étoiles des séances |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| reel | 2 (3) | dégressif | 10 min | 07/06/2027 | 7/64 | 55/55 | 28/06/2027 | 83 | 369 | 1873 | 3514 |
| reel | 2 (3) | dégressif | 20 min | 24/05/2027 | 27/64 | 55/55 | 17/06/2027 | 176 | 547 | 3216 | 3599 |

| reel | 2 (4) | dégressif | 10 min | non (46/55) | 0/64 | 45/55 | non | 69 | 217 | 1841 | 3585 |
| reel | 2 (4) | dégressif | 20 min | non (54/55) | 0/64 | 48/55 | non | 90 | 207 | 3001 | 3446 |
