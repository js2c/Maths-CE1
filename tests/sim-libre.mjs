// L'ENTRAÎNEMENT LIBRE APRÈS LA SÉANCE DU JOUR, SUR UNE ANNÉE (lot « Double toucher qui valide, étoiles après la séance du jour »,
// décisions du parent des 27 et 30 novembre 2026, docs/LOTS.md, fiche 26) : pour 0, 10 et 20 minutes d'entraînement libre après
// chaque séance, 2 et 4 séances par semaine, avec le réglage « dégressif » et avec « aucune » (la règle d'avant), une simulation
// d'une année (tests/sim-recette.mjs, mode Arrivages, le contenu des zones 3 et 4 à ses dates). Un tableau en Markdown : la date de
// la collection complète (hors légendaires), le nombre de créatures qui brillent en fin d'année et la date où elles brillent
// toutes, le stock d'étoiles moyen en fin de semaine (après la dernière séance de la semaine et ses achats), les étoiles gagnées
// en entraînement libre.
//   node tests/sim-libre.mjs [--profils reel] [--rythmes 2,4] [--minutes 0,10,20] [--reglages degressif,aucune] [--prix rythme|2|3|4] [--json fichier]
// `--prix rythme` (par défaut) : les prix qui vont avec le nombre de séances (2 séances : « 2 », 4 séances : « 4 ») ; un chiffre : ce
// niveau pour tous. Chaque simulation tourne dans son propre processus (4 à la fois).
import { readFileSync, writeFileSync } from "node:fs";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { cpus } from "node:os";

const argv = process.argv.slice(2), val = (k, d) => (argv.includes(k) ? argv[argv.indexOf(k) + 1] : d);
const days = (perWeek) => {
  const cal = JSON.parse(readFileSync(new URL("../app/content/calendrier.json", import.meta.url)));
  const dateOf = (s) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  const hol = cal.vacances.map((v) => [dateOf(v.debut), dateOf(v.reprise)]), fin = new Date(dateOf("2027-07-02").getTime() + 86400000);
  const wd = perWeek === 2 ? [1, 4] : perWeek === 3 ? [1, 3, 5] : perWeek === 4 ? [1, 2, 4, 5] : [1, 2, 3, 4, 5], out = [];
  for (let d = new Date("2026-09-28T00:00:00"); d < fin; d = new Date(d.getTime() + 86400000)) if (!hol.some(([a, b]) => d >= a && d < b) && wd.includes(d.getDay())) out.push(new Date(d));
  return out;
};
// la semaine d'une date (le lundi), pour le stock de fin de semaine
const lundi = (d) => { const x = new Date(d); x.setHours(0, 0, 0, 0); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return x.getTime(); };

if (argv[0] === "--un") {
  const [, profil, rythme, minutes, reglage, prix] = argv, { simulate } = await import("./sim-recette.mjs");
  const jours = days(+rythme);
  const res = await simulate({ profil, jours, seed: 7, zonesPretes: "dates", rythme: "arrivages", prix, libreMin: +minutes, reglageLibre: reglage });
  const last = res.at(-1), first = (f) => res.find(f)?.date ?? null;
  const fins = new Map(); res.forEach((r, i) => fins.set(lundi(jours[i]), r.reserve ?? r.reste));
  process.stdout.write(JSON.stringify({
    profil, rythme: +rythme, minutes: +minutes, reglage, prix, seances: res.length,
    hl: last.nbHL, hlTotal: last.nbHLTotal, complete: first((r) => r.nbHL >= r.nbHLTotal), sansNouveau: res.filter((r) => r.vitrineVide).length,
    brillantes: last.brillantesHL, toutesBrillent: first((r) => r.brillantesHL >= r.nbHLTotal),
    stockSemaine: Math.round([...fins.values()].reduce((a, b) => a + b, 0) / fins.size), stockMax: Math.max(...fins.values()), etoilesFin: last.reste,
    libre: res.reduce((a, r) => a + (r.libre ?? 0), 0), etoilesSeances: res.reduce((a, r) => a + (r.etoiles ?? 0), 0),
  }) + "\n");
  process.exit(0);
}

const PROFILS = val("--profils", "reel").split(","), RYTHMES = val("--rythmes", "2,4").split(","), MINUTES = val("--minutes", "0,10,20").split(","), REGLAGES = val("--reglages", "degressif,aucune").split(","), PRIX = val("--prix", "rythme");
// « aucune » ne dépend pas des minutes : une seule ligne, sans entraînement libre compté
const jobs = PROFILS.flatMap((p) => RYTHMES.flatMap((r) => REGLAGES.flatMap((g) => (g === "aucune" ? ["20"] : MINUTES).map((m) => [p, r, m, g, PRIX === "rythme" ? r : PRIX]))));
const self = fileURLToPath(import.meta.url), out = [];
const run = (j) => new Promise((ok, ko) => {
  const c = spawn(process.execPath, [self, "--un", ...j]); let s = "";
  c.stdout.on("data", (d) => { s += d; }); c.stderr.on("data", () => {});
  c.on("close", (code) => (code ? ko(new Error(`échec : ${j.join(" ")}`)) : ok(JSON.parse(s.trim().split("\n").at(-1)))));
});
const queue = [...jobs]; const workers = Array.from({ length: Math.min(4, cpus().length) }, async () => { while (queue.length) { const j = queue.shift(); out.push(await run(j)); process.stderr.write(`· ${j.join(" ")}\n`); } });
await Promise.all(workers);
const ordre = (x) => [PROFILS.indexOf(x.profil), RYTHMES.indexOf(String(x.rythme)), REGLAGES.indexOf(x.reglage), MINUTES.indexOf(String(x.minutes))];
out.sort((a, b) => { const A = ordre(a), B = ordre(b); for (let i = 0; i < A.length; i++) if (A[i] !== B[i]) return A[i] - B[i]; return 0; });
if (val("--json")) writeFileSync(val("--json"), JSON.stringify(out, null, 1));
console.log("| Profil | Séances par semaine (prix) | Réglage | Libre après chaque séance | Collection complète (hors légendaires) | Séances sans rien de nouveau | Brillantes en fin d'année | Toutes brillantes | Stock moyen en fin de semaine | Stock le plus haut | Étoiles du libre (sur l'année) | Étoiles des séances |");
console.log("| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |");
for (const x of out) console.log(`| ${x.profil} | ${x.rythme} (${x.prix}) | ${x.reglage === "aucune" ? "aucune" : "dégressif"} | ${x.reglage === "aucune" ? "(sans étoiles)" : `${x.minutes} min`} | ${x.complete ?? `non (${x.hl}/${x.hlTotal})`} | ${x.sansNouveau}/${x.seances} | ${x.brillantes}/${x.hlTotal} | ${x.toutesBrillent ?? "non"} | ${x.stockSemaine} | ${x.stockMax} | ${x.libre} | ${x.etoilesSeances} |`);
