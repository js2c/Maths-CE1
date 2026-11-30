// LES ÉTOILES DE L'ENTRAÎNEMENT LIBRE APRÈS LA SÉANCE DU JOUR (lot « Double toucher qui valide, étoiles après la séance du jour »,
// décisions du parent des 27 et 30 novembre 2026, docs/LOTS.md, fiche 26 ; docs/SPEC.md, sections 2 et 10). Fonctions pures, sans
// DOM ni horloge : testées (tests/unit/libre-etoiles.test.mjs) et reprises par la simulation (tests/sim-seances.mjs).
//  - une fois la séance du jour faite, l'entraînement libre (« Encore ! », ou « À toi ! » quand la séance du jour est faite)
//    rapporte des étoiles de mer à un TAUX DÉGRESSIF (cartes.json, `libre.taux`) : la 1re séance libre du jour 70 %, la 2e 50 %,
//    la 3e et les suivantes 30 % (palier bas, sans plafond par jour : décision du parent) ;
//  - ce qui compte : seulement les bonnes réponses (1 étoile, 2 pour une erreur corrigée : ce que rend l'exercice), multipliées
//    par le cran choisi, puis par le taux du palier ; ni les exemples guidés, ni le bonus de séance terminée, ni record, série,
//    coquillage ou carte (l'étoile arc-en-ciel d'un niveau franchi suit sa règle, inchangée : rewards.arcFromFree) ;
//  - une « séance » d'entraînement libre va du choix d'un exercice jusqu'au retour à l'accueil (une fiche `libre` de la base) ;
//    elle ne compte pour les paliers que si l'enfant y a répondu à une question (choix de la session : un exercice choisi puis
//    quitté aussitôt ne fait pas perdre un palier) ; une leçon choisie seule (`leconChoisie`) n'en est pas une ;
//  - une séance libre qui dure, sans retour à l'accueil, passe aussi au palier suivant toutes les `libre.palierMinutes` minutes
//    (10, la durée d'une séance du jour ; choix de la conception, confirmé sur le code : sinon, rester des heures dans la même
//    partie garderait 70 %) ;
//  - les fractions s'accumulent dans un compteur caché, gardé d'une séance à l'autre (recompenses, `libreFrac`) : l'enfant voit
//    gagner une étoile entière dès que le compteur la franchit ; aucune fraction affichée, aucune étoile perdue par arrondi ;
//  - le réglage du parent « Étoiles après la séance du jour » : « degressif » (par défaut, cartes.json, `libre.reglage`) ou
//    « aucune » (la règle d'avant : ni étoiles ni coquillages).
import { sameDay } from "./session.js";

export const REGLAGES_LIBRE = ["degressif", "aucune"];
// le réglage en vigueur (celui du parent, sinon celui du contenu)
export const reglageLibre = (conf, choisi) => (REGLAGES_LIBRE.includes(choisi) ? choisi : REGLAGES_LIBRE.includes(conf?.reglage) ? conf.reglage : "degressif");

// le rang de la séance libre qui commence, parmi celles du jour : le nombre de séances libres du même jour (hors leçons choisies
// seules, hors celle qui commence, `sauf`) où l'enfant a répondu à au moins une question
export const rangDuJour = (seances, now, sauf = null) => seances.filter((s) => s.libre && !s.leconChoisie && s.id !== sauf && (s.questions ?? 0) > 0 && sameDay(s.debut, now)).length;

// le palier (0, 1, 2…) d'une réponse : le rang de la séance, plus un palier toutes les `palierMinutes` minutes passées dans la séance
export const palierLibre = (conf, rang, ecouleMs = 0) => {
  const n = conf?.taux?.length ?? 0, m = (conf?.palierMinutes ?? 10) * 60000;
  return Math.min(Math.max(0, n - 1), rang + (m > 0 ? Math.floor(Math.max(0, ecouleMs) / m) : 0));
};
// le taux d'un palier (0 si le réglage est « aucune », ou sans séance du jour faite)
export const tauxLibre = (conf, palier, { reglage = "degressif", seanceDuJour = true } = {}) => {
  if (reglage === "aucune" || !seanceDuJour || !conf?.taux?.length) return 0;
  return conf.taux[Math.min(palier, conf.taux.length - 1)] ?? 0;
};
// les étoiles d'une réponse : `etoiles` (ce que rend l'exercice : 1, 2 pour une erreur corrigée, 0), `mult` (le cran), `taux`,
// `frac` (le compteur caché) ; renvoie { gagnees (entières), frac (le reste, < 1) }
export const gainLibre = (frac, etoiles, mult, taux) => {
  const t = (frac ?? 0) + Math.max(0, etoiles) * mult * taux, n = Math.floor(t + 1e-9);
  return { gagnees: n, frac: Math.max(0, t - n) };
};
// pour l'espace parent : « 70 % », « 70 %, puis 50 % »
export const tauxEcrits = (taux) => (taux ?? []).map((t) => `${Math.round(t * 100)} %`).join(", puis ");
