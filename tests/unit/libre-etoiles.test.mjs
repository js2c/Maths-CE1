// LES ÉTOILES DE L'ENTRAÎNEMENT LIBRE APRÈS LA SÉANCE DU JOUR (lot « Double toucher qui valide, étoiles après la séance du jour »,
// docs/LOTS.md, fiche 26 ; décisions du parent des 27 et 30 novembre 2026) : les paliers (70 %, 50 %, puis 30 % sans plafond), le
// palier suivant toutes les 10 minutes, le compteur de fractions (aucune étoile perdue par arrondi), seulement les bonnes réponses
// (ni exemple guidé, ni bonus), le réglage du parent (« aucune » : la règle d'avant), le rang d'une séance parmi celles du jour.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { IDBFactory } from "fake-indexeddb";
import { Store } from "../../app/js/engine/store.js";
import { dateOf, Rewards } from "../../app/js/session/rewards.js";
import { gainLibre, palierLibre, rangDuJour, reglageLibre, tauxEcrits, tauxLibre } from "../../app/js/session/libre-etoiles.js";
import { FreeTraining } from "../../app/js/session/free.js";

const load = (f) => JSON.parse(readFileSync(new URL(`../../app/content/${f}`, import.meta.url)));
const cartes = load("cartes.json"), cal = load("calendrier.json"), seance = load("seance.json"), L = cartes.libre;
const at = (s, h = 18) => dateOf(s) + h * 3600000;
const MIN = 60000;

test("le contenu : 70 %, 50 %, 30 %, un palier toutes les 10 minutes, dégressif par défaut", () => {
  assert.deepEqual(L.taux, [0.7, 0.5, 0.3]);
  assert.equal(L.palierMinutes, 10);
  assert.equal(L.reglage, "degressif");
  assert.equal(reglageLibre(L, null), "degressif");
  assert.equal(reglageLibre(L, "aucune"), "aucune");
  assert.equal(reglageLibre(L, "n'importe quoi"), "degressif");
});

test("les paliers : la 1re séance libre du jour 70 %, la 2e 50 %, la 3e et les suivantes 30 % (sans plafond)", () => {
  const taux = (rang, ms = 0) => tauxLibre(L, palierLibre(L, rang, ms));
  assert.equal(taux(0), 0.7); assert.equal(taux(1), 0.5); assert.equal(taux(2), 0.3); assert.equal(taux(3), 0.3); assert.equal(taux(12), 0.3);
});

test("une séance libre qui dure passe au palier suivant toutes les 10 minutes", () => {
  const taux = (rang, ms) => tauxLibre(L, palierLibre(L, rang, ms));
  assert.equal(taux(0, 9 * MIN + 59000), 0.7);
  assert.equal(taux(0, 10 * MIN), 0.5);
  assert.equal(taux(0, 19 * MIN), 0.5);
  assert.equal(taux(0, 20 * MIN), 0.3);
  assert.equal(taux(0, 3 * 60 * MIN), 0.3);
  assert.equal(taux(1, 10 * MIN), 0.3);
  // (un réglage de contenu : 5 minutes)
  assert.equal(tauxLibre(L, palierLibre({ ...L, palierMinutes: 5 }, 0, 5 * MIN)), 0.5);
});

test("le réglage « aucune », ou sans séance du jour faite : aucune étoile", () => {
  assert.equal(tauxLibre(L, 0, { reglage: "aucune" }), 0);
  assert.equal(tauxLibre(L, 0, { seanceDuJour: false }), 0);
});

