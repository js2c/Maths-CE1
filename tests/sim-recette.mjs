// RECETTE : simulation de séances avec les modules réels de l'application (hors navigateur). Profils d'enfant
// hypothétiques (PROFILS) ; durées par question estimées (T), à caler sur tests/e2e/recette-durees.mjs.
import { readFileSync } from "node:fs";
import { IDBFactory } from "fake-indexeddb";
import { Store } from "../app/js/engine/store.js";
import { rng } from "../app/js/engine/ocean.js";
import { makeEstimate, makeJump, makePlace, makeRead, makeWrite } from "../app/js/modules/numberline/generator.js";
import { Module1Runner } from "../app/js/modules/numberline/runner.js";
import { CRANS, Session } from "../app/js/session/session.js";
import { palierLibre, tauxLibre } from "../app/js/session/libre-etoiles.js";
import { runNotion } from "../app/js/session/notion.js";
import { Rewards, goldenStar } from "../app/js/session/rewards.js";
import { drawSurprise, previousSession } from "../app/js/session/surprise.js";
import { Warmup } from "../app/js/modules/facts/warmup.js";
import { runWarmup } from "../app/js/modules/facts/screen.js";
import { expected, ruleFacts, startOfDay } from "../app/js/modules/facts/facts.js";
import { Module2Runner } from "../app/js/modules/facts/runner.js";
import { calcMastery, Module3Runner } from "../app/js/modules/calc/runner.js";
import { runChallenge } from "../app/js/modules/facts/challenge.js";
import { Module4Runner } from "../app/js/modules/voiliers/runner.js";
import { Module5Runner, multMastery } from "../app/js/modules/mult/runner.js";
import { codeErreur } from "../app/js/modules/voiliers/voiliers.js";
import { Module6Runner } from "../app/js/modules/etal/runner.js";
import { Module7Runner } from "../app/js/modules/problemes/runner.js";
import { classer } from "../app/js/modules/problemes/problemes.js";

const load = (f) => JSON.parse(readFileSync(new URL(`../app/content/${f}`, import.meta.url)));
const module5 = load("module5.json"), module7 = load("module7.json"), problemes = load("problemes.json"), textes = load("textes.json");
const seance = load("seance.json"), module1 = load("module1.json"), module2 = load("module2.json"), module3 = load("module3.json"), module4 = load("module4.json"), module6 = load("module6.json"), cartes0 = load("cartes.json"), calendrier = load("calendrier.json");
// les zones 3 et 4 « prêtes » (illustrations et anecdotes fictives) pour vérifier le rythme des cartes sur l'année
// (lot « Correctifs de la confrontation 2 » : les contenus chargés, pour qu'une mesure change un réglage le temps d'un essai)
export const contenu = { module2, module7, seance };
const pretes = (c) => ({ ...c, cartes: c.cartes.map((x) => ({ ...x, illustration: x.illustration ?? `fictif/${x.id}.webp`, anecdote: x.anecdote ?? "Anecdote fictive." })) });
const gen = (cfg, r, o = {}) => (o.format === "ecrire" ? makeWrite(cfg, r, o) : o.format === "sauter" ? makeJump(cfg, r) : o.format === "placer" ? makePlace(cfg, r, o) : o.format === "estimer" ? makeEstimate(cfg, r, o) : makeRead(cfg, r, o));
const ERR = { 1: "E1", 2: "E1", 3: "E1", 4: "E3", 5: "E2", 6: "E5", 7: "E2", 8: "autre", 9: "E6", 10: "E6", 11: "E3", 12: "E6", 13: "autre" };

