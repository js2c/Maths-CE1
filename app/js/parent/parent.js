// L'ESPACE PARENT (docs/SPEC.md, « Espace parent ») : ce que le parent voit, en français simple.
//  - accès : appui long (2 s) sur le logo posé sur le sable de l'écran d'accueil, puis un code à 4 chiffres
//    choisi par le parent au premier accès (« code oublié » : une opération qu'un enfant ne sait pas faire,
//    puis un nouveau code ; les données sont gardées) ;
//  - quatre onglets : Calendrier (jours travaillés, durée, réussite), Séances (historique, chaque réponse),
//    Progression (niveaux, courbes semaine par semaine, faits d'addition, journal des erreurs, trésor),
//    Données et réglages (exports CSV et JSON, restauration, durée de séance, code,
//    tout effacer) ; rappel d'export chaque semaine ;
//  - pendant la visite, l'océan s'arrête (la scène ne dessine plus rien) et la voix se tait.
// Les calculs sont dans data.js (fonctions pures, testées) ; ici, seulement l'affichage.
import * as D from "./data.js";
import { catalog, median } from "../modules/facts/facts.js";
import { recommended } from "../modules/calc/runner.js";
import { ruleShare } from "../modules/facts/families.js";
import { DB_NAME, MIGRATIONS, persist, STORES } from "../engine/store.js";
import { lire as lireJournal, vider as viderJournal } from "../engine/journal.js";
import { avisStockage } from "../engine/stockage.js";
import { familyKnown, markFamilyKnown, setCalcLevel, setEtalLevel, setLineLevel, setMultLevel, setProblemesLevel, setVoiliersLevel } from "./depart.js";
import { recommendedMult } from "../modules/mult/runner.js";
import { auNiveau, niveauPrix } from "../session/rewards.js";
import { reglageLibre, tauxEcrits } from "../session/libre-etoiles.js";

// ---------------------------------------------------------------- petits outils du DOM
function h(tag, attrs = {}, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs ?? {})) {
    if (v === null || v === undefined || v === false) continue;
    if (k === "class") el.className = v; else if (k.startsWith("on")) el.addEventListener(k.slice(2), v); else if (k === "html") el.innerHTML = v; else el.setAttribute(k, v === true ? "" : v);
  }
  for (const c of kids.flat(Infinity)) if (c !== null && c !== undefined && c !== false) el.append(c instanceof Node ? c : document.createTextNode(String(c)));
  return el;
}
const SVG = "http://www.w3.org/2000/svg";
function s(tag, attrs = {}, ...kids) { const el = document.createElementNS(SVG, tag); for (const [k, v] of Object.entries(attrs)) if (k.startsWith("on")) el.addEventListener(k.slice(2), v); else el.setAttribute(k, v); for (const c of kids.flat()) if (c !== null && c !== undefined) el.append(c instanceof Node ? c : document.createTextNode(String(c))); return el; }
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const shake = (el) => { el.classList.remove("pa-shake"); void el.offsetWidth; el.classList.add("pa-shake"); };
function download(name, text, type) {
  const url = URL.createObjectURL(new Blob([text], { type })), a = h("a", { href: url, download: name });
  document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 5000);
}
const plural = (n, one, many = `${one}s`) => `${n} ${n > 1 ? many : one}`;

// ---------------------------------------------------------------- le logo et son appui long
// Un simple toucher ne fait rien (l'enfant n'y gagne rien) ; pendant l'appui, un anneau clair se remplit.
// (lot « Correctifs : passage de l'échauffement aux voiliers », point 13 ; image donnée par le parent le 10 octobre 2026) le bouton
// est l'image découpée par art/boutons/decoupe.py (un carré aux coins arrondis, son cadre et son ombre compris), copiée dans
// assets/boutons/ par art/tools/export-logo.mjs : 108 px de large au lieu de 92, à la même place. L'appui long ne change pas ;
// l'anneau qui se remplit pendant l'appui suit la forme du bouton, un carré aux coins arrondis (`ANNEAU`), et non plus un cercle.
export const BOUTON_PARENT = { w: 108, h: 108.8 }, ANNEAU = { marge: 8, rayon: 25 };
export function parentLogo(app, { onOpen, holdMs = 2000, src = `assets/boutons/parents@${(app.stage?.px ?? 1) > 1.2 ? 2 : 1}x.webp` }) {
  const b = h("button", { class: "logo", "aria-label": "espace parent (appui long)" }, h("img", { src, alt: "", draggable: "false" }));
  const { w, h: hh } = BOUTON_PARENT, m = ANNEAU.marge, e = 12; // (le calque de l'anneau déborde de 12 px de chaque côté)
  const svg = s("svg", { viewBox: `0 0 ${w + 2 * e} ${hh + 2 * e}` }, s("rect", { x: e - m, y: e - m, width: w + 2 * m, height: hh + 2 * m, rx: ANNEAU.rayon + m, pathLength: 100 }));
  b.append(svg); b.style.setProperty("--hold", `${holdMs}ms`);
  let timer = null;
  const stop = () => { clearTimeout(timer); timer = null; b.classList.remove("holding"); };
  b.addEventListener("pointerdown", (e) => { e.preventDefault(); b.setPointerCapture?.(e.pointerId); stop(); void b.offsetWidth; b.classList.add("holding"); timer = setTimeout(() => { stop(); onOpen(); }, holdMs); });
  for (const ev of ["pointerup", "pointercancel", "lostpointercapture"]) b.addEventListener(ev, stop);
  b.addEventListener("contextmenu", (e) => e.preventDefault());
  app.stage.ui.append(b);
  return b;
}

// ---------------------------------------------------------------- l'espace parent
export class ParentSpace {
  // content : parent.json ; seance : seance.json (durée par défaut) ; module2 : module2.json (catalogue des faits) ;
  // cartes : cartes.json ; calendrier : calendrier.json (quota des cartes)
  constructor(app, { content, seance, module2, cartes, calendrier = null, legendes = null }) {
    this.app = app; this.c = content; this.legendes = legendes; this.seance = seance; this.module2 = module2; this.cartes = cartes; this.calendrier = calendrier;
    this.depart = content.pointDeDepart ?? { niveauxMax: 8, familles: [1, 2] }; // lot 2 : étendu aux niveaux 9 à 13 à l'étape 8
    this.root = null; this.tab = "calendrier"; this.changed = false;
  }
  get store() { return this.app.store; }
  // (lot 3 bis, B2 et B10) la légende des niveaux de « choisir », le même texte que le panneau du petit livre (legendes.json)
  legendsBox() {
    const L = this.legendes; if (!L) return null;
    const ex = [["ligne", "La ligne graduée"], ["additions", "Les additions"], ["calcul", "Le calcul rapide"], ["voiliers", "Les voiliers"], ["multiplication", "La multiplication"], ["problemes", "Les problèmes"], ["lecons", "Les leçons"]];
    return h("div", { class: "pa-card-box" }, h("h2", {}, "Les niveaux de « choisir », en bref"),
      h("p", { class: "pa-note" }, "Le même texte que la légende de l'écran « choisir » (le bouton du petit livre, en haut à droite des niveaux). Chaque plaque porte son numéro : vous pouvez dire « fais le 7 »."),
      ex.map(([k, titre]) => h("details", { class: "pa-niveaux" }, h("summary", {}, titre),
        h("table", { class: "pa-table" }, h("thead", {}, h("tr", {}, [k === "lecons" ? "Leçon" : "Niveau", L.titres.travail, L.titres.exemple].map((t) => h("th", {}, t)))),
          h("tbody", {}, (L[k] ?? []).map((r) => h("tr", {}, h("td", {}, String(r.n)), h("td", {}, r.travail), h("td", {}, r.exemple))))))));
  }

  // ouvre l'espace parent ; la promesse se résout à la fermeture ({ reload } si les données ont changé)
  async open() {
    if (this.root) return;
    const { app } = this;
    app.voice.stop?.();
    this.root = h("div", { class: "pa", role: "dialog", "aria-label": "espace parent" }, h("div", { class: "pa-veil" }));
    document.body.append(this.root);
    return new Promise((resolve) => { this.resolve = resolve; this.gate(); });
  }
  // `terminer` : le parent a terminé la séance en pause (main.js la range et revient à l'accueil)
  close() {
    this.root?.remove(); this.root = null; this.app.stage.paused = false;
    const r = { reload: this.changed, ...(this.terminer ? { terminer: true } : {}) }; this.changed = false; this.terminer = false;
    this.resolve?.(r);
  }

  // ---------------------------------------------------------------- le code
  async gate(mode = null) {
    const code = await this.store.setting("codeParent");
    mode ??= code ? "entrer" : "choisir";
    const N = this.c.codeChiffres;
    this.root.querySelector(".pa-gate")?.remove();
    const sub = h("p", { class: "pa-sub" }), msg = h("p", { class: "pa-msg", role: "alert" }), dots = h("div", { class: "pa-dots", "aria-hidden": "true" });
    const typed = h("div", { class: "pa-typed" });
    const card = h("div", { class: "pa-gate-card" }, h("h1", {}, "Espace parent"), sub);
    let value = "", first = null, question = null, fails = 0, lockedUntil = 0;
    const masked = () => mode !== "oubli";
    const render = () => {
      dots.replaceChildren(...Array.from({ length: N }, (_, i) => h("span", { class: i < value.length ? "on" : "" })));
      typed.textContent = value || " ";
      dots.hidden = !masked(); typed.hidden = masked();
    };
    const say = (t) => { sub.textContent = t; };
    const setMode = (m) => {
      mode = m; value = ""; msg.textContent = "";
      if (m === "choisir") say(`Choisissez un code à ${N} chiffres. Il protège cet espace ; l'enfant ne doit pas le connaître.`);
      if (m === "confirmer") say("Tapez le même code une seconde fois.");
      if (m === "entrer") say(`Tapez votre code à ${N} chiffres.`);
      if (m === "oubli") { question = D.gateQuestion(this.app.rnd ?? Math.random); say(`Code oublié : combien font ${question.texte} ? Ensuite, vous choisirez un nouveau code.`); }
      forgot.hidden = m !== "entrer"; back.textContent = m === "oubli" && code ? "Retour au code" : "Retour à l'océan"; ok.style.visibility = m === "oubli" ? "visible" : "hidden";
      render();
    };
    const submit = async () => {
      if (mode === "oubli") {
        if (Number(value) === question.reponse) return setMode("choisir");
        msg.textContent = "Ce n'est pas le bon résultat."; shake(card); value = ""; return render();
      }
      if (value.length < N) return;
      if (mode === "choisir") { first = value; return setMode("confirmer"); }
      if (mode === "confirmer") {
        if (value !== first) { setMode("choisir"); msg.textContent = "Les deux codes étaient différents. Recommençons."; shake(card); return; }
        await this.store.setSetting("codeParent", value); return this.dashboard();
      }
      if (Date.now() < lockedUntil) return;
      if (value === (await this.store.setting("codeParent"))) return this.dashboard();
      fails++; value = ""; render(); shake(card);
      if (fails % 5 === 0) { lockedUntil = Date.now() + 30000; msg.textContent = "Trop d'essais : attendez 30 secondes."; setTimeout(() => { msg.textContent = ""; }, 30000); }
      else msg.textContent = "Ce n'est pas le bon code.";
    };
    const press = (k) => {
      if (k === "effacer") { value = value.slice(0, -1); return render(); }
      if (k === "ok") return submit();
      if (value.length >= (mode === "oubli" ? 3 : N)) return;
      value += k; render();
      if (mode !== "oubli" && value.length === N) setTimeout(submit, 120);
    };
    const key = (k, label = k, cls = "") => h("button", { class: cls, "data-key": k, "aria-label": label, onpointerdown: (e) => { e.preventDefault(); press(k); } }, label);
    const ok = key("ok", "Valider", "pa-key-ok");
    const keys = h("div", { class: "pa-keys" }, ..."123456789".split("").map((d) => key(d)), key("effacer", "Effacer", "pa-key-small"), key("0"), ok);
    const forgot = h("button", { class: "pa-link", onclick: () => setMode("oubli") }, "Code oublié ?");
    const back = h("button", { class: "pa-link", onclick: () => (mode === "oubli" && code ? setMode("entrer") : this.close()) }, "Retour à l'océan");
    card.append(dots, typed, msg, keys, h("div", { class: "pa-links" }, forgot, back));
    this.root.append(h("div", { class: "pa-gate" }, card));
    this.onKey ??= (e) => { if (!this.root?.querySelector(".pa-gate")) return; if (/^\d$/.test(e.key)) press(e.key); else if (e.key === "Backspace") press("effacer"); else if (e.key === "Enter") press("ok"); };
    removeEventListener("keydown", this.onKey); addEventListener("keydown", this.onKey);
    setMode(mode);
  }