test("le compteur de fractions : aucune étoile perdue par arrondi, jamais de fraction montrée", () => {
  // 10 bonnes réponses au cran conseillé, à 70 % : 7 étoiles exactement
  let frac = 0, total = 0;
  for (let i = 0; i < 10; i++) { const g = gainLibre(frac, 1, 1, 0.7); frac = g.frac; total += g.gagnees; assert.ok(Number.isInteger(g.gagnees)); }
  assert.equal(total, 7); assert.ok(frac < 1e-6);
  // une erreur corrigée (2 étoiles) au cran « plus dur » (× 1,5), à 50 % : 1,5
  assert.deepEqual(gainLibre(0, 2, 1.5, 0.5), { gagnees: 1, frac: 0.5 });
  // « plus facile » (× 0,5) à 30 % : 0,15 par bonne réponse ; 20 bonnes réponses : 3 étoiles
  frac = 0; total = 0; for (let i = 0; i < 20; i++) { const g = gainLibre(frac, 1, 0.5, 0.3); frac = g.frac; total += g.gagnees; }
  assert.equal(total, 3);
  // une réponse fausse : rien
  assert.deepEqual(gainLibre(0.4, 0, 2, 0.7), { gagnees: 0, frac: 0.4 });
});

test("le rang d'une séance libre : les séances libres du jour où l'enfant a répondu, hors leçons choisies et hors elle-même", () => {
  const now = at("2026-11-30", 19);
  const S = [
    { id: 1, debut: at("2026-11-30", 18), terminee: true, questions: 30 }, // la séance du jour
    { id: 2, debut: at("2026-11-30", 18.3), libre: true, questions: 12 },
    { id: 3, debut: at("2026-11-30", 18.4), libre: true, questions: 0 }, // choisie puis quittée aussitôt
    { id: 4, debut: at("2026-11-30", 18.5), libre: true, leconChoisie: "L4", questions: 0 },
    { id: 5, debut: at("2026-11-29", 18.5), libre: true, questions: 20 }, // la veille
    { id: 6, debut: at("2026-11-30", 18.9), libre: true, questions: 3 },
  ];
  assert.equal(rangDuJour(S, now), 2);
  assert.equal(rangDuJour(S, now, 6), 1);
  assert.equal(rangDuJour([], now), 0);
});

test("pour le parent : « 70 % », « 70 %, puis 50 % »", () => {
  assert.equal(tauxEcrits([0.7]), "70 %");
  assert.equal(tauxEcrits([0.7, 0.5]), "70 %, puis 50 %");
});

test("le trésor : les fractions gardées d'une séance à l'autre, les étoiles entières volent vers le compteur", async () => {
  const store = await Store.open(new IDBFactory()), rw = await new Rewards(store, cartes, cal).load(at("2026-11-30"));
  const vus = []; rw.onChange((n, raison) => vus.push([n, raison]));
  assert.equal(await rw.addLibre(0.7), 0); assert.equal(rw.total, 0);
  assert.equal(await rw.addLibre(0.7), 1); assert.equal(rw.total, 1);
  assert.deepEqual(vus, [[1, "entraînement libre"]]);
  const relu = await new Rewards(store, cartes, cal).load(at("2026-11-30"));
  assert.ok(Math.abs(relu.st.libreFrac - 0.4) < 1e-6);
  assert.equal(await relu.addLibre(0.6), 1); assert.equal(relu.total, 2); assert.equal(relu.st.cumul, 2);
});

// L'ENTRAÎNEMENT LIBRE LUI-MÊME (session/free.js), avec une fausse application : l'horloge, le trésor, la base
async function libre({ reglage = null, seances = [], now = at("2026-11-30", 19) } = {}) {
  const store = await Store.open(new IDBFactory());
  for (const s of seances) await store.add("seances", s);
  if (reglage) await store.setSetting("etoilesLibre", reglage);
  const rewards = await new Rewards(store, cartes, cal).load(now);
  let t = 0; const clock = { now: () => t };
  const app = { cartes, rewards, clock, voice: { say: async () => {} }, text: { data: {} } };
  const realNow = Date.now; Date.now = () => now;
  const ft = new FreeTraining(app, { store, module1: {}, module2: {}, rnd: Math.random, seance });
  ft.t0 = 0; ft.cran = "conseille";
  return { ft, store, rewards, avancer: (ms) => { t += ms; }, fin: () => { Date.now = realNow; } };
}
const jour = { debut: at("2026-11-30", 18), terminee: true, questions: 30 };

