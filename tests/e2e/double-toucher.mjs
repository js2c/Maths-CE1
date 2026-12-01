// LE DOUBLE TOUCHER QUI VALIDE, ET LES ÉTOILES APRÈS LA SÉANCE DU JOUR (lot « Double toucher qui valide, étoiles après la séance du
// jour », docs/LOTS.md, fiche 26 ; décisions du parent des 27 et 30 novembre 2026). Dans Chromium, tactile, voix accélérée :
//  1. le sélecteur de difficulté : deux touchers sur une vague la valident (après « jouer » comme après « choisir », où rien ne
//     démarre sans la coche), un toucher seul ne fait que la choisir, la consigne dit le second toucher ;
//  2. la boutique : deux touchers sur une tuile achètent (même pendant que la mascotte dit le prix) ; sans assez d'étoiles, le
//     second toucher redit ce qui manque ; un troisième toucher rapide n'achète pas une seconde fois ; faire briller en deux
//     touchers, avec les étoiles de mer, avec l'étoile arc-en-ciel quand c'est la seule coche ; quand les deux coches sont là,
//     le second toucher redit la phrase et n'achète rien (relecture, constat 3) ; une créature pas encore arrivée n'est jamais achetée ;
//  3. « passer l'échauffement » : la coche se pose sous le doigt, deux touchers passent l'échauffement ;
//  4. les coches qui valident une réponse, jamais : deux touchers sur une touche du pavé écrivent, ne valident pas ; deux touchers
//     sur l'argent de l'étal ne paient pas ;
//  5. l'entraînement libre après la séance du jour : « Tu gagnes encore des étoiles. », trois séances libres de suite (70 %, 50 %,
//     30 % des étoiles des bonnes réponses), une séance libre de plus de 10 minutes (le palier suivant), le réglage « aucune »
//     (la règle d'avant), l'historique du parent.
// Captures en 1280 × 800, 1920 × 1200, `s5e` et `petit-smartphone` (le sélecteur et la boutique), dans tests/e2e/out/double-toucher/.
//   node tests/e2e/double-toucher.mjs [--vite]   (--vite : seulement 1280 × 800)
// BANC ANDROID, raccourcis : voix rapide, sans service worker
// (raison : ce parcours vérifie la logique et l'affichage de nombreuses situations, chacune sur une base neuve dans un
// navigateur neuf : à la vitesse réelle de la voix il durerait plusieurs fois plus longtemps, et installer l'application (140
// Mo, environ une minute) pour chaque situation n'apporterait rien à ce qu'il vérifie. La vraie voix, le son et l'application
// installée sont éprouvés sur le banc Android (journee.mjs, enfant.mjs --android, installation.mjs, veille.mjs).)
// (« une séance libre de plus de 10 minutes » : le début de la séance libre est reculé de 10 minutes dans la page, `app.free.t0`,
// au lieu d'attendre 10 minutes)
import { chromium } from "./navigateur.mjs";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { serve } from "../serve.mjs";
import { recifOuvert } from "./recif-commun.mjs";
import { optionsProfil } from "./appareils.mjs";

const args = process.argv.slice(2);
const OUT = resolve("tests/e2e/out/double-toucher"); mkdirSync(OUT, { recursive: true });
const T = JSON.parse(readFileSync(new URL("../../app/content/textes.json", import.meta.url), "utf8"));
const cartes = JSON.parse(readFileSync(new URL("../../app/content/cartes.json", import.meta.url), "utf8"));
const lagon = cartes.cartes.filter((c) => c.zone === "lagon" && c.rarete !== "legendaire").map((c) => c.id);
const NIV = cartes.boutique.niveauxPrix.find((x) => x.id === cartes.boutique.niveauPrix), prix = (id) => NIV.prix[cartes.cartes.find((c) => c.id === id).rarete], briller = (id) => NIV.briller[cartes.cartes.find((c) => c.id === id).rarete];
const { srv, url } = await serve(0);
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM ?? "/opt/pw-browsers/chromium" });
const errors = [], fail = [];
const check = (ok, msg) => { console.log(`${ok ? "ok  " : "ÉCHEC"} ${msg}`); if (!ok) fail.push(msg); };
const Q = "?nosw&voix=rapide&sans=probleme&sansReprise";
const V1280 = ["1280", { viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1, hasTouch: true }];
const VUES = args.includes("--vite") ? [V1280] : [V1280, ["1920", { viewport: { width: 1920, height: 1200 }, deviceScaleFactor: 1, hasTouch: true }], ["s5e", optionsProfil("s5e")], ["petit-smartphone", optionsProfil("petit-smartphone")]];
const owned = (list, extra = {}) => ({ id: "cartes", cartes: Object.fromEntries(list.map((id) => [id, { n: 1, premiere: 1, brillante: false, ...extra }])) });
const etoiles = (total, extra = {}) => ({ id: "etoiles", total, cumul: total + 400, dorees: 0, doreesDepensees: 0, arcEnCiel: 0, arcDepensees: 0, arcBrillees: 0, arcLibre: 0, coquillages: 0, coquillagesDores: 0, ...extra });
const seanceDuJour = () => ({ debut: Date.now() - 900000, fin: Date.now() - 300000, dureeS: 600, terminee: true, module: 1, questions: 20, justes: 18, reussite: 0.9, etoiles: 30, etapes: [] });