  // ---------------------------------------------------------------- les tableaux de bord
  async load() {
    const st = this.store, [seances, reponses, niveaux, faits, recompenses] = await Promise.all(["seances", "reponses", "niveaux", "faits", "recompenses"].map((x) => st.all(x)));
    this.d = { seances: seances.sort((a, b) => b.debut - a.debut), reponses, niveaux, faits, recompenses: Object.fromEntries(recompenses.map((r) => [r.id, r])), rythme: await st.setting("boutiqueRythme", null), prix: await st.setting("boutiquePrix", null) };
    this.d.dernierExport = await st.setting("dernierExport");
    // (lot « Banc Android », point 2) la tablette manque de place pour l'application hors ligne
    this.d.stockage = await avisStockage();
  }
  async dashboard() {
    removeEventListener("keydown", this.onKey);
    this.app.stage.paused = true;
    await this.load();
    this.root.replaceChildren();
    this.main = h("main", { class: "pa-main" });
    const tabs = [["calendrier", "Calendrier"], ["seances", "Séances"], ["progression", "Progression"], ["donnees", "Données et réglages"]];
    this.tabsEl = h("nav", { class: "pa-tabs", role: "tablist" }, tabs.map(([id, label]) => h("button", { role: "tab", "data-tab": id, "aria-selected": String(id === this.tab), onclick: () => this.show(id) }, label)));
    this.root.append(h("div", { class: "pa-sheet" },
      h("header", { class: "pa-top" }, h("img", { src: "icons/icone-192.png", alt: "" }), h("div", { class: "pa-grow" }, h("h1", {}, "Espace parent"), h("p", {}, "L'océan des nombres")),
        h("button", { class: "pa-close", onclick: () => this.close() }, "Fermer")),
      this.pauseBlock(), this.tabsEl, this.main));
    this.show(this.tab);
  }
  // une séance est en pause (bouton « maison ») : le parent peut la terminer (décision du 27 septembre ; l'enfant,
  // lui, n'a pas de bouton d'arrêt). Elle est enregistrée comme interrompue, sans récompense ; les étoiles déjà
  // gagnées restent.
  pauseBlock() {
    if (!this.app.enPause) return null;
    const conf = h("div");
    return h("div", { class: "pa-pause" },
      h("p", {}, h("b", {}, "Une séance est en pause. "), "Si l'enfant ne la reprend pas, vous pouvez la terminer ici : elle sera notée « interrompue », sans coquillage ni carte à la fin (les étoiles déjà gagnées restent). L'application revient à l'accueil."),
      h("button", { class: "pa-btn", onclick: () => { conf.replaceChildren(h("div", { class: "pa-confirm" }, h("p", {}, h("b", {}, "Terminer la séance maintenant ? "), "Elle ne pourra pas être reprise ; l'enfant pourra en commencer une autre aujourd'hui."),
        h("div", { class: "pa-row" }, h("button", { class: "pa-btn danger primary", onclick: () => { this.terminer = true; this.close(); } }, "Oui, terminer la séance"), h("button", { class: "pa-btn", onclick: () => conf.replaceChildren() }, "Annuler")))); conf.scrollIntoView?.({ block: "nearest", behavior: "smooth" }); } }, "Terminer la séance…"), conf);
  }
  show(id, opts = {}) {
    this.tab = id;
    for (const b of this.tabsEl.children) b.setAttribute("aria-selected", String(b.dataset.tab === id));
    const page = h("div", { class: "pa-page" });
    const due = D.exportDue({ dernierExport: this.d.dernierExport, premiereSeance: this.d.seances.at(-1)?.debut ?? null, jours: this.c.rappelExportJours });
    if (this.d.stockage) page.append(h("div", { class: "pa-reminder pa-stockage" }, h("p", {}, h("b", {}, "Plus assez de place sur la tablette. "), this.d.stockage.texte)));
    if (due && id !== "donnees") page.append(h("div", { class: "pa-reminder" }, h("p", {}, h("b", {}, "Pensez à la sauvegarde de la semaine. "), this.d.dernierExport ? `La dernière date du ${D.fmtDay(this.d.dernierExport)}.` : "Aucune sauvegarde n'a encore été faite."), h("button", { class: "pa-btn primary", onclick: () => this.show("donnees") }, "Sauvegarder")));
    ({ calendrier: () => this.calendar(page, opts), seances: () => this.sessions(page, opts), progression: () => this.progress(page), donnees: () => this.dataPage(page) })[id]();
    this.main.replaceChildren(page); this.main.scrollTop = 0;
  }

  // ---------------------------------------------------------------- calendrier
  calendar(page, { year, month, sel } = {}) {
    // l'entraînement libre n'est pas une séance : il reste dans l'historique, pas dans le calendrier
    const now = new Date(), S = this.d.seances.filter((x) => !x.libre);
    year ??= this.calY ?? now.getFullYear(); month ??= this.calM ?? now.getMonth(); this.calY = year; this.calM = month;
    const days = D.byDay(S), sum = D.monthSummary(S, year, month), first = S.at(-1) ? new Date(S.at(-1).debut) : now;
    const canPrev = year * 12 + month > first.getFullYear() * 12 + first.getMonth(), canNext = year * 12 + month < now.getFullYear() * 12 + now.getMonth();
    const go = (dm) => { const d = new Date(year, month + dm, 1); this.show("calendrier", { year: d.getFullYear(), month: d.getMonth() }); };
    page.append(h("div", { class: "pa-stats" },
      stat(plural(sum.jours, "jour"), "travaillés ce mois-ci"), stat(String(sum.terminees), `séance${sum.terminees > 1 ? "s" : ""} terminée${sum.terminees > 1 ? "s" : ""}${sum.seances > sum.terminees ? ` (${sum.seances - sum.terminees} interrompue${sum.seances - sum.terminees > 1 ? "s" : ""})` : ""}`),
      stat(D.fmtDuration(sum.dureeS), "de travail en tout"), stat(D.fmtPct(sum.reussite), "de réponses justes")));
    const grid = h("div", { class: "pa-cal" }, ["lun", "mar", "mer", "jeu", "ven", "sam", "dim"].map((d) => h("div", { class: "pa-dow" }, d)));
    const detail = h("div");
    for (const week of D.monthGrid(year, month)) for (const t of week) {
      if (t === null) { grid.append(h("div", { class: "pa-day out" })); continue; }
      const k = D.dayKey(t), d = days.get(k), lv = d ? D.level(d.reussite, this.c.reussite) : null;
      const cls = ["pa-day", d && "has", d && (d.terminee ? lv : "stopped"), k === D.dayKey(now) && "today", sel === k && "sel"].filter(Boolean).join(" ");
      const label = d ? `${D.fmtDay(t)} : ${plural(d.seances.length, "séance")}, ${D.fmtDuration(d.dureeS)}, ${D.fmtPct(d.reussite)} de réussite` : D.fmtDay(t);
      grid.append(h(d ? "button" : "div", { class: cls, "aria-label": label, onclick: d ? () => this.show("calendrier", { year, month, sel: k }) : null },
        h("span", { class: "n" }, new Date(t).getDate()),
        d && h("span", { class: "v" }, d.questions ? D.fmtPct(d.reussite) : "—"),
        d && h("span", { class: "d" }, d.terminee ? D.fmtDuration(d.dureeS) : "interrompue")));
    }
    if (sel && days.get(sel)) {
      const d = days.get(sel);
      detail.append(h("div", { class: "pa-card-box" }, h("h2", {}, D.fmtDay(d.seances[0].debut)), d.seances.map((x) => this.sessionCard(x, true))));
    }
    page.append(h("div", { class: "pa-card-box" },
      h("div", { class: "pa-month" }, h("button", { class: "pa-nav", "aria-label": "mois précédent", disabled: !canPrev, onclick: () => go(-1) }, "‹"), h("h2", {}, `${D.monthName(month)} ${year}`), h("button", { class: "pa-nav", "aria-label": "mois suivant", disabled: !canNext, onclick: () => go(1) }, "›")),
      grid,
      h("div", { class: "pa-legend" }, h("span", {}, h("i", { class: "bien" }), `${Math.round(this.c.reussite.bien * 100)} % de réussite ou plus`), h("span", {}, h("i", { class: "moyen" }), `de ${Math.round(this.c.reussite.moyen * 100)} à ${Math.round(this.c.reussite.bien * 100) - 1} %`), h("span", {}, h("i", { class: "faible" }), `moins de ${Math.round(this.c.reussite.moyen * 100)} %`), h("span", {}, h("i", { class: "stopped" }), "séance interrompue")),
      !S.length && h("p", { class: "pa-empty" }, "Aucune séance pour l'instant. Les séances apparaîtront ici dès la première partie.")), detail);
    if (sel) requestAnimationFrame(() => detail.scrollIntoView({ behavior: "smooth", block: "start" }));
  }