test("trois séances libres de suite : 70 %, 50 %, 30 % ; seulement les bonnes réponses ; aucun bonus", async () => {
  const seances = [jour];
  const attendu = [7, 5, 3];
  for (let k = 0; k < 3; k++) {
    const x = await libre({ seances: seances.map((s) => ({ ...s })) });
    try {
      for (let i = 0; i < 10; i++) await x.ft.answered(true, 1); // 10 bonnes réponses
      for (let i = 0; i < 5; i++) await x.ft.answered(false, 0); // 5 fausses : rien
      assert.equal(x.rewards.total, attendu[k], `séance libre ${k + 1}`);
      assert.equal(x.ft.rec.etoiles, attendu[k]);
      assert.deepEqual(x.ft.rec.taux, [L.taux[k]]);
      assert.equal(x.rewards.st.cumul, attendu[k]); // ni les 10 étoiles de la séance, ni série, ni record
      seances.push({ ...x.ft.rec });
    } finally { x.fin(); }
  }
});

test("le cran choisi multiplie, puis le taux : « très dur » (× 2) à 70 %, une erreur corrigée (2 étoiles)", async () => {
  const x = await libre({ seances: [jour] });
  try {
    x.ft.cran = "tresdur";
    await x.ft.answered(true, 2); // 2 × 2 × 0,7 = 2,8
    assert.equal(x.rewards.total, 2);
    await x.ft.answered(true, 1); // + 1,4 = 4,2
    assert.equal(x.rewards.total, 4);
  } finally { x.fin(); }
});

test("une séance libre de plus de 10 minutes : 70 %, puis 50 %, puis 30 % ; le taux noté pour le parent", async () => {
  const x = await libre({ seances: [jour] });
  try {
    for (let i = 0; i < 10; i++) await x.ft.answered(true, 1);
    assert.equal(x.rewards.total, 7);
    x.avancer(10 * MIN);
    for (let i = 0; i < 10; i++) await x.ft.answered(true, 1);
    assert.equal(x.rewards.total, 12);
    x.avancer(10 * MIN);
    for (let i = 0; i < 10; i++) await x.ft.answered(true, 1);
    assert.equal(x.rewards.total, 15);
    assert.deepEqual(x.ft.rec.taux, [0.7, 0.5, 0.3]);
    const lu = await x.store.get("seances", x.ft.rec.id);
    assert.equal(lu.etoiles, 15); assert.deepEqual(lu.taux, [0.7, 0.5, 0.3]);
  } finally { x.fin(); }
});

test("les exemples guidés et les réponses fausses ne rapportent rien", async () => {
  const x = await libre({ seances: [jour] });
  try {
    await x.ft.answered(true, 0); // un exemple guidé (free.js lui donne 0) ou une réponse juste sans étoile
    await x.ft.answered(false, 0);
    assert.equal(x.rewards.total, 0); assert.ok(!(x.rewards.st.libreFrac > 0));
  } finally { x.fin(); }
});

test("le réglage « aucune » : la règle d'avant, aucune étoile ; noté pour le parent", async () => {
  const x = await libre({ seances: [jour], reglage: "aucune" });
  try {
    for (let i = 0; i < 10; i++) await x.ft.answered(true, 1);
    assert.equal(x.rewards.total, 0); assert.equal(x.ft.rec.etoilesLibre, "aucune"); assert.equal(x.ft.rec.taux, undefined);
  } finally { x.fin(); }
});

test("sans séance du jour terminée aujourd'hui : aucune étoile (la séance d'hier ne compte pas)", async () => {
  const x = await libre({ seances: [{ ...jour, debut: at("2026-11-29", 18) }] });
  try {
    for (let i = 0; i < 10; i++) await x.ft.answered(true, 1);
    assert.equal(x.rewards.total, 0);
  } finally { x.fin(); }
});