// une page neuve : la base vidée, `etat` (fiches du magasin « recompenses »), `seances`, `reglages`, puis rechargée
async function ouvrir(vue, { etat = [], seances = [], reglages = {}, q = Q } = {}) {
  const context = await browser.newContext(vue[1]);
  const page = await context.newPage();
  page.on("pageerror", (e) => { errors.push(e.message); console.log("ERREUR PAGE", e.message); }); page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  await page.goto(url + Q); await page.waitForFunction(() => !!window.__app?.store, null, { timeout: 60000 });
  await page.evaluate(async ([st, ss, rg]) => { const s = window.__app.store; await s.wipe(); for (const r of st) await s.put("recompenses", r); for (const x of ss) await s.add("seances", x); for (const [k, v] of Object.entries(rg)) await s.setSetting(k, v); }, [etat, seances, reglages]);
  await page.goto(url + q); await page.waitForFunction(() => window.__ready !== undefined, null, { timeout: 60000 });
  await page.evaluate(() => { const v = window.__app.voice, say = v.say.bind(v); window.__said = []; v.say = (t, o) => { window.__said.push(t); return say(t, o); }; });
  return { context, page };
}
// un toucher au centre d'un élément (les boutons qui se balancent ne sont jamais « stables » pour Playwright)
const centre = async (page, sel) => { const b = await page.locator(sel).first().boundingBox(); if (!b) throw new Error(`introuvable : ${sel}`); return [b.x + b.width / 2, b.y + b.height / 2]; };
const tap = async (page, sel) => { const [x, y] = await centre(page, sel); await page.touchscreen.tap(x, y); };
// deux touchers au même endroit, `ecart` ms l'un de l'autre (un double toucher d'enfant : 150 à 300 ms)
const deuxFois = async (page, sel, ecart = 180) => { const [x, y] = await centre(page, sel); await page.touchscreen.tap(x, y); await page.waitForTimeout(ecart); await page.touchscreen.tap(x, y); };
// un doigt qui rebondit : deux touchers à 15 ms l'un de l'autre, fabriqués dans la page (les touchers de Playwright passent
// chacun par le processus du navigateur, plusieurs dizaines de ms sur le banc : ils ne rebondissent jamais assez vite)
const rebond = (page, sel) => page.evaluate(async (sel) => {
  const el = document.querySelector(sel), ev = (t) => el.dispatchEvent(new PointerEvent(t, { bubbles: true, cancelable: true, pointerId: 7, pointerType: "touch" }));
  ev("pointerdown"); ev("pointerup"); await new Promise((r) => setTimeout(r, 15)); ev("pointerdown"); ev("pointerup");
}, sel);
const shot = async (page, vue, nom, ms = 500) => { await page.waitForTimeout(ms); await page.screenshot({ path: join(OUT, `${nom}-${vue[0]}.png`) }); };
const said = (page) => page.evaluate(() => window.__said.join(" | "));
const saidReset = (page) => page.evaluate(() => { window.__said = []; });