  // ---------------------------------------------------------------- séances
  sessions(page, { shown = 15 } = {}) {
    const S = this.d.seances;
    const box = h("div", { class: "pa-card-box" }, h("h2", {}, "Historique des séances"), h("p", { class: "pa-note" }, "Touchez une séance pour voir chaque question, la réponse donnée et le temps mis."));
    if (!S.length) box.append(h("p", { class: "pa-empty" }, "Aucune séance pour l'instant."));
    for (const x of S.slice(0, shown)) box.append(this.sessionCard(x));
    if (S.length > shown) box.append(h("button", { class: "pa-btn pa-more", onclick: () => this.show("seances", { shown: shown + 15 }) }, `Afficher plus (${S.length - shown} autres)`));
    page.append(box);
  }
  // (lot « Recette de l'enfant et nettoyage des couches », second passage de l'agent, constat 10) les exercices d'un
  // entraînement libre, d'après ses réponses, dans l'ordre où ils ont été joués : la séance libre n'a pas de notion du jour
  // (son `module` n'est qu'une valeur par défaut)
  exercicesLibres(x) { return [...new Set(this.d.reponses.filter((r) => r.seance === x.id).sort((a, b) => a.t - b.t).map((r) => r.module))].map((m) => this.c.modules[m]?.nom ?? `module ${m}`); }
  sessionCard(x, open = false) {
    const lv = D.level(x.reussite, this.c.reussite), det = h("div", { class: "pa-detail" });
    const el = h("div", { class: "pa-session" });
    const head = h("button", { "aria-expanded": "false", onclick: () => { const o = el.classList.toggle("open"); head.setAttribute("aria-expanded", String(o)); det.hidden = !o; if (o && !det.childElementCount) this.sessionDetail(x, det); } },
      h("span", { class: "t" }, `${D.fmtDay(x.debut)}, ${D.fmtTime(x.debut)}${x.leconChoisie ? " · leçon choisie" : x.libre ? ` · entraînement libre${this.exercicesLibres(x).length ? ` (${this.exercicesLibres(x).join(", ").toLowerCase()})` : ""}` : x.choix ? " · exercice choisi" : ""}`),
      h("span", { class: "s" }, `${D.fmtDuration(x.dureeS)} · ${plural(x.questions ?? 0, "question")} · ${plural(x.etoiles ?? 0, "étoile")} de mer`),
      h("span", { class: "r" }, h("span", { class: `pa-badge ${x.terminee || x.libre ? lv ?? "neutre" : "neutre"}` }, x.libre ? (x.questions ? `${D.fmtPct(x.reussite)} de réussite` : "libre") : x.terminee ? (x.questions ? `${D.fmtPct(x.reussite)} de réussite` : "terminée") : this.app.enPause && this.app.session?.rec?.id === x.id ? "en pause" : "interrompue"), h("span", { class: "chev", "aria-hidden": "true" }, "›")));
    el.append(head, det); det.hidden = true;
    if (open) head.click();
    return el;
  }
  sessionDetail(x, det) {
    const mine = this.d.reponses.filter((r) => r.seance === x.id), nsp = mine.filter((r) => r.erreur === "NSP").length, passes = mine.filter((r) => r.passe).length, corr = mine.filter((r) => r.correctionPassee).length;
    const steps = (x.etapes ?? []).filter((e) => !e.sautee || e.sautee === "temps écoulé").map((e) => `${D.STEP_NAMES[e.id] ?? e.id}${e.sautee ? " (sautée, temps écoulé)" : e.dureeS !== undefined ? ` ${D.fmtDuration(e.dureeS)}` : ""}`);
    const cartes = (x.cartes ?? []).map((id) => this.cartes.cartes.find((c) => c.id === id)?.nom ?? id);
    det.append(h("div", { class: "pa-facts" },
      h("span", {}, "De ", h("b", {}, D.fmtTime(x.debut)), " à ", h("b", {}, x.fin ? D.fmtTime(x.fin) : "—")),
      x.libre && !x.leconChoisie && (x.etoilesLibre === "aucune" || x.taux?.length) && h("span", {}, "Étoiles de l'entraînement libre : ", h("b", {}, x.etoilesLibre === "aucune" ? "aucune (réglage « aucune »)" : `${plural(x.etoiles ?? 0, "étoile")} de mer pour ${plural(x.justes ?? 0, "bonne réponse", "bonnes réponses")} (${tauxEcrits(x.taux)} de ce qu'elles rapportent en séance${x.taux.length > 1 ? " : la partie a duré" : ""})`)),
      x.libre ? h("span", {}, "Entraînement libre : ", h("b", {}, this.exercicesLibres(x).join(", ") || "aucun exercice joué")) : h("span", {}, "Notion du jour : ", h("b", {}, `${this.c.modules[x.module]?.nom ?? `module ${x.module}`}${x.module === 2 && x.famille ? ` (famille « ${this.module2.familles.find((f) => f.id === x.famille)?.nom ?? x.famille} »)` : ""}${x.module === 3 && x.niveauCalcul ? ` (niveau ${x.niveauCalcul})` : ""}${x.module === 4 && x.niveauVoiliers ? ` (niveau ${x.niveauVoiliers})` : ""}${x.module === 6 && x.niveauEtal ? ` (niveau ${x.niveauEtal}${x.etalMeteo ? `, ${x.etalMeteo}` : ""})` : ""}${x.moduleImpose ? " · imposé par vous" : ""}`)),
      x.choix && h("span", {}, "Exercice choisi par l'enfant : ", h("b", {}, x.choix.module === 1 ? `ligne graduée, niveau ${x.choix.niveau}` : x.choix.module === 3 ? `calcul rapide, niveau ${x.choix.niveau}` : x.choix.module === 4 ? `les voiliers, niveau ${x.choix.niveau}` : x.choix.module === 5 ? `la multiplication, niveau ${x.choix.niveau}` : x.choix.module === 6 ? `l'étal du pêcheur, niveau ${x.choix.niveau}` : `additions, famille « ${this.module2.familles.find((f) => f.id === x.choix.famille)?.nom ?? x.choix.famille} »`)),
      x.echauffementPasse && h("span", {}, "Échauffement : ", h("b", {}, `passé par l'enfant après ${plural(x.echauffementPasse.apres, "question")}`)),
      (x.etapes ?? []).some((e) => e.sautee === "réglage du parent") && h("span", {}, "Échauffement : ", h("b", {}, "retiré (réglage « Échauffement : non »)")),
      (x.etapes ?? []).some((e) => e.sautee === "déjà fait aujourd'hui") && h("span", {}, "Échauffement : ", h("b", {}, "pas refait (déjà fait ou passé plus tôt ce jour-là)")),
      !x.terminee && !x.libre && (x.interruption || x.arreteeParParent) && h("span", {}, "Interrompue : ", h("b", {}, x.interruption?.raison ?? (x.interruption?.par === "enfant" ? "par l'enfant" : "terminée par le parent pendant une pause"))),
      x.defi && h("span", {}, "Défi record (une minute de faits d'addition) : ", h("b", {}, `${plural(x.defi.score, "bonne réponse")} sur ${x.defi.questions}${x.defi.nouveauRecord ? " (nouveau record !)" : x.defi.record ? ` (record : ${x.defi.record})` : ""}`)),
      h("span", {}, "Réponses justes : ", h("b", {}, `${x.justes ?? 0} sur ${x.questions ?? 0}`)),
      steps.length > 0 && h("span", {}, "Étapes : ", h("b", {}, steps.join(", "))),
      (x.lecons ?? []).length > 0 && h("span", {}, "Leçons : ", h("b", {}, x.lecons.map((l) => `${l.id}${D.lessonNote(l)}`).join(", "))),
      x.cranDepart && h("span", {}, "Difficulté choisie : ", h("b", {}, `${D.CRAN_NAMES[x.cranDepart]}${(x.descentes ?? []).length ? ` (redescendue à « ${D.CRAN_NAMES[x.cran]} » après des erreurs)` : ""}`)),
      nsp > 0 && h("span", {}, "« Je ne sais pas » : ", h("b", {}, `${nsp} (comptés à part des erreurs)`)),
      passes > 0 && h("span", {}, "Exemples guidés passés : ", h("b", {}, String(passes))),
      corr > 0 && h("span", {}, "Corrections passées : ", h("b", {}, String(corr))),
      x.pauses > 0 && h("span", {}, "Pauses : ", h("b", {}, `${x.pauses}${x.pauseS ? `, ${D.fmtDuration(x.pauseS)} en tout (non comptées dans la durée)` : ""}`)),
      // (lot « Décisions sur les constats de l'agent », décision 1) la séance reprise après un rechargement de la page
      // (relecture du lot, R12 : « au début de l'étape… (après 2 questions) » semblait se contredire) l'heure, ce qui avait été fait,
      // puis ce qui a repris ; la place du rechargement est aussi marquée dans le tableau des réponses
      (x.reprises ?? []).length > 0 && h("span", {}, x.reprises.length > 1 ? "Pages rechargées en pleine séance : " : "Page rechargée en pleine séance : ", h("b", {}, x.reprises.map((r) => `à ${D.fmtTime(r.t)}, ${r.questions ? `après ${plural(r.questions, "question")}` : "avant la première question"} ; l'étape « ${(D.STEP_NAMES[r.etape] ?? r.etape).toLowerCase()} » a repris ${D.repriseOu(r)}`).join(" ; "))),
      cartes.length > 0 && h("span", {}, "Cartes gagnées : ", h("b", {}, cartes.join(", ")))));
    const groups = D.answersOf(this.d.reponses, x.id);
    if (!groups.length) det.append(h("p", { class: "pa-muted" }, "Aucune réponse enregistrée pour cette séance."));
    for (const g of groups) det.append(h("h3", {}, g.defi ? "Défi record : faits d'addition en une minute" : g.module === 2 && !g.notion && !x.libre ? "Échauffement : faits d'addition" : `${x.libre ? "Entraînement libre" : "Notion du jour"} : ${this.c.modules[g.module]?.nom ?? g.module}`), this.answerTable(g.reponses, x.reprises ?? []));
  }
  // (`reprises` : décision 1 du lot « Décisions sur les constats de l'agent » ; une ligne marque l'endroit où la page a été rechargée)
  answerTable(rs, reprises = []) {
    const E = this.c.erreurs, F = this.c.formes;
    const note = (r) => [r.guide && (r.passe ? "exemple guidé passé" : "exemple guidé"), r.correctionPassee && "correction passée", r.revient && "question qui revient", r.aide && !r.guide && "aide utilisée", r.libre && "entraînement libre"].filter(Boolean).join(", ");
    return h("div", { class: "pa-table-wrap" }, h("table", { class: "pa-table" },
      h("thead", {}, h("tr", {}, ["Heure", "Niveau", "Forme", "Question", "Réponse", "Attendue", "Résultat", "Temps", "Écoutes", "Erreur", "Remarque"].map((t, i) => h("th", { class: [4, 5, 7, 8].includes(i) ? "num" : "" }, t)))),
      h("tbody", {}, rs.flatMap((r, i) => [...reprises.filter((p) => p.t <= r.t && (i === 0 ? false : rs[i - 1].t < p.t)).map((p) => h("tr", { class: "pa-reprise" }, h("td", { colspan: "11" }, `${D.fmtTime(p.t)} : page rechargée ; l'étape a repris ${D.repriseOu(p)}`))), h("tr", { class: r.juste ? "" : "faux" },
        h("td", {}, D.dateTime(r.t).slice(11)), h("td", { class: "num" }, r.niveau), h("td", {}, F[r.forme] ?? r.forme ?? ""), h("td", { class: "q" }, r.enonce ? `${r.question} (${r.enonce}${r.etape ? ", problème du jour" : ""})` : r.question), // (lot « Problèmes » : l'énoncé de la réponse, son identifiant)
        h("td", { class: "num" }, r.donnee ?? "—"), h("td", { class: "num" }, r.attendue ?? ""), h("td", {}, r.juste ? h("span", { class: "pa-yes" }, "✓ juste") : h("span", { class: "pa-no" }, "✗ faux")),
        h("td", { class: "num" }, D.fmtSeconds(r.tempsMs)), h("td", { class: "num" }, r.ecoutes ?? ""), h("td", { title: E[r.erreur] ?? "" }, r.juste ? "" : r.erreur === "NSP" ? "je ne sais pas" : r.erreur && r.erreur !== "autre" ? E[r.erreur] ?? "autre" : "autre"), h("td", {}, note(r)))]))));
  }