// profils : p(niveau, essais) = probabilité de réussir ; faits : p et temps ; nsp : part des échecs donnés par
// « je ne sais pas » ; trou : probabilité de réussir un fait sous une forme à trou, relative à la forme directe ;
// cran : le cran que l'enfant choisit toujours au sélecteur de difficulté (lot 2)
// (lot 2, étape 8 : niveaux 9 à 13, nombres jusqu'à 1 000 : hypothèses du même ordre que les niveaux 5 à 8)
// lot 3, étape 4 : calcul(n) : probabilité de réussir un calcul du niveau n du calcul rapide (hypothèse), qui progresse avec
// les essais comme la ligne ; calculMs : temps d'un calcul juste
// lot « Les voiliers » : voiliers(n) : probabilité de ranger un bateau du premier coup au niveau n (hypothèse : le niveau
// 1 se fait sans peine, les nombres près d'une bouée et le double encadrement coûtent) ; le deuxième essai réussit plus
// souvent (VOILIERS.deuxieme) ; avec le vent, un peu moins ; avec les pirates, le premier essai seulement, et parfois trop tard
// lot « L'étal du pêcheur » : etal(n) : probabilité de payer juste du premier coup au niveau n (hypothèse : le niveau 1 se fait
// sans peine ; le portefeuille restreint, la monnaie impossible et les centimes coûtent) ; au deuxième essai (compléter, ou
// valider après que le pêcheur a rendu ce qui était en trop), `ETAL.deuxieme` de plus
// lot « Problèmes » : probleme(n) : probabilité de résoudre un problème du niveau n (hypothèse de la session : l'enfant de référence a
// eu 2,5/3 aux problèmes à l'évaluation de septembre ; le niveau 2, celui du départ, se réussit à 80 % ; chercher une partie, comparer
// et le début inconnu coûtent ; l'enfant apprend un peu à chaque essai du niveau, `apprend`, comme la ligne) ; au cran « plus facile »,
// les objets dessinés aident (+ 0,08) ; une aide (coquillage) n'est pas simulée
const PROB = { reel: [0, 0.88, 0.8, 0.76, 0.68, 0.64, 0.66, 0.6, 0.52, 0.5], diff: [0, 0.75, 0.62, 0.6, 0.5, 0.46, 0.46, 0.42, 0.35, 0.32] };
const reel = { probleme: (n) => PROB.reel[n], etal: (n) => [0, 0.92, 0.85, 0.78, 0.68, 0.6, 0.58, 0.6, 0.65, 0.62, 0.5][n], voiliers: (n) => [0, 0.88, 0.8, 0.8, 0.72, 0.6, 0.55, 0.6, 0.5, 0.5][n], calcul: (n) => [0, 0.9, 0.8, 0.7, 0.8, 0.7, 0.55, 0.45, 0.6, 0.4][n], mult: (n) => [0, 0.9, 0.85, 0.8, 0.85, 0.75, 0.7, 0.65, 0.6, 0.55][n], calculMs: 6000, ligne: (n) => [0, 0.95, 0.9, 0.85, 0.55, 0.45, 0.45, 0.4, 0.45, 0.5, 0.45, 0.4, 0.5, 0.45][n], apprend: 0.006, fait: 0.9, fait20: 0.8, faitMs: 5000, baseMs: 3500, nsp: 0.3, trou: 0.85 };
export const PROFILS = {
  sait: { nom: "sait déjà (rapide)", probleme: (n) => (n <= 5 ? 0.93 : 0.86), etal: (n) => (n <= 4 ? 0.95 : 0.88), voiliers: (n) => (n <= 4 ? 0.95 : 0.88), calcul: (n) => (n <= 5 ? 0.95 : 0.88), mult: (n) => (n <= 5 ? 0.95 : 0.88), calculMs: 4000, ligne: (n) => (n <= 5 ? 0.97 : 0.85), apprend: 0.004, fait: 0.97, fait20: 0.92, faitMs: 3500, baseMs: 3000, nsp: 0.2, trou: 0.95 },
  reel: { nom: "profil de l'évaluation (ligne faible au-delà de 20, faits en partie sus)", ...reel },
  diff: { nom: "en difficulté", probleme: (n) => PROB.diff[n], etal: (n) => [0, 0.85, 0.75, 0.65, 0.55, 0.45, 0.42, 0.45, 0.5, 0.48, 0.38][n], voiliers: (n) => [0, 0.78, 0.65, 0.65, 0.55, 0.45, 0.4, 0.45, 0.35, 0.35][n], calcul: (n) => [0, 0.8, 0.65, 0.55, 0.65, 0.55, 0.4, 0.3, 0.45, 0.3][n], mult: (n) => [0, 0.8, 0.7, 0.65, 0.7, 0.6, 0.55, 0.5, 0.45, 0.4][n], calculMs: 9000, ligne: (n) => [0, 0.85, 0.75, 0.7, 0.45, 0.35, 0.35, 0.3, 0.35, 0.4, 0.35, 0.3, 0.4, 0.35][n], apprend: 0.004, fait: 0.75, fait20: 0.6, faitMs: 8000, baseMs: 4000, nsp: 0.4, trou: 0.75 },
  tresdur: { nom: "profil de l'évaluation, choisit toujours « très dur »", ...reel, cran: "tresdur" },
  facile: { nom: "profil de l'évaluation, choisit toujours « plus facile »", ...reel, cran: "facile" },
};
// lot « Les voiliers » : un bateau rangé du premier coup (arrivée 2,2 s, le nombre dit, le geste, le passage 2,4 s), une
// erreur corrigée (explication, retour du bateau, second geste), un bateau manqué (le bateau va seul au bon passage), coulé
// par les pirates, l'exemple guidé ; la mer : le second essai réussit avec `deuxieme` de plus, le vent retire `vent` au
// premier essai, les pirates `pirates` (et rattrapent un bateau sur `rattrape` de ceux qui seraient rangés)
// lot « Sommes jusqu'à 30 » : les faits au-delà de 10 (familles 8 à 14) sont moins sûrs et plus lents (hypothèse : `fait20`,
// la probabilité de réussir un tel fait ; `lent20`, le temps multiplié) ; les grands doubles (au-delà de 20) comme eux
// (et l'enfant les apprend : chaque bonne réponse sur un tel fait ajoute `apprendFait`, 0,03, à sa probabilité, jusqu'à 0,97 ;
// `JUSTES` : les bonnes réponses de la simulation en cours, par fait)
const JUSTES = new Map();
export const pFait = (P, q) => (q.a + q.b > 10 ? Math.min(0.97, (P.fait20 ?? P.fait) + (P.apprendFait ?? 0.03) * (JUSTES.get(`${q.a}+${q.b}`) ?? 0)) : P.fait);
const noteFait = (q, ok) => { if (ok && q.a + q.b > 10) JUSTES.set(`${q.a}+${q.b}`, (JUSTES.get(`${q.a}+${q.b}`) ?? 0) + 1); };
export const msFait = (P, q) => P.faitMs * (q.a + q.b > 10 ? P.lent20 ?? 1.3 : 1);
export const VOILIERS = { deuxieme: 0.2, vent: 0.04, pirates: 0.08, rattrape: 0.08 };
// lot « L'étal du pêcheur » : un achat payé juste (le produit et son prix dits, ouvrir, sortir, poser, la coche, le compte, l'emballage),
// au deuxième essai, manqué (la correction), l'exemple guidé ; le niveau 7 se tape au pavé, plus court
export const ETAL = { deuxieme: 0.25 };
// lot « Problèmes » : la durée d'un problème (hypothèse de la session) : l'histoire et la question lues (une phrase : 0,7 s et 60 ms
// par lettre, l'ordre de grandeur des phrases déjà fabriquées), la recherche (12 s environ pour une bonne réponse, 18 s pour une
// mauvaise, plus longue aux niveaux 6 à 9), la réponse au pavé, puis le bravo (2,5 s) ou l'aide et la correction (deux phrases
// d'aide, la correction dans l'histoire, le calcul : 1,5 s de plus) ; au partage manipulé (niveau 3), chaque objet glissé (2,2 s) ;
// la consigne de la première fois ; au cran « plus facile », l'histoire redite
export const PROBLEME = { lettreMs: 60, phraseMs: 700, rechercheMs: 12000, rechercheFauxMs: 18000, grandsNiveauxMs: 6000, bravoMs: 2500, aideMs: 5500, calculMs: 1500, objetMs: 2200 };
const lu = (t) => (t ? PROBLEME.phraseMs + PROBLEME.lettreMs * t.length : 0);
const dureeProbleme = (q, ok, R) => {
  const e = q.e, histoire = e.enonce.reduce((a, x) => a + lu(x), 0) + lu(e.question);
  let ms = histoire * (q.redire ? 2 : 1) + (ok ? PROBLEME.rechercheMs : PROBLEME.rechercheFauxMs) * (0.7 + R() * 0.6) + (e.niveau >= 6 ? PROBLEME.grandsNiveauxMs : 0);
  if (q.manipuler && e.structure === "partage" && e.groupes.inconnue === "taille") ms += e.donnees[0] * PROBLEME.objetMs;
  ms += ok ? PROBLEME.bravoMs : PROBLEME.aideMs + lu(e.correction) + PROBLEME.calculMs;
  return ms;
};
const T = { achat: 24000, achatCorrige: 40000, achatManque: 46000, achatRendre: 14000, achatRendreFaux: 26000, exempleEtal: 26000, bateau: 9500, bateauCorrige: 19000, bateauManque: 24000, bateauCoule: 13000, exempleVoilier: 16000, calc: 9000, calcFaux: 24000, calcGuide: 26000, phrase: 3000, defiEnPlus: 500, chauffe: 7000, chauffeFaux: 9000, notion: 15000, notionFaux: 30000, guide: 30000, lecon: 75000, add: 8000, addFaux: 16000, addGuide: 16000 };