// ---------------------------------------------------------------------------------------------------------------- 1. le sélecteur
for (const vue of VUES) {
  // après « jouer » : deux touchers sur « plus dur » la valident tout de suite (sans attendre les 15 s)
  {
    const { context, page } = await ouvrir(vue, { q: `${Q}&sans=echauffement,notion,probleme` });
    await tap(page, ".play"); await page.waitForSelector(".cran", { timeout: 20000 }); await page.waitForTimeout(700);
    check((await said(page)).includes(T.selecteurValider), `${vue[0]} sélecteur : la consigne dit le second toucher (« ${T.selecteurValider} »)`);
    await shot(page, vue, "01-selecteur", 200);
    await tap(page, '.cran[data-cran="dur"]'); await page.waitForTimeout(1200);
    check((await page.locator(".cran").count()) === 4 && (await page.evaluate(() => document.querySelector(".cran.chosen")?.dataset.cran)) === "dur", `${vue[0]} sélecteur : un toucher seul choisit la vague, sans rien lancer`);
    await shot(page, vue, "02-selecteur-une-vague", 0);
    await saidReset(page); await tap(page, '.cran[data-cran="dur"]');
    await page.waitForFunction(() => !document.querySelector(".cran"), null, { timeout: 3000 }).catch(() => {});
    check((await page.locator(".cran").count()) === 0, `${vue[0]} sélecteur : le second toucher sur la même vague la valide`);
    await page.waitForFunction(() => window.__app.session?.rec?.cran, null, { timeout: 10000 }).catch(() => {});
    check((await page.evaluate(() => window.__app.session?.rec?.cran)) === "dur", `${vue[0]} sélecteur : le cran choisi est celui de la séance`);
    await context.close();
  }
  if (vue !== V1280) continue;
  // après « choisir » (rien ne démarre sans la coche) : deux touchers sur la vague déjà choisie d'avance (le conseillé) ; un double
  // toucher rapide ; deux touchers sur deux vagues différentes ne lancent rien
  {
    const { context, page } = await ouvrir(vue, { q: `${Q}&sans=echauffement,probleme&questions=2&guides=0&sansLecon` });
    await tap(page, ".choisir"); await page.waitForSelector(".choix-ex", { timeout: 15000 }); await page.waitForTimeout(500);
    await deuxFois(page, '.choix-ex[data-key="ligne"]', 400); await page.waitForSelector(".choix-tuile", { timeout: 15000 }); await page.waitForTimeout(500);
    await deuxFois(page, '.choix-tuile[data-key="2"]', 400); await page.waitForSelector(".cran", { timeout: 15000 }); await page.waitForTimeout(800);
    await tap(page, '.cran[data-cran="conseille"]'); await page.waitForTimeout(400); await tap(page, '.cran[data-cran="facile"]'); await page.waitForTimeout(2500);
    check((await page.locator(".cran").count()) === 4, "choisir : deux touchers sur deux vagues différentes ne lancent rien (2,5 s)");
    await tap(page, '.cran[data-cran="conseille"]'); await page.waitForTimeout(200); await tap(page, '.cran[data-cran="conseille"]');
    await page.waitForFunction(() => !document.querySelector(".cran"), null, { timeout: 3000 }).catch(() => {});
    check((await page.locator(".cran").count()) === 0, "choisir : deux touchers sur la vague conseillée (choisie d'avance) la valident");
    await page.waitForFunction(() => window.__app.session?.rec?.cran, null, { timeout: 10000 }).catch(() => {});
    check((await page.evaluate(() => window.__app.session?.rec?.cran)) === "conseille", "choisir : le cran conseillé est celui de la séance");
    await context.close();
  }
  // le doigt qui rebondit (deux touchers à 30 ms) : ignoré, la vague est seulement choisie
  {
    const { context, page } = await ouvrir(vue, { q: `${Q}&sans=echauffement,notion,probleme` });
    await tap(page, ".play"); await page.waitForSelector(".cran", { timeout: 20000 }); await page.waitForTimeout(700);
    await rebond(page, '.cran[data-cran="tresdur"]'); await page.waitForTimeout(1200);
    check((await page.locator(".cran").count()) === 4 && (await page.evaluate(() => document.querySelector(".cran.chosen")?.dataset.cran)) === "tresdur", "sélecteur : deux touchers à 15 ms (un rebond) choisissent la vague sans la valider");
    await context.close();
  }
}