  // ---------------------------------------------------------------- progression
  progress(page) {
    const n1 = this.d.niveaux.find((n) => n.module === 1), M1 = this.c.modules[1], max = Object.keys(M1.niveaux).length;
    const m1 = h("div", { class: "pa-card-box" }, h("h2", {}, `Module 1 · ${M1.nom}`));
    if (!n1) m1.append(h("p", { class: "pa-empty" }, "Pas encore commencé."));
    else {
      m1.append(h("p", { class: "pa-big" }, `Niveau ${n1.niveau} sur ${max}`), h("p", { class: "pa-note" }, M1.niveaux[n1.niveau]),
        h("div", { class: "pa-levels", "aria-hidden": "true" }, Array.from({ length: max }, (_, i) => h("span", { class: i + 1 < n1.niveau ? "done" : i + 1 === n1.niveau ? "cur" : "" }, i + 1))),
        h("h3", {}, "Historique des niveaux"), h("ul", { class: "pa-hist" }, D.levelHistory(n1).map((e) => h("li", {}, e.type === "parent" ? `${D.fmtDay(e.date)} : niveau ${e.niveau} choisi par le parent (point de départ${e.de ? `, au lieu du niveau ${e.de}` : ""})` : e.type === "obtenu" ? `${D.fmtDay(e.date)} : ${e.niveau === 1 && !e.cran ? "début au niveau 1" : `niveau ${e.niveau} atteint${e.cran ? " (en réussissant à un cran plus dur)" : ""}`}` : `${D.fmtDay(e.date)} : redescente du niveau ${e.de} au niveau ${e.niveau} (deux séances de suite sous 50 % ; l'enfant ne le voit pas)`))),
        (n1.lecons ?? []).length ? h("p", { class: "pa-note" }, `Leçons déjà vues : ${n1.lecons.join(", ")}.`) : null);
    }
    this.weeklyBlock(m1, 1);
    // module 2 : les faits d'addition (lot 2, étape 7 : familles, grille des additions, faits bien sus semaine par semaine)
    const M2 = this.module2, F = D.factsSummary(this.d.faits), cat = catalog(M2), st2 = this.d.niveaux.find((n) => n.module === 2) ?? null, FS = D.familiesSummary(M2, st2, this.d.faits);
    const famName = (id) => M2.familles.find((f) => f.id === id)?.nom ?? id;
    const m2 = h("div", { class: "pa-card-box" }, h("h2", {}, `Module 2 · ${this.c.modules[2].nom}`),
      h("p", { class: "pa-big" }, `${F.rencontres} faits rencontrés sur ${cat.length}`),
      h("p", { class: "pa-note" }, `Famille en cours (celle de la notion du jour sur les additions) : `, h("b", {}, famName(FS.enCours)), `. Un fait monte d'une boîte quand il est juste et rapide (au plus une boîte par séance) ; une erreur le renvoie en boîte 1. Une famille est acquise quand ${Math.round(100 * (M2.familles2?.acquise?.part ?? 0.8))} % des faits de sa règle sont en boîte 3 ou plus. Une famille qui n'est pas acquise après ${M2.familles2?.stagnation?.seances ?? 6} séances d'additions passe « en révision » : la suivante devient la famille en cours, et ses faits reviennent toujours à l'échauffement. Une famille acquise le reste, même si des faits redescendent ensuite : « depuis » dit combien de ses faits sont bien sus aujourd'hui.`),
      h("div", { class: "pa-table-wrap" }, h("table", { class: "pa-table pa-fam" },
        h("thead", {}, h("tr", {}, ["Famille", "Ouverte", "Faits bien sus", "Acquise", "Formes à trou"].map((t, i) => h("th", { class: i === 2 ? "num" : "" }, t)))),
        h("tbody", {}, FS.familles.map((f) => h("tr", { class: f.enCours ? "cur" : f.ouverte ? "" : "off" },
          h("td", {}, `${f.id} · ${f.nom}${f.enCours ? " (en cours)" : f.depassee && !f.acquise ? " (en révision)" : ""}`),
          h("td", {}, f.ouverte ? (f.ouverteLe ? (f.ouverteEchauffement ? `ouverte par l'échauffement le ${D.fmtShortDay(f.ouverteLe)}` : `${D.fmtShortDay(f.ouverteLe)}${f.ouverteParent ? " (parent)" : ""}`) : "dès le départ") : "pas encore"),
          h("td", { class: "num" }, `${f.bienSus} / ${f.total}`),
          // (lot 3 bis, B10 ; R19) la date et l'état actuel : « acquise le 17/09 (depuis, 20 sur 30) »
          h("td", {}, f.acquise ? `${f.acquiseLe ? `acquise le ${D.fmtShortDay(f.acquiseLe)}` : "acquise"}${f.acquiseParent ? " (point de départ)" : ""} (depuis, ${f.bienSus} sur ${f.total})` : "—"),
          h("td", {}, f.trou ? "ouvertes" : "—")))))),
      h("h3", {}, "Les faits par boîte"),
      h("div", { class: "pa-boxes" }, F.boites.map((n, i) => h("div", {}, h("b", {}, n), h("span", {}, i === 0 ? "boîte 1 · chaque séance" : `boîte ${i + 1} · tous les ${M2.boites[i]} jours`)))),
      h("p", { class: "pa-note", id: "pa-base" }, ""),
      h("h3", {}, "Les faits qui résistent"),
      F.resistent.length ? h("div", { class: "pa-chips" }, F.resistent.slice(0, 16).map((f) => h("span", { class: "pa-chip" }, `${f.a} + ${f.b} · ${plural(f.erreurs, "erreur")}, boîte ${f.boite}`))) : h("p", { class: "pa-muted" }, "Aucun pour l'instant."));
    this.store.setting("tempsDeBase").then((b) => {
      const m = median(b?.mesures ?? []);
      m2.querySelector("#pa-base").textContent = m ? `Temps de base (réponse à « a + 0 ») : ${D.fmtSeconds(m)}. Un fait est « rapide » s'il est donné en moins de ce temps plus ${M2.seuilS} secondes (${M2.seuilAvanceS} secondes quand la moitié des faits sont en boîte 3 ou plus).` : "Temps de base : pas encore mesuré.";
      m2.querySelector(".pa-grid-host").replaceChildren(this.additionGrid(m));
    });
    // (lot « Sommes jusqu'à 30 » : la grille va jusqu'à 10 + 10 ; les grands doubles, de 11 + 11 à 15 + 15, sont écrits dessous)
    const big = [11, 12, 13, 14, 15].map((a) => ({ a, f: this.d.faits.find((x) => x.fait === `${a}+${a}`) }));
    m2.append(h("h3", {}, "La grille des additions"), h("div", { class: "pa-grid-host" }),
      h("p", { class: "pa-note" }, "Les grands doubles (au-delà de la grille) : ", ...big.map(({ a, f }, i) => h("span", {}, `${i ? " · " : ""}${a} + ${a} : ${f ? `boîte ${f.boite}` : "pas encore rencontré"}`))));
    this.weeklyBlock(m2, 2);
    const WS = D.weeklySolid(this.d.faits);
    if (WS.length) { const cap = h("p", { class: "pa-caption" }, "Touchez un point pour voir le détail de la semaine."); m2.append(h("p", { class: "pa-note" }, "Faits bien sus (boîte 3 ou plus) à la fin de chaque semaine"), chart(WS, (w) => w.n, { fmt: (v) => String(Math.round(v)), tell: (w) => { cap.textContent = `Semaine du ${D.fmtDay(w.semaine)} : ${plural(w.n, "fait bien su", "faits bien sus")} sur ${cat.length}.`; } }), cap); }
    // lot 3, étape 4 : le calcul rapide (niveau conseillé, niveaux acquis et leur date, leçons, semaine par semaine)
    const M3 = this.c.modules[3], st3 = this.d.niveaux.find((n) => n.module === 3) ?? null, m3 = h("div", { class: "pa-card-box" }, h("h2", {}, `Module 3 · ${M3?.nom ?? "Calcul rapide"}`));
    if (!st3 || !this.app?.module3) m3.append(h("p", { class: "pa-empty" }, "Pas encore commencé."));
    else {
      const cur = recommended(this.app.module3, st3, { familyShare: (id, b) => ruleShare(this.module2, this.d.faits, id, b) }), acq = st3.acquis ?? [];
      m3.append(h("p", { class: "pa-big" }, `Niveau conseillé : ${cur} sur 9 · ${plural(acq.length, "niveau acquis", "niveaux acquis")}`), h("p", { class: "pa-note" }, M3.niveaux[cur]),
        h("div", { class: "pa-levels", "aria-hidden": "true" }, Array.from({ length: 9 }, (_, i) => h("span", { class: acq.includes(i + 1) ? "done" : i + 1 === cur ? "cur" : "" }, i + 1))),
        h("p", { class: "pa-note" }, "Un niveau est acquis avec 8 bonnes réponses sur 10 (au plus une aide) ; les niveaux se débloquent dans l'ordre prévu (le 4 quand les maisons de 5 à 7 sont bien sues, le 7 avec les amis de 10). Avec « choisir », l'enfant peut prendre n'importe quel niveau."),
        h("h3", {}, "Historique des niveaux"), h("ul", { class: "pa-hist" }, (st3.obtenus ?? []).filter((o) => o.acquis || o.parent).map((o) => h("li", {}, o.parent ? `${D.fmtDay(o.date)} : niveau ${o.niveau} choisi par le parent (point de départ)` : `${D.fmtDay(o.date)} : niveau ${o.niveau} acquis${o.choix ? " (choisi par l'enfant)" : ""}`))),
        ...((st3.lecons ?? []).length ? [h("p", { class: "pa-note" }, `Leçons déjà vues : ${st3.lecons.join(", ")}.`)] : []));
    }
    this.weeklyBlock(m3, 3);
    // lot « Les voiliers » : le niveau atteint, l'historique, la mer de chaque séance, semaine par semaine
    const M4 = this.c.modules[4], st4 = this.d.niveaux.find((n) => n.module === 4) ?? null, m4 = h("div", { class: "pa-card-box" }, h("h2", {}, `Module 4 · ${M4?.nom ?? "Les voiliers"}`));
    if (!st4) m4.append(h("p", { class: "pa-empty" }, "Pas encore joué. On y vient par « choisir » (un voilier), ou vous pouvez l'imposer pour la prochaine séance « jouer » (réglages)."));
    else {
      const cur = Math.min(9, st4.niveau ?? 1);
      m4.append(h("p", { class: "pa-big" }, `Niveau atteint : ${cur} sur 9`), h("p", { class: "pa-note" }, M4.niveaux[cur]),
        h("div", { class: "pa-levels", "aria-hidden": "true" }, Array.from({ length: 9 }, (_, i) => h("span", { class: i + 1 < cur ? "done" : i + 1 === cur ? "cur" : "" }, i + 1))),
        h("p", { class: "pa-note" }, "L'enfant fait glisser chaque bateau jusqu'au passage où son nombre se range : entre les deux bouées qui l'encadrent, avant la première ou après la dernière. Elle passe au niveau suivant après 8 bateaux rangés du premier coup sur les 10 derniers, ou tout de suite si les 5 premiers d'un niveau sont rangés du premier coup et vite. La difficulté choisie au début de la séance ne change pas le niveau, seulement la mer : « plus facile », la mer reste calme (et l'enfant ne change pas de niveau) ; « conseillé », calme, puis le vent qui pousse le bateau après 3 réussites de suite ; « plus dur », le vent, puis des pirates qui poursuivent le bateau ; « très dur », les pirates. Deux échecs ramènent la mer d'avant."),
        h("h3", {}, "Historique des niveaux"), D.levelHistory(st4).every((e) => e.niveau === 1 && e.type === "obtenu") ? h("p", { class: "pa-muted" }, (st4.niveau ?? 1) === 1 ? "Toujours au niveau 1." : `Au niveau ${st4.niveau} ; aucune montée enregistrée.`) : h("ul", { class: "pa-hist" }, D.levelHistory(st4).filter((e) => e.niveau > 1 || e.type !== "obtenu").map((e) => h("li", {}, `${D.fmtDay(e.date)} : ${e.type === "redescente" ? `retour au niveau ${e.niveau}` : e.type === "parent" ? `niveau ${e.niveau} choisi par le parent (point de départ)` : `niveau ${e.niveau} atteint`}`))));
    }
    this.weeklyBlock(m4, 4);
    // lot « Multiplication » : le niveau conseillé, les niveaux acquis, l'historique, semaine par semaine
    const M5 = this.c.modules[5], st5 = this.d.niveaux.find((n) => n.module === 5) ?? null, m5 = h("div", { class: "pa-card-box" }, h("h2", {}, `Module 5 · ${M5?.nom ?? "La multiplication"}`));
    const debut = this.app?.module5 ? this.seance?.alternance?.aPartirDe?.["5"] : null;
    if (!st5 || !this.app?.module5) m5.append(h("p", { class: "pa-empty" }, `Pas encore commencé.${debut ? ` Elle entre dans la séance du jour à partir du ${D.fmtDay(new Date(`${debut}T00:00`).getTime())} ; avant, on y vient par « choisir » ou par les leçons.` : ""}`));
    else {
      const cur = recommendedMult(this.app.module5, st5), acq = st5.acquis ?? [];
      m5.append(h("p", { class: "pa-big" }, `Niveau conseillé : ${cur} sur 9 · ${plural(acq.length, "niveau acquis", "niveaux acquis")}`), h("p", { class: "pa-note" }, M5.niveaux[cur]),
        h("div", { class: "pa-levels", "aria-hidden": "true" }, Array.from({ length: 9 }, (_, i) => h("span", { class: acq.includes(i + 1) ? "done" : i + 1 === cur ? "cur" : "" }, i + 1))),
        h("p", { class: "pa-note" }, "« 3 × 4 », ce sont 3 rangées de 4 poissons. Un niveau est acquis avec 8 bonnes réponses sur 10 (au plus une aide), sur deux jours au moins ; les niveaux viennent dans l'ordre (les rangées, le signe fois, puis les tables de 2, 10, 5, le tour des rangées, les tables de 3 et 4, le mélange). Avec « choisir », l'enfant peut prendre n'importe quel niveau."),
        h("h3", {}, "Historique des niveaux"), h("ul", { class: "pa-hist" }, (st5.obtenus ?? []).filter((o) => o.acquis || o.parent).map((o) => h("li", {}, o.parent ? `${D.fmtDay(o.date)} : niveau ${o.niveau} choisi par le parent (point de départ)` : `${D.fmtDay(o.date)} : niveau ${o.niveau} acquis${o.choix ? " (choisi par l'enfant)" : ""}`))),
        ...((st5.lecons ?? []).length ? [h("p", { class: "pa-note" }, `Leçons déjà vues : ${st5.lecons.join(", ")}.`)] : [])); // (relecture du lot : append(null) écrivait « null »)
    }
    this.weeklyBlock(m5, 5);
    // lot « L'étal du pêcheur » : le niveau atteint, l'historique, le temps qu'il faisait, semaine par semaine
    const M6 = this.c.modules[6], st6 = this.d.niveaux.find((n) => n.module === 6) ?? null, m6 = h("div", { class: "pa-card-box" }, h("h2", {}, `Module 6 · ${M6?.nom ?? "L'étal du pêcheur"}`));
    if (!st6) m6.append(h("p", { class: "pa-empty" }, "Pas encore joué. On y vient par « choisir » (un billet et deux pièces), ou vous pouvez l'imposer pour la prochaine séance « jouer » (réglages)."));
    else {
      const cur = Math.min(10, st6.niveau ?? 1);
      m6.append(h("p", { class: "pa-big" }, `Niveau atteint : ${cur} sur 10`), h("p", { class: "pa-note" }, M6.niveaux[cur]),
        h("div", { class: "pa-levels", "aria-hidden": "true" }, Array.from({ length: 10 }, (_, i) => h("span", { class: i + 1 < cur ? "done" : i + 1 === cur ? "cur" : "" }, i + 1))),
        h("p", { class: "pa-note" }, "Le pêcheur dit le produit et son prix ; l'enfant ouvre son portefeuille, pose l'argent dans la soucoupe et touche la coche ; le pêcheur compte, du plus gros au plus petit. Quand on peut payer juste, il faut payer juste ; quand c'est impossible (niveau 6), il faut donner assez, sans pièce de trop, et le pêcheur rend la monnaie. Pas assez : l'enfant peut compléter une fois ; trop : le pêcheur rend ce qui est en trop, et elle valide de nouveau. Elle passe au niveau suivant après 8 achats justes du premier coup sur les 10 derniers, ou tout de suite si les 5 premiers achats d'un niveau sont justes, chacun en moins de 20 secondes. La difficulté ne change pas le niveau : « plus facile » montre et dit le total à chaque pièce posée, et écrit la valeur sur l'argent ; « conseillé » montre le total au moment du compte ; « plus dur » et « très dur » cachent le total et prennent les prix les plus hauts (« très dur » met plus de petites pièces dans le portefeuille). Le temps (beau, mauvais, orage) ne change rien à l'exercice."),
        h("h3", {}, "Historique des niveaux"), D.levelHistory(st6).every((e) => e.niveau === 1 && e.type === "obtenu") ? h("p", { class: "pa-muted" }, (st6.niveau ?? 1) === 1 ? "Toujours au niveau 1." : `Au niveau ${st6.niveau} ; aucune montée enregistrée.`) : h("ul", { class: "pa-hist" }, D.levelHistory(st6).filter((e) => e.niveau > 1 || e.type !== "obtenu").map((e) => h("li", {}, `${D.fmtDay(e.date)} : ${e.type === "redescente" ? `retour au niveau ${e.niveau}` : e.type === "parent" ? `niveau ${e.niveau} choisi par le parent (point de départ)` : `niveau ${e.niveau} atteint`}`))),
        ...((st6.lecons ?? []).length ? [h("p", { class: "pa-note" }, `Leçons déjà vues : ${st6.lecons.join(", ")}.`)] : []));
    }
    this.weeklyBlock(m6, 6);
    // lot « Problèmes » : le niveau de l'enfant, les niveaux acquis, l'historique, semaine par semaine (l'étape « Problème du jour » et
    // l'exercice choisi)
    const M7 = this.c.modules[7], st7 = this.d.niveaux.find((n) => n.module === 7) ?? null, m7 = h("div", { class: "pa-card-box" }, h("h2", {}, `Module 7 · ${M7?.nom ?? "Les problèmes"}`));
    if (!st7) m7.append(h("p", { class: "pa-empty" }, "Pas encore joué. Un problème vient à chaque séance (l'étape « Problème du jour », après le défi) ; l'exercice entier se prend par « choisir », ou vous pouvez l'imposer pour la prochaine séance « jouer » (réglages)."));
    else {
      const cur = Math.min(9, st7.niveau ?? 2), acq = st7.acquis ?? [];
      m7.append(h("p", { class: "pa-big" }, `Niveau : ${cur} sur 9 · ${plural(acq.length, "niveau acquis", "niveaux acquis")}`), h("p", { class: "pa-note" }, M7.niveaux[cur]),
        h("div", { class: "pa-levels", "aria-hidden": "true" }, Array.from({ length: 9 }, (_, i) => h("span", { class: acq.includes(i + 1) ? "done" : i + 1 === cur ? "cur" : "" }, i + 1))),
        h("ul", { class: "pa-note" }, ["Une histoire de la vie courante, lue à voix haute, illustrée par son lieu. Les nombres sont sur des étiquettes ; la réponse se tape au pavé.", "Après une erreur : l'aide (le schéma en barres, ou les objets groupés), puis la correction dite dans l'histoire.", "Un niveau est acquis avec 8 bonnes réponses sur les 10 dernières, au plus une avec le coquillage d'aide, sur deux jours au moins. Les réponses du problème du jour comptent ; au cran « plus facile », elles ne comptent pas.", "Un problème ne revient pas dans la même séance. Un problème manqué revient à une séance suivante, avant les autres."].map((t) => h("li", {}, t))),
        h("h3", {}, "Historique des niveaux"), h("ul", { class: "pa-hist" }, (st7.obtenus ?? []).filter((o) => o.acquis || o.parent).map((o) => h("li", {}, o.parent ? `${D.fmtDay(o.date)} : niveau ${o.niveau} choisi par le parent (point de départ)` : `${D.fmtDay(o.date)} : niveau ${o.niveau} acquis${o.choix ? " (choisi par l'enfant)" : o.etape ? " (au problème du jour)" : ""}`))),
        ...((st7.lecons ?? []).length ? [h("p", { class: "pa-note" }, `Leçons déjà vues : ${st7.lecons.join(", ")}.`)] : []));
    }
    this.weeklyBlock(m7, 7);
    // le défi record
    const DS = D.challengeSummary(this.d.recompenses.defi, this.d.seances);
    const df = h("div", { class: "pa-card-box" }, h("h2", {}, "Défi record"),
      h("p", { class: "pa-note" }, "Une minute de faits d'addition déjà bien sus (boîte 3 ou plus), à partir de la 5e séance et quand au moins 8 faits sont bien sus. L'enfant voit une bulle qui se vide et une perle par bonne réponse ; son score n'est comparé qu'à son propre record (un drapeau rouge), jamais à une norme. Un nouveau record rapporte 5 étoiles de mer."),
      DS.defis ? h("div", { class: "pa-stats" }, stat(String(DS.record ?? "—"), `bonnes réponses : son record${DS.date ? ` (le ${D.fmtDay(DS.date)})` : ""}`), stat(String(DS.defis), "défis joués")) : h("p", { class: "pa-empty" }, "Pas encore de défi."),
      DS.scores.length ? h("div", { class: "pa-chips" }, DS.scores.slice(-20).reverse().map((x) => h("span", { class: `pa-chip${x.record ? " rec" : ""}` }, `${D.fmtShortDay(x.t)} : ${x.score}${x.record ? " · record" : ""}`))) : null);
    // le journal des erreurs
    const J = D.errorJournal(this.d.reponses), E = this.c.erreurs;
    const jr = h("div", { class: "pa-card-box" }, h("h2", {}, "Journal des erreurs"), h("p", { class: "pa-note" }, this.c.journalNote));
    if (!J.length) jr.append(h("p", { class: "pa-muted" }, "Aucune erreur enregistrée."));
    for (const w of J.slice(0, 6)) {
      jr.append(h("h3", {}, `Semaine du ${D.fmtDay(w.semaine)}`));
      for (const [code, c] of Object.entries(w.codes).sort((a, b) => b[1].n - a[1].n)) jr.append(h("div", { class: "pa-err" }, h("span", { class: "code" }, this.c.erreursExercice?.[code] ?? this.c.erreursExercice?.[code[0]] ?? "—"), h("span", {}, E[code] ?? E[code.replace(/^etal\./, "")] ?? code), h("span", { class: "n" }, `${c.n} fois`),
        h("span", { class: "ex" }, "Exemples : ", c.exemples.map((x) => `${x.question} → réponse ${x.donnee ?? "—"} au lieu de ${x.attendue}`).join(" ; "))));
    }
    // le trésor de l'enfant
    const R = this.d.recompenses, et = R.etoiles ?? {};
    const tr = h("div", { class: "pa-card-box" }, h("h2", {}, "Le trésor de l'enfant"), h("div", { class: "pa-stats" },
      stat(String(et.cumul ?? 0), "étoiles de mer gagnées depuis le début"), stat(String(et.total ?? 0), "étoiles à dépenser à la boutique"), stat(String(R.achats?.liste?.length ?? 0), `achats à la boutique${et.coquillages ? ` (et ${plural(et.coquillages, "coquillage ouvert", "coquillages ouverts")} avant la boutique)` : ""}`),
      stat(String(R.serie?.seances ?? 0), "séances dans la série (elle ne retombe jamais à zéro)")));
    page.append(m1, m2, m3, m4, m5, m6, m7, df, jr, tr, this.cardsBox(), this.legendsBox());
  }
  // LA GRILLE DES ADDITIONS (lot 2, étape 7) : a en ligne, b en colonne ; couleur selon la boîte, anneau vert si le
  // fait est donné vite ; les cases « + 0 » en gris avec le temps de base ; toucher une case montre son historique
  additionGrid(baseMs) {
    const G = D.additionGrid(this.d.faits, this.d.reponses, { c: this.module2, baseMs }), info = h("div", { class: "pa-grid-info" }, h("p", { class: "pa-caption" }, "Touchez une case pour voir l'historique de l'addition."));
    const show = (x) => {
      if (x.kind === "base") return info.replaceChildren(h("p", {}, h("b", {}, `${x.a} + ${x.b}`), ` : question « + 0 », qui ne sert qu'à mesurer la vitesse de frappe. Temps médian : ${D.fmtSeconds(x.tempsMedian)}.`));
      const f = this.d.faits.find((y) => y.fait === x.fait), H = D.factHistory(f);
      info.replaceChildren(h("p", {}, h("b", {}, `${x.a} + ${x.b} = ${x.a + x.b}`), f ? ` : boîte ${f.boite}, ${plural(x.passages, "passage")}, ${plural(x.erreurs, "erreur")}, temps médian ${D.fmtSeconds(f.tempsMedian)}${x.rapide ? " (rapide)" : ""} ; prochain passage le ${D.fmtDay(f.prochain)}.` : " : pas encore rencontrée."),
        H.length ? h("div", { class: "pa-table-wrap" }, h("table", { class: "pa-table" }, h("thead", {}, h("tr", {}, ["Date", "Résultat", "Temps", "Forme", "Boîte"].map((t, i) => h("th", { class: i === 2 ? "num" : "" }, t)))),
          h("tbody", {}, H.map((e) => h("tr", { class: e.juste || e.parent ? "" : "faux" }, h("td", {}, `${D.fmtShortDay(e.date)} ${D.fmtTime(e.date)}`),
            h("td", {}, e.parent ? "point de départ (parent)" : e.juste ? h("span", { class: "pa-yes" }, `✓ juste${e.aide ? " (avec l'aide)" : ""}`) : h("span", { class: "pa-no" }, "✗ faux")), h("td", { class: "num" }, e.parent ? "" : D.fmtSeconds(e.ms)),
            h("td", {}, this.c.formes[e.forme] ?? e.forme), h("td", {}, e.avant != null && e.apres != null && e.avant !== e.apres ? `${e.avant ?? "—"} → ${e.apres}` : String(e.apres ?? e.avant ?? ""))))))) : null);
    };
    const table = h("table", { class: "pa-grid", role: "grid", "aria-label": "grille des additions" },
      h("thead", {}, h("tr", {}, h("th", { class: "corner" }, "+"), Array.from({ length: 11 }, (_, b) => h("th", {}, b)))),
      h("tbody", {}, G.map((row, a) => h("tr", {}, h("th", {}, a), row.map((x) => x.kind === "hors" ? h("td", { class: "hors" }) :
        h("td", { class: x.kind === "base" ? "base" : `b${x.boite}${x.rapide ? " vite" : ""}`, tabindex: "0", title: `${x.a} + ${x.b}`, onpointerdown: (ev) => { table.querySelectorAll(".sel").forEach((e) => e.classList.remove("sel")); ev.currentTarget.classList.add("sel"); show(x); } },
          x.kind === "base" ? (x.tempsMedian != null ? D.fmtSeconds(x.tempsMedian).replace(" s", "") : "") : x.boite ? String(x.boite) : ""))))));
    const legend = h("div", { class: "pa-grid-legend" }, h("span", { class: "b0" }, "pas encore vue"), [1, 2, 3, 4, 5].map((b) => h("span", { class: `b${b}` }, `boîte ${b}`)), h("span", { class: "b3 vite" }, "anneau : rapide"), h("span", { class: "base" }, "+ 0 : temps de base (s)"));
    return h("div", {}, h("p", { class: "pa-note" }, "Chaque case est une addition (le nombre de la ligne plus celui de la colonne). Le chiffre est la boîte de révision (1 : revue à chaque séance, 5 : bien sue) ; un anneau vert : elle est donnée vite, sans compter."), legend, h("div", { class: "pa-table-wrap" }, table), info);
  }
  // les cartes et la boutique (lot 2 ; lot « La boutique du récif ») : ce que l'enfant a, ce qui règle le rythme, ses achats ;
  // pour le parent seulement
  cardsBox() {
    const K = D.cardsSummary(this.d.recompenses, this.cartes, this.calendrier, this.d.seances, Date.now(), this.d.rythme ?? this.cartes.boutique?.mode), pl = (n, w) => plural(n, w, w.split(" ").map((x) => `${x}s`).join(" ")), B = auNiveau(this.cartes.boutique, this.d.prix);
    const nom = (id) => this.cartes.cartes.find((c) => c.id === id)?.nom ?? id;
    const box = h("div", { class: "pa-card-box" }, h("h2", {}, "Cartes et boutique"),
      h("p", { class: "pa-note" }, `L'enfant achète les créatures de son récif à la boutique, avec ses étoiles de mer : ${B.prix.commune} étoiles une créature commune, ${B.prix.rare} une rare ; ${B.briller.commune} et ${B.briller.rare} pour faire briller une créature déjà dans son récif, ou une étoile arc-en-ciel (une étoile arc-en-ciel reste gardée pour chaque zone encore fermée, pour ne jamais retarder son ouverture) (réglage « Prix de la boutique », onglet Données et réglages\u00a0: « ${niveauPrix(this.cartes.boutique, this.d.prix)?.nom ?? ""} »). Une créature achetée a une chance sur cinq d'être brillante. Un achat est définitif ; les étoiles ne se perdent jamais. Rythme : ${K.mode === "libre" ? "libre (toutes les créatures des zones ouvertes sont en vitrine)" : `arrivages (${pl(B.parSemaine, "créature nouvelle")} arrivent à la boutique chaque semaine d'école, le lundi ; les vacances n'en apportent pas ; rien n'est perdu si une semaine passe sans séance)`} ; il se règle dans l'onglet Données et réglages. Les légendaires ne s'achètent pas : chacune vient d'une étoile de diamant. L'enfant ne voit aucun de ces nombres, sauf les prix.`),
      h("div", { class: "pa-stats" },
        stat(`${K.cartes} / ${K.total}`, "créatures dans le récif"), stat(String(K.brillantes), "créatures brillantes"),
        stat(String(K.vitrine), "créatures en vitrine (à acheter)"),
        stat(String(K.aVenir), K.mode === "libre" ? "créatures pas encore en vitrine" : "créatures des zones ouvertes qui arriveront aux prochains arrivages"),
        stat(`${K.legendaires} / ${K.legendairesTotal}`, "légendaires (une étoile de diamant chacune)"),
        stat(String(K.dorees - K.doreesDepensees), `étoiles de diamant en réserve (${K.dorees} gagnées)`),
        stat(String(K.semaines), `semaines réussies (au moins ${pl(this.cartes.semaine.seances, "séance")}) ; prochaine étoile de diamant dans ${pl(K.prochaineDoree, "semaine réussie")}`),
        stat(String(K.arc - K.arcDepensees - K.arcBrillees), `étoiles arc-en-ciel en réserve (${K.arc} gagnées, ${K.arcDepensees} déjà utilisées pour ouvrir des zones, ${K.arcBrillees} pour faire briller une créature ; une reste gardée pour chaque zone encore fermée)${K.arcLibre ? ` ; ${K.arcLibre} gagnée(s) en entraînement libre, remise(s) à la prochaine séance` : ""}`)),
      h("h3", {}, "Les zones"),
      h("div", { class: "pa-chips" }, K.zones.map((z) => h("span", { class: "pa-chip" }, `${z.nom} : ${z.ouverte ? `${z.gagnees} / ${z.total}` : z.pret ? "fermée" : "fermée, contenu à venir"}`))),
      h("p", { class: "pa-note" }, K.suivante ? `Prochaine zone, « ${K.suivante.nom} » : elle attend ${K.suivante.attend}. En s'ouvrant, elle offre son premier habitant (une créature commune tirée au hasard).` : "Toutes les zones sont ouvertes."),
      h("h3", {}, "Les achats"),
      K.achats.length ? h("div", { class: "pa-table-wrap" }, h("table", { class: "pa-table pa-achats" }, h("thead", {}, h("tr", {}, ["Date", "Créature", "Prix", ""].map((t, i) => h("th", { class: i === 2 ? "num" : "" }, t)))),
        h("tbody", {}, K.achats.map((a) => h("tr", {}, h("td", {}, `${D.fmtShortDay(a.t)} ${D.fmtTime(a.t)}`), h("td", {}, nom(a.carte)), h("td", { class: "num" }, a.arc ? "1 étoile arc-en-ciel" : `${a.prix} étoiles`), h("td", {}, a.briller ? "faire briller" : a.brillante ? "sortie brillante" : "")))))) : h("p", { class: "pa-muted" }, "Aucun achat pour l'instant."),
      K.achats.length ? h("p", { class: "pa-muted" }, `${pl(K.achats.length, "achat")}, ${K.depense} étoiles dépensées en tout.`) : null);
    if (K.base && K.mode !== "libre") box.append(h("p", { class: "pa-muted" }, `Arrivages comptés depuis le ${D.fmtDay(K.base.date)} (${pl(K.base.cartes, "créature")} déjà dans le récif ce jour-là).`));
    return box;
  }
  // les courbes semaine par semaine d'un module (réussite, puis temps médian : deux graphiques, jamais deux axes)
  weeklyBlock(box, module) {
    const W = D.weekly(this.d.reponses, module);
    box.append(h("h3", {}, "Semaine par semaine"));
    if (!W.length) { box.append(h("p", { class: "pa-muted" }, "Pas encore de réponses.")); return; }
    const cap = h("p", { class: "pa-caption" }, "Touchez un point pour voir le détail de la semaine.");
    const tell = (w) => { cap.textContent = w.n ? `Semaine du ${D.fmtDay(w.semaine)} : ${plural(w.n, "réponse")}, ${D.fmtPct(w.taux)} de réussite, temps médian ${D.fmtSeconds(w.medianeMs)} (réponses justes).` : `Semaine du ${D.fmtDay(w.semaine)} : pas de séance.`; };
    box.append(h("div", { class: "pa-two" },
      h("div", {}, h("p", { class: "pa-note" }, "Réussite (part des réponses justes)"), chart(W, (w) => w.taux, { max: 1, fmt: D.fmtPct, ticks: [0, 0.5, 1], tell })),
      h("div", {}, h("p", { class: "pa-note" }, "Temps médian d'une réponse juste"), chart(W, (w) => (w.medianeMs === null ? null : w.medianeMs / 1000), { fmt: (v) => D.fmtSeconds(v * 1000), unit: "s", tell }))), cap);
  }

  // ---------------------------------------------------------------- données et réglages
  dataPage(page) {
    const last = this.d.dernierExport;
    const exp = h("div", { class: "pa-card-box" }, h("h2", {}, "Sauvegarder et exporter"),
      h("p", { class: "pa-note" }, "Les données restent sur cette tablette. Elles disparaissent si l'on efface les données de Chrome ou si l'on désinstalle l'application : faites une sauvegarde complète chaque semaine et gardez le fichier ailleurs (ordinateur, Drive, e-mail)."),
      h("p", {}, last ? h("span", { class: "pa-ok" }, `Dernière sauvegarde complète : ${D.fmtDay(last)} à ${D.fmtTime(last)}.`) : h("b", {}, "Aucune sauvegarde complète pour l'instant.")));
    const msg = h("p", { class: "pa-note", role: "status" });
    // (lot « Correctifs de l'installation et de la veille », point 5 : la sauvegarde complète comprend le journal technique ;
    // une restauration l'ignore)
    const sauvegarde = async () => JSON.stringify({ ...D.cleanDump(await this.store.dump()), journalTechnique: await lireJournal() }, null, 1);
    const full = async () => {
      const text = await sauvegarde(), name = D.fileName("sauvegarde", "json");
      download(name, text, "application/json"); await this.marked(); msg.textContent = `Fichier « ${name} » enregistré dans les téléchargements.`;
      return { text, name };
    };
    const csv = async (what, cols, rows) => { const name = D.fileName(what, "csv"); download(name, "﻿" + D.toCSV(cols, rows), "text/csv;charset=utf-8"); msg.textContent = `Fichier « ${name} » enregistré dans les téléchargements (s'ouvre avec un tableur).`; };
    const canShare = typeof navigator.canShare === "function" && navigator.canShare({ files: [new File(["{}"], "x.json", { type: "application/json" })] });
    exp.append(h("div", { class: "pa-row" },
      h("button", { class: "pa-btn primary", "data-export": "json", onclick: full }, "Sauvegarde complète (JSON)"),
      canShare && h("button", { class: "pa-btn", onclick: async () => { const text = await sauvegarde(), name = D.fileName("sauvegarde", "json"); try { await navigator.share({ files: [new File([text], name, { type: "application/json" })], title: name }); await this.marked(); msg.textContent = "Sauvegarde envoyée."; } catch { /* annulé */ } } }, "Envoyer la sauvegarde…")),
      h("h3", {}, "Tableaux pour un tableur (CSV)"),
      h("div", { class: "pa-row" },
        h("button", { class: "pa-btn", "data-export": "reponses", onclick: () => csv("reponses", D.ANSWER_COLUMNS, [...this.d.reponses].sort((a, b) => a.t - b.t)) }, `Toutes les réponses (${this.d.reponses.length})`),
        h("button", { class: "pa-btn", "data-export": "seances", onclick: () => csv("seances", D.SESSION_COLUMNS, [...this.d.seances].reverse()) }, `Les séances (${this.d.seances.length})`),
        h("button", { class: "pa-btn", "data-export": "faits", onclick: () => csv("faits", D.FACT_COLUMNS, [...this.d.faits].sort((a, b) => a.a - b.a || a.b - b.b)) }, `Les faits d'addition (${this.d.faits.length})`),
        h("button", { class: "pa-btn", "data-export": "achats", onclick: () => csv("achats", D.PURCHASE_COLUMNS, (this.d.recompenses.achats?.liste ?? []).map((a) => ({ ...a, nom: this.cartes.cartes.find((c) => c.id === a.carte)?.nom }))) }, `Les achats de la boutique (${this.d.recompenses.achats?.liste?.length ?? 0})`)), msg);
    // restaurer
    const rmsg = h("div");
    const input = h("input", { type: "file", accept: "application/json,.json", hidden: true, onchange: async () => {
      const f = input.files[0]; input.value = ""; if (!f) return;
      let dump = null; try { dump = JSON.parse(await f.text()); } catch { /* illisible */ }
      const why = D.restoreProblem(dump, { base: DB_NAME, version: MIGRATIONS.length, stores: STORES });
      if (why) { rmsg.replaceChildren(h("p", { class: "pa-no" }, `Impossible de restaurer : ${why}.`)); return; }
      const n = dump.seances.length, date = dump.exporte ? D.fmtDay(Date.parse(dump.exporte)) : "date inconnue";
      rmsg.replaceChildren(h("div", { class: "pa-confirm" }, h("p", {}, `Remplacer toutes les données de cette tablette par la sauvegarde du ${date} (${plural(n, "séance")}) ? Ce qui a été fait depuis sera perdu.`),
        h("div", { class: "pa-row" }, h("button", { class: "pa-btn danger primary", onclick: async () => { await this.store.restore(dump, ["codeParent"]); this.changed = true; await this.load(); this.show("donnees"); this.main.querySelector("[data-restored]")?.replaceChildren(h("p", { class: "pa-ok" }, "Sauvegarde restaurée.")); } }, "Oui, restaurer"), h("button", { class: "pa-btn", onclick: () => rmsg.replaceChildren() }, "Annuler"))));
    } });
    const rest = h("div", { class: "pa-card-box" }, h("h2", {}, "Restaurer une sauvegarde"), h("p", { class: "pa-note" }, "Sur une nouvelle tablette, ou après un effacement : choisissez le fichier JSON d'une sauvegarde complète."), input,
      h("button", { class: "pa-btn", onclick: () => input.click() }, "Choisir un fichier de sauvegarde…"), rmsg, h("div", { "data-restored": "" }));
    page.append(exp, rest, this.settingsBox());
    // lot 3, étape 5 : les incidents techniques (une erreur de page, une image introuvable), avec leur contexte ; rien
    // n'est affiché s'il n'y en a pas. Utile pour signaler un problème (la sauvegarde complète les contient aussi).
    // (lot « Correctifs : passage de l'échauffement aux voiliers », point 12) les phrases sans voix : plus jamais dites par une
    // autre voix (la synthèse du navigateur n'existe plus) ; la bulle les a écrites ; le parent voit ce qui manque
    this.store.setting("phrasesSansVoix").then((l) => {
      if (!l?.length) return;
      page.append(h("div", { class: "pa-card-box pa-incidents pa-sans-voix" }, h("h2", {}, "Phrases sans voix"),
        h("p", { class: "pa-note" }, "Des phrases que l'application devait dire, mais dont elle n'a pas trouvé l'enregistrement : elle ne les a pas dites (la bulle de la mascotte les a écrites). « Absente de l'index » : la phrase n'a jamais été fabriquée (relancer la fabrication des voix, docs/VOIX.md). « Fichier illisible » : l'enregistrement existe mais n'a pas pu être lu (souvent pendant une mise à jour ; si cela revient, signaler)."),
        h("table", { class: "pa-table" }, h("thead", {}, h("tr", {}, ["Phrase", "Date", "Version", "Cause", "Fois"].map((t) => h("th", {}, t)))),
          h("tbody", {}, [...l].reverse().map((e) => h("tr", {}, h("td", {}, `« ${e.phrase} »`), h("td", {}, `${D.fmtDay(e.derniere)} à ${D.fmtTime(e.derniere)}`), h("td", {}, String(e.version ?? "?").slice(0, 7)), h("td", {}, e.cause), h("td", {}, String(e.fois))))))));
    });
    // (lot « Recette de l'enfant », point 0.4) la qualité de la mer des voiliers : chaque changement, avec le temps d'image
    // moyen qui l'a causé ; les bateaux et les bouées gardent toujours la qualité choisie
    this.store.setting("voiliersQualite").then((l) => {
      if (!l?.length) return;
      const nom = ["économe", "normale", "fine"];
      page.append(h("div", { class: "pa-card-box pa-incidents pa-qualite" }, h("h2", {}, "Qualité des voiliers"),
        h("p", { class: "pa-note" }, "Quand la tablette peine (plus de 20 ms par image, moins de 50 images par seconde), la mer des voiliers s'allège d'un cran ; elle revient à la qualité normale quand tout redevient fluide (moins de 18 ms). Les bateaux et les bouées restent toujours nets. Si la mer s'allège à chaque partie, la tablette est trop chargée (fermer les autres onglets)."),
        h("table", { class: "pa-table" }, h("thead", {}, h("tr", {}, ["Date", "Version", "Mer", "Temps par image"].map((t) => h("th", {}, t)))),
          h("tbody", {}, [...l].reverse().map((e) => h("tr", {}, h("td", {}, `${D.fmtDay(e.t)} à ${D.fmtTime(e.t)}`), h("td", {}, String(e.version ?? "?").slice(0, 7)), h("td", {}, `${nom[e.de] ?? e.de} → ${nom[e.a] ?? e.a}`), h("td", {}, `${String(e.ms).replace(".", ",")} ms`)))))));
    });
    // (lot « Correctifs de l'installation et de la veille », point 5) LE JOURNAL TECHNIQUE : les 300 derniers événements (lancements
    // et temps jusqu'à la première image, mises à jour, premier plan et arrière-plan, son, lectures refusées, erreurs, écrans),
    // les plus récents d'abord ; à exporter seul (sans les données de l'enfant) pour le donner à la conception
    lireJournal().then((l) => {
      if (!l.length) return;
      const liste = h("ol", { class: "pa-journal", reversed: true }), montrer = (n) => liste.replaceChildren(...[...l].reverse().slice(0, n).map((e) => h("li", {}, D.ligneJournal(e))));
      const tout = l.length > 40 && h("button", { class: "pa-btn", onclick: () => { montrer(l.length); tout.remove(); } }, `Tout afficher (${l.length})`);
      montrer(40);
      page.append(h("div", { class: "pa-card-box pa-incidents pa-journal-box" }, h("h2", {}, "Journal technique"),
        h("p", { class: "pa-note" }, "Ce que l'application a noté sur son fonctionnement (les 300 derniers événements, les plus récents en haut) : chaque lancement et le temps avant le premier écran, les mises à jour, les passages en arrière-plan, le son, les lectures refusées par la tablette, les erreurs, les écrans ouverts, et chaque fois que le récif s'allège parce que la tablette peine (« récif · allégé », avec le temps par image mesuré). Rien sur l'enfant. Ces lignes sont faites pour la conception : vous n'avez pas à les comprendre (sauf, si vous le souhaitez, les lignes « récif · allégé » : le niveau va de 1 à 3, plus il est haut, plus le récif a été allégé ; au-delà de 33 ms par image, la tablette peine). Une soirée normale en contient beaucoup (lancements, écrans, passages en arrière-plan). Après un problème, touchez « Exporter le journal technique » : le fichier arrive dans les Téléchargements de la tablette ; envoyez-le à la conception (par e-mail par exemple), avec l'heure à laquelle le problème est arrivé."),
        h("div", { class: "pa-row" }, h("button", { class: "pa-btn", "data-export": "journal", onclick: async () => { const name = D.fileName("journal-technique", "json"); download(name, JSON.stringify(await lireJournal(), null, 1), "application/json"); msg.textContent = `Fichier « ${name} » enregistré dans les téléchargements.`; } }, "Exporter le journal technique"), tout),
        liste));
    });
    this.store.setting("journalErreurs").then((l) => {
      if (!l?.length) return;
      page.append(h("div", { class: "pa-card-box pa-incidents" }, h("h2", {}, "Incidents techniques"),
        h("p", { class: "pa-note" }, "Ce que l'application a noté quand quelque chose ne s'est pas passé comme prévu (les 20 derniers). L'enfant n'a normalement rien vu : la séance continue. À signaler si cela revient souvent."),
        h("ul", {}, [...l].reverse().map((e) => h("li", {}, `${D.fmtDay(e.t)} à ${D.fmtTime(e.t)} : ${e.type}${e.message ? ` (« ${e.message} »)` : ""}${e.sprite ? ` (image ${e.image} de « ${e.sprite} »)` : ""}${e.etape ? `, pendant l'étape « ${e.etape} »` : ""}${e.ecran ? `, écran « ${e.ecran} »` : ""}.`)))));
    });
  }
  // les crans que l'enfant peut choisir au début de la séance : du plus facile autorisé au plus dur autorisé
  cransRow(row) {
    const names = ["facile", "conseille", "dur", "tresdur"], lo = h("div", { class: "pa-seg", role: "group", "aria-label": "cran le plus facile" }), hi = h("div", { class: "pa-seg", role: "group", "aria-label": "cran le plus dur" }), ok = h("span", { class: "pa-ok" });
    let cur = { min: "facile", max: "tresdur" };
    const paint = () => { for (const b of lo.children) b.setAttribute("aria-pressed", String(b.dataset.v === cur.min)); for (const b of hi.children) b.setAttribute("aria-pressed", String(b.dataset.v === cur.max)); };
    const save = async (k, v) => { cur = { ...cur, [k]: v }; if (names.indexOf(cur.min) > names.indexOf(cur.max)) cur = k === "min" ? { ...cur, max: v } : { ...cur, min: v }; await this.store.setSetting("cransAutorises", cur); paint(); ok.textContent = "Enregistré."; };
    for (const v of ["facile", "conseille"]) lo.append(h("button", { "data-v": v, onclick: () => save("min", v) }, D.CRAN_NAMES[v]));
    for (const v of ["conseille", "dur", "tresdur"]) hi.append(h("button", { "data-v": v, onclick: () => save("max", v) }, D.CRAN_NAMES[v]));
    this.store.setting("cransAutorises").then((c) => { if (c) cur = { ...cur, ...c }; paint(); });
    const line = (t, seg, ...more) => h("div", { class: "pa-row" }, h("span", { class: "pa-muted", style: "min-width: 9em" }, t), seg, ...more);
    return row("Difficulté proposée à l'enfant", "Au début de chaque séance, l'enfant choisit un cran (plus c'est dur, plus les bonnes réponses rapportent d'étoiles). Vous pouvez interdire les crans extrêmes.",
      h("div", { style: "display: grid; gap: 10px" }, line("Le plus facile :", lo), line("Le plus dur :", hi, ok)));
  }
  defiRow(row) {
    const seg = h("div", { class: "pa-seg", role: "group", "aria-label": "défi record" }), paint = (v) => { for (const b of seg.children) b.setAttribute("aria-pressed", String((b.dataset.v === "oui") === v)); };
    for (const [v, t] of [["oui", "activé"], ["non", "désactivé"]]) seg.append(h("button", { "data-v": v, onclick: async () => { await this.store.setSetting("defiActif", v === "oui"); paint(v === "oui"); } }, t));
    this.store.setting("defiActif").then((v) => paint(v !== false));
    return row("Défi record", "Une minute de faits d'addition déjà bien sus, comparés au record de l'enfant (jamais à une norme), après la notion du jour. Il n'a lieu qu'à partir de la 5e séance et quand au moins 8 faits sont bien sus (onglet Progression, « Défi record »).", seg);
  }
  // (lot « La boutique du récif ») le rythme de la boutique : Arrivages (par défaut) ou Libre
  rythmeRow(row) {
    const seg = h("div", { class: "pa-seg", role: "group", "aria-label": "rythme de la boutique" }), ok = h("span", { class: "pa-ok" }), paint = (v) => { for (const b of seg.children) b.setAttribute("aria-pressed", String(b.dataset.v === v)); };
    for (const [v, t] of [["arrivages", "arrivages"], ["libre", "libre"]]) seg.append(h("button", { "data-v": v, onclick: async () => { await (this.app.rewards?.setMode ? this.app.rewards.setMode(v) : this.store.setSetting("boutiqueRythme", v)); this.d.rythme = v; paint(v); ok.textContent = "Enregistré."; } }, t));
    this.store.setting("boutiqueRythme", this.cartes.boutique?.mode ?? "arrivages").then(paint);
    return row("Rythme de la boutique", `Arrivages : ${this.cartes.boutique?.parSemaine ?? 2} créatures nouvelles arrivent à la boutique chaque semaine d'école (le lundi) ; plus de séances donnent plus d'étoiles, mais pas plus de créatures : les étoiles en plus servent à faire briller (ou réglez les prix, ci-dessous). Libre : toutes les créatures des zones ouvertes sont en vitrine ; plus de séances, plus vite. Avec les arrivages et les prix qui vont avec le nombre de séances, toute la collection est complète en juin.`, seg, ok);
  }
  // (lot « Prix de la boutique réglables », décision du parent du 2 novembre 2026) le niveau de prix de la boutique, en un
  // toucher : chaque choix montre ses prix et, dessous, ce qu'il suppose (cartes.json, boutique.niveauxPrix) ; il change les prix
  // aussitôt, les étoiles gagnées restent, en mode Arrivages comme en mode Libre
  prixRow(row) {
    const B = this.cartes.boutique, L = B?.niveauxPrix ?? [], ok = h("span", { class: "pa-ok" });
    if (!L.length) return null;
    const grp = h("div", { class: "pa-prix", role: "group", "aria-label": "prix de la boutique" }), paint = (v) => { for (const b of grp.children) b.setAttribute("aria-pressed", String(b.dataset.v === v)); };
    for (const n of L) grp.append(h("button", { class: "pa-prix-choix", "data-v": n.id, onclick: async () => { await (this.app.rewards?.setPrix ? this.app.rewards.setPrix(n.id) : this.store.setSetting("boutiquePrix", n.id)); this.d.prix = n.id; paint(n.id); ok.textContent = "Enregistré\u00a0: les nouveaux prix comptent tout de suite."; } },
      h("b", {}, n.nom), h("span", { class: "pa-prix-chiffres" }, `${n.prix.commune}\u00a0★ une commune, ${n.prix.rare}\u00a0★ une rare\u00a0; faire briller\u00a0: ${n.briller.commune} et ${n.briller.rare}\u00a0★`), h("span", { class: "pa-prix-suppose" }, n.suppose)));
    this.store.setting("boutiquePrix", null).then((v) => paint(niveauPrix(B, v)?.id));
    return row("Prix de la boutique", "Plus l'enfant fait de séances dans la semaine, plus elle gagne d'étoiles\u00a0; les créatures, elles, arrivent toujours 2 par semaine. Choisissez les prix qui vont avec son nombre de séances\u00a0: chaque semaine, elle pourra acheter les nouvelles venues, sans tout acheter dès le lundi. Si elle a du mal, prenez plutôt le choix du dessous. Vous pouvez changer à tout moment\u00a0: ses étoiles restent, rien n'est perdu (cela vaut aussi en rythme libre).", grp, ok);
  }
  // (lot « Double toucher qui valide, étoiles après la séance du jour », décisions du parent du 30 novembre 2026, fiche 26) les
  // étoiles de l'entraînement libre après la séance du jour : « aucune » (la règle d'avant) ou « dégressif » (par défaut) ; les
  // taux sont dans le contenu (cartes.json, libre), le parent choisit entre les deux, sans saisir de pourcentage
  libreRow(row) {
    const L = this.cartes.libre; if (!L?.taux?.length) return null;
    const pct = (t) => `${Math.round(t * 100)} %`, deg = L.taux.map(pct).join(" · "), ok = h("span", { class: "pa-ok" });
    const seg = h("div", { class: "pa-seg", role: "group", "aria-label": "étoiles après la séance du jour" }), paint = (v) => { for (const b of seg.children) b.setAttribute("aria-pressed", String(b.dataset.v === v)); };
    for (const [v, t] of [["aucune", "aucune"], ["degressif", `dégressif ${deg}`]]) seg.append(h("button", { "data-v": v, onclick: async () => { await this.store.setSetting("etoilesLibre", v); paint(v); ok.textContent = "Enregistré : compte dès le prochain entraînement libre."; } }, t));
    this.store.setting("etoilesLibre", null).then((v) => paint(reglageLibre(L, v)));
    return row("Étoiles après la séance du jour", `Une fois la séance du jour faite, «\u00a0Encore\u00a0!\u00a0» peut rapporter des étoiles. Aucune\u00a0: il n'en rapporte pas (comme avant). Dégressif (par défaut)\u00a0: de moins en moins à chaque «\u00a0Encore\u00a0!\u00a0» du jour (de «\u00a0Encore\u00a0!\u00a0» au retour à l'accueil)\u00a0; pour 10 bonnes réponses au niveau conseillé, ${Math.round(L.taux[0] * 10)} étoiles la première fois, ${L.taux[1] !== undefined ? `${Math.round(L.taux[1] * 10)} la deuxième, ` : ""}puis ${Math.round(L.taux.at(-1) * 10)} (au lieu de 10 en séance)\u00a0; une partie de plus de ${L.palierMinutes ?? 10} minutes compte comme un «\u00a0Encore\u00a0!\u00a0» de plus. Jamais de coquillage ni de carte. Les créatures arrivent toujours au même rythme\u00a0: les étoiles en plus servent à les faire briller\u00a0; si son stock devient très grand, choisissez des prix plus hauts (réglage ci-dessus).`, seg, ok);
  }
  // lot 3 (docs/SPEC-LOT3.md, section 4) : l'échauffement, oui ou non
  // lot « Problèmes » : l'étape « Problème du jour » (activée par défaut)
  problemeRow(row) {
    const seg = h("div", { class: "pa-seg", role: "group", "aria-label": "problème du jour" }), paint = (v) => { for (const b of seg.children) b.setAttribute("aria-pressed", String((b.dataset.v === "oui") === v)); };
    for (const [v, t] of [["oui", "activé"], ["non", "désactivé"]]) seg.append(h("button", { "data-v": v, onclick: async () => { await this.store.setSetting("problemeDuJour", v === "oui"); paint(v === "oui"); } }, t));
    this.store.setting("problemeDuJour").then((v) => paint(v !== false));
    return row("Problème du jour", "Activé : un ou deux problèmes à la fin de chaque séance, sans l'allonger (le temps est pris sur l'exercice du jour).", seg);
  }
  echauffementRow(row) {
    const seg = h("div", { class: "pa-seg", role: "group", "aria-label": "échauffement" }), paint = (v) => { for (const b of seg.children) b.setAttribute("aria-pressed", String((b.dataset.v === "oui") === v)); };
    for (const [v, t] of [["oui", "oui"], ["non", "non"]]) seg.append(h("button", { "data-v": v, onclick: async () => { await this.store.setSetting("echauffement", v === "oui"); paint(v === "oui"); } }, t));
    this.store.setting("echauffement").then((v) => paint(v !== false));
    return row("Échauffement", "Quelques additions au début de chaque séance ; l'enfant peut aussi le passer (bouton « passer » en haut à droite). C'est là que reviennent les additions à revoir (la révision espacée) : sans échauffement, elles ne reviennent que dans les exercices d'additions.", seg);
  }
  // le module imposé pour la prochaine séance (lot 2, étape 6) : valable une séance, ensuite l'alternance reprend
  moduleRow(row) {
    const seg = h("div", { class: "pa-seg", role: "group", "aria-label": "module de la prochaine séance" }), ok = h("span", { class: "pa-ok" });
    const paint = (v) => { for (const b of seg.children) b.setAttribute("aria-pressed", String(b.dataset.v === String(v ?? "auto"))); };
    for (const [v, t] of [["auto", "au choix de l'application"], ["1", "ligne graduée"], ["2", "additions"], ["3", "calcul rapide"], ["5", "la multiplication"], ["4", "les voiliers"], ["6", "l'étal du pêcheur"], ["7", "les problèmes"]]) seg.append(h("button", { "data-v": v, onclick: async () => { await this.store.setSetting("moduleImpose", v === "auto" ? null : { module: Number(v), t: Date.now() }); paint(v === "auto" ? null : v); ok.textContent = "Enregistré."; } }, t));
    this.store.setting("moduleImpose").then((m) => paint(m?.module ?? null));
    return row("Notion du jour de la prochaine séance", "D'habitude, la ligne graduée, les additions et le calcul rapide tournent d'une séance à l'autre (le moins avancé d'abord, jamais deux fois de suite le même), et la multiplication avec eux à partir de janvier. Les voiliers et l'étal du pêcheur ne tournent pas : l'enfant y vient par « choisir ». Vous pouvez imposer l'un des six exercices, voiliers, multiplication et étal compris, pour la prochaine séance seulement (celle que l'enfant lance avec « jouer » : si elle choisit elle-même son exercice, votre choix attend la séance suivante).", seg, ok);
  }
  // le son (lot 2) : musique oui/non et son volume, bruitages oui/non ; un seul réglage « son » dans la base
  sonRow(row) {
    let cur = { musique: true, volume: "moyen", bruitages: true };
    const ok = h("span", { class: "pa-ok" }), segs = [];
    const seg = (label, key, opts) => { const g = h("div", { class: "pa-seg", role: "group", "aria-label": label }); for (const [v, t] of opts) g.append(h("button", { "data-v": String(v), onclick: async () => { cur = { ...cur, [key]: v }; await this.store.setSetting("son", cur); paint(); ok.textContent = "Enregistré."; } }, t)); segs.push([g, key]); return g; };
    const mus = seg("musique", "musique", [[true, "oui"], [false, "non"]]), vol = seg("volume de la musique", "volume", [["doux", "douce"], ["moyen", "moyenne"], ["fort", "plus forte"]]), sfx = seg("bruitages", "bruitages", [[true, "oui"], [false, "non"]]);
    const paint = () => { for (const [g, key] of segs) for (const b of g.children) b.setAttribute("aria-pressed", String(b.dataset.v === String(cur[key]))); vol.style.opacity = cur.musique ? "1" : "0.45"; };
    this.store.setting("son").then((v) => { if (v) cur = { ...cur, ...v }; paint(); });
    const line = (t, g, ...more) => h("div", { class: "pa-row" }, h("span", { class: "pa-muted", style: "min-width: 9em" }, t), g, ...more);
    return row("Son", "Une musique douce : la même à l'accueil, dans le récif, la boutique et l'album ; pendant la séance, l'une des trois, tirée au hasard ; toujours plus basse que la voix, et de petits bruitages (bonne réponse, étoiles, coquillage…). Ils s'arrêtent dans cet espace.",
      h("div", { style: "display: grid; gap: 10px" }, line("Musique :", mus), line("Volume :", vol), line("Bruitages :", sfx, ok)));
  }
  // le point de départ : le niveau de la ligne graduée, les familles de faits déjà connues
  departRow(row) {
    const box = h("div", { class: "pa-depart" }), msg = h("span", { class: "pa-ok" });
    const levels = h("div", { class: "pa-seg pa-levels-seg", role: "group", "aria-label": "niveau de la ligne graduée" });
    const paint = (n) => { for (const b of levels.children) b.setAttribute("aria-pressed", String(Number(b.dataset.v) === n)); };
    for (let n = 1; n <= this.depart.niveauxMax; n++) levels.append(h("button", { "data-v": n, onclick: async () => { const st = await setLineLevel(this.store, n); paint(st.niveau); msg.textContent = `Ligne graduée : niveau ${n} à la prochaine séance.`; } }, String(n)));
    this.store.get("niveaux", 1).then((st) => paint(st?.niveau ?? 1));
    const fams = h("div", { class: "pa-row" });
    const famBtns = async () => {
      const faits = await this.store.all("faits");
      fams.replaceChildren(...this.depart.familles.map((id) => { const f = this.module2.familles.find((x) => x.id === id), known = familyKnown(this.module2, faits, id);
        return h("button", { class: "pa-btn", disabled: known, onclick: async () => { const n = (await markFamilyKnown(this.store, this.module2, id)).length; msg.textContent = `Famille « ${f.nom} » marquée connue : ${n} fait(s) en boîte 3.`; famBtns(); } }, known ? `« ${f.nom} » : déjà connue` : `Marquer « ${f.nom} » comme connue`); }));
    };
    famBtns();
    // lot 3 : le niveau du calcul rapide
    const calc = h("div", { class: "pa-seg pa-levels-seg", role: "group", "aria-label": "niveau du calcul rapide" }), paintC = (n) => { for (const b of calc.children) b.setAttribute("aria-pressed", String(Number(b.dataset.v) === n)); };
    for (let n = 1; n <= (this.depart.calculMax ?? 9); n++) calc.append(h("button", { "data-v": n, onclick: async () => { await setCalcLevel(this.store, n); paintC(n); msg.textContent = `Calcul rapide : niveau ${n} à la prochaine séance (les niveaux d'avant sont comptés acquis).`; } }, String(n)));
    this.store.get("niveaux", 3).then((st) => paintC(st?.depart ?? null));
    // lot « Les voiliers » : le niveau des voiliers
    const voil = h("div", { class: "pa-seg pa-levels-seg", role: "group", "aria-label": "niveau des voiliers" }), paintV = (n) => { for (const b of voil.children) b.setAttribute("aria-pressed", String(Number(b.dataset.v) === n)); };
    for (let n = 1; n <= (this.depart.voiliersMax ?? 9); n++) voil.append(h("button", { "data-v": n, onclick: async () => { const st = await setVoiliersLevel(this.store, n); paintV(st.niveau); msg.textContent = `Voiliers : niveau ${n} à la prochaine partie.`; } }, String(n)));
    this.store.get("niveaux", 4).then((st) => paintV(st?.niveau ?? 1));
    // lot « Multiplication » : le niveau de la multiplication
    const mul = h("div", { class: "pa-seg pa-levels-seg", role: "group", "aria-label": "niveau de la multiplication" }), paintM = (n) => { for (const b of mul.children) b.setAttribute("aria-pressed", String(Number(b.dataset.v) === n)); };
    for (let n = 1; n <= (this.depart.multiplicationMax ?? 9); n++) mul.append(h("button", { "data-v": n, onclick: async () => { await setMultLevel(this.store, n); paintM(n); msg.textContent = `Multiplication : niveau ${n} à la prochaine séance (les niveaux d'avant sont comptés acquis).`; } }, String(n)));
    this.store.get("niveaux", 5).then((st) => paintM(st?.depart ?? null));
    // lot « L'étal du pêcheur » : le niveau de l'étal
    const etal = h("div", { class: "pa-seg pa-levels-seg", role: "group", "aria-label": "niveau de l'étal" }), paintE = (n) => { for (const b of etal.children) b.setAttribute("aria-pressed", String(Number(b.dataset.v) === n)); };
    for (let n = 1; n <= (this.depart.etalMax ?? 10); n++) etal.append(h("button", { "data-v": n, onclick: async () => { const st = await setEtalLevel(this.store, n); paintE(st.niveau); msg.textContent = `Étal du pêcheur : niveau ${n} à la prochaine partie.`; } }, String(n)));
    this.store.get("niveaux", 6).then((st) => paintE(st?.niveau ?? 1));
    // lot « Problèmes » : le niveau de départ des problèmes (2 par défaut)
    const pb = h("div", { class: "pa-seg pa-levels-seg", role: "group", "aria-label": "niveau des problèmes" }), paintP = (n) => { for (const b of pb.children) b.setAttribute("aria-pressed", String(Number(b.dataset.v) === n)); };
    for (let n = 1; n <= 9; n++) pb.append(h("button", { "data-v": n, onclick: async () => { const st = await setProblemesLevel(this.store, n); paintP(st.niveau); msg.textContent = `Problèmes : niveau ${n} à la prochaine séance.`; } }, String(n)));
    Promise.all([this.store.get("niveaux", 7), this.store.setting("departProblemes")]).then(([st, d]) => paintP(st?.niveau ?? d ?? 2));
    box.append(h("div", { class: "pa-row" }, h("span", { class: "pa-muted" }, "Niveau de la ligne graduée :"), levels), h("div", { class: "pa-row" }, h("span", { class: "pa-muted" }, "Niveau du calcul rapide :"), calc), h("div", { class: "pa-row" }, h("span", { class: "pa-muted" }, "Niveau des voiliers :"), voil), h("div", { class: "pa-row" }, h("span", { class: "pa-muted" }, "Niveau de la multiplication :"), mul), fams, msg, h("div", { class: "pa-row" }, h("span", { class: "pa-muted" }, "Niveau de l'étal du pêcheur :"), etal), h("div", { class: "pa-row" }, h("span", { class: "pa-muted" }, "Niveau des problèmes :"), pb));
    return row("Point de départ", "Si l'enfant sait déjà faire : choisissez le niveau de la ligne graduée, du calcul rapide, des voiliers, de la multiplication, de l'étal du pêcheur ou des problèmes (le 2 par défaut) où elle commencera, ou marquez une famille de faits d'addition comme connue (ses faits seront revus moins souvent). C'est noté dans l'historique comme votre choix, et cela ne rapporte rien à l'enfant.", box);
  }
  async marked() { const t = Date.now(); await this.store.setSetting("dernierExport", t); this.d.dernierExport = t; }
  settingsBox() {
    const box = h("div", { class: "pa-card-box" }, h("h2", {}, "Réglages"));
    const row = (title, help, ...ctl) => h("div", { class: "pa-setting" }, h("div", {}, h("b", {}, title), help && h("span", {}, help)), h("div", { class: "pa-row" }, ...ctl));
    // (lot « Mascotte » : le réglage « nom de la pieuvre » a disparu avec elle ; la mascotte n'a pas de nom. Le nom déjà
    // choisi reste dans la base, réglage « mascotte », sans être montré)
    // la durée maximale d'une séance
    const seg = h("div", { class: "pa-seg", role: "group", "aria-label": "durée maximale d'une séance" });
    const paint = (v) => { for (const b of seg.children) b.setAttribute("aria-pressed", String(Number(b.dataset.v) === v)); };
    for (const m of this.c.dureesSeance) seg.append(h("button", { "data-v": m, onclick: async () => { await this.store.setSetting("dureeSeanceMin", m); paint(m); } }, `${m} min`));
    this.store.setting("dureeSeanceMin", this.seance.dureeMaxMin).then(paint);
    box.append(row("Durée maximale d'une séance", "Au bout de ce temps, l'application dit « à demain » (la dernière minute est gardée pour la récompense).", seg));
    // lot 2 : le sélecteur de difficulté (crans proposés à l'enfant), le défi record, le point de départ
    box.append(...[this.moduleRow(row), this.sonRow(row), this.cransRow(row), this.echauffementRow(row), this.defiRow(row), this.problemeRow(row), this.rythmeRow(row), this.prixRow(row), this.libreRow(row), this.departRow(row)].filter(Boolean));
    // le code
    box.append(row("Code parent", "Le code à 4 chiffres qui ouvre cet espace.", h("button", { class: "pa-btn", onclick: () => { this.root.replaceChildren(h("div", { class: "pa-veil" })); this.app.stage.paused = false; this.gate("choisir"); } }, "Changer le code")));
    // le stockage persistant
    const pst = h("span");
    const check = async () => { const p = await navigator.storage?.persisted?.(); pst.replaceChildren(p ? h("span", { class: "pa-ok" }, "Oui : Android ne les effacera pas de lui-même.") : h("span", { class: "pa-full" }, "Non accordé pour l'instant (Chrome l'accorde en général quand l'application est installée sur l'écran d'accueil). ")); if (!p) pst.append(h("button", { class: "pa-btn", onclick: async () => { await persist(); check(); } }, "Demander à nouveau")); };
    check();
    box.append(row("Données protégées", "Stockage persistant de la base locale.", pst));
    // tout effacer
    const conf = h("div");
    box.append(row("Tout effacer", "Remet l'application à zéro : séances, réponses, niveaux, étoiles, cartes et code.",
      h("button", { class: "pa-btn danger", onclick: () => conf.replaceChildren(h("div", { class: "pa-confirm" }, h("p", {}, h("b", {}, "Tout effacer ? "), "Rien ne pourra être récupéré sans sauvegarde. Pensez d'abord à la sauvegarde complète."),
        h("div", { class: "pa-row" }, h("button", { class: "pa-btn danger primary", onclick: async () => { await this.store.wipe(); await viderJournal(); this.changed = true; this.close(); } }, "Oui, tout effacer"), h("button", { class: "pa-btn", onclick: () => conf.replaceChildren() }, "Annuler")))) }, "Tout effacer…"), conf));
    return box;
  }
}

// un chiffre clé
function stat(v, label) { return h("div", { class: "pa-stat" }, h("b", {}, v), h("span", {}, label)); }

// une courbe simple (SVG) : une série, un axe, les semaines en abscisse ; le dernier point porte sa
// valeur ; toucher un point raconte la semaine (tell)
function chart(W, get, { max = null, fmt, ticks = null, tell }) {
  const w = 520, hgt = 190, L = 58, R = 44, T = 18, B = 30, vals = W.map(get);
  const top = max ?? Math.max(1, Math.ceil(Math.max(...vals.filter((v) => v !== null), 0)));
  const tk = ticks ?? [0, top / 2, top], X = (i) => (W.length === 1 ? (L + w - R) / 2 : L + (i * (w - L - R)) / (W.length - 1)), Y = (v) => T + (1 - v / top) * (hgt - T - B);
  const svg = s("svg", { class: "pa-chart", viewBox: `0 0 ${w} ${hgt}`, role: "img", "aria-label": W.map((x, i) => `${D.fmtShortDay(x.semaine)} : ${vals[i] === null ? "—" : fmt(vals[i])}`).join(", ") });
  for (const t of tk) svg.append(s("line", { class: "grid", x1: L, x2: w - R + 10, y1: Y(t), y2: Y(t) }), s("text", { class: "axis", x: L - 8, y: Y(t) + 4, "text-anchor": "end" }, fmt(t)));
  const step = Math.max(1, Math.ceil(W.length / 8));
  W.forEach((x, i) => { if (i % step === 0 || i === W.length - 1) svg.append(s("text", { class: "axis", x: X(i), y: hgt - 8, "text-anchor": "middle" }, D.fmtShortDay(x.semaine))); });
  // la ligne s'interrompt sur une semaine sans réponse
  let d = "", pen = false;
  vals.forEach((v, i) => { if (v === null) { pen = false; return; } d += `${pen ? "L" : "M"}${X(i).toFixed(1)},${Y(v).toFixed(1)}`; pen = true; });
  svg.append(s("path", { class: "line", d }));
  const dots = [];
  vals.forEach((v, i) => { if (v === null) return; const c = s("circle", { class: "dot", cx: X(i), cy: Y(v), r: 5 }); dots.push(c); svg.append(c); });
  const lastI = vals.findLastIndex((v) => v !== null);
  if (lastI >= 0) svg.append(s("text", { class: "lab", x: Math.min(X(lastI) + 8, w - 4), y: Y(vals[lastI]) - 10, "text-anchor": X(lastI) + 8 > w - R ? "end" : "start" }, fmt(vals[lastI])));
  vals.forEach((v, i) => { svg.append(s("rect", { class: "hit", x: X(i) - 22, y: 0, width: 44, height: hgt, onpointerdown: () => { dots.forEach((c) => c.classList.toggle("sel", Number(c.getAttribute("cx")) === X(i))); tell(W[i]); } })); });
  return svg;
}
