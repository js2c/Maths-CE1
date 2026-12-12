// LA VÉRIFICATION RAPIDE, à lancer avant chaque demande de fusion : `npm run verif` (environ 10 minutes sur un ordinateur).
// Les tests unitaires, puis cinq parcours essentiels, l'un après l'autre : une séance complète, le hors-ligne, les sauvegardes,
// la mise à jour de l'application, la reprise après un rechargement. Ils couvrent ce qui a vraiment cassé sur la tablette.
// Les autres parcours de tests/e2e/ restent utilisables à la demande (par exemple installation.mjs ou veille.mjs quand on
// touche au service worker, à la voix ou aux vidéos).
//   node tests/verif.mjs                 tout
//   node tests/verif.mjs --groupe a|b    seulement un groupe de parcours, sans les tests unitaires (GitHub les lance à part)
import { spawnSync } from "node:child_process";

const GROUPES = {
  a: [["seance"], ["pwa"], ["sauvegardes"]],
  b: [["mise-a-jour"], ["reprise", "--seul", "seance"]],
};
const args = process.argv.slice(2), groupe = args.includes("--groupe") ? args[args.indexOf("--groupe") + 1] : null;
const env = { ...process.env, VOIX_A_FABRIQUER: process.env.VOIX_A_FABRIQUER ?? "tolere" };
const lancer = (nom, cmd) => {
  const t0 = Date.now(), r = spawnSync(process.execPath, cmd, { stdio: "inherit", env });
  const res = { nom, ok: r.status === 0, s: Math.round((Date.now() - t0) / 1000) };
  console.log(`\n${res.ok ? "ok   " : "ÉCHEC"} ${nom} (${res.s} s)\n`);
  return res;
};

const bilan = [];
if (!groupe) bilan.push(lancer("tests unitaires", ["--test", ...(await import("node:fs")).readdirSync("tests/unit").filter((f) => f.endsWith(".test.mjs")).map((f) => `tests/unit/${f}`)]));
for (const [p, ...a] of groupe ? GROUPES[groupe] : Object.values(GROUPES).flat()) bilan.push(lancer(p, [`tests/e2e/${p}.mjs`, ...a]));

console.log("Bilan de la vérification rapide :");
for (const r of bilan) console.log(`  ${r.ok ? "ok   " : "ÉCHEC"} ${r.nom} (${r.s} s)`);
process.exitCode = bilan.every((r) => r.ok) ? 0 : 1;