// lot 3 : `choix` ({ module: 1, niveau } ou { module: 2, famille }) : l'enfant choisit toujours cet exercice (écran
// « choisir ») ; `cran` : le cran qu'elle choisit (remplace celui du profil). Hypothèse du lot 3 (docs/SPEC-LOT3.md,
// section 3) : au niveau choisi, un cran change la probabilité de réussir la ligne de EFFET_CRAN (moins de nombres
// écrits, tolérance plus serrée…) ; aux additions, les formes à trou jouent déjà (profil.trou) et l'aide d'emblée du
// cran « plus facile » aussi.
export const EFFET_CRAN = { facile: 0.1, conseille: 0, dur: -0.08, tresdur: -0.15 };
// `horloge` (lot 3, tools/sauvegarde-test.mjs) : pendant la simulation, Date.now() donne l'heure simulée (le moteur la
// prend à plusieurs endroits : réponses, obtention d'un niveau…) ; le résultat garde la base (`out.store`)
export async function simulate({ profil, jours, seed = 1, zonesPretes = true, choix = null, cran = null, horloge = false, rythme = null, prix = null, boutique = null, arcBriller = "zones", libreMin = 0, reglageLibre = "degressif" }) {
  const realNow = Date.now;
  try { return await simulate0({ profil, jours, seed, zonesPretes, choix, cran, horloge, rythme, prix, boutique, arcBriller, libreMin, reglageLibre }); } finally { Date.now = realNow; }
}
// (lot « Double toucher qui valide, étoiles après la séance du jour », fiche 26) `libreMin` : les minutes d'entraînement libre après
// chaque séance terminée (une séance libre, du choix d'un exercice au retour à l'accueil) ; `reglageLibre` : le réglage du parent
// (« degressif » ou « aucune »). L'entraînement libre n'est pas joué question par question : il rapporte, par les règles de
// l'application (session/libre-etoiles.js, rewards.addLibre), les étoiles d'autant de questions qu'en pose la séance du jour dans le
// même temps, réussies au taux de la séance, au cran de la séance (sans erreur corrigée : un peu moins que la réalité) ; puis
// l'enfant passe à la boutique, comme à la récompense. Ses réponses ne comptent pas pour la progression (simulée par la séance).
async function simulate0({ profil, jours, seed, zonesPretes, choix, cran, horloge, rythme, prix, boutique, arcBriller, libreMin = 0, reglageLibre = "degressif" }) {
  JUSTES.clear();
  // (lot « La boutique du récif » : zonesPretes « dates » : le contenu du grand large arrive le 1er février 2027, celui des
  // abysses le 26 avril 2027, comme le prévoit la SPEC, section 10 : le calibrage de la boutique, art/boutique/README.md)
  let cartes = zonesPretes === "dates" ? structuredClone(cartes0) : zonesPretes ? pretes(cartes0) : cartes0;
  // (lot « Prix de la boutique réglables » : `prix` le niveau de prix, comme le parent le choisit ; `boutique` : un niveau
  // d'essai pour le calibrage, { prix, briller }, à la place des niveaux du contenu)
  if (boutique) cartes = { ...cartes, boutique: { ...cartes.boutique, niveauxPrix: [{ id: "essai", nom: "essai", ...boutique }], niveauPrix: "essai" } };
  const PRET = zonesPretes === "dates" ? { large: new Date(2027, 1, 1).getTime(), abysses: new Date(2027, 3, 26).getTime() } : {};
  const P = { ...PROFILS[profil], ...(cran ? { cran } : {}) }, R = rng(seed), store = await Store.open(new IDBFactory()), rewards = await new Rewards(store, cartes, calendrier).load(jours[0].getTime() + 18 * 3600000);
  if (rythme) await rewards.setMode(rythme);
  if (prix) await rewards.setPrix(String(prix));
  let t = 0; const clock = () => t, add = (ms) => { t += ms; };
  if (horloge) Date.now = () => Math.round(t);
  const essais = {}; const out = [];
  // (lot « Réserves d'étoiles et étoiles arc-en-ciel », décisions du parent du 2 novembre 2026) faire briller une créature du récif
  // avec une étoile arc-en-ciel, par le code de l'application (rewards.acheter, { arc: true } : une étoile gardée par zone encore
  // fermée) ; `arcBriller` : « zones » (l'application), « aucun » (l'enfant ne s'en sert jamais : comme avant le lot)
  for (const [i, day] of jours.entries()) {
    t = day.getTime() + 18 * 3600000;
    for (const [z, d] of Object.entries(PRET)) if (t >= d) for (const c of cartes.cartes) if (c.zone === z) { c.illustration ??= `fictif/${c.id}.webp`; c.anecdote ??= "Anecdote fictive."; }
    const log = { n: i + 1, date: day.toLocaleDateString("fr-FR"), faits: [], ligne: [], lecons: [], nsp: 0, descentes: 0, nouveaux: 0 };
    // la boutique : l'enfant y achète comme dans la simulation de la maquette (art/boutique/outils/simulation.mjs) : une créature
    // tirée au hasard dans la vitrine, achetée dès qu'elle a assez, sinon elle économise ; quand la vitrine n'a plus de créature
    // nouvelle, elle fait briller la moins chère ; (lot « Réserves d'étoiles… ») d'abord les étoiles arc-en-ciel qu'elle peut
    // dépenser : chacune fait briller une créature du récif (les rares d'abord : les plus chères en étoiles de mer)
    const vendre = () => [...rewards.vitrine(t)].filter(([, e]) => e === "vendre").map(([id]) => id);
    const acheterTout = async () => {
      while (arcBriller !== "aucun" && rewards.arcPourBriller > 0) {
        const ternes = cartes.cartes.filter((c) => rewards.owned[c.id] && !rewards.owned[c.id].brillante && c.rarete !== "legendaire").sort((a, b) => (a.rarete === "rare" ? 0 : 1) - (b.rarete === "rare" ? 0 : 1));
        if (!ternes.length) break;
        const g = rewards.acheter(ternes[0].id, t, R, { arc: true }); if (!g) break; await g.ecrit; log.achats.push(`${ternes[0].id}(briller arc)`);
      }
      for (;;) {
        const v = vendre();
        if (v.length) { const w = v[Math.floor(R() * v.length)], k = rewards.cout(w, "vendre"); if (rewards.total >= k) { const g = rewards.acheter(w, t, R); await g.ecrit; log.achats.push(`${w}${g.brillante ? "(brillante)" : ""}`); continue; } break; }
        const ternes = cartes.cartes.filter((c) => rewards.owned[c.id] && !rewards.owned[c.id].brillante && c.rarete !== "legendaire").sort((a, b) => rewards.cout(a.id, "terne") - rewards.cout(b.id, "terne"));
        if (ternes.length && rewards.total >= rewards.cout(ternes[0].id, "terne")) { const g = rewards.acheter(ternes[0].id, t, R); await g.ecrit; log.achats.push(`${ternes[0].id}(briller)`); continue; }
        break;
      }
    };
    const warmScreen = { show() {}, keys() {}, leave() {}, ask: async (q) => {
      const trou = q.forme && q.forme !== "directe", ok = q.base ? true : R() < pFait(P, q) * (trou ? P.trou : 1); const ms = q.base ? P.baseMs + R() * 1000 : ok ? msFait(P, q) * (0.7 + R() * 0.6) : 9000; if (!q.base) noteFait(q, ok);
      const nsp = !ok && R() < P.nsp; if (nsp) log.nsp++;
      add(ok ? T.chauffe : T.chauffeFaux); if (!q.base) log.faits.push(`${trou ? (q.forme === "trouDroite" ? `${q.a}+?` : `?+${q.b}`) : `${q.a}+${q.b}`}${ok ? "" : nsp ? "?" : "✗"}${q.nouveau && !q.anticipe && !q.revient ? "*" : ""}`);
      if (q.nouveau && !q.anticipe && !q.revient) log.nouveaux++;
      // (lot « Décisions sur les constats de l'agent », décision 5 : les faits du bloc, dans l'ordre, pour compter les répétitions)
      if (!q.base) (log.chauffeFaits ??= []).push(q.fait);
      return { value: ok ? expected(q) : nsp ? null : expected(q) + 1, ms, listens: 1, aide: false, nsp }; } };
    const lineScreen = { generate: gen, ask: async (q, cfg, o) => {
      const niv = cfg.niveau ?? cfg.id ?? 0; essais[niv] = (essais[niv] ?? 0) + 1;
      const p = Math.max(0.05, Math.min(0.97, P.ligne(niv) + P.apprend * essais[niv] + (q.cran || (choix && P.cran === "conseille") ? EFFET_CRAN[q.cran ?? "conseille"] : 0))), ok = o?.guide ? true : R() < p, nsp = !ok && R() < P.nsp; if (nsp) log.nsp++;
      add(o?.guide ? T.guide : ok ? T.notion : T.notionFaux); if (!o?.guide) (log.notionOk ??= []).push(ok); log.ligne.push(`${niv}${ok ? "" : nsp ? "?" : "✗"}${o?.guide ? "g" : ""}`);
      return { q, value: ok ? q.answer : nsp ? null : q.answer + 1, ok, code: ok ? null : nsp ? "NSP" : ERR[niv] ?? "autre", ms: ok ? 4500 : 9000, listens: 1 }; } };
    // la notion du jour sur les additions (lot 2, étape 6) : même enfant, mêmes probabilités qu'à l'échauffement
    const factScreen = { ask: async (q, cfg, o) => {
      const trou = q.forme && q.forme !== "directe", ok = o?.guide || q.guide ? true : R() < pFait(P, q) * (trou ? P.trou : 1), nsp = !ok && R() < P.nsp; if (nsp) log.nsp++;
      add(q.guide ? T.addGuide : ok ? T.add : T.addFaux); if (!q.guide) (log.notionOk ??= []).push(ok); log.add.push(`${trou ? (q.forme === "trouDroite" ? `${q.a}+?` : `?+${q.b}`) : `${q.a}+${q.b}`}${ok ? "" : nsp ? "?" : "✗"}${q.guide ? "g" : ""}${q.nouveau && !q.revient ? "*" : ""}`);
      if (q.nouveau && !q.revient && !q.guide) log.nouveaux++;
      (log.addFaits ??= []).push(q.fait); // (les exemples guidés aussi : ce sont des questions)
      const value = ok ? expected(q) : nsp ? null : expected(q) + 1; if (!q.guide) noteFait(q, ok);
      return { q, value, ok, code: ok ? null : nsp ? "NSP" : "autre", ms: ok ? msFait(P, q) * (0.7 + R() * 0.6) : 9000, listens: 1, aide: false, nsp }; } };
    log.add = [];
    // lot « Problèmes » : l'écran simulé d'un problème (l'étape fixe et l'exercice) ; `log.problemes` : les énoncés posés
    const probScreen = (ou) => ({ ask: async (q) => {
      const niv = `p${q.niveauEnonce}`; essais[niv] = (essais[niv] ?? 0) + 1;
      const p = q.guide ? 1 : Math.max(0.05, Math.min(0.97, (P.probleme?.(q.niveauEnonce) ?? 0.7) + P.apprend * essais[niv] + (q.objets ? 0.08 : 0) + (q.cran === "dur" ? -0.04 : q.cran === "tresdur" ? -0.12 : 0)));
      const ok = R() < p, nsp = !ok && R() < P.nsp; if (nsp) log.nsp++;
      add(dureeProbleme(q, ok, R)); (log[ou] ??= []).push(`${q.id}${ok ? "" : nsp ? "?" : "✗"}${q.guide ? "g" : ""}`);
      const value = ok ? q.e.reponse : nsp ? null : q.e.reponse + (q.e.reponse > 1 && R() < 0.5 ? -1 : 1);
      return { q, value, ok, code: classer(q.e, value, nsp), ms: 20000, listens: 1, aide: false, nsp };
    } });
    const premiereFois = { dit: false };
    // le défi record (lot 2, étape 7) : faits bien sus, réponses un peu plus rapides qu'à l'échauffement (pas de
    // consigne lue), la bonne réponse montrée un instant après une erreur ; le temps n'avance qu'avec les réponses
    const defiStep = seance.etapes.find((e) => e.id === "defi");
    const defiScreen = { show() {}, keys() {}, leave() {}, blank() {}, cancel() {}, askDefi: async (q) => {
      const trou = q.forme && q.forme !== "directe", ok = R() < Math.min(0.99, pFait(P, q) * (trou ? P.trou : 1) + 0.03), nsp = !ok && R() < P.nsp / 2;
      const ms = ok ? msFait(P, q) * 0.8 * (0.7 + R() * 0.6) : 7000; noteFait(q, ok); add(ms + (ok ? T.defiEnPlus : defiStep.apresErreurMs));
      return { value: ok ? expected(q) : nsp ? null : expected(q) + 1, ms, listens: 0, aide: false, nsp, after: Promise.resolve() }; } };
    // lot 3 : la rotation de « jouer », le moins maîtrisé d'abord (comme main.js)
    const [n1, n2, n3, n5] = await Promise.all([1, 2, 3, 5].map((k) => store.get("niveaux", k))), mast = { 1: ((n1?.niveau ?? 1) - 1) / module1.niveaux.length, 2: (n2?.acquises?.length ?? 0) / module2.familles.length, 3: calcMastery(module3, n3), 5: multMastery(module5, n5) };
    const s = new Session({ store, content: seance, rewards, clock, choix, mastery: (m) => mast[m] ?? 0, onCranDown: async () => { log.descentes++; add(3000); }, handlers: {
      accueil: async ({ session }) => { add(20000); await session.setCran(P.cran ?? "conseille"); add(8000); const sp = drawSurprise(R, cartes.surprise, previousSession(await store.all("seances"), session.id)); if (sp) { session.rec.surprise = sp; log.surprise = `${sp.type}:${sp.id}`; add(5000); } },
      echauffement: async (ctx) => { const w = await new Warmup({ store, content: module2, rnd: R, seance: ctx.session.id, variete: seance.variete, clock, cran: () => ctx.session.cran, dejaNouveaux: ctx.session.nouveaux }).load(); log.warm = w; await runWarmup({ ...ctx, warmup: w, screen: warmScreen, rnd: R }); },
      notion: async (ctx) => {
        // lot « Les voiliers » : le module 4 (choisi, ou imposé par le parent)
        if (ctx.session.rec.module === 4) {
          const runner = await new Module4Runner({ store, content: module4, rnd: R, seance: ctx.session.id, variete: seance.variete, clock, cran: () => ctx.session.cran, choix: ctx.session.choix?.module === 4 ? ctx.session.choix.niveau || null : null }).load();
          log.module = 4; log.niv0 = runner.niveau; log.voiliers = []; log.mers = [];
          const scr = { ask: async (q) => {
            if (q.guide) { add(T.exempleVoilier); log.voiliers.push(`ex${q.num}`); return { q, ok: true, ms: 0, listens: 1 }; }
            const niv = `v${q.niveau}`; essais[niv] = (essais[niv] ?? 0) + 1; log.mers.push(q.mer);
            const p = Math.max(0.05, Math.min(0.97, P.voiliers(q.niveau) + P.apprend * essais[niv] - (q.mer === "vent" ? VOILIERS.vent : q.mer === "pirates" ? VOILIERS.pirates : 0) + (q.simple ? 0.08 : 0)));
            const nsp = R() < (1 - p) * P.nsp * 0.5; if (nsp) { log.nsp++; add(T.bateauManque); log.voiliers.push(`${q.num}?`); return { q, ok: false, code: "NSP", nsp: true, ms: 9000, listens: 1 }; }
            const essai = () => R() < p, ms = (ok) => (ok ? 3000 + R() * 3000 : 6000);
            // le double encadrement : deux rangées
            const rangee = () => { const a = essai(); if (a) return [true, true]; if (q.mer === "pirates") return [false, false]; return [false, R() < Math.min(0.97, p + VOILIERS.deuxieme)]; };
            const r1 = rangee(), r2 = q.double && r1[1] && (q.mer !== "pirates" || r1[0]) ? rangee() : [false, false];
            let ok, corrigee, demi = false, code = null;
            if (q.double) { ok = r1[0] && r2[0]; demi = !ok && (r1[0] || r2[0]) && r1[1] && r2[1]; corrigee = !ok && r1[1] && r2[1]; code = ok ? null : !r1[0] ? "V4" : "V3"; }
            else { ok = r1[0]; corrigee = !ok && r1[1]; code = ok ? null : codeErreur(q.k === 0 ? 1 : q.k - 1, q.k); }
            if (q.mer === "pirates" && ok && R() < VOILIERS.rattrape) { ok = false; corrigee = false; code = "rattrape"; }
            add(ok ? T.bateau : corrigee ? T.bateauCorrige : q.mer === "pirates" ? T.bateauCoule : T.bateauManque);
            log.voiliers.push(`${q.num}${ok ? "" : corrigee ? "c" : "✗"}${q.mer === "vent" ? "~" : q.mer === "pirates" ? "!" : ""}`); (log.notionOk ??= []).push(ok);
            return { q, ok, corrigee, demi, code, ms: ms(ok), listens: 1, essais: ok ? 1 : 2 };
          } };
          const step = { ...ctx.step, ...(ctx.step.module4 ?? {}) };
          await runNotion({ ...ctx, step, runner, screen: scr, rnd: R });
          log.niv1 = runner.st.niveau;
          return;
        }
        // lot « L'étal du pêcheur » : le module 6 (choisi, ou imposé par le parent)
        if (ctx.session.rec.module === 6) {
          const runner = await new Module6Runner({ store, content: module6, rnd: R, seance: ctx.session.id, variete: seance.variete, clock, cran: () => ctx.session.cran, choix: ctx.session.choix?.module === 6 ? ctx.session.choix.niveau || null : null }).load();
          log.module = 6; log.niv0 = runner.niveau; log.etal = [];
          const scr = { ask: async (q) => {
            const lbl = q.type === "poser" ? `p${q.valeur / 100}` : q.type === "rendre" ? `${q.prix / 100}/${q.billet / 100}` : String(q.prix / 100);
            if (q.guide) { add(T.exempleEtal); log.etal.push(`ex${lbl}`); return { q, ok: true, ms: 0, listens: 1 }; }
            const niv = `e${q.niveau}`; essais[niv] = (essais[niv] ?? 0) + 1;
            const p = Math.max(0.05, Math.min(0.97, P.etal(q.niveau) + P.apprend * essais[niv] + (q.cran === "facile" ? 0.06 : q.cran === "dur" ? -0.04 : q.cran === "tresdur" ? -0.08 : 0) + (q.simple ? 0.06 : 0)));
            const nsp = R() < (1 - p) * P.nsp * 0.5; if (nsp) { log.nsp++; add(T.achatManque); log.etal.push(`${lbl}?`); (log.notionOk ??= []).push(false); return { q, ok: false, code: "NSP", nsp: true, ms: 15000, listens: 1 }; }
            const ok = R() < p, rendre = q.type === "rendre", deux = !ok && !rendre && q.type !== "poser" && R() < 0.8;
            const corrigee = deux && R() < Math.min(0.97, p + ETAL.deuxieme);
            const code = ok ? null : q.type === "poser" ? "M7" : rendre ? (R() < 0.4 ? "M5" : "M6") : !deux ? "M4" : q.type === "monnaie" ? (R() < 0.5 ? "M1" : "M3") : R() < 0.6 ? "M1" : "M2";
            add(rendre ? (ok ? T.achatRendre : T.achatRendreFaux) : ok ? T.achat : corrigee ? T.achatCorrige : T.achatManque);
            log.etal.push(`${lbl}${ok ? "" : corrigee ? "c" : "✗"}`); (log.notionOk ??= []).push(ok);
            return { q, ok, corrigee, code, ms: ok ? 9000 + R() * 9000 : 20000, listens: 1, essais: ok ? 1 : 2, soucoupe: [] };
          } };
          await runNotion({ ...ctx, step: { ...ctx.step, ...(ctx.step.module6 ?? {}) }, runner, screen: scr, rnd: R, lesson: async (id) => { add(T.lecon); log.lecons.push(id); return { vue: true }; } });
          log.niv1 = runner.st.niveau;
          return;
        }
        // lot « Problèmes » : le module 7 (choisi, ou imposé par le parent ; hors de la rotation de « jouer »)
        if (ctx.session.rec.module === 7) {
          const runner = await new Module7Runner({ store, content: module7, banque: problemes, rnd: R, seance: ctx.session.id, variete: seance.variete, clock, cran: () => ctx.session.cran, choix: ctx.session.choix?.module === 7 ? ctx.session.choix.niveau : null }).load();
          log.module = 7; log.niv0 = runner.niveau;
          await runNotion({ ...ctx, step: { ...ctx.step, ...(ctx.step.module7 ?? {}) }, runner, screen: probScreen("problemes"), rnd: R, lesson: async (id) => { add(T.lecon); log.lecons.push(id); return { vue: true }; } });
          log.niv1 = runner.st.niveau; log.acquis7 = [...runner.st.acquis];
          return;
        }
        // lot « Multiplication » : le module 5 (dans la rotation à partir de janvier, ou choisi)
        if (ctx.session.rec.module === 5) {
          const runner = await new Module5Runner({ store, content: module5, rnd: R, seance: ctx.session.id, variete: seance.variete, clock, cran: () => ctx.session.cran, choix: ctx.session.choix?.module === 5 ? ctx.session.choix.niveau : null }).load();
          log.module = 5; log.niv0 = runner.niveau; log.mult = [];
          const scr = { ask: async (q) => {
            const niv = `m${q.niveau}`; essais[niv] = (essais[niv] ?? 0) + 1;
            const p = q.guide ? 1 : Math.max(0.05, Math.min(0.97, P.mult(q.niveau) + P.apprend * essais[niv] + (q.aideDEmblee ? 0.08 : 0) + (q.forme !== "directe" ? -0.1 : 0) + (q.cran === "dur" ? -0.05 : q.cran === "tresdur" ? -0.1 : 0)));
            const ok = R() < p, nsp = !ok && R() < P.nsp; if (nsp) log.nsp++;
            const ms = ok ? P.calculMs * (0.7 + R() * 0.6) : 9000;
            add(q.guide ? T.calcGuide : ok ? T.calc : T.calcFaux); log.mult.push(`${q.a}x${q.b}${ok ? "" : nsp ? "?" : "✗"}${q.guide ? "g" : ""}`); if (!q.guide) (log.notionOk ??= []).push(ok);
            const n = q.forme === "trouDroite" ? q.b : q.forme === "trouGauche" ? q.a : q.a * q.b;
            return { q, value: ok ? n : nsp ? null : n + 1, ok, code: ok ? null : nsp ? "NSP" : "autre", ms, listens: 1, aide: false, nsp };
          } };
          await runNotion({ ...ctx, step: { ...ctx.step, ...(ctx.step.module5 ?? {}) }, runner, screen: scr, rnd: R, lesson: async (id) => { add(T.lecon); log.lecons.push(id); return { vue: true }; } });
          log.niv1 = runner.niveau; log.acquis5 = [...runner.st.acquis];
          return;
        }
        // lot 3, étape 4 : le calcul rapide
        if (ctx.session.rec.module === 3) {
          const runner = await new Module3Runner({ store, content: module3, content2: module2, rnd: R, seance: ctx.session.id, variete: seance.variete, clock, cran: () => ctx.session.cran, choix: ctx.session.choix?.module === 3 ? ctx.session.choix.niveau : null }).load();
          log.module = 3; log.niv0 = runner.niveau; log.calc = [];
          const scr = { ask: async (q) => {
            const niv = `c${q.niveau}`; essais[niv] = (essais[niv] ?? 0) + 1;
            const p = Math.max(0.05, Math.min(0.97, P.calcul(q.niveau) + P.apprend * essais[niv] + (q.aideDEmblee ? 0.08 : 0) + (q.forme !== "directe" ? -0.1 : 0) + (q.cran === "dur" ? -0.05 : q.cran === "tresdur" ? -0.1 : 0)));
            const ok = R() < p, nsp = !ok && R() < P.nsp; if (nsp) log.nsp++;
            const ms = ok ? P.calculMs * (0.7 + R() * 0.6) : 9000;
            add(q.remplir ? T.calcGuide : ok ? T.calc : T.calcFaux); log.calc.push(`${q.a}${q.op}${q.b}${ok ? "" : nsp ? "?" : "✗"}${q.remplir ? "g" : ""}`); if (!q.remplir) (log.notionOk ??= []).push(ok);
            return { q, value: ok ? (q.forme === "trouDroite" ? q.b : q.n) : nsp ? null : q.n + 1, ok, code: ok ? null : nsp ? "NSP" : "autre", ms, listens: 1, aide: false, nsp };
          } };
          const res = await runNotion({ ...ctx, step: { ...ctx.step, ...(ctx.step.module3 ?? {}) }, runner, screen: scr, rnd: R, lesson: async (id) => { add(T.lecon); log.lecons.push(id); return { vue: true }; } });
          for (const e of res?.events ?? []) void e;
          log.niv1 = runner.niveau; log.acquis3 = [...runner.st.acquis];
          return;
        }
        if (ctx.session.rec.module === 2) {
          const runner = await new Module2Runner({ store, content: module2, rnd: R, seance: ctx.session.id, variete: seance.variete, clock, cran: () => ctx.session.cran, dejaNouveaux: ctx.session.nouveaux, choix: ctx.session.choix?.famille ?? null }).load();
          log.module = 2; log.famille = runner.famille; const t0n = t; // (lot « Correctifs de la confrontation 2 » : la durée de la notion du jour)
          // lot 3 : part des questions sur la règle de la famille en cours (hors exemples guidés), leçons jouées pour elle
          const rule = new Set(ruleFacts(module2, runner.famille).map((f) => f.fait)), asked = [];
          const scr = { ask: async (q, cfg, o) => { if (!q.guide) asked.push(q.fait); return factScreen.ask(q, cfg, o); } };
          const res = await runNotion({ ...ctx, step: { ...ctx.step, ...(ctx.step.module2 ?? {}) }, runner, screen: scr, rnd: R, lesson: async (id) => { add(T.lecon); log.lecons.push(id); return { vue: true }; } });
          log.notionS = Math.round((t - t0n) / 1000); log.asked = asked; log.partFamille = asked.length ? asked.filter((f) => rule.has(f)).length / asked.length : null;
          log.doubles = asked.length ? asked.filter((f) => { const [a, b] = f.split("+").map(Number); return Math.abs(a - b) <= 1 && Math.max(a, b) <= 5; }).length / asked.length : null;
          for (const e of res?.events ?? []) if (e.type === "acquise" && !e.parent && !runner.events.some((x) => x.famille === e.famille)) await ctx.session.levelUp();
          ctx.session.nouveaux = runner.nouveaux; return;
        }
        log.module = 1;
        const runner = await new Module1Runner({ screen: lineScreen, store, content: module1, rnd: R, seance: ctx.session.id, variete: seance.variete, offset: () => ctx.session.offset, cran: () => ctx.session.cran, choix: ctx.session.choix?.niveau ?? null }).load(); log.niv0 = runner.st.niveau;
        await runNotion({ ...ctx, runner, screen: lineScreen, rnd: R, lesson: async (id) => { add(T.lecon); log.lecons.push(id); return { vue: true }; } }); log.niv1 = runner.st.niveau; },
      // lot « Problèmes » : l'étape fixe « Problème du jour » (1 à 2 problèmes en 1 min 30, au niveau de l'enfant)
      probleme: async (ctx) => {
        const runner = await new Module7Runner({ store, content: module7, banque: problemes, rnd: R, seance: ctx.session.id, variete: seance.variete, clock, cran: () => ctx.session.cran, etape: true }).load();
        log.nivProbleme0 = runner.niveau; add(T.phrase); if (!premiereFois.dit && !(await store.setting("problemesConsigne"))) { premiereFois.dit = true; await store.setSetting("problemesConsigne", true); add(lu(textes.problemeConsigne) + lu(textes.problemeReecouter)); }
        const n = module7.etape?.problemes ?? 2;
        await runNotion({ ...ctx, step: { ...ctx.step, questions: [n, n], guides: 0 }, runner, screen: probScreen("problemeDuJour"), rnd: R, lesson: async () => ({ vue: false }) });
        log.nivProbleme1 = runner.st.niveau; log.acquis7 = [...runner.st.acquis];
      },
      defi: async (ctx) => {
        const w = await new Warmup({ store, content: module2, rnd: R, seance: ctx.session.id, variete: seance.variete, clock, cran: () => "conseille" }).load(); w.defi = true;
        const view = { show() {}, start() {}, stop() {}, pearl() {}, record() {} };
        const r = await runChallenge({ ...ctx, warmup: w, screen: defiScreen, view, store, rnd: R, stars: seance.etoiles, say: async () => add(T.phrase), now: clock, pause: async (ms) => add(ms), timer: () => new Promise(() => {}) });
        log.defi = r.score; log.record = r.nouveau; },
      // la récompense, dans l'ordre de l'application (session/screens.js : bonuses, shells, finRecompense), puis la boutique
      // (lot « La boutique du récif ») : l'enfant y achète comme dans la simulation de la maquette (art/boutique/outils/
      // simulation.mjs) : une créature tirée au hasard dans la vitrine, achetée dès qu'elle a assez, sinon elle économise ;
      // quand la vitrine n'a plus de créature nouvelle, elle fait briller la moins chère
      recompense: async ({ session }) => { await session.stars(seance.etoiles.seanceTerminee, "fin"); const b = await rewards.endOfSession(session.rec.debut); if (b) await session.stars(b, "série");
        log.cartes = []; log.zones = []; log.achats = [];
        if (rewards.coquillageSerie) { rewards.coquillageSerie = false; log.serie = true; const g = await rewards.serieShell(R, t); if (g.etoiles) await session.stars(g.etoiles, "coquillage de la série"); else log.cartes.push(`${g.carte.id}(série : brillante)`); }
        const others = (await store.all("seances")).filter((x) => x.terminee && !x.libre && x.id !== session.id).map((x) => x.debut);
        if (goldenStar([...others, session.rec.debut], session.rec.debut, cartes.semaine)) { await rewards.special("dorees"); log.doree = true; }
        await rewards.collectFree();
        const z = await rewards.openZone(t, R); if (z) { log.zones.push(z.id); if (z.habitant) log.cartes.push(`${z.habitant.carte.id}(premier habitant)`); }
        if (rewards.goldenCard(t)) { const g = await rewards.openGolden(R, t); log.cartes.push(`${g.carte.id}(diamant)`); }
        log.vitrineVide = !vendre().length;
        await acheterTout();
        log.reserve = rewards.total; },
    } });
    const rec = await s.run();
    // (fiche 26) l'entraînement libre après la séance terminée, puis la boutique
    log.libre = 0;
    if (libreMin > 0 && reglageLibre !== "aucune" && rec.terminee) {
      const L = cartes.libre, qpm = (rec.questions ?? 0) / Math.max(1, (rec.dureeS ?? 600) / 60), mult = seance.selecteur.multiplicateurs[CRANS.indexOf(rec.cran ?? "conseille")] ?? 1;
      const nq = Math.round(qpm * libreMin);
      for (let k = 0; k < nq; k++) {
        const taux = tauxLibre(L, palierLibre(L, 0, (k / qpm) * 60000), { reglage: reglageLibre });
        if (R() < (rec.reussite ?? 0.8)) log.libre += await rewards.addLibre(mult * taux);
      }
      await acheterTout(); log.reserve = rewards.total;
    }
    Object.assign(log, { cran: rec.cran, cranDepart: rec.cranDepart, reussite: rec.reussite, questions: rec.questions, etoiles: rec.etoiles, duree: Math.round(rec.dureeS / 60 * 10) / 10, arc: rec.arcEnCiel ?? 0, reste: rewards.total, nbCartes: rewards.count, brillantes: Object.values(rewards.owned).filter((o) => o.brillante).length, legendaires: cartes.cartes.filter((c) => c.rarete === "legendaire" && rewards.owned[c.id]).length, ouvertes: [...rewards.zones.ouvertes], doreesDispo: rewards.doreesDispo, arcDispo: rewards.arcDispo, arcGagnees: rewards.st.arcEnCiel ?? 0, arcBrillees: rewards.st.arcBrillees ?? 0, arcZones: rewards.st.arcDepensees ?? 0, doreesGagnees: rewards.st.dorees ?? 0, doreesDepensees: rewards.st.doreesDepensees ?? 0 });
    // (fiche 26) les créatures hors légendaires dans le récif, et celles qui brillent
    { const HL = cartes.cartes.filter((c) => c.rarete !== "legendaire"); log.nbHL = HL.filter((c) => rewards.owned[c.id]).length; log.brillantesHL = HL.filter((c) => rewards.owned[c.id]?.brillante).length; log.nbHLTotal = HL.length; }
    log.defiSaute = rec.etapes.find((e) => e.id === "defi")?.sautee ?? null;
    { const e = rec.etapes.find((x) => x.id === "probleme"); log.problemeSaute = e?.sautee ?? null; log.problemeS = e?.dureeS ?? null; log.notionS2 = rec.etapes.find((x) => x.id === "notion")?.dureeS ?? null; }
    const fam = await store.get("niveaux", 2); log.fOuvertes = [...(fam?.ouvertes ?? [])]; log.fAcquises = [...(fam?.acquises ?? [])]; log.fTrou = [...(fam?.trou ?? [])]; log.fDepassees = (fam?.depassees ?? []).map((d) => d.famille);
    // lot 3 ter (T2) : les ouvertures de familles, l'évaluation de fin d'échauffement, les réponses attendues à l'échauffement
    log.fOuvertures = structuredClone(fam?.ouvertures ?? []); log.opening = log.warm?.opening ?? null; delete log.warm;
    { const ch = (await store.all("reponses")).filter((r) => r.seance === rec.id && r.module === 2 && !r.notion && !r.defi && r.forme !== "base").sort((a, b) => a.t - b.t); log.chauffe = ch.map((r) => r.attendue); log.chauffeTxt = ch.map((r) => `${r.question}${r.juste ? "" : r.erreur === "NSP" ? " (ne sait pas)" : ` (${r.donnee} ✗)`}`); log.echauffementPasse = !!rec.echauffementPasse; }
    const faits = await store.all("faits"); log.boites = [1, 2, 3, 4, 5].map((b) => faits.filter((f) => f.boite === b).length); log.faitsVus = faits.length;
    // lot « Sommes jusqu'à 30 » : les faits au-delà de 10 rencontrés, et ceux en boîte 3 ou plus
    { const g = faits.filter((f) => { const [a, b] = f.fait.split("+").map(Number); return a + b > 10; }); log.vus20 = g.length; log.sus20 = g.filter((f) => f.boite >= 3).length; }
    // lot 3 bis (A1) : les familles dont un fait de la règle a été réussi dans cette séance (acquisition sur deux séances au moins)
    { const d0 = startOfDay(t), by = new Map(faits.map((f) => [f.fait, f])); log.fPratique = module2.familles.filter((f) => f.regle !== "melange").map((f) => f.id).filter((id) => ruleFacts(module2, id).some((r) => (by.get(r.fait)?.historique ?? []).some((h) => h.juste && h.t >= d0))); }
    out.push(log);
  }
  out.store = store;
  return out;
}