// ---------------------------------------------------------------------------------------------------------------- 2. la boutique
const tuile = (id) => `.boutique-tuile[data-id="${id}"]`;
async function boutique(page) {
  await tap(page, ".reefkey"); await recifOuvert(page);
  await page.waitForSelector(".boutique-cle", { timeout: 20000 });
  await tap(page, ".boutique-cle");
  await page.waitForFunction(() => document.querySelectorAll(".boutique-tuile").length === 15 && window.__app.boutique.open, null, { timeout: 30000 });
  await page.waitForTimeout(1600);
}
const tresor = (page) => page.evaluate(() => ({ total: window.__app.rewards.total, achats: window.__app.rewards.achats.liste.length, arcBrillees: window.__app.rewards.st.arcBrillees ?? 0, owned: Object.fromEntries(Object.entries(window.__app.rewards.owned).map(([k, v]) => [k, !!v.brillante])) }));
const fini = (page) => page.waitForFunction(() => !window.__app.boutique.verrou, null, { timeout: 20000 });
const vit = (page) => page.evaluate(() => Object.fromEntries(window.__app.boutique.vit));
for (const vue of VUES) {
  // assez d'étoiles : deux touchers achètent, pendant que la mascotte dit encore le prix
  {
    const { context, page } = await ouvrir(vue, { etat: [owned(lagon.slice(0, 2)), etoiles(300)], reglages: { boutiqueRythme: "libre" } });
    await boutique(page);
    const v = await vit(page), id = lagon.find((x) => v[x] === "vendre");
    await saidReset(page);
    await tap(page, tuile(id)); await page.waitForTimeout(160);
    const parle = await page.evaluate(() => window.__app.voice.speaking);
    await shot(page, vue, "03-boutique-premier-toucher", 0);
    await tap(page, tuile(id)); await page.waitForTimeout(300);
    await shot(page, vue, "04-boutique-second-toucher-achat", 300);
    await fini(page);
    const t = await tresor(page);
    check(t.achats === 1 && t.total === 300 - prix(id) && t.owned[id] !== undefined, `${vue[0]} boutique : deux touchers sur une tuile l'achètent (${t.achats} achat, ${t.total} étoiles${parle ? ", la mascotte disait encore le prix" : ""})`);
    if (vue === V1280) check(parle, "boutique : le second toucher est venu pendant que la mascotte disait le prix");
    if (vue === V1280) check(new RegExp(`Si tu es d'accord, touche encore son image, ou la coche verte\\.`).test(await said(page)), "boutique : la mascotte dit qu'on peut toucher encore la créature");
    await shot(page, vue, "05-boutique-apres-achat", 200);
    await context.close();
  }
  if (vue !== V1280 && vue[0] !== "petit-smartphone") continue;
  // pas assez d'étoiles : le second toucher redit ce qui manque, n'achète rien
  {
    const { context, page } = await ouvrir(vue, { etat: [owned(lagon.slice(0, 2)), etoiles(12)], reglages: { boutiqueRythme: "libre" } });
    await boutique(page);
    const v = await vit(page), id = lagon.find((x) => v[x] === "vendre");
    await saidReset(page); await deuxFois(page, tuile(id)); await page.waitForTimeout(1500);
    const t = await tresor(page), s = await said(page);
    check(t.achats === 0 && t.total === 12, `${vue[0]} boutique sans assez d'étoiles : deux touchers n'achètent rien`);
    check((s.match(/Il te manque/g) ?? []).length === 2, `${vue[0]} boutique sans assez d'étoiles : le second toucher redit ce qui manque (${s})`);
    await shot(page, vue, "06-boutique-pas-assez", 0);
    await context.close();
  }
  if (vue !== V1280) continue;
  // trois touchers rapides : un seul achat
  {
    const { context, page } = await ouvrir(vue, { etat: [owned(lagon.slice(0, 2)), etoiles(400)], reglages: { boutiqueRythme: "libre" } });
    await boutique(page);
    const v = await vit(page), id = lagon.find((x) => v[x] === "vendre");
    const [x, y] = await centre(page, tuile(id));
    for (let k = 0; k < 3; k++) { await page.touchscreen.tap(x, y); await page.waitForTimeout(120); }
    await fini(page); await page.waitForTimeout(500);
    const t = await tresor(page);
    check(t.achats === 1 && t.total === 400 - prix(id), `boutique : trois touchers rapides, un seul achat (${t.achats}, ${t.total} étoiles)`);
    // la tuile achetée, revenue « dans le récif » : un nouveau toucher la choisit (le prix pour la faire briller), sans rien acheter
    await saidReset(page); await tap(page, tuile(id)); await page.waitForTimeout(1200);
    check((await tresor(page)).achats === 1, "boutique : après l'achat, un toucher sur la même tuile la choisit sans rien acheter");
    await context.close();
  }
  // une créature pas encore arrivée (Arrivages) : deux touchers redisent qu'elle arrive bientôt
  {
    const { context, page } = await ouvrir(vue, { etat: [owned(lagon.slice(0, 1)), etoiles(900)] });
    await boutique(page);
    const v = await vit(page), id = lagon.find((x) => v[x] === "bientot");
    if (id) { await saidReset(page); await deuxFois(page, tuile(id)); await page.waitForTimeout(1200); check((await tresor(page)).achats === 0 && (await said(page)).includes(T.boutique.bientot), "boutique : une créature pas encore arrivée n'est jamais achetée (deux touchers)"); }
    else check(false, "boutique : une créature pas encore arrivée dans la vitrine");
    await context.close();
  }
  // faire briller en deux touchers, avec les étoiles de mer
  {
    const id = lagon[0];
    const { context, page } = await ouvrir(vue, { etat: [owned(lagon.slice(0, 3)), etoiles(briller(id) + 5)], reglages: { boutiqueRythme: "libre" } });
    await boutique(page); await deuxFois(page, tuile(id)); await fini(page); await page.waitForTimeout(400);
    const t = await tresor(page);
    check(t.owned[id] === true && t.total === 5, `boutique : faire briller en deux touchers (${t.total} étoiles restantes)`);
    await shot(page, vue, "07-boutique-briller", 0);
    await context.close();
  }
  // faire briller avec l'étoile arc-en-ciel, seule coche (pas assez d'étoiles de mer)
  {
    const id = lagon[0];
    const { context, page } = await ouvrir(vue, { etat: [owned(lagon.slice(0, 3)), etoiles(10, { arcEnCiel: 5 })], reglages: { boutiqueRythme: "libre" } });
    await boutique(page); await deuxFois(page, tuile(id)); await fini(page); await page.waitForTimeout(400);
    const t = await tresor(page);
    check(t.owned[id] === true && t.total === 10 && t.arcBrillees === 1, `boutique : la seule coche est celle de l'étoile arc-en-ciel : deux touchers la donnent (${t.arcBrillees} étoile arc-en-ciel, ${t.total} étoiles de mer)`);
    await context.close();
  }
  // les deux coches : le second toucher redit la phrase, rien n'est payé ; la coche choisie paie
  {
    const id = lagon[0];
    const { context, page } = await ouvrir(vue, { etat: [owned(lagon.slice(0, 3)), etoiles(briller(id) + 20, { arcEnCiel: 5 })], reglages: { boutiqueRythme: "libre" } });
    await boutique(page); await tap(page, tuile(id)); await page.waitForTimeout(700);
    await shot(page, vue, "08-boutique-deux-coches", 0);
    await saidReset(page); await tap(page, tuile(id)); await page.waitForTimeout(900);
    const t = await tresor(page), redit = await said(page);
    check(t.owned[id] === false && t.total === briller(id) + 20 && t.arcBrillees === 0 && /Touche la coche de l'étoile que tu veux donner/.test(redit), `boutique : les deux coches, le second toucher redit la phrase et ne paie rien (${t.total} étoiles, ${t.arcBrillees} étoile arc-en-ciel donnée ; « ${redit.slice(-60)} »)`);
    await context.close();
  }
}

// ---------------------------------------------------------------------------------------------------------------- 3 et 4. l'échauffement, le pavé, l'étal
{
  const vue = V1280;
  // deux touchers sur « passer l'échauffement » : il est passé
  {
    const { context, page } = await ouvrir(vue, { q: `${Q}&cran=conseille&module=1&sansLecon&faits=10` });
    await tap(page, ".play");
    await page.waitForFunction(() => window.__app.session?.progress.etape === "echauffement" && window.__app.warmupSkip, null, { timeout: 30000 });
    await page.waitForSelector('.key[data-key="5"]', { state: "visible", timeout: 20000 }); await page.waitForTimeout(800);
    // le pavé : deux touchers sur une touche écrivent (deux chiffres, ou un si le second vient moins de 150 ms après), jamais une réponse
    const n0 = await page.evaluate(async () => (await window.__app.store.all("reponses")).length);
    await deuxFois(page, '.key[data-key="3"]', 200); await page.waitForTimeout(600);
    const [typed, n1] = await page.evaluate(async () => [window.__app.facts.typed, (await window.__app.store.all("reponses")).length]);
    check(typed === "33" && n1 === n0, `pavé : deux touchers sur « 3 » écrivent 33, sans valider (${typed}, ${n1 - n0} réponse)`);
    await deuxFois(page, '.key[data-key="effacer"]', 200); await page.waitForTimeout(400);
    await deuxFois(page, ".skip-warmup", 220);
    await page.waitForFunction(() => window.__app.session?.progress.etape !== "echauffement", null, { timeout: 8000 }).catch(() => {});
    check(await page.evaluate(() => window.__app.session?.progress.etape !== "echauffement" && !!window.__app.session?.rec?.echauffementPasse), "passer l'échauffement : deux touchers le passent (la coche vient sous le doigt)");
    await context.close();
  }
  // le rebond (deux touchers à 15 ms) sur « passer » : la coche reste, rien n'est passé
  {
    const { context, page } = await ouvrir(vue, { q: `${Q}&cran=conseille&module=1&sansLecon&faits=10` });
    await tap(page, ".play");
    await page.waitForFunction(() => window.__app.session?.progress.etape === "echauffement" && window.__app.warmupSkip, null, { timeout: 30000 }); await page.waitForTimeout(1500);
    await rebond(page, ".skip-warmup"); await page.waitForTimeout(600);
    check(await page.evaluate(() => window.__app.warmupSkip?.pending === true && window.__app.session?.progress.etape === "echauffement"), "passer l'échauffement : un rebond (15 ms) montre la coche sans passer");
    await context.close();
  }
  // l'étal : deux touchers sur l'argent ne paient jamais
  {
    const { context, page } = await ouvrir(vue, { q: `${Q}&choix=6:2&cran=conseille&meteo=beau&sans=echauffement,probleme&guides=0&sansLecon`, reglages: { echauffement: false } });
    await tap(page, ".play");
    await page.waitForFunction(() => window.__app.etal?.attend && !window.__app.etal.q?.guide, null, { timeout: 60000, polling: 50 }); await page.waitForTimeout(500);
    const box = async (sel) => { const b = await page.locator(sel).boundingBox(); return [b.x + b.width / 2, b.y + b.height / 2]; };
    // (le portefeuille : un toucher l'ouvre, un toucher sur son fond sort l'argent, comme tests/e2e/etal.mjs)
    await page.touchscreen.tap(...(await box("#etal-pf"))); await page.waitForFunction(() => window.__app.etal.api.etat().pf === "ouvert", null, { timeout: 5000 }).catch(() => {}); await page.waitForTimeout(400);
    const [fx, fy] = await box("#etal-pfFond"); await page.mouse.click(fx, fy); await page.waitForTimeout(800);
    const piece = (await page.evaluate(() => window.__app.etal.api.rects())).find((r) => r.lieu === "sortie");
    if (piece) { await page.touchscreen.tap(piece.x, piece.y); await page.waitForTimeout(200); await page.touchscreen.tap(piece.x, piece.y); }
    await page.waitForTimeout(1500);
    const n = await page.evaluate(async () => (await window.__app.store.all("reponses")).filter((r) => r.module === 6 && !r.guide).length);
    check(!!piece && n === 0 && (await page.evaluate(() => window.__app.etal.attend)), `étal : deux touchers sur l'argent ne paient pas (${n} réponse ; la question attend toujours)`);
    await shot(page, vue, "09-etal-deux-touchers-argent", 0);
    await context.close();
  }
}

// ---------------------------------------------------------------------------------------------------------------- 5. l'entraînement libre
// une séance libre : « Encore ! », les additions (famille 1), le cran conseillé (deux touchers), `n` bonnes réponses, la maison
const repondre = async (page, n) => {
  const q0 = await page.evaluate(() => window.__app.free?.rec?.questions ?? 0);
  for (let k = 0; k < n; k++) {
    await page.waitForFunction(() => { const f = window.__app.facts; return f?.q && !f.locked; }, null, { timeout: 30000, polling: 50 });
    const exp = await page.evaluate(async () => { const { expected } = await import("./js/modules/facts/facts.js"); window.__qAvant = window.__app.facts.q; return expected(window.__app.facts.q); });
    for (const d of String(exp)) { await tap(page, `.key[data-key="${d}"]`); await page.waitForTimeout(170); }
    await tap(page, '.key[data-key="valider"]');
    await page.waitForFunction(() => window.__app.facts.q !== window.__qAvant || window.__app.facts.locked, null, { timeout: 15000, polling: 50 });
    await page.waitForFunction(() => window.__app.free?.rec?.questions >= 1, null, { timeout: 15000 }).catch(() => {});
  }
  await page.waitForFunction((n) => (window.__app.free?.rec?.questions ?? 0) >= n, q0 + n, { timeout: 15000 }).catch(() => {});
};
async function seanceLibre(page, vue, n, { nom = null, avant = null } = {}) {
  await page.waitForSelector(".galet.again", { timeout: 30000 }); await page.waitForTimeout(500);
  await saidReset(page); await tap(page, ".galet.again");
  await page.waitForSelector(".choix-ex", { timeout: 15000 }); await page.waitForTimeout(600);
  if (nom) await shot(page, vue, `${nom}-encore`, 0);
  const intro = await said(page);
  await deuxFois(page, '.choix-ex[data-key="additions"]', 400); await page.waitForSelector(".choix-tuile", { timeout: 15000 }); await page.waitForTimeout(500);
  await deuxFois(page, '.choix-tuile[data-key="1"]', 400); await page.waitForSelector(".cran", { timeout: 15000 }); await page.waitForTimeout(700);
  if (nom) await shot(page, vue, `${nom}-selecteur-libre`, 0);
  const selecteur = await said(page), vagues = await page.$$eval(".cran", (l) => l.map((e) => e.dataset.sprite));
  await deuxFois(page, '.cran[data-cran="conseille"]', 250); await page.waitForFunction(() => !document.querySelector(".cran"), null, { timeout: 5000 });
  if (avant) await page.evaluate(avant);
  await repondre(page, n);
  if (nom) await shot(page, vue, `${nom}-libre-etoiles`, 900);
  const r = await page.evaluate(() => ({ total: window.__app.rewards.total, rec: { ...window.__app.free.rec } }));
  await tap(page, ".homekey"); await page.waitForTimeout(1200);
  return { ...r, intro, selecteur, vagues };
}
{
  // trois séances libres de suite : 10 bonnes réponses chacune ; 70 %, 50 %, 30 % au cran conseillé : 7, 5 et 3 étoiles
  for (const vue of [V1280, ...VUES.filter((v) => v[0] === "petit-smartphone")]) {
    const { context, page } = await ouvrir(vue, { seances: [seanceDuJour()], reglages: { echauffement: false } });
    const a = await seanceLibre(page, vue, 10, { nom: "10" });
    check(a.intro.includes(T.libreEtoiles) && !a.intro.includes(T.libre), `${vue[0]} « Encore ! » : « ${T.libreEtoiles} », plus « ${T.libre} »`);
    check(a.selecteur.includes(T.selecteurValiderLibre) && !a.selecteur.includes(T.selecteurValider), `${vue[0]} sélecteur du libre : « ${T.selecteurValiderLibre} »`);
    check(a.vagues.length === 4 && a.vagues.every((s) => s.startsWith("cran.libre.")), `${vue[0]} sélecteur du libre : les vagues sans étoiles (${a.vagues.join(", ")})`);
    check(a.total === 7 && a.rec.etoiles === 7 && JSON.stringify(a.rec.taux) === "[0.7]", `${vue[0]} 1re séance libre du jour : 10 bonnes réponses, 7 étoiles (70 %) (${a.total} ; taux ${JSON.stringify(a.rec.taux)})`);
    if (vue !== V1280) { await context.close(); continue; }
    const b = await seanceLibre(page, vue, 10);
    check(b.total === 12 && JSON.stringify(b.rec.taux) === "[0.5]", `2e séance libre : 5 étoiles de plus (50 %) (${b.total} ; taux ${JSON.stringify(b.rec.taux)})`);
    const c = await seanceLibre(page, vue, 10);
    check(c.total === 15 && JSON.stringify(c.rec.taux) === "[0.3]", `3e séance libre : 3 étoiles de plus (30 %) (${c.total} ; taux ${JSON.stringify(c.rec.taux)})`);
    const d = await seanceLibre(page, vue, 10);
    check(d.total === 18 && JSON.stringify(d.rec.taux) === "[0.3]", `4e séance libre : toujours 30 %, sans plafond (${d.total})`);
    const cumul = await page.evaluate(() => window.__app.rewards.st.cumul);
    check(cumul === 18, `aucun bonus : ni les 10 étoiles d'une séance, ni série (cumul ${cumul})`);
    // l'historique du parent : les étoiles et le taux de chaque séance libre
    const lignes = await page.evaluate(async () => (await window.__app.store.all("seances")).filter((s) => s.libre).map((s) => [s.etoiles, s.taux]));
    check(JSON.stringify(lignes) === JSON.stringify([[7, [0.7]], [5, [0.5]], [3, [0.3]], [3, [0.3]]]), `les séances libres gardent leurs étoiles et leur taux (${JSON.stringify(lignes)})`);
    await context.close();
  }
  // une séance libre de plus de 10 minutes : 10 réponses à 70 %, puis (10 minutes passées) 10 réponses à 50 %
  {
    const vue = V1280, { context, page } = await ouvrir(vue, { seances: [seanceDuJour()], reglages: { echauffement: false } });
    await page.waitForSelector(".galet.again", { timeout: 30000 }); await page.waitForTimeout(500);
    await tap(page, ".galet.again"); await page.waitForSelector(".choix-ex", { timeout: 15000 }); await page.waitForTimeout(600);
    await deuxFois(page, '.choix-ex[data-key="additions"]', 400); await page.waitForSelector(".choix-tuile", { timeout: 15000 }); await page.waitForTimeout(500);
    await deuxFois(page, '.choix-tuile[data-key="1"]', 400); await page.waitForSelector(".cran", { timeout: 15000 }); await page.waitForTimeout(700);
    await deuxFois(page, '.cran[data-cran="conseille"]', 250); await page.waitForFunction(() => !document.querySelector(".cran"), null, { timeout: 5000 });
    await repondre(page, 10);
    const t1 = await page.evaluate(() => window.__app.rewards.total);
    await page.evaluate(() => { window.__app.free.t0 -= 10 * 60000; });
    await repondre(page, 20);
    const r = await page.evaluate(() => ({ total: window.__app.rewards.total, taux: window.__app.free.rec.taux, justes: window.__app.free.rec.justes, questions: window.__app.free.rec.questions }));
    const attendu = 7 + Math.floor(0.5 * (r.justes - 10) + 1e-9);
    check(t1 === 7 && r.questions >= 30 && r.total === attendu && JSON.stringify(r.taux) === "[0.7,0.5]", `une séance libre de plus de 10 minutes : 7 étoiles (70 %), puis la moitié des bonnes réponses (50 %) (${t1}, puis ${r.total} pour ${r.justes - 10} bonnes réponses sur ${r.questions - 10} ; ${JSON.stringify(r.taux)})`);
    // l'espace parent : le réglage et l'historique
    await tap(page, ".homekey"); await page.waitForTimeout(1200);
    await context.close();
  }
  // le réglage « aucune » : la règle d'avant
  {
    const vue = V1280, { context, page } = await ouvrir(vue, { seances: [seanceDuJour()], reglages: { echauffement: false, etoilesLibre: "aucune" } });
    const a = await seanceLibre(page, vue, 6, { nom: "11-aucune" });
    check(a.intro.includes(T.libre) && !a.intro.includes(T.libreEtoiles), `réglage « aucune » : « ${T.libre} »`);
    check(a.total === 0 && a.rec.etoilesLibre === "aucune", `réglage « aucune » : aucune étoile (${a.total})`);
    await context.close();
  }
}

writeFileSync(join(OUT, "bilan.json"), JSON.stringify({ echecs: fail, erreurs: errors }, null, 1));
check(!errors.length, `aucune erreur dans la page (${errors.slice(0, 3).join(" | ")})`);
await browser.close(); srv.close();
if (fail.length) { console.log(`\n${fail.length} échec(s)`); process.exit(1); }
console.log("\ntout est bon");
