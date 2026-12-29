{
/* ---------- Définitions ---------- */
const MOIS = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'];
const ESP = {
  eglise: { n: 'Église de Yamoussoukro', u: 'assemblée', U: 'Assemblée', tout: 'Toute l’église', c: '#1a43b8', i: '<svg viewBox="0 0 48 48"><path d="M24 4v12M19 9h10M24 16 10 27v15h28V27zM4 42h40M20 42V32h8v10"/></svg>' },
  belier: { n: 'CR trimestriel Bélier', u: 'localité', U: 'Localité', tout: 'Tout le Bélier', c: '#0b6e55', i: '<svg viewBox="0 0 48 48"><path d="M24 44S10 30 10 19a14 14 0 0 1 28 0c0 11-14 25-14 25z"/><circle cx="24" cy="19" r="5"/></svg>' }
};
/* CR Bélier : quatre groupes d'entités qui rendent compte */
const GRP = {
  zones: { n: 'Zones spirituelles', u: 'zone', U: 'Zone', c: '#5a2ea6', i: '<svg viewBox="0 0 48 48"><path d="M6 22 24 8l18 14M11 19v21h26V19M20 40V28h8v12"/></svg>' },
  ecoles: { n: 'Écoles', s: 'Institutions scolaires', u: 'école', U: 'École', c: '#1a43b8', i: '<svg viewBox="0 0 48 48"><path d="M24 12C18 8 11 8 5 10v28c6-2 13-2 19 2 6-4 13-4 19-2V10c-6-2-13-2-19 2v28"/></svg>' },
  axes: { n: 'Axes', u: 'axe', U: 'Axe', c: '#a04a00', i: '<svg viewBox="0 0 48 48"><path d="M16 6 6 42M32 6l10 36M24 8v7M24 21v7M24 34v7"/></svg>' },
  deps: { n: 'Départements', u: 'département', U: 'Département', c: '#0b6e55', i: ESP.belier.i }
};
/* Sous-parties de l'Église de Yamoussoukro, dans l'ordre de la note manuscrite. « eff » se saisit par mois et par assemblée ; les autres, réunion par réunion.
   jours : la réunion peut durer plusieurs jours ; ens : pas de volume de prière. f : textes demandés, n : nombres demandés, compte : unité du bilan (jours distincts, ou suites de jours). Pour changer une sous-partie, c'est ici. */
const PART = {
  effectifs: { t: 'Effectifs mensuels', c: '#1a43b8', eff: 1, i: '<svg viewBox="0 0 48 48"><circle cx="18" cy="15" r="7"/><path d="M5 41c0-9 5-15 13-15s13 6 13 15M31 9a7 7 0 0 1 0 12M35 27c5 2 8 7 8 14"/></svg>' },
  veillees: { f: ['dirige', 'theme'], n: ['adu', 'agn'], t: 'Veillées', c: '#5a2ea6', un: 'veillée', pl: 'veillées', le: 'la veillée', noter: 'Noter une veillée', i: '<svg viewBox="0 0 48 48"><path d="M18 24h12v18H18zM12 42h24M24 24v-4M24 20c-5-3-5-8 0-15 5 7 5 12 0 15z"/></svg>' },
  enseignements: { f: ['theme', 'orateur', 'coord'], n: ['adu', 'agn', 'inv', 'eng'], t: 'Enseignements', c: '#0a5c63', ens: 1, un: 'enseignement', pl: 'enseignements', le: 'l’enseignement', noter: 'Noter un enseignement', i: '<svg viewBox="0 0 48 48"><path d="M24 12C18 8 11 8 5 10v28c6-2 13-2 19 2 6-4 13-4 19-2V10c-6-2-13-2-19 2v28"/></svg>' },
  sieges: { f: ['theme', 'dirige', 'jour', 'heure'], n: ['adu', 'agn'], compte: 'suites', t: 'Sièges de prière', c: '#96265b', jours: 1, un: 'siège de prière', pl: 'sièges de prière', le: 'le siège de prière', noter: 'Noter un siège de prière', i: '<svg viewBox="0 0 48 48"><path d="M10 43V6h28v37M6 43h36M31 24v4M24 13v9M20 16h8"/></svg>' },
  croisades: { f: ['nom', 'theme', 'orateur', 'jour'], n: ['adu', 'agn', 'inv', 'nt'], compte: 'jours', t: 'Croisade de prière', c: '#a04a00', jours: 1, un: 'jour de croisade', pl: 'jours de croisade', le: 'le jour de croisade', noter: 'Noter un jour de croisade', i: '<svg viewBox="0 0 48 48"><path d="M12 44V5M12 7h26l-6 8 6 8H12M21 11v8M17 15h8"/></svg>' },
  reveil: { f: ['dirige', 'theme'], n: ['adu', 'agn'], t: 'Prière de Réveil', c: '#1c7a3e', un: 'prière de réveil', pl: 'prières de réveil', le: 'la prière de réveil', noter: 'Noter une prière de réveil', i: '<svg viewBox="0 0 48 48"><path d="M4 38h40M12 38a12 12 0 0 1 24 0M24 8v10M7 19l6 5M41 19l-6 5"/></svg>' },
  evangelisations: { t: 'Évangélisation au CCK', c: '#b3261e', ens: 1, f: ['theme', 'dirige', 'coord', 'temo'], n: ['adu', 'agn', 'inv', 'eng', 'gue'], un: 'évangélisation au CCK', pl: 'évangélisations au CCK', le: 'l’évangélisation au CCK', noter: 'Noter une évangélisation au CCK', i: '<svg viewBox="0 0 48 48"><path d="M8 20v8h7l17 9V11L15 20zM15 28l3 12h5l-2-9M38 18c3 3 3 9 0 12"/></svg>' },
  cultes: { t: 'Cultes d’ensemble', c: '#1a43b8', ens: 1, f: ['theme', 'dirige', 'coord', 'temo'], n: ['adu', 'agn', 'inv', 'eng', 'gue'], un: 'culte d’ensemble', pl: 'cultes d’ensemble', le: 'le culte d’ensemble', noter: 'Noter un culte d’ensemble', i: ESP.eglise.i },
  dirigeants: { t: 'Réunions des dirigeants', c: '#4a5568', ens: 1, f: ['theme', 'dirige'], n: ['hom', 'fem', 'agn'], un: 'réunion des dirigeants', pl: 'réunions des dirigeants', le: 'la réunion des dirigeants', noter: 'Noter une réunion des dirigeants', i: '<svg viewBox="0 0 48 48"><circle cx="24" cy="12" r="5"/><circle cx="9" cy="19" r="4"/><circle cx="39" cy="19" r="4"/><path d="M14 40c0-9 3-17 10-17s10 8 10 17M3 38c0-6 2-11 6-11M45 38c0-6-2-11-6-11"/></svg>' },
  autres: { t: 'Autres rencontres', c: '#7a5200', ens: 1, f: ['nom', 'theme', 'dirige', 'orateur'], n: ['adu', 'agn', 'inv', 'eng'], un: 'rencontre', pl: 'rencontres', le: 'la rencontre', noter: 'Noter une rencontre', i: '<svg viewBox="0 0 48 48"><path d="M7 11h34v30H7zM7 19h34M16 6v9M32 6v9M17 30h14M24 24v12"/></svg>' }
};
/* Champs d'une réunion. Les nombres de SOMME s'additionnent pour donner les présents. */
const CHT = { nom: 'Nom de la rencontre', theme: 'Thème abordé', dirige: 'Dirigée par', orateur: 'Orateur', coord: 'Coordination', temo: 'Témoignages de', jour: 'Jour n°', heure: 'Heure du comptage' };
const CHN = { hom: 'Hommes', fem: 'Femmes', adu: 'Adultes', agn: 'Agneaux', inv: 'Invités', eng: 'Engagés', nt: 'Témoignages', gue: 'Guérisons témoignées' }, SOMME = ['hom', 'fem', 'adu', 'agn', 'inv'];
const nomC = (k, p) => k === 'nom' && p === 'croisades' ? 'Nom de la croisade' : k === 'dirige' && p === 'sieges' ? 'Dirigé par' : CHT[k] || CHN[k];
const champN = (p, a) => Object.keys(CHN).filter(k => PART[p].n.includes(k) || (a[k] != null && a[k] !== ''));
const totS = a => { const l = SOMME.map(k => a[k]).filter(x => x != null && x !== '').map(x => typeof x === 'number' ? x : lire(x)); return l.length && !l.includes(undefined) ? sum(l) : null; };
/* le total annoncé peut laisser les invités à part : ce n'est pas une erreur */
const faux = a => { const t = totS(a); return t != null && a.presents != null && a.presents !== t && a.presents !== t - (a.inv || 0); };
const EFF = ['effAvant', 'effFin', 'vari', 'nouv'], LONG = { effAvant: 'Effectif au début', effFin: 'Effectif à la fin', vari: 'Variation', nouv: 'Nouveaux frères' };

/* ---------- Petits outils ---------- */
const $ = id => document.getElementById(id);
const E = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const p2 = n => String(n).padStart(2, '0');
const addM = (m, n) => { const d = new Date(+m.slice(0, 4), +m.slice(5) - 1 + n, 1); return `${d.getFullYear()}-${p2(d.getMonth() + 1)}`; };
const lm = m => MOIS[+m.slice(5) - 1] + ' ' + m.slice(0, 4);
const obj = o => o && typeof o === 'object' && !Array.isArray(o);
const merge = (a, b) => { const r = { ...(a || {}) }; for (const k in b) r[k] = obj(b[k]) ? merge(obj(r[k]) ? r[k] : {}, b[k]) : b[k]; return r; };
const norm = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const slP = s => norm(s).replace(/ /g, '-'), slug = s => norm(s).replace(/ /g, '-').slice(0, 40) || 'cr';
const sum = a => { const b = a.filter(v => v != null); return b.length ? b.reduce((x, y) => x + y, 0) : null; };
const mean = a => { const b = a.filter(v => v != null); return b.length ? sum(b) / b.length : null; };
const r1 = v => v == null ? null : Math.round(v * 10) / 10;
const aff = v => v == null ? '–' : v.toLocaleString('fr-FR');
const val = (k, v) => k === 'vari' && v > 0 ? '+' + aff(v) : aff(v);
const pl = (n, t) => `${aff(n)} ${t}${n > 1 ? 's' : ''}`;
/* undefined = saisie invalide, null = case vide */
const lire = t => { const s = t.replace(/[\s\u00a0\u202f]/g, ''); if (!s) return null; return /^\d{1,12}$/.test(s) ? Number(s) : undefined; };
let tT, tF; const toast = (s, f) => { const b = $('toast'); b.textContent = s; tF = f; if (f) b.insertAdjacentHTML('beforeend', ' <button type="button" class="btn" data-a="annuler" style="margin-left:10px;color:var(--ink)">Annuler</button>'); clearTimeout(tT); tT = setTimeout(() => b.textContent = '', f ? 9000 : 4500); };
const btn = (a, t, d = '', c = '') => `<button type="button" class="btn ${c}" data-a="${a}" ${d}>${t}</button>`;

/* ---------- État ---------- */
const now = new Date(), NOWM = `${now.getFullYear()}-${p2(now.getMonth() + 1)}`;
const jour = () => { const d = new Date(); return `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`; };
let S = { m: NOWM, per: 'mois', et: 1, modal: null, conf: [] };
let page = 'accueil', part = '', sub = '', db = null, dl = null, dead = false, failed = false, stale = false, down = false, msg = 'Chargement des comptes rendus…', an = null, an0 = null, stop = [], rejoue = false;
const D = { unites: {}, rapports: {}, seances: {}, trims: {} }, RAW = { unites: {}, rapports: {}, seances: {}, trims: {} }, vu = {}, frais = {}, pend = {}, busy = {}, timer = {};
const ecrit = () => window.CR_EXT ? !!CR_EXT.ecrit() : true, LECT = 'Vous n’avez que le droit de lecture.';
const isReady = () => db && !dead && Object.keys(D).every(k => vu[k]);

/* ---------- Enregistrement : au fil de la saisie, avec un journal sur l'appareil tant que rien n'est confirmé ---------- */
const cleJ = b => b + (window.CR_EXT?.uid?.() ? ':' + CR_EXT.uid() : ''), JR = 'cr-eglise-journal'; /* sur un appareil partagé, chacun garde ses saisies */
const lireJ = () => { try { return JSON.parse(localStorage.getItem(cleJ(JR)) || '{}') || {}; } catch { return {}; } };
const noter = path => { const o = lireJ(), p = merge(busy[path], pend[path] || {}); if (Object.keys(p).length) o[path] = { p, t: Date.now() }; else delete o[path]; try { localStorage.setItem(cleJ(JR), JSON.stringify(o)); } catch { /* stockage fermé */ } };
function put(col, id, patch) {
  if (!ecrit()) return toast(LECT);
  if (!isReady()) return toast('Données non chargées : rien n’a été enregistré. Réessayez dans un instant.');
  const path = col + '/' + id; pend[path] = merge(pend[path], patch); D[col][id] = merge(D[col][id], patch); noter(path);
  clearTimeout(timer[path]); timer[path] = setTimeout(() => flush(path), 600); sync();
}
async function flush(path) {
  const [col, id] = path.split('/'); if (busy[path] || !pend[path] || !frais[col] || dead) return; /* rien ne part avant d'avoir vu l'état du serveur */
  const p = busy[path] = pend[path]; delete pend[path]; sync(); const full = { ...p, maj: new Date().toISOString() };
  try { const ref = db.doc(path); await (RAW[col][id] || (await ref.get()).exists ? ref.update(full) : ref.set(full)); RAW[col][id] = merge(RAW[col][id], full); delete busy[path]; failed = false; noter(path); if (pend[path]) flush(path); }
  catch (e) { delete busy[path]; pend[path] = merge(p, pend[path] || {}); failed = true; toast(e?.code === 'invalid_argument' ? 'Enregistrement refusé : vous n’avez peut-être que le droit de lecture.' : 'Enregistrement impossible pour l’instant. La saisie est gardée sur cet appareil.'); }
  sync();
}
const flushAll = () => { for (const p in pend) flush(p); };
function rejouer() {
  if (rejoue || !Object.keys(D).every(k => frais[k])) return; rejoue = true;
  for (const [path, x] of Object.entries(lireJ())) {
    const [c, i] = path.split('/'); if (pend[path] || busy[path] || !D[c]) continue;
    if (c !== 'unites' && c !== 'listes' && !vuAn(i.slice(0, 7))) { rejoue = false; continue; } /* année pas encore lue */
    const s = RAW[c][i]; if (s?.maj && Date.parse(s.maj) > x.t) { if (!S.conf.some(y => y.path === path)) S.conf.push({ path, ...x }); } else put(c, i, x.p);
  }
}
function sync() {
  const n = Object.keys(pend).length + Object.keys(busy).length;
  const [c, t] = dead ? ['off', 'Connexion perdue : rouvrez l’application'] : failed ? ['off', 'Non enregistré. Réessayer'] : !isReady() ? ['', 'Connexion…'] : n ? ['', 'Enregistrement…'] : window.CR_EXT?.etat?.() || ['ok', 'Saisies gardées'];
  $('sync').className = 'sync ' + c; $('sync').textContent = t; if ($('sv')) $('sv').textContent = t;
}

/* ---------- Calculs ---------- */
const unite = i => D.unites[i] || { nom: 'Sans nom', esp: 'eglise' };
/* Assemblées d'une zone, d'un département ou d'un axe : esp vaut « a_ » suivi de l'identifiant de l'entité.
   Leurs effectifs du mois tiennent dans une seule fiche par entité (rapports/{mois}_a_{entité}, champ a), pour rester sous la limite de lecture. */
const deEnt = e => String(e).startsWith('a_'), rap = (u, m) => { const e = unite(u).esp; return (deEnt(e) ? D.rapports[m + '_' + e]?.a?.[u] : D.rapports[m + '_' + u]) || {}; };
const infoE = e => ESP[e] || (x => x.grp === 'deps' || x.tmp ? { n: x.nom, u: 'localité', U: 'Localité' } : { n: x.nom, u: 'assemblée', U: 'Assemblée' })(unite(e.slice(2)));
const lienE = (e, k, s = '') => deEnt(e) ? 'u_' + e.slice(2) + (s ? s === 'bilan' ? '-moisbilan' : '-mois' : '') : `${e}-${k}${s && '-' + s}`;
/* adultes et agneaux doivent faire l'effectif */
const zAl = (e, m) => { const z = zMois(e, m), t = agg(liste(e, [m]), [m]).effFin; return z.adu != null && z.agn != null && t != null && z.adu + z.agn !== t ? `<b>À vérifier.</b> Adultes et agneaux font ${aff(z.adu + z.agn)}, mais le total saisi est ${aff(t)}.` : ''; };
const infoG = e => GRP[unite(e.slice(2)).grp] || GRP.zones;
const espC = () => page.startsWith('u_') ? 'a_' + page.slice(2) : page;
const aEff = (u, m) => Object.values(rap(u, m).x || {}).some(v => v != null);
/* une assemblée retirée reste dans les mois où elle a des chiffres */
const liste = (esp, ms = [S.m]) => Object.keys(D.unites).filter(i => unite(i).esp === esp && (!unite(i).supprime || ms.some(m => aEff(i, m)))).sort((a, b) => (unite(a).ordre ?? 999) - (unite(b).ordre ?? 999) || unite(a).nom.localeCompare(unite(b).nom, 'fr', { numeric: true }));
/* Dernier mois dont un effectif a vraiment été saisi. Au-delà, rien n'est reconduit : un chiffre de fin novembre ne devient jamais un chiffre de fin décembre. */
let derC; const derM = () => { if (derC === undefined) { queueMicrotask(() => { derC = undefined; }); let d = ''; for (const [i, x] of Object.entries(D.rapports)) { const m = i.slice(0, 7); for (const v of [x.x, ...Object.values(x.a || {}).map(y => y?.x)]) { if (v?.effFin != null && m > d) d = m; if (v?.effAvant != null && addM(m, -1) > d) d = addM(m, -1); } } derC = d > NOWM ? NOWM : d; } return derC; };
const connu = (u, m) => { for (let i = 0, x = m; i < 13; i++, x = addM(x, -1)) { const r = rap(u, x).x; if (r?.effFin != null) return { n: r.effFin, m: x, rec: i > 0 }; if (r?.effAvant != null) return { n: r.effAvant, m: addM(x, -1), rec: true }; } return null; };
const effEnd = (u, m) => m > derM() ? null : connu(u, m);
/* date de l'effectif d'une période : son dernier mois saisi */
const finP = ms => ms.findLast(m => m <= derM()), lmi = m => lm(m).toLowerCase(), finL = ms => 'fin ' + lmi(finP(ms) || ms.at(-1)), libE = (k, ms) => k === 'effFin' ? 'Effectif ' + finL(ms) : LONG[k];
/* mois pas encore saisi : on montre le dernier effectif connu, avec sa vraie date */
const derT = (ids, ms) => { const d = derM(); if (!d || ms[0] <= d) return ''; const n = agg(ids, [d]).effFin; return n == null ? '' : `${aff(n)}, fin ${lmi(d)}`; };
const derN = (ids, ms) => (t => t ? `<p class="note"><b>Dernier effectif connu :</b> ${t}. ${btn('aumois', 'Voir ' + lmi(derM()), `data-m="${derM()}"`)}</p>` : '')(derT(ids, ms));
/* mois saisi en partie : on dit quels chiffres sont plus anciens */
const recT = (ids, ms) => { const m = finP(ms); if (!m) return ''; const l = ids.map(u => connu(u, m)).map((c, i) => [ids[i], c]).filter(([, c]) => c && c.m < m); if (!l.length) return ''; const noms = [...new Set(l.map(([u]) => deEnt(unite(u).esp) && ids.some(i => unite(i).esp !== unite(u).esp) ? infoE(unite(u).esp).n : unite(u).nom))]; return `pas encore de chiffre de fin ${lmi(m)} pour ${lst(noms)}. Le dernier effectif connu y est compté (fin ${[...new Set(l.map(([, c]) => c.m))].sort().map(lmi).join(', fin ')}).`; };
/* total incomplet : on dit combien d'entités ont un chiffre, et lesquelles n'en ont pas */
const couvT = (ents, ms) => { const l = ents.filter(u => agg(assE(u, ms), ms).effFin == null); return !l.length || l.length === ents.length ? '' : `ce total porte sur ${ents.length - l.length} entité${ents.length - l.length > 1 ? 's' : ''} sur ${ents.length}. Sans chiffre : ${lst(l.map(u => unite(u).nom))}.`; };
/* entités comptées à la fin mais pas au début : leur variation n'est pas connue */
const debT = (ents, ms) => { const l = ents.filter(u => { const a = agg(assE(u, ms), ms); return a.effFin != null && a.effAvant == null; }); return l.length ? `l’effectif au début n’est pas connu pour ${lst(l.map(u => unite(u).nom))}. ${l.length > 1 ? 'Ces entités sont comptées' : 'Cette entité est comptée'} à la fin, mais pas dans la variation.` : ''; };
const recN = (ids, ms) => (t => t ? `<p class="note"><b>À compléter :</b> ${E(t)}</p>` : '')(recT(ids, ms));
function full(u, m) {
  const x = rap(u, m).x || {}, o = { nouv: x.nouv ?? null, effAvant: x.effAvant ?? effEnd(u, addM(m, -1))?.n ?? null, effFin: x.effFin ?? effEnd(u, m)?.n ?? null };
  o.vari = o.effAvant != null && o.effFin != null ? o.effFin - o.effAvant : null; return o;
}
/* Chiffres connus pour l'entité entière et non par assemblée : champ z de la fiche du mois */
const ZC = { adu: 'Adultes', agn: 'Agneaux', int: 'Intégrés' }, zMois = (e, m) => D.rapports[m + '_' + e]?.z || {};
const zoneZ = (e, ms) => { const l = ms.map(m => zMois(e, m)), der = k => l.findLast(x => x[k] != null)?.[k] ?? null; return { adu: der('adu'), agn: der('agn'), int: sum(l.map(x => x.int)) }; };
/* remarque gardée avec les effectifs d'un mois, par exemple « reconduits d'octobre » */
const notR = (ents, ms) => ents.flatMap(e => ms.map(m => D.rapports[m + '_' + e]?.note).filter(Boolean).map(t => ents.length > 1 ? `${infoE(e).n} : ${t}` : t)).join('\n'), notH = (ents, ms) => (t => t ? `<p class="note"><b>Remarque :</b> ${E(t).replace(/\n/g, '<br>')}</p>` : '')(notR(ents, ms));
const zVide = z => Object.keys(ZC).every(k => z[k] == null);
/* sous-zones, dans l'ordre des assemblées */
/* dirigeant d'une assemblée : nom et numéro, à appeler d'un toucher */
const telU = t => { const n = String(t).replace(/[^\d+]/g, ''); return n.length >= 8 ? `<a href="tel:${E(/^0\d{9}$/.test(n) ? '+225' + n : n)}">${E(t)}</a>` : E(t); };
const dirU = u => { const x = unite(u); return `<small class="dga">${x.dir ? `Dirigeant : <b>${E(x.dir)}</b>` : 'Dirigeant à renseigner'}${x.contact ? ` · ${telU(x.contact)}` : x.dir ? ' · contact à renseigner' : ''}${x.nba ? ` · ${pl(+x.nba, 'assemblée')}` : ''}${x.tres ? ` · Trésorier : <b>${E(x.tres)}</b>${x.tresC ? ` · ${telU(x.tresC)}` : ''}` : ''}</small>`; };
const parSZ = ids => { const o = new Map(); for (const u of ids) { const k = unite(u).sz || ''; o.set(k, [...(o.get(k) || []), u]); } return [...o]; };
/* début connu seulement en un chiffre pour l'entité : il sert quand la liste est complète et qu'aucune assemblée n'a le sien */
function debutZ(ids, per, ms) {
  const o = [], g = new Map(); ids.forEach((u, i) => { const e = unite(u).esp; if (deEnt(e)) g.set(e, [...(g.get(e) || []), i]); });
  for (const [e, l] of g) { const a = ms.map(m => zMois(e, m).effAvant).find(v => v != null) ?? null, f = sum(l.map(i => per[i].effFin)); if (a != null && l.every(i => per[i].effAvant == null) && l.length === liste(e, ms).length) o.push({ effAvant: a, effFin: null, vari: f == null ? null : f - a, nouv: null }); }
  return o;
}
function agg(ids, ms) {
  if (ms.length > 1) { const l = ms.filter(m => m <= derM()); if (l.length) ms = l; } /* un mois pas encore saisi ne donne pas d'effectif de début */
  const per = ids.map(u => { const f = ms.map(m => full(u, m)), a = f.find(x => x.effAvant != null)?.effAvant ?? null, z = f.findLast(x => x.effFin != null)?.effFin ?? null; return { effAvant: a, effFin: z, vari: a != null && z != null ? z - a : null, nouv: sum(f.map(x => x.nouv)) }; }); per.push(...debutZ(ids, per, ms));
  return Object.fromEntries(EFF.map(k => [k, sum(per.map(x => x[k]))]));
}
/* le comptage de 00h00 clôt la soirée */
const hS = a => { const h = parseInt(a.heure, 10); return isNaN(h) ? 0 : h || 24; };
const seances = (esp, k, ms) => Object.entries(D.seances).filter(([, a]) => a.esp === esp && a.part === k && !a.supprime && ms.includes(a.mois)).sort((a, b) => a[1].date < b[1].date ? 1 : a[1].date > b[1].date ? -1 : hS(b[1]) - hS(a[1]));
/* volume de prière : temps multiplié par le nombre de présents */
const volume = a => a.minutes != null && a.presents != null ? a.minutes * a.presents : null;
const joursS = l => { const o = new Set(); for (const [, a] of l) for (let d = jd(a.date), f = jd(a.fin && a.fin > a.date ? a.fin : a.date), i = 0; d <= f && i < 100; d.setDate(d.getDate() + 1), i++) o.add(`${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`); return [...o].sort(); };
/* un siège compté plusieurs fois, ou sur plusieurs jours de suite, reste un seul siège */
const cnt = l => { const c = l.length && PART[l[0][1].part]?.compte; if (!c) return l.length; const j = joursS(l); return c === 'jours' ? j.length : j.filter((x, i) => !i || Math.round((jd(x) - jd(j[i - 1])) / 864e5) > 1).length; };
const bil = l => ({ n: cnt(l), moy: r1(mean(l.map(([, a]) => a.presents))), pres: sum(l.map(([, a]) => a.presents)), min: sum(l.map(([, a]) => a.minutes)), vol: sum(l.map(([, a]) => volume(a))) });
const duree = v => v == null ? '–' : v < 60 ? `${v} min` : `${aff(Math.floor(v / 60))} h${v % 60 ? ' ' + p2(v % 60) : ''}`;
const jd = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d, 12); };
const fdate = (s, o = { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) => jd(s).toLocaleDateString('fr-FR', o), dc = s => s.split('-').reverse().join('/');
const quand = a => a.fin && a.fin !== a.date ? `Du ${fdate(a.date, { day: 'numeric', month: 'long' })} au ${fdate(a.fin, { day: 'numeric', month: 'long', year: 'numeric' })}` : fdate(a.date).replace(/^./, c => c.toUpperCase());
const nb = (n, p) => `${aff(n)} ${n > 1 ? p.pl : p.un}`;
/* période libre, « du … au … », sur plusieurs années au besoin : S.du et S.au sont des mois ; le CR Bélier prend leurs trimestres */
const libre = () => S.per === 'libre', suite = (a, b, pas) => { const o = []; for (let m = a; m <= b; m = addM(m, pas)) o.push(m); return o; };
const nomLi = (a, b, f) => a === b ? f(a) : duAu(f(a), f(b)).replace(/^./, c => c.toUpperCase()), estLi = n => /^(Du |De |D’)/.test(n), pourP = n => estLi(n) ? 'la période ' + n.toLowerCase() : n.toLowerCase();
function periode() {
  if (libre()) return [suite(S.du, S.au, 1), nomLi(S.du, S.au, lm)];
  const y = S.m.slice(0, 4), t = Math.ceil(+S.m.slice(5) / 3);
  return S.per === 'mois' ? [[S.m], lm(S.m)] : S.per === 'trim' ? [[0, 1, 2].map(i => `${y}-${p2(t * 3 - 2 + i)}`), `${['1er', '2e', '3e', '4e'][t - 1]} trimestre ${y}`] : [MOIS.map((_, i) => `${y}-${p2(i + 1)}`), `Année ${y}`];
}

/* ---------- Messages et documents ---------- */
const tetM = (esp, t, per) => [`*${t.toUpperCase()}*`, infoE(esp).n, per, ''];
function msgSeance(a) { const p = PART[a.part]; return [...tetM(a.esp, p.un, quand(a)), a.lieu && `Lieu : ${a.lieu}`, ...Object.keys(CHT).map(k => a[k] && `${nomC(k, a.part)} : ${a[k]}`), ...Object.keys(CHN).map(k => a[k] != null && `${CHN[k]} : ${aff(a[k])}`), a.presents != null && `Présents : *${aff(a.presents)}*`, a.minutes != null && `${p.ens ? 'Durée' : 'Temps de prière'} : *${duree(a.minutes)}*`, !p.ens && volume(a) != null && `Volume de prière : *${duree(volume(a))}*`, a.note && `\n${a.note}`].filter(x => x !== false && x != null && x !== undefined).join('\n').replace(/\n{3,}/g, '\n\n'); }
function msgBilan(esp, k) {
  const [ms, per] = periode(), p = PART[k];
  if (p.eff) { const ids = liste(esp, ms), a = agg(ids, ms); return [...tetM(esp, p.t, per), ...EFF.map(q => `${libE(q, ms)} : *${val(q, a[q])}*`), ...(t => t ? ['', 'À compléter : ' + t] : [])(recT(ids, ms)), ...(t => t ? ['', 'Remarque : ' + t] : [])(notR([esp], ms)), ...(ids.length > 1 ? ['', `*Par ${infoE(esp).u}*`, ...parSZ(ids).flatMap(([k, l]) => [...(k ? ['', `_${k} : ${aff(agg(l, ms).effFin)}_`] : []), ...l.map(u => { const z = agg([u], ms); return `• ${unite(u).nom} : ${aff(z.effFin)}${z.vari ? ` (${val('vari', z.vari)})` : ''}`; })])] : []), ...(z => zVide(z) ? [] : ['', ...Object.keys(ZC).filter(k => z[k] != null).map(k => `${ZC[k]} : *${aff(z[k])}*`)])(zoneZ(esp, ms))].join('\n'); }
  const l = seances(esp, k, ms), b = bil(l); return [...tetM(esp, p.t, per), `${p.pl[0].toUpperCase() + p.pl.slice(1)} : *${b.n}*`, ...chS(l, ms.length === 1, b).slice(1).map(([t, v]) => `${t} : *${v}*`), ...(l.length ? ['', '*Détail*', ...[...l].reverse().map(([, a]) => `• ${dc(a.date)}${a.fin && a.fin !== a.date ? ' au ' + dc(a.fin) : ''}${a.heure ? ' à ' + a.heure : ''}${a.nom ? ', ' + a.nom : ''}${a.theme ? ', ' + a.theme : ''} : ${a.presents == null ? 'présents non relevés' : aff(a.presents) + ' présents'}${a.minutes != null ? ', ' + duree(a.minutes) : ''}`)] : [])].join('\n');
}
/* chiffres clés d'une liste de réunions : seuls ceux qui existent sont montrés. Sur un seul mois (un), jamais de moyenne : le chiffre de la réunion, ou le total des présences s'il y en a plusieurs. */
const PRES = 'Total des présences', NOTE_P = `${PRES} : une personne venue plusieurs fois est comptée à chaque fois.`;
const preS = un => un ? PRES : 'Présents en moyenne', valS = (un, b) => un ? b.pres : b.moy;
function chS(l, un, b = bil(l)) {
  const p = PART[l[0]?.[1].part], v = k => l.map(([, a]) => a[k]), x = l.filter(z => z[1].presents != null).reduce((a, z) => !a || z[1].presents > a[1].presents ? z : a, null); if (!p) return [];
  const seul = l.length === 1, S1 = seul || un;
  return [[p.pl[0].toUpperCase() + p.pl.slice(1), aff(b.n)], [seul ? 'Présents' : preS(un), aff(valS(S1, b))], ...(x && l.length > 1 ? [['Plus forte affluence', `${aff(x[1].presents)}, le ${fdate(x[1].date, { day: 'numeric', month: 'long' })}`]] : []),
    ...['hom', 'fem', 'adu', 'agn'].filter(k => mean(v(k)) != null).map(k => [seul ? CHN[k] : un ? `${CHN[k]} (total)` : `${CHN[k]} en moyenne`, aff(S1 ? sum(v(k)) : Math.round(mean(v(k))))]), ...['inv', 'eng', 'nt', 'gue'].filter(k => sum(v(k))).map(k => [CHN[k], aff(sum(v(k)))]),
    ...(b.min == null ? [] : [[p.ens ? 'Durée totale' : 'Temps de prière', duree(b.min)]]), ...(p.ens || b.vol == null ? [] : [['Volume de prière', duree(b.vol)]])];
}
const parS = (l, k) => { const o = new Map(); for (const z of l) { const n = String(z[1][k] || '').trim(), q = norm(n); if (q) o.set(q, [...(o.get(q) || []), z]); } return [...o.values()].sort((a, b) => b.length - a.length); };
const tbl = (tete, lignes, o = {}) => ({ t: 'table', tete, lignes, ...o }), vs = (k, v) => v == null ? '' : k === 'vari' && v > 0 ? '+' + v : v, dv = v => v == null ? '' : duree(v), vt = v => typeof v === 'number' ? String(v).replace('.', ',') : v; /* nombre suivi d'un mot, dans une case de fichier */
/* moyenne des effectifs, total de la variation et des nouveaux ; pas de moyenne si toutes les zones, axes ou départements n'ont pas un chiffre chaque mois */
const couvM = (ids, L) => { const l = L.map(m => ids.filter(u => full(u, m).effFin != null)); return { ok: new Set(l.map(x => [...new Set(x.map(u => unite(u).esp))].sort().join())).size === 1, n: l.map(x => x.length) }; };
const noteMo = (ids, ms) => { const L = ms.filter(m => m <= derM() && agg(ids, [m]).effFin != null); if (L.length < 2) return ''; const { ok, n } = couvM(ids, L), a = Math.min(...n), b = Math.max(...n); return !ok ? 'Pas de moyenne des effectifs : toutes les entités n’ont pas un chiffre chaque mois.' : a === b ? '' : `Le nombre d’assemblées ou de localités comptées va de ${a} à ${b} selon les mois.`; };
function finMois(ids, L) {
  const M = L.filter(m => agg(ids, [m]).effFin != null); if (M.length < 2) return []; const a = M.map(m => agg(ids, [m])), ok = couvM(ids, M).ok;
  return [[`${ok ? 'Moyenne' : 'Total'} (${M.length} mois)`, ...EFF.map(k => { const l = a.map(x => x[k]).filter(v => v != null), tot = k === 'vari' || k === 'nouv'; return !l.length || !tot && !ok ? '' : tot ? ok ? `${vs(k, sum(l))} (total)` : vs(k, sum(l)) : r1(mean(l)); })]];
}
const tbMois = (ids, ms) => { const L = ms.filter(m => m <= derM() && agg(ids, [m]).effFin != null), f = finMois(ids, L); return L.length > 1 ? tbl(['Mois', ...EFF.map(q => LONG[q])], [...L.map(m => { const a = agg(ids, [m]); return [lm(m), ...EFF.map(q => vs(q, a[q]))]; }), ...f], { total: f.length > 0 }) : null; };
function blocsPart(esp, k, ms) {
  const p = PART[k];
  if (p.eff) { const ids = liste(esp, ms), li = (t, i, m = ms) => { const a = agg(i, m); return [t, ...EFF.map(q => vs(q, a[q]))]; }; return [tbl([infoE(esp).U, ...EFF.map(q => libE(q, ms))], [...parSZ(ids).flatMap(([k, l]) => [...l.map(u => li(unite(u).nom, [u])), ...(k ? [li('Sous-total ' + k, l)] : [])]), li('Total', ids)], { total: true }), ...(z => zVide(z) ? [] : [{ t: 'p', x: Object.keys(ZC).filter(k => z[k] != null).map(k => `${ZC[k]} : ${z[k]}`).join('\n') }])(zoneZ(esp, ms)), ...(t => t ? [{ t: 'p', x: 'À compléter : ' + t }] : [])(recT(ids, ms)), ...(t => t ? [{ t: 'p', x: 'Remarque : ' + t }] : [])(notR([esp], ms)), ...(ms.filter(m => m <= derM()).length > 1 ? [{ t: 'h', x: 'Mois par mois' }, tbMois(ids, ms), ...(t => t ? [{ t: 'p', x: t }] : [])(noteMo(ids, ms))].filter(Boolean) : [])]; }
  const l = seances(esp, k, ms), a = l.map(z => z[1]), tps = a.some(x => x.minutes != null), vol = !p.ens && tps, ct = Object.keys(CHT).filter(q => q === 'theme' || a.some(x => x[q])), cn = Object.keys(CHN).filter(q => a.some(x => x[q] != null)), li = a.some(x => x.lieu) && new Set(a.map(x => norm(x.lieu || ''))).size > 1, nt = a.some(x => x.note);
  const re = (t, z) => { const b = bil(z), y = z.map(x => x[1]); return [t, b.n, vs('', valS(ms.length === 1, b)), ...cn.map(q => vs('', sum(y.map(x => x[q])))), ...(tps ? [dv(b.min)] : []), ...(vol ? [dv(b.vol)] : [])]; };
  return [tbl(['Mois', 'Nombre', preS(ms.length === 1), ...cn.map(q => CHN[q]), ...(tps ? [p.ens ? 'Durée' : 'Temps de prière'] : []), ...(vol ? ['Volume'] : [])], [...ms.filter(m => m <= NOWM).map(m => re(lm(m), seances(esp, k, [m]))), re('Total', l)], { total: true }), ...(cn.length ? [{ t: 'p', x: 'Adultes, agneaux, invités et engagés : sommes des réunions.' }] : []), ...(ms.length === 1 && l.length > 1 ? [{ t: 'p', x: NOTE_P }] : []),
    { t: 'h', x: 'Détail' }, l.length ? tbl(['Date', ...(li ? ['Lieu'] : []), ...ct.map(q => nomC(q, k)), ...cn.map(q => CHN[q]), 'Présents', ...(tps ? [p.ens ? 'Durée' : 'Temps'] : []), ...(vol ? ['Volume'] : []), ...(nt ? ['Observations'] : [])], [...a].reverse().map(x => [dc(x.date) + (x.fin && x.fin !== x.date ? ' au ' + dc(x.fin) : ''), ...(li ? [x.lieu || ''] : []), ...ct.map(q => x[q] ?? ''), ...cn.map(q => vs('', x[q])), vs('', x.presents), ...(tps ? [dv(x.minutes)] : []), ...(vol ? [dv(volume(x))] : []), ...(nt ? [x.note || ''] : [])]), { gauche: true }) : { t: 'p', x: 'Rien de saisi pour cette période.' }];
}
function docPart(esp, k) {
  const [ms, per] = periode(), un = (e, q) => [{ t: 'titre', x: `${infoE(e).n} : ${PART[q].t}`.toUpperCase() }, { t: 'p', x: per }, ...blocsPart(e, q, ms)];
  return { fichier: `${slug(PART[k].t)}_${deEnt(esp) ? slug(infoE(esp).n) : esp}_${slP(per)}`, paysage: true, parties: [{ nom: PART[k].t, blocs: un(esp, k) }] };
}

/* ---------- Pages ---------- */
const fil = (t, h) => `<p class="fil"><a href="#${h}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H5M11 5l-7 7 7 7"/></svg><span><b>Retour</b><small>${t}</small></span></a></p>`;
/* la période se choisit directement : mois ou trimestre, puis année ; les flèches avancent d'un pas */
const annees = () => { const y = +S.m.slice(0, 4), n = +NOWM.slice(0, 4), a = Math.min(2023, y), b = Math.max(n + 1, y); return Array.from({ length: b - a + 1 }, (_, i) => String(b - i)); };
const choixP = (t, l, v) => `<select data-pr="${t === 'Année' ? 'an' : 'mo'}" aria-label="${t}">${l.map(([x, n]) => `<option value="${x}" ${x === v ? 'selected' : ''}>${n}</option>`).join('')}</select>`;
const nav = (_, l) => `<div class="mo mn"><button type="button" data-a="pas" data-n="-1" aria-label="${l} précédent">‹</button><span class="prd">${l === 'Année' ? '<i>Année</i>' : choixP(l === 'Mois' ? 'Mois' : 'Trimestre', l === 'Mois' ? MOIS.map((x, i) => [p2(i + 1), x]) : ['1er', '2e', '3e', '4e'].map((x, i) => [p2(i * 3 + 1), x + ' trimestre']), l === 'Mois' ? S.m.slice(5) : TM().slice(5))}${choixP('Année', annees().map(y => [y, y]), S.m.slice(0, 4))}</span><button type="button" data-a="pas" data-n="1" aria-label="${l} suivant">›</button></div>`;
const PERS = { mois: 'Mois', trim: 'Trimestre', an: 'Année', libre: 'Période' };
/* du … au … : deux dates au choix, en mois, ou en trimestres (tr) pour le CR Bélier */
const navL = tr => { const n = +NOWM.slice(0, 4), a = Math.min(2023, +S.du.slice(0, 4)), ans = Array.from({ length: n - a + 1 }, (_, i) => String(n - i)); return `<div class="lib">${[['du', 'Du'], ['au', 'Au']].map(([k, t]) => { const v = tr ? TM(S[k]) : S[k], l = tr ? ['1er', '2e', '3e', '4e'].map((x, i) => [p2(i * 3 + 1), x + ' trimestre']) : MOIS.map((x, i) => [p2(i + 1), x]), c = (z, q, o) => `<select data-li="${k}-${z}" id="li-${k}-${z}" ${tr ? 'data-tr="1"' : ''} aria-label="${t} : ${q}">${o.map(([x, y]) => `<option value="${x}" ${x === (z === 'an' ? v.slice(0, 4) : v.slice(5)) ? 'selected' : ''}>${y}</option>`).join('')}</select>`; return `<div class="mo mn"><i>${t}</i><span class="prd">${c('mo', tr ? 'trimestre' : 'mois', l)}${c('an', 'année', ans.map(y => [y, y]))}</span></div>`; }).join('')}</div>`; };
const barP = (l, cur, per) => `<div class="flt" style="align-items:center"><div class="seg" role="group" aria-label="Période">${l.map(q => `<button type="button" data-a="per" data-v="${q}" aria-pressed="${cur === q}">${PERS[q]}</button>`).join('')}</div>${cur === 'libre' ? navL(!l.includes('mois')) : nav(per, PERS[cur])}</div>`;
const barre = per => barP(Object.keys(PERS), S.per, per), barT = per => barP(['trim', 'an', 'libre'], S.per === 'mois' ? 'trim' : S.per, per);
const ICB = '<svg viewBox="0 0 48 48"><path d="M6 42h36M11 42V26h7v16M21 42V14h7v28M31 42V20h7v22"/></svg>', ICS = '<svg viewBox="0 0 48 48"><path d="M9 6h22l8 8v28H9zM31 6v8h8M16 22h16M16 29h16M16 36h9"/></svg>';
const figs = l => `<dl class="figs quatre">${l.map(([t, v]) => `<div><dt>${t}</dt><dd class="num">${v}</dd></div>`).join('')}</dl>`;
const barres = (l, f = aff) => { const x = Math.max(1, ...l.map(v => Math.abs(v[1] || 0))); return l.map(([t, v]) => `<div class="hb"><span>${E(t)}</span>${v ? `<i style="width:${Math.abs(v) / x * 100}%"></i>` : '<span></span>'}<b class="num">${f(v)}</b></div>`).join(''); };
const colonnes = (l, f = aff, noms = MOIS.map(x => x[0])) => { const x = Math.max(1, ...l.map(v => v || 0)); return `<div class="cols${x >= 1000 && l.length > 8 && f !== aff ? ' mil' : x >= 100 && l.filter(Boolean).length > 8 ? ' cent' : ''}">${l.map((v, i) => `<div><b>${v ? f(v) : ''}</b><i class="${v ? '' : 'z'}" style="height:${(v || 0) / x * 75}%"></i><span>${noms[i]}</span></div>`).join('')}</div>`; };
/* colonnes d'un bilan : les 12 mois de l'année, ou la période choisie, par mois puis par trimestre au-delà d'un an */
function colP() {
  const y = S.m.slice(0, 4); if (!libre()) return { t: `mois par mois en ${y}`, p: `par mois en ${y}`, l: MOIS.map((x, i) => [x[0], [`${y}-${p2(i + 1)}`]]) };
  const ms = periode()[0]; if (ms.length <= 12) return { t: 'mois par mois', p: 'par mois', l: ms.map(m => [nM(m)[0], [m]]) };
  const ts = [...new Set(ms.map(m => TM(m)))]; return { t: 'par trimestre', p: 'par trimestre', l: ts.map(t => [`T${Math.ceil(+t.slice(5) / 3)}<small>${t.slice(2, 4)}</small>`, moisT(t).filter(m => ms.includes(m))]) };
}
/* un tableau des fichiers, montré tel quel à l'écran */
const vueTb = (t, b, note = '') => b ? `<section class="sec"><h2>${t}</h2><div class="scroll"><table><thead><tr>${b.tete.map(x => `<th>${E(x)}</th>`).join('')}</tr></thead><tbody>${b.lignes.map((l, i) => `<tr${b.total && i === b.lignes.length - 1 ? ' class="tot"' : ''}>${l.map((v, j) => { const q = j ? /^(.+?) \((total|moyenne)\)$/.exec(v) : /^(.+?) \((\d+ (?:mois|trimestres?))\)$/.exec(v); return `<td>${q ? `${E(q[1])}<small>${q[2]}</small>` : v === '' ? '–' : typeof v === 'number' ? aff(v) : E(v)}</td>`; }).join('')}</tr>`).join('')}</tbody></table></div>${note ? `<p class="mut sm" style="margin-top:8px">${note}</p>` : ''}</section>` : '';
const rangB = (d, t, c = '') => ecrit() ? btn('rang', t, d, c) : '';
const envoi = d => `${btn('envoyer', 'Envoyer', d, 'pri')}`, plusB = d => btn('plus', 'Plusieurs mois', d);
const V = {
  accueil: () => `<div class="vh"><h1>Choisissez une entrée</h1>${lienBase}</div><div class="tiles home deux2">${Object.entries(ESP).map(([k, x]) => `<a class="tile" style="--c:${x.c}" href="#${k}">${x.i}<b>${x.n}</b></a>`).join('')}<a class="tile glob" href="#global">${ICB}<b>CR global<small>Bilans et statistiques</small></b></a></div>`,
  entree: e => fil('Accueil', 'accueil') + `<div class="vh"><h1>${ESP[e].n}</h1>${lienBase}</div><div class="tiles home six">${Object.entries(PART).map(([k, p]) => `<a class="tile" style="--c:${p.c}" href="#${e}-${k}">${p.i}<b>${p.t}</b></a>`).join('')}</div>`,
  part: (e, k) => fil(ESP[e].n, e) + `<div class="vh"><h1>${PART[k].t}</h1></div><div class="tiles home duo"><a class="tile" style="--c:${PART[k].c}" href="#${e}-${k}-saisie">${ICS}<b>Saisie</b><span>${PART[k].eff ? `Écrire les effectifs du mois, ${ESP[e].u} par ${ESP[e].u}` : `${PART[k].noter}, corriger une saisie`}</span></a><a class="tile" href="#${e}-${k}-bilan">${ICB}<b>Bilan</b><span>Voir les chiffres par mois, trimestre, année ou période</span></a></div>`,
  effectifs(e) {
    const x = infoE(e), ent = deEnt(e), l = liste(e), m = S.m, ret = Object.keys(D.unites).filter(i => unite(i).esp === e && unite(i).supprime), a = agg(l, [m]);
    const c = (u, k, t, v, n) => `<label class="f"><span>${t}</span><input class="in num" id="i-${k}-${E(u)}" inputmode="numeric" autocomplete="off" data-x="${k}" data-u="${E(u)}" value="${E(v ?? '')}">${n ? `<span class="calc">${n}</span>` : ''}</label>`;
    return (ent ? fil(infoG(e).n, 'g_' + unite(e.slice(2)).grp + '-mois') : fil(PART.effectifs.t, lienE(e, 'effectifs'))) + `<div class="vh"><div><h1>${ent ? E(x.n) : 'Effectifs'} : saisie</h1><p class="mut">${ent ? `Effectifs mensuels par ${x.u}` : E(x.n)}</p></div><div class="acts">${ent && ORDM.includes(unite(e.slice(2)).grp) ? `<a class="btn bas" href="#b_${E(e.slice(2))}">Base et liste en PDF</a>` : ''}${ent && ORDM.includes(unite(e.slice(2)).grp) ? unite(e.slice(2)).tmp ? rangB(`data-de="${E(e.slice(2))}"`, 'Ranger dans un axe') : ecrit() ? btn('modif', `Modifier ${ART[unite(e.slice(2)).grp][1]}`, `data-u="${E(e.slice(2))}"`) : '' : ''}${ent && l.length ? btn('ajout', `+ Ajouter une ${x.u}`, `data-e="${E(e)}"`) : ''}${nav(lm(m), 'Mois')}</div></div>` + (l.length > 3 ? chq(`Chercher dans ${x.n}`) : '') + (l.length ? derN(l, [m]) + notH([e], [m]) + `<p class="nbcr">Total fin ${lmi(m)} : <b id="tt">${aff(a.effFin)}</b><small id="tv">${a.vari == null ? '' : `Variation ${val('vari', a.vari)}`}</small></p>` : '') +
      parSZ(l).map(([k, us]) => (k ? `<h2 class="szh" id="sz-${slug(k)}">${E(k)} <span data-sz="${E(k)}">${aff(agg(us, [m]).effFin)}</span></h2>` : '') + us.map(u => { const f = full(u, m), r = rap(u, m).x || {}, z = connu(u, m), ct = x => ent ? MOIS[+x.slice(5) - 1].toLowerCase() : lm(x).toLowerCase(); return `<section class="card ${ent ? 'asl' : ''}" id="as-${E(u)}" ${dq(unite(u).nom, unite(u).dir, unite(u).sz, unite(u).tres)}><div class="ch"><h2>${E(unite(u).nom)}</h2><span class="acts">${ent && aMembres() ? `<a class="btn" href="#l_${E(u)}">Membres${lignesM(u).length ? ` (${lignesM(u).length})` : ''}</a>` : ''}${btn('modif', 'Modifier', `data-u="${E(u)}"`)}</span></div>${ent ? dirU(u) : ''}<div class="grp" style="margin:0">${c(u, 'effAvant', `Fin ${ct(addM(m, -1))}`, f.effAvant, r.effAvant == null && f.effAvant != null ? 'Repris du mois précédent' : '')}${c(u, 'effFin', `Fin ${ct(m)}`, r.effFin, r.effFin == null && z ? `Dernier connu : ${aff(z.n)}, fin ${lmi(z.m)}` : '')}${c(u, 'nouv', ent ? 'Nouveaux' : 'Nouveaux frères', r.nouv)}</div><p class="mut" style="margin-top:8px">Variation : <b data-v="${E(u)}">${r.effFin == null ? '–' : val('vari', f.vari)}</b></p></section>`; }).join('')).join('') +
      (ent && l.length ? (z => `<section class="card"><h2>Pour toute l’entité</h2><p class="mut" style="margin-bottom:12px">Facultatif : les chiffres que vous n’avez pas ${x.u} par ${x.u}.</p><div class="grp j">${[...Object.entries(ZC), ['effAvant', `Total fin ${MOIS[+addM(m, -1).slice(5) - 1].toLowerCase()}`]].map(([k, t]) => `<label class="f"><span>${t}</span><input class="in num" id="z-${k}" data-z="${k}" inputmode="numeric" autocomplete="off" value="${E(z[k] ?? '')}"></label>`).join('')}</div><p class="note" id="zv" style="margin:12px 0 0" ${zAl(e, m) ? '' : 'hidden'}>${zAl(e, m)}</p></section>`)(zMois(e, m)) : '') +
      (l.length ? `<div id="rn">${recN(l, [m])}</div><div class="acts">${ent ? `<a class="btn pri" href="#${lienE(e, 'effectifs', 'bilan')}">Voir le bilan</a>` : ''}${btn('ajout', ent ? `Ajouter une ${x.u}` : `Ajouter des ${x.u}s`, `data-e="${e}"`)}<span class="sv mut" id="sv" style="align-self:center"></span></div>` : ent ? `<div class="empty"><p style="margin-bottom:14px">Commencez par écrire les noms des ${x.u}s. Vous saisirez ensuite l’effectif de chacune.</p><div class="acts" style="justify-content:center">${ORDM.includes(unite(e.slice(2)).grp) ? rangB(`data-v="${E(e.slice(2))}"`, 'Y ranger des villages ou assemblées déjà enregistrés', 'pri') : ''}${btn('ajout', `Ajouter les ${x.u}s`, `data-e="${E(e)}"`)}</div></div>` : `<div class="empty"><p style="margin-bottom:14px">Comment voulez-vous compter l’effectif ?</p><div class="acts" style="justify-content:center">${btn('ajout', `Par ${x.u}`, `data-e="${e}"`, 'pri')}${btn('unseul', `Un seul chiffre pour ${x.tout.toLowerCase()}`, `data-e="${e}"`)}</div></div>`) +
      (ret.length ? `<details class="plus"><summary>${x.U}s dans la corbeille (${ret.length})</summary>${ret.map(i => `<div class="row"><span><b>${E(unite(i).nom)}</b></span>${btn('remettre', 'Restaurer', `data-u="${E(i)}"`)}</div>`).join('')}</details>` : '');
  },
  saisie(e, k) {
    const p = PART[k], l = seances(e, k, [S.m]);
    return fil(p.t, `${e}-${k}`) + `<div class="vh"><div><h1>${p.t} : saisie</h1><p class="mut">${ESP[e].n}</p></div>${nav(lm(S.m), 'Mois')}</div>${btn('noter', p.noter, `data-e="${e}" data-k="${k}"`, 'pri gros phb')}${l.length > 3 ? chq('Chercher un thème, une personne, un lieu') : ''}<section class="sec"><h2>${l.length ? `${nb(cnt(l), p)} en ${lm(S.m).toLowerCase()}` : `Rien de noté en ${lm(S.m).toLowerCase()}`}</h2>${l.map(([i, a]) => `<div class="rwe" ${dq(quand(a), a.nom, a.theme, a.orateur, a.dirige, a.coord, a.lieu)}><button type="button" class="row reu" data-a="ouvrir" data-i="${E(i)}"><span><b>${E(quand(a))}</b><small>${E([a.nom, a.jour && 'Jour ' + a.jour, a.heure, a.orateur || a.dirige, a.lieu].filter(Boolean).join(' · ') || 'Lieu non renseigné')}</small><small class="${a.theme ? 'thm' : 'thv'}">${a.theme ? 'Thème : ' + E(a.theme) : 'Thème à compléter'}</small>${faux(a) ? '<small class="neg">Total à vérifier</small>' : ''}</span><span class="sm num">${a.minutes != null ? duree(a.minutes) : ''}<b>${a.presents == null ? '' : aff(a.presents) + ' présents'}</b></span><span class="sm mut">Modifier</span></button>${btn('envoyer', 'Envoyer', `data-i="${E(i)}"`)}</div>`).join('')}</section>`;
  },
  bilan(e, k) {
    const [ms, per] = periode(), p = PART[k], C = colP(); let c = '', der = '';
    if (p.eff) {
      const ids = liste(e, ms), a = agg(ids, ms); const zz = zoneZ(e, ms); der = derN(ids, ms); if (ids.length && (a.effFin != null || a.nouv != null || !zVide(zz))) c = recN(ids, ms) + notH([e], ms) + figs([...EFF.map(q => [libE(q, ms), val(q, a[q])]), ...Object.keys(ZC).filter(k => zz[k] != null).map(k => [ZC[k], aff(zz[k])])]) + `<div class="g2">${ids.length > 1 ? `<section class="card"><h2>Effectif par ${infoE(e).u}</h2>${barres(ids.map(u => [unite(u).nom, agg([u], ms).effFin]))}</section>` : ''}<section class="card"><h2>Effectif ${C.t}</h2>${colonnes(C.l.map(z => agg(ids, z[1]).effFin), aff, C.l.map(z => z[0]))}</section></div><section class="sec"><h2>Tableau</h2><div class="scroll"><table><thead><tr><th>${infoE(e).U}</th><th>Début</th><th>${finL(ms).replace('fin', 'Fin')}</th><th>Variation</th><th>Nouveaux</th></tr></thead><tbody>${[...parSZ(ids).flatMap(([k, l]) => [...l.map(u => [E(unite(u).nom), [u]]), ...(k ? [[E('Sous-total ' + k), l, 1]] : [])]), ['Total', ids, 1]].map(([t, i, z]) => { const b = agg(i, ms); return `<tr${z ? ' class="tot"' : ''}><td>${t}</td>${EFF.map(q => `<td>${val(q, b[q])}</td>`).join('')}</tr>`; }).join('')}</tbody></table></div></section>` + vueTb('Mois par mois', ms.length > 1 && tbMois(ids, ms), noteMo(ids, ms));
    } else {
      const l = seances(e, k, ms), b = bil(l), un = ms.length === 1, tb = (t, q, z) => z.length ? `<section class="sec"><h2>${t}</h2><div class="scroll"><table><thead><tr><th>${q}</th><th>Nombre</th><th>${preS(un)}</th></tr></thead><tbody>${z.map(([n, x]) => { const c = bil(x); return `<tr><td>${E(n)}</td><td>${c.n}</td><td>${aff(valS(un, c))}</td></tr>`; }).join('')}${z.length > 1 ? (c => `<tr class="tot"><td>${un ? 'Total' : 'Total et moyenne'}</td><td>${c.n}</td><td>${aff(valS(un, c))}</td></tr>`)(bil(z.flatMap(x => x[1]).sort((a, b) => a[1].date < b[1].date ? 1 : -1))) : ''}</tbody></table></div></section>` : '', par = q => parS(l, q).map(z => [z[0][1][q], z]);
      if (l.length) { const li = par('lieu'), sansL = l.filter(z => !z[1].lieu), th = l.filter(z => z[1].theme), F = l.filter(z => faux(z[1]));
        c = figs(chS(l, un, b)) + (un && l.length > 1 ? `<p class="mut sm" style="margin:-14px 0 20px">${NOTE_P}</p>` : '') + (p.ens || b.vol == null ? '' : '<p class="mut sm" style="margin:-14px 0 20px">Volume de prière : temps multiplié par le nombre de présents.</p>') +
        (F.length ? `<p class="note"><b>Total à vérifier (${F.length})</b> : ${F.map(([, a]) => `${dc(a.date)}, ${aff(totS(a))} en additionnant, ${aff(a.presents)} annoncés`).join(' ; ')}.</p>` : '') +
        `<div class="g2"><section class="card"><h2>${l.length > 15 ? 'Présents, 15 dernières réunions' : 'Présents, réunion par réunion'}</h2>${barres(l.slice(0, 15).reverse().map(([, a]) => [fdate(a.date, { day: 'numeric', month: 'short' }) + (a.heure ? ' ' + a.heure : ''), a.presents]))}</section><section class="card"><h2>${preS(un)} ${C.p}</h2>${colonnes(C.l.map(z => valS(un, bil(seances(e, k, z[1])))), v => String(Math.round(v)), C.l.map(z => z[0]))}</section></div>` + (un ? '' : vueTb('Mois par mois', blocsPart(e, k, ms)[0])) +
        `<section class="sec"><h2>Thèmes abordés</h2>${th.length ? [...th].reverse().map(([, a]) => `<div class="row"><span><b>${E(a.theme)}</b><small>${E([fdate(a.date), a.orateur || a.dirige].filter(Boolean).join(' · '))}</small></span></div>`).join('') : ''}<p class="mut">${th.length === l.length ? 'Tous les thèmes sont renseignés.' : `Thème renseigné pour ${th.length} réunion${th.length > 1 ? 's' : ''} sur ${l.length}.`}</p></section>` +
        tb(nomC('nom', k).replace('Nom de la', 'Par'), 'Nom', par('nom')) + tb('Par orateur', 'Orateur', par('orateur')) + tb('Par responsable', nomC('dirige', k), par('dirige')) +
        (li.length + (sansL.length ? 1 : 0) > 1 ? tb('Par lieu', 'Lieu', [...li, ...(sansL.length ? [['Non renseigné', sansL]] : [])]) : ''); }
    }
    return fil(deEnt(e) ? E(infoE(e).n) : p.t, deEnt(e) ? lienE(e, k, 'saisie') : lienE(e, k)) + `<div class="vh"><div><h1>${p.t} : bilan</h1><p class="mut">${E(infoE(e).n)}</p></div><div class="acts">${c ? envoi(`data-e="${e}" data-k="${k}"`) + btn('export', 'Word, PDF, Excel', `data-e="${e}" data-k="${k}"`) : ''}${plusB(`data-e="${e}" data-k="${k}"`)}</div></div>${barre(per)}${c || `<p class="empty">Rien de saisi pour ${pourP(per)}. <a href="#${lienE(e, k, 'saisie')}" style="color:inherit">Aller à la saisie</a></p>`}${der}`;
  }
};

/* ---------- CR Bélier : bilan trimestriel, d'après le canevas Word « Bilan trimestriel des dirigeants de zone » ----------
   Une fiche par entité et par trimestre dans la collection « trims » ; identifiant : premier mois du trimestre + entité.
   Les entités (nom, responsables, groupe) sont dans la collection « unites ». */
const EFT = { dis: 'Nombre de disciples', ass: 'Nombre d’assemblées', qua: 'Quartiers atteints' };
const JT = { j40: '40JC', j29: '29 à 39JC', j22: '22 à 28JC', j15: '15 à 21JC', j08: '08 à 14JC', j04: '04 à 07JC', j01: '01 à 03JC' };
const ACT = { salN: 'Évangélisations en salle', salI: 'Total invités', salE: 'Engagés en salle', actN: 'Autres actions', actC: 'Total contactés', actE: 'Engagés autres actions', rep: 'Repentances détaillées', int: 'Intégrés', bap: 'Baptêmes', bri: 'Brisements de liens', dot: 'Dots', mar: 'Mariages célébrés', nai: 'Naissances', dec: 'Décès' };
const NOMS = ['dot', 'mar', 'nai', 'dec'], FI = { dim: 'Dîmes', fe: 'FE', fmi: 'FMI', fg: 'FG', fmn: 'FMN', rtvc: 'RTVC', fj: 'FJ' }, CRK = ['LB', 'LC', 'RDQD', 'PS', 'PG', 'RS', 'Jeûne'];
const ETP = ['Effectifs', 'Activités', 'Finances', 'Témoignages et plan', 'CR spirituel 1', 'CR spirituel 2', 'Envoi'];
/* Vocabulaire : celui du canevas, adapté pour les écoles d'après les CR Lycée-Collège et Grandes Écoles.
   p : « u_identifiant », « g_groupe » ou « belier ». */
const ecole = p => p === 'g_ecoles' || (p.startsWith('u_') && unite(p.slice(2)).grp === 'ecoles');
function mots(p) {
  if (!ecole(p)) return { E: EFT, A: ACT, ass: 'Assemblées', qua: 'Quartiers atteints', quaT: 'Total quartiers', quaL: 'Quartiers atteints / total quartiers', dis: 'Disciples', resp: 'Responsables', un: 'Responsable', chef: 'Le dirigeant', les: 'dirigeants', don: 'frères', vie: 'Vie des familles' };
  const nom = p.startsWith('u_') ? unite(p.slice(2)).nom : '', per = /personnel/i.test(nom), q = !nom ? 'Élèves, étudiants et personnel' : per ? 'Membres du personnel' : /lyc|coll/i.test(nom) ? 'Élèves' : 'Étudiants';
  return { E: { dis: 'Nombre de disciples déclarés', ass: per ? 'Services avec œuvre de conquête' : 'Écoles avec œuvre de conquête', qua: per ? 'Services atteints' : 'Écoles atteintes' }, A: { ...ACT, salI: `${q} invités`, salE: `${q} engagés en salle`, actC: `${q} contactés`, actE: `${q} engagés, autres actions`, int: 'Nouveaux frères intégrés' },
    ass: per ? 'Services avec œuvre' : 'Écoles avec œuvre', qua: per ? 'Services atteints' : 'Écoles atteintes', quaT: per ? 'Total des services' : 'Total des écoles', quaL: per ? 'Services atteints (au moins 1 frère) / total des services' : 'Écoles atteintes (au moins 1 frère) / total des écoles', quaD: per ? 'Services atteints : services où il y a au moins 1 frère.' : 'Écoles atteintes : écoles où il y a au moins 1 frère.', dis: 'Disciples déclarés', resp: 'Missionnaires', un: 'Missionnaire', chef: 'Le missionnaire', les: 'missionnaires', don: 'frères', vie: 'Vie des frères' };
}
const TM = (m = S.m) => `${m.slice(0, 4)}-${p2(Math.ceil(+m.slice(5) / 3) * 3 - 2)}`, moisT = t => [0, 1, 2].map(i => addM(t, i)), nM = m => MOIS[+m.slice(5) - 1];
const nomT = t => `${['1er', '2e', '3e', '4e'][Math.floor(+t.slice(5) / 3)]} trimestre ${t.slice(0, 4)}`, anT = () => [1, 4, 7, 10].map(n => `${S.m.slice(0, 4)}-${p2(n)}`);
const trim = (u, t) => D.trims[t + '_' + u] || {}, lit = (o, p) => p.split('.').reduce((a, k) => a?.[k], o), garni = v => obj(v) ? Object.values(v).some(garni) : v != null && v !== '';
const debut = (u, t, k) => trim(u, t).eff?.[k]?.a ?? trim(u, addM(t, -3)).eff?.[k]?.f ?? null;
const ecart = (a, f) => a != null && f != null ? f - a : null, vsg = v => val('vari', v);
/* entités d'un ensemble : « belier », un groupe « g_zones » ou une entité « u_identifiant » */
/* « belier » n'inclut pas les écoles : leurs chiffres sont déjà dans ceux des zones. On les suit à part, avec « g_ecoles ». */
const ents = (p, ts = [TM()]) => Object.keys(D.unites).filter(i => unite(i).esp === 'belier' && !unite(i).tmp && ((p === 'belier' && unite(i).grp !== 'ecoles') || p === 'u_' + i || p === 'g_' + unite(i).grp) && (p === 'u_' + i || !unite(i).supprime || ts.some(t => garniT(i, t))))
  .sort((a, b) => Object.keys(GRP).indexOf(unite(a).grp) - Object.keys(GRP).indexOf(unite(b).grp) || (unite(a).ordre ?? 999) - (unite(b).ordre ?? 999) || unite(a).nom.localeCompare(unite(b).nom, 'fr', { numeric: true }));
const rubT = (u, t) => { const r = trim(u, t); return [garni(r.eff), garni(r.act) || garni(r.jd) || garni(r.ja), garni(r.fin) || garni(r.som), garni(r.tem) && garni(r.plan), garni(r.cr1) || garni(r.liv1), garni(r.cr2) || garni(r.liv2)]; };
const garniT = (u, t) => rubT(u, t).some(Boolean) || garni(trim(u, t).tem) || garni(trim(u, t).plan) || trim(u, t).statut === 'termine';
const nomP = p => p === 'belier' ? 'CR trimestriel Bélier' : p.startsWith('g_') ? GRP[p.slice(2)].n : unite(p.slice(2)).nom, gr = u => { const g = GRP[unite(u).grp] || GRP.zones; return g === GRP.ecoles && /personnel/i.test(unite(u).nom) ? { ...g, U: 'Personnel' } : g; };
const chefs = u => String(unite(u).dir || '').split(',').map(x => x.trim()).filter(Boolean), role = (u, n) => ecole('u_' + u) ? (n === 1 ? 'Missionnaire' : 'Second missionnaire') : n === 1 ? 'Dirigeant' : unite(u).grp === 'zones' ? 'Épouse du dirigeant' : 'Second responsable';
const titreCR = (u, n) => `CR spirituel : ${chefs(u)[n - 1] || role(u, n)}`, argent = v => v == null ? '–' : `${aff(v)} F`;
function aggT(ids, ts) {
  const o = {}; for (const k in EFT) { o[k + 'A'] = sum(ids.map(u => debut(u, ts[0], k))); o[k] = sum(ids.map(u => ts.map(t => trim(u, t).eff?.[k]?.f).findLast(v => v != null))); o[k + 'V'] = sum(ids.map(u => ecart(debut(u, ts[0], k), ts.map(t => trim(u, t).eff?.[k]?.f).findLast(v => v != null)))); }
  o.quaT = sum(ids.map(u => ts.map(t => trim(u, t).eff?.qua?.t).findLast(v => v != null)));
  const tot = f => sum(ids.flatMap(u => ts.map(t => f(trim(u, t))))); for (const k in ACT) o[k] = tot(r => r.act?.[k]); for (const k in JT) o[k] = tot(r => sum([r.jd?.[k], r.ja?.[k]])); for (const k in FI) o[k] = tot(r => r.som?.[k]);
  o.jeu = sum(Object.keys(JT).map(k => o[k])); o.som = sum(Object.keys(FI).map(k => o[k])); return o;
}
const NOTE_E = 'Les chiffres des écoles sont déjà comptés dans ceux des zones. Ils ne s’ajoutent pas aux totaux du Bélier : ils servent à suivre la conquête des écoles.';
/* part des écoles dans les disciples des zones, seulement quand toutes les zones et toutes les écoles ont donné leur chiffre */
const partE = ts => { const f = g => ents('g_' + g, ts).map(u => aggT([u], ts).dis), e = f('ecoles'), z = f('zones'); return e.length && z.length && ![...e, ...z].includes(null) && sum(z) > 0 && sum(e) <= sum(z) ? [sum(e), sum(z)] : null; };
const perT = () => libre() ? [suite(TM(S.du), TM(S.au), 3), nomLi(TM(S.du), TM(S.au), nomT)] : S.per === 'an' ? [anT(), `Année ${S.m.slice(0, 4)}`] : [[TM()], nomT(TM())];

function msgTrim(u, t) {
  const W = mots('u_' + u), r = trim(u, t), a = aggT([u], [t]), L = [`*BILAN TRIMESTRIEL*`, `*${gr(u).U} : ${unite(u).nom}*`, nomT(t), ...(chefs(u).length ? [`${W.resp} : ${chefs(u).join(', ')}`] : [])];
  const bloc = (h, l) => { l = l.filter(Boolean); if (l.length) L.push('', `*${h}*`, ...l); };
  bloc('I. Effectifs', Object.entries(W.E).map(([k, l]) => a[k] == null && a[k + 'A'] == null ? '' : `${l} : ${aff(a[k + 'A'])} → ${aff(a[k])}${k === 'qua' && a.quaT != null ? ` sur ${aff(a.quaT)}` : ''}${a[k + 'V'] == null ? '' : ` (${vsg(a[k + 'V'])})`}`));
  bloc('II. Activités', [...Object.entries(JT).map(([k, l]) => a[k] == null ? '' : `Jeûnes ${l} : ${aff(a[k])}`), ...Object.entries(W.A).map(([k, l]) => a[k] == null && !r.noms?.[k] ? '' : `${l} : ${aff(a[k])}${r.noms?.[k] ? ` (${r.noms[k]})` : ''}`)]);
  bloc('III. Finances', [...moisT(t).map((m, i) => { const f = r.fin?.['m' + i], l = Object.keys(FI).filter(k => f?.n?.[k] != null); return l.length ? `${nM(m)} : ${l.map(k => `${FI[k]} ${aff(f.n[k])}${f.e ? `/${aff(f.e)} (${Math.round(f.n[k] / f.e * 100)} %)` : ''}`).join(', ')}` : ''; }), ...Object.entries(FI).map(([k, l]) => a[k] == null ? '' : `${l} : ${argent(a[k])}`), a.som == null ? '' : `*Total du trimestre : ${argent(a.som)}*`]);
  bloc('IV. Témoignages', [r.tem?.a, r.tem?.b].filter(garni).map(x => '• ' + x)); bloc(`V. Plan de conquête, ${nomT(addM(t, 3))}`, [r.plan]);
  for (const n of [1, 2]) bloc(titreCR(u, n), [...moisT(t).map((m, i) => { const c = r['cr' + n]?.['m' + i], l = CRK.filter(k => garni(c?.[k])); return l.length ? `${nM(m)} : ${l.map(k => `${k} ${c[k]}`).join(' · ')}` : ''; }), ...livres(r, n).map(([x, y]) => `Livre lu : ${x}${y ? `, ${y}` : ''}`)]);
  return L.join('\n');
}
/* une clé par livre, dans l'ordre alphabétique ; la saisie montre au moins 6 lignes, et toujours 2 lignes libres */
const LIVK = '0123456789abcdefghijklmnopqrstuvwxyz';
const livres = (r, n) => Object.keys(r['liv' + n] || {}).sort().map(k => r['liv' + n][k]).filter(garni).map(x => [x.t || '', x.a || '']);
/* le document reprend l'ordre et les tableaux du canevas */
function blocsTrim(u, t) {
  const W = mots('u_' + u), r = trim(u, t), a = aggT([u], [t]), g = gr(u), ms = moisT(t), v = x => x == null ? '' : x, li = l => ({ t: 'liste', x: l.filter(garni).length ? l.filter(garni) : ['Rien de saisi'] }), JL = Object.keys(JT), FL = Object.keys(FI);
  return [{ t: 'titre', x: `BILAN TRIMESTRIEL DES ${W.les.toUpperCase()} : ${g.U.toUpperCase()}` }, { t: 'p', x: `RAPPORT ${nomT(t).toUpperCase()}\n${g.U.toUpperCase()} : ${unite(u).nom}\n${W.resp} : ${unite(u).dir || 'non renseignés'}` },
    { t: 'h', x: 'I. Effectifs' }, tbl(['Désignation', 'Fin ' + nM(addM(t, -1)), 'Fin ' + nM(ms[2]), 'Variation'], Object.entries(W.E).map(([k, l]) => { const q = k === 'qua' && a.quaT != null ? ` / ${a.quaT}` : ''; return [k === 'qua' ? W.quaL : l, v(a[k + 'A']) === '' ? '' : a[k + 'A'] + q, v(a[k]) === '' ? '' : a[k] + q, vs('vari', a[k + 'V'])]; })),
    { t: 'h', x: 'II. Les activités' }, { t: 'p', x: 'Nombre de jeûnes complets' }, tbl(['', ...Object.values(JT)], [[W.chef, ...JL.map(k => v(r.jd?.[k]))], ['Les autres', ...JL.map(k => v(r.ja?.[k]))], ['Total', ...JL.map(k => v(a[k]))]], { total: true }),
    tbl(['Activité', 'Nombre', 'Noms'], Object.entries(W.A).map(([k, l]) => [l, v(a[k]), r.noms?.[k] || '']), { gauche: true, larg: [40, 15, 45] }),
    { t: 'h', x: 'III. Les finances' }, tbl(['Mois', 'Désignation', ...Object.values(FI)], [...ms.flatMap((m, i) => { const f = r.fin?.['m' + i]; return [[nM(m), 'Frères / effectif', ...FL.map(k => f?.n?.[k] == null ? '' : f.n[k] + (f.e ? ` / ${f.e}` : ''))], ['', 'Pourcentage', ...FL.map(k => f?.n?.[k] == null || !f.e ? '' : Math.round(f.n[k] / f.e * 100) + ' %')]]; }), ['Somme par rubrique', 'F CFA', ...FL.map(k => a[k] == null ? '' : aff(a[k]))]], { total: true }), { t: 'p', x: `Somme totale du trimestre : ${a.som == null ? 'non renseignée' : aff(a.som) + ' F CFA'}` },
    { t: 'h', x: 'IV. Témoignages retenus' }, li([r.tem?.a, r.tem?.b]), { t: 'h', x: `V. Plan de conquête, ${nomT(addM(t, 3))}` }, { t: 'p', x: r.plan || 'Rien de saisi' }, ...(r.note ? [{ t: 'h', x: 'Remarques' }, { t: 'p', x: r.note }] : []),
    ...[1, 2].flatMap(n => [{ t: 'h', x: `${titreCR(u, n)} (${role(u, n).toLowerCase()})` }, tbl(['Mois', ...CRK], ms.map((m, i) => [nM(m), ...CRK.map(k => r['cr' + n]?.['m' + i]?.[k] || '')])), { t: 'p', x: `Livres entièrement lus de ${nM(ms[0]).toLowerCase()} à ${nM(ms[2]).toLowerCase()}` }, tbl(['N°', 'Titre', 'Auteur'], (l => l.length ? l : [['', '']])(livres(r, n)).map(([x, y], i) => [i + 1, x, y]), { gauche: true, larg: [10, 55, 35] })])];
}
/* tableaux d'un bilan : une ligne par entité ; pour une seule entité, une ligne par trimestre */
const tabT = (p, W = mots(p)) => [['Effectifs', [['disA', W.dis + ' au début'], ['dis', W.dis + ' à la fin'], ['disV', 'Variation'], ['ass', W.ass], ['qua', W.qua], ['quaT', W.quaT]]], ['Activités', Object.entries(W.A)], ['Jeûnes complets', [...Object.entries(JT), ['jeu', 'Total']]], ['Finances (F CFA)', [...Object.entries(FI), ['som', 'Total']]]];
const tsU = () => libre() ? perT()[0] : anT(); /* une seule entité : les trimestres de l'année, ou ceux de la période */
const ligT = p => { const [ts] = perT(); return p.startsWith('u_') ? tsU().map(t => [nomT(t), aggT([p.slice(2)], [t]), '']) : ents(p, ts).map(u => [unite(u).nom, aggT([u], ts), u]); };
const ligE = (p, ts) => p === 'belier' ? ents('g_ecoles', ts).map(u => [unite(u).nom, aggT([u], ts), u]) : [];
/* dernière ligne des tableaux d'une seule entité, trimestre par trimestre. Ce qui s'additionne a un total ; un effectif à une date a une moyenne, jamais pour un seul trimestre.
   Un trimestre sans saisie n'est pas compté : l'effectif de début reporté du trimestre d'avant ne suffit pas. */
function finT(u, col) {
  const niv = col[0][0] === 'disA', T = tsU().map(t => aggT([u], [t])).filter(a => col.some(([k]) => k !== 'disA' && a[k] != null)), n = T.length; if (!n || niv && n < 2) return null;
  return { t: niv ? 'Moyenne' : 'Total', n: pl(n, 'trimestre'), c: col.map(([k]) => { const l = T.map(a => a[k]).filter(v => v != null), tot = !niv || k === 'disV'; return { k, v: tot ? sum(l) : r1(mean(l)), x: !l.length ? '' : niv && tot ? 'total' : l.length < n && niv ? `sur ${l.length}` : '' }; }) };
}
/* la somme des variations n'est pas l'écart du début à la fin quand un trimestre commence avec un autre chiffre que la fin du précédent : on le dit */
function ruptT(u) {
  const ts = tsU(), l = ts.map((t, i) => [t, i ? trim(u, ts[i - 1]).eff?.dis?.f : null, trim(u, t).eff?.dis?.a]).filter(([, f, a]) => f != null && a != null && a !== f); if (!l.length) return '';
  const e = aggT([u], ts).disV; return `${l.map(([t, f, a]) => `le ${nomT(t)} commence à ${aff(a)}, alors que le trimestre d’avant finit à ${aff(f)}`).join(' ; ')}. Le total des variations ne compte pas ${l.length > 1 ? 'ces écarts' : 'cet écart'}${e == null ? '' : ` ; du début à la fin de la période, la variation est de ${vsg(e)}`}.`.replace(/^./, c => c.toUpperCase());
}
const cellT = (k, v) => k === 'disV' ? vsg(v) : aff(v);
/* liste des membres d'une assemblée : l'en-tête des listes de l'église, puis les adultes et les agneaux, numérotés à la suite */
const assT = u => { const x = unite(u); return `${infoE(x.esp).U} ${x.nom}`; }, groupeT = e => unite(e).tmp ? unite(e).nom : `${GRP[unite(e).grp].U} ${unite(e).nom}`, avecC = (n, c, v = 'à renseigner') => n ? n + (c ? `, ${c}` : '') : v;
function blocsL(u) {
  const x = unite(u), l = lignesM(u), m = derM() || S.m, c = connu(u, m), n = AGE.map(t => l.filter(([, y]) => y.a === t).length), z = l.length - n[0] - n[1], col = LC.filter(([k]) => k !== 'a'), w = [4, ...col.map(k => k[2])], W = sum(w); let i = 0;
  const note = [z && `${pl(z, 'personne')} sans la précision « Adulte » ou « Agneau ».`, c && c.n !== l.length && `Effectif enregistré fin ${lmi(c.m)} : ${aff(c.n)}. La liste compte ${pl(Math.abs(l.length - c.n), 'nom')} de ${l.length > c.n ? 'plus' : 'moins'}.`].filter(Boolean).join(' ');
  return [{ t: 'entete', g: `CMCI - ${ESP.eglise.n}`.toUpperCase(), d: (deEnt(x.esp) ? groupeT(x.esp.slice(2)) : '').toUpperCase(), titre: `Liste des frères : ${assT(u)}`.toUpperCase(), note,
    infos: [['Mois', `Fin ${lmi(m)}`], ['Sous-zone', x.sz || '–'], ['Dirigeant principal', x.dir || 'à renseigner', x.contact], ['Trésorier', x.tres || 'à renseigner', x.tresC]], chif: [['Adultes', n[0]], ['Agneaux', n[1]], ...(z ? [['À préciser', z]] : []), ['Effectif total', l.length]] },
    ...[['Adultes', 'Adulte'], ['Agneaux', 'Agneau'], ['Adulte ou agneau à préciser', '']].flatMap(([t, a]) => { const q = l.filter(([, y]) => (y.a || '') === a); return q.length ? [{ t: 'h', x: `${t} : ${q.length}` }, tbl(['N°', ...col.map(k => k[1])], q.map(([, y]) => [++i, ...col.map(([k]) => y[k] || '')]), { gauche: true, larg: w.map(v => v / W * 100) })] : []; })];
}
/* nom des fichiers, choisi par l'église : Liste_Assemblée_NCHO_25_dec_2026, avec le nom court et la date du jour */
const nomF = s => norm(String(s).replace(/['’]/g, '').replace(/^\s*(chez|au|aux|à)\s+/i, '').replace(/^\s*(les?|la|l)\s+/i, '').replace(/^\s*(srs?|s(œ|oe)urs?|frs?|fr[eè]res?|mme|mr?)\.?\s+/i, '')).toUpperCase().replace(/ /g, '_') || 'SANS_NOM';
const dateF = () => { const d = new Date(); return `${d.getDate()}_${['janv', 'fevr', 'mars', 'avr', 'mai', 'juin', 'juil', 'aout', 'sept', 'oct', 'nov', 'dec'][d.getMonth()]}_${d.getFullYear()}`; };
const docL = u => ({ fichier: `Liste_${infoE(unite(u).esp).U}_${nomF(unite(u).nom)}_${dateF()}`, parties: [{ nom: 'Membres', blocs: blocsL(u) }] });
/* toutes les assemblées d'une entité dans un seul fichier : page de garde, récapitulatif, puis la liste de chacune */
function docZ(e, f) {
  const x = unite(e), m = mB(), ids = assB(e), av = aMembres() ? ids.filter(u => lignesM(u).length) : [], noms = av.length > 0, T = totB(ids, m), U = infoE('a_' + e), v = q => q ?? '', pdf = f === 'pdf', gras = [], pages = {}; let n = 0;
  const quoi = `Liste des ${U.u}s${av.length ? ' et de leurs membres' : ''}`, li = u => { const y = unite(u), a = adAg(u, m), c = connu(u, m), k = lignesM(u).length, N = noms ? [k || (pdf ? '–' : 'Pas de liste')] : []; return pdf ? [++n, y.nom, [y.dir, y.contact].filter(Boolean).join('\n') || 'À renseigner', [y.tres, y.tresC].filter(Boolean).join('\n') || 'À renseigner', v(a.adu), v(a.agn), v(c?.n), ...N, ...(noms ? [''] : [])] : [++n, y.nom, y.sz || '', y.dir || '', y.contact || '', y.tres || '', y.tresC || '', v(a.adu), v(a.agn), v(c?.n), c ? lm(c.m) : '', ...N]; };
  const L = []; for (const [k, us] of pdf ? parSZ(ids) : [['', ids]]) { if (k) { const t = totB(us, m); gras.push(L.length); L.push(['', k, '', '', v(t.adu), v(t.agn), v(t.eff), ...(noms ? [''] : []), ...(noms ? [''] : [])]); } for (const u of us) { if (av.includes(u)) pages[L.length] = 2 + av.indexOf(u); L.push(li(u)); } }
  const som = noms ? [sum(ids.map(u => lignesM(u).length)) || 0] : []; L.push(pdf ? ['', 'Total', '', '', v(T.adu), v(T.agn), v(T.eff), ...som, ...(noms ? [''] : [])] : ['', 'Total', '', '', '', '', '', v(T.adu), v(T.agn), v(T.eff), '', ...som]);
  const sans = ids.filter(u => !av.includes(u)), ec = m < derM() ? [] : av.filter(u => connu(u, m) && connu(u, m).n !== lignesM(u).length), rec = recT(ids, [m]);
  const notes = [rec && 'À compléter : ' + rec, T.part && `Adultes et agneaux : connus pour ${T.part} sur ${ids.length}. Le total ne porte que sur ceux-là.`, T.ent && 'Adultes et agneaux : chiffres donnés pour toute l’entité.', aMembres() && !noms && ids.length && 'Aucune liste de membres n’est encore enregistrée ici.', noms && sans.length && `Pas encore de liste de membres pour ${lst(sans.map(u => unite(u).nom))}.`, ec.length && `L’effectif et le nombre de noms listés diffèrent pour ${lst(ec.map(u => unite(u).nom))}.`].filter(Boolean);
  const w = pdf ? noms ? [4.5, 19, 19.5, 17.5, 9, 9.5, 8.5, 6.5, 6.8] : [5, 25, 23, 20, 9, 9.5, 9] : [5, 22, 18, 24, 15, 24, 15, 9, 9, 9, 15, ...(noms ? [12] : [])], W = sum(w);
  return { fichier: `Liste_${U.U}s_${x.tmp ? '' : GRP[x.grp].U + '_'}${nomF(x.nom)}_${dateF()}`, parties: [
    { nom: 'Page de garde', garde: true, blocs: [{ t: 'garde', org: 'Communauté Missionnaire Chrétienne Internationale', eglise: ESP.eglise.n, titre: quoi.toUpperCase(), nom: groupeT(e).toUpperCase(), mois: `Fin ${lmi(m)}`, resp: x.dir || '', contact: x.contact || '', chif: [[U.U + (ids.length > 1 ? 's' : ''), ids.length], ...(T.eff == null ? [] : [['Effectif total', T.eff]]), ...(T.adu == null || T.part ? [] : [['Adultes', T.adu], ['Agneaux', T.agn]]), ...(av.length ? [['Listes jointes', av.length]] : [])], sz: parSZ(ids).filter(z => z[0]).map(([k, us]) => `${k} (${us.length})`), date: `Établi le ${fdate(jour(), { day: 'numeric', month: 'long', year: 'numeric' })}`, conf: av.length ? 'Ce document contient des noms et des numéros de téléphone. Il est réservé aux responsables de l’église.' : '' }] },
    { nom: 'Récapitulatif', paysage: !pdf, blocs: [{ t: 'titre', x: `Récapitulatif : ${groupeT(e)}`.toUpperCase() }, { t: 'p', x: [`Situation à fin ${lmi(m)}`, x.dir && `Dirigeants : ${avecC(x.dir, x.contact)}`].filter(Boolean).join('\n') }, tbl(pdf ? ['N°', U.U, 'Dirigeant', 'Trésorier', 'Adultes', 'Agneaux', 'Effectif', ...(noms ? ['Noms listés'] : []), ...(noms ? ['Page'] : [])] : ['N°', U.U, 'Sous-zone', 'Dirigeant', 'Contact du dirigeant', 'Trésorier', 'Contact du trésorier', 'Adultes', 'Agneaux', 'Effectif total', 'Effectif de fin', ...(noms ? ['Noms listés'] : [])], L, { total: true, gauche: true, petit: true, ech: W / 100, gras, pages, larg: w.map(q => q / W * 100) }), ...(notes.length ? [{ t: 'p', x: notes.join('\n') }] : [])] },
    ...av.map(u => ({ nom: unite(u).nom, blocs: blocsL(u) }))] };
}
/* rapport commun de tous les axes (ou zones, ou départements) : page de garde, récapitulatif, puis une page par axe. Si le mois affiché n'a pas encore d'effectif, c'est le dernier mois connu, et le rapport le dit. */
const TOUS = { zones: 'toutes les zones', axes: 'tous les axes', deps: 'tous les départements' }, moisC = () => derM() && S.m > derM() ? derM() : S.m;
function docC(g, f) {
  const m = moisC(), ms = [m], U = GRP[g], As = g === 'deps' ? 'Localités' : 'Assemblées', pdf = f === 'pdf', v = q => q ?? '', vr = q => q == null ? '' : vs('vari', q), tous = entsM('g_' + g, ms), as = e => assE(e, ms), all = tous.flatMap(as), T = agg(all, ms), av = tous.filter(e => as(e).length), pages = {};
  const adu = tous.map(e => as(e).length ? totB(as(e), m) : { adu: null, agn: null, part: 0 }), sA = sum(adu.map(x => x.adu)), sG = sum(adu.map(x => x.agn)), plein = adu.every((x, i) => !as(tous[i]).length || x.adu != null && x.agn != null && !x.part), n = tous.filter(e => !unite(e).tmp).length; let i = 0;
  const L = tous.map((e, k) => { const a = agg(as(e), ms), x = unite(e); if (as(e).length) pages[k] = 2 + av.indexOf(e); return [x.tmp ? '' : ++i, x.nom, x.tmp ? '' : [x.dir, x.contact].filter(Boolean).join('\n') || 'À renseigner', as(e).length || '', v(a.effAvant), v(a.effFin), vr(a.vari), v(a.nouv), v(adu[k].adu), v(adu[k].agn), ...(pdf ? [''] : [])]; });
  L.push(['', 'Total', '', all.length, v(T.effAvant), v(T.effFin), vr(T.vari), v(T.nouv), v(sA), v(sG), ...(pdf ? [''] : [])]);
  const vides = tous.filter(e => !as(e).length), sans = av.filter(e => agg(as(e), ms).effFin == null), t = tous.find(e => unite(e).tmp);
  const notes = [m !== S.m && `${lm(S.m)} n’a pas encore d’effectif : ce rapport donne le dernier mois connu, fin ${lmi(m)}.`, vides.length && `Aucune ${g === 'deps' ? 'localité' : 'assemblée'} n’est encore enregistrée pour ${lst(vides.map(e => unite(e).nom), 20)}.`, sans.length && `Pas d’effectif fin ${lmi(m)} pour ${lst(sans.map(e => unite(e).nom), 20)}.`, debT(av, ms).replace(/^./, c => c.toUpperCase()), t && `${pl(as(t).length, 'village')} ${as(t).length > 1 ? 'ne sont pas encore rangés' : 'n’est pas encore rangé'} dans un axe. Le total les compte.`, (x => x && 'À compléter : ' + x)(recT(all, ms)), !plein && sA != null && 'Adultes et agneaux : ces chiffres ne sont pas encore donnés partout. Leur total ne porte que sur ceux qui sont connus.'].filter(Boolean);
  const tete = [`Effectif fin ${lmi(addM(m, -1))}`, `Effectif fin ${lmi(m)}`, 'Variation', 'Nouveaux frères', 'Adultes', 'Agneaux'], pct = w => w.map(q => q / sum(w) * 100), w1 = [4, 21, 24, 9, 9, 9, 8, 8, 7.5, 7.5, ...(pdf ? [6] : [])];
  const det = (e, k) => {
    const x = unite(e), ids = as(e), I = infoE('a_' + e), sz = ids.some(u => unite(u).sz), gras = [], l = [], li = (u, no) => { const y = unite(u), a = agg([u], ms), b = adAg(u, m); return [no, y.nom, y.dir || '', y.contact || '', v(a.effAvant), v(a.effFin), vr(a.vari), v(a.nouv), v(b.adu), v(b.agn)]; }; let no = 0;
    for (const [z, us] of sz ? parSZ(ids) : [['', ids]]) { if (z) { const a = agg(us, ms), b = totB(us, m); gras.push(l.length); l.push(['', z, '', '', v(a.effAvant), v(a.effFin), vr(a.vari), v(a.nouv), v(b.part ? null : b.adu), v(b.part ? null : b.agn)]); } for (const u of us) l.push(li(u, ++no)); }
    const a = agg(ids, ms); l.push(['', 'Total', '', '', v(a.effAvant), v(a.effFin), vr(a.vari), v(a.nouv), v(adu[k].adu), v(adu[k].agn)]);
    const nt = [recT(ids, ms) && 'À compléter : ' + recT(ids, ms), adu[k].part && `Adultes et agneaux : connus pour ${adu[k].part} sur ${ids.length}.`, notR(['a_' + e], ms) && 'Remarque : ' + notR(['a_' + e], ms)].filter(Boolean);
    return { nom: x.nom, blocs: [{ t: 'titre', x: groupeT(e).toUpperCase() }, { t: 'p', x: [`Situation à fin ${lmi(m)}`, !x.tmp && `Responsables : ${avecC(x.dir, x.contact)}`].filter(Boolean).join('\n') }, tbl(['N°', I.U, 'Dirigeant', 'Contact', ...tete], l, { total: true, gauche: true, petit: true, gras, ech: 1.35, larg: pct([4, 21, 19, 14, 9, 9, 8, 8, 7.5, 7.5]) }), ...(nt.length ? [{ t: 'p', x: nt.join('\n') }] : [])] };
  };
  return { fichier: `Rapport_${U.n.split(' ')[0].normalize('NFD').replace(/[\u0300-\u036f]/g, '')}_${dateF()}`, paysage: true, parties: [
    { nom: 'Page de garde', garde: true, paysage: false, blocs: [{ t: 'garde', org: 'Communauté Missionnaire Chrétienne Internationale', eglise: ESP.eglise.n, titre: 'RAPPORT DES EFFECTIFS', nom: TOUS[g].toUpperCase(), mois: `Fin ${lmi(m)}`, resp: '', contact: '', chif: [[n > 1 ? U.u.replace(/^./, c => c.toUpperCase()) + 's' : U.U, n], ...(T.effFin == null ? [] : [['Effectif total', T.effFin]]), [As, all.length], ...(plein && sA != null ? [['Adultes', sA], ['Agneaux', sG]] : [])], sz: [], date: `Établi le ${fdate(jour(), { day: 'numeric', month: 'long', year: 'numeric' })}`, conf: 'Ce document contient des noms et des numéros de téléphone. Il est réservé aux responsables de l’église.' }] },
    { nom: 'Récapitulatif', blocs: [{ t: 'titre', x: `Récapitulatif : ${TOUS[g]}`.toUpperCase() }, { t: 'p', x: `Situation à fin ${lmi(m)}` }, tbl(['N°', U.U, 'Responsables', As, ...tete, ...(pdf ? ['Page'] : [])], L, { total: true, gauche: true, petit: true, pages, ech: 1.35, larg: pct(w1) }), ...(notes.length ? [{ t: 'p', x: notes.join('\n') }] : [])] },
    ...tous.map((e, k) => [e, k]).filter(([e]) => as(e).length).map(([e, k]) => det(e, k))] };
}
const barC = g => `<div class="flt rapc" style="align-items:center"><span><b>Rapport de ${TOUS[g]}</b><small>Un seul fichier, situation à fin ${lmi(moisC())}${moisC() !== S.m ? ', dernier mois connu' : ''}</small></span><div class="acts">${[['pdf', 'PDF'], ['docx', 'Word'], ['xlsx', 'Excel']].map(([f, t]) => btn('listf', t, `data-f="${f}" data-z="2" data-u="${g}"`, f === 'pdf' ? 'pri' : '')).join('')}</div></div>`;
function docT(p) {
  if (p.startsWith('l_')) return docL(p.slice(2));
  if (p.startsWith('m_')) return { fichier: `Effectifs_${slug(nomM(p.slice(2)))}_${slP(periode()[1])}`, paysage: true, parties: partiesM(p.slice(2)) };
  const [ts, per] = perT();
  if (p.startsWith('u_')) { const u = p.slice(2), l = ts.filter(t => garniT(u, t)); return { fichier: `CR_${slug(unite(u).nom)}_${slP(per)}`, parties: [...(l.length ? l : [TM()]).map(t => ({ nom: nomT(t), blocs: blocsTrim(u, t) })), ...(l.length > 1 ? [recapT(u, l, per)] : [])] }; }
  return { fichier: `Bilan_${slug(nomP(p))}_${slP(per)}`, paysage: true, parties: [...partiesT(p), ...(p === 'belier' ? partiesT('g_ecoles') : [])] };
}
/* après les CR de l'année, les mêmes tableaux qu'à l'écran : une ligne par trimestre, puis le total ou la moyenne */
function recapT(u, l, per) {
  const q = (k, v) => v == null ? '' : k === 'disV' ? vs('vari', v) : v;
  return { nom: 'Récapitulatif', paysage: true, blocs: [{ t: 'titre', x: `Récapitulatif : ${unite(u).nom}`.toUpperCase() }, { t: 'p', x: per }, ...(ecole('u_' + u) ? [{ t: 'p', x: NOTE_E + '\n' + mots('u_' + u).quaD }] : []), ...tabT('u_' + u).flatMap(([h, c]) => { const f = finT(u, c); return [{ t: 'h', x: h }, tbl(['Trimestre', ...c.map(z => z[1])], [...l.map(t => { const a = aggT([u], [t]); return [nomT(t), ...c.map(([k]) => q(k, a[k]))]; }), ...(f ? [[`${f.t} (${f.n})`, ...f.c.map(z => z.x ? `${vt(q(z.k, z.v))} (${z.x})` : q(z.k, z.v))]] : [])], { total: !!f }), ...(h === 'Effectifs' && ruptT(u) ? [{ t: 'p', x: 'À savoir : ' + ruptT(u) }] : [])]; })] };
}
function partiesT(p) {
  const [ts, per] = perT(), ids = ents(p, ts), T = aggT(ids, ts), L = ligT(p), q = (k, v) => v == null ? '' : k === 'disV' ? vs('vari', v) : v, tx = (h, f) => { const l = ids.flatMap(u => ts.flatMap(t => f(trim(u, t)).filter(garni).map(x => [unite(u).nom, nomT(t), x]))); return l.length ? [{ t: 'h', x: h }, tbl(['Entité', 'Trimestre', 'Texte'], l, { gauche: true, larg: [22, 18, 60] })] : []; };
  return [{ nom: nomP(p), blocs: [{ t: 'titre', x: `${nomP(p)} : ${per}`.toUpperCase() }, ...(ecole(p) ? [{ t: 'p', x: NOTE_E + '\n' + mots(p).quaD }] : []), ...tabT(p).flatMap(([h, c]) => [{ t: 'h', x: h }, tbl(['Entité', ...c.map(z => z[1])], [...L.map(([n, a]) => [n, ...c.map(([k]) => q(k, a[k]))]), [p === 'belier' ? 'Total sans les écoles' : 'Total', ...c.map(([k]) => q(k, T[k]))]], { total: true })]), ...tx('Témoignages', r => [r.tem?.a, r.tem?.b]), ...tx('Plans de conquête', r => [r.plan])] }];
}

const champ = (r, p, l, n = 1, d, note = '') => `<label class="f"><span>${l}</span><input class="in ${n ? 'num' : ''}" id="t-${p.replace(/\./g, '-')}" data-t="${p}" ${n ? 'data-n="1" inputmode="numeric"' : ''} autocomplete="off" value="${E(lit(r, p) ?? d ?? '')}">${note}</label>`;
const zone = (r, p, l, h = 4) => `<label class="f"><span>${l}</span><textarea class="in" rows="${h}" id="t-${p.replace(/\./g, '-')}" data-t="${p}">${E(lit(r, p) || '')}</textarea></label>`;
const calc = (k, v = '') => `<span class="calc" data-calc="${k}">${v}</span>`;
/* chiffres recalculés pendant la saisie, sans redessiner la page */
function calculs(u, t) {
  const r = trim(u, t), o = {}, a = aggT([u], [t]); for (const k in EFT) o['v-' + k] = vsg(a[k + 'V']);
  for (const k in JT) o['j-' + k] = a[k] == null ? '' : `${JT[k]} : ${aff(a[k])}`; o.som = argent(a.som);
  for (const i of [0, 1, 2]) for (const k in FI) { const f = r.fin?.['m' + i]; o[`p-${i}-${k}`] = f?.n?.[k] != null && f.e ? Math.round(f.n[k] / f.e * 100) + ' %' : ''; } return o;
}
const poserCalc = (u, t) => { const c = calculs(u, t); for (const x of document.querySelectorAll('[data-calc]')) x.textContent = c[x.dataset.calc] ?? ''; };
const navT = () => nav(nomT(TM()), 'Trimestre'), chipT = (u, t) => trim(u, t).statut === 'termine' ? '<span class="chip t">Enregistré</span>' : garniT(u, t) ? '<span class="chip e">En cours</span>' : '<span class="chip">À remplir</span>';
function blocE(ts, g) {
  const W = mots('g_ecoles'), ids = ents('g_ecoles', ts), a = aggT(ids, ts), x = partE(ts); if (!ids.length) return '';
  return `<section class="card"><h2>Conquête des écoles</h2><p class="mut" style="margin-bottom:14px">${NOTE_E}</p>${figs([[W.dis, aff(a.dis)], ['Variation', vsg(a.disV)], [W.ass, aff(a.ass)], [W.qua, aff(a.qua)], ['Repentances', aff(a.rep)], [W.A.int, aff(a.int)], ['Baptêmes', aff(a.bap)], ['Part dans les zones', x ? `${aff(r1(x[0] / x[1] * 100))} %` : '–']])}${g ? btn('gecole', 'Analyser les écoles') : '<a class="btn" href="#g_ecoles-bilan">Voir le bilan des écoles</a>'}</section>`;
}
/* une ligne de la liste, avec le bouton pour modifier l'entité sans l'ouvrir */
const ligU = (u, l) => `<div class="rwe" ${dq(unite(u).nom, unite(u).dir)}>${l}${ecrit() ? btn('modif', 'Modifier', `data-u="${E(u)}" aria-label="Modifier ${E(unite(u).nom)}"`) : ''}</div>`;
const VB = {
  belier: () => fil('Accueil', 'accueil') + `<div class="vh"><h1>CR trimestriel Bélier</h1></div>${chq('Chercher une zone, une école, un dirigeant')}${pqr}<div class="tiles home quat">${Object.entries(GRP).map(([k, g]) => `<a class="tile" style="--c:${g.c}" href="#g_${k}">${g.i}<b>${g.n}<small>${g.s || `${ents('g_' + k).length} ${g.u}s`}</small></b></a>`).join('')}<a class="tile glob" href="#belier-bilan">${ICB}<b>Bilan du trimestre<small>Les écoles y sont, sans être additionnées</small></b></a></div>`,
  groupe(p) {
    const g = GRP[p.slice(2)], t = TM(), l = ents(p), n = l.filter(u => trim(u, t).statut === 'termine').length, ret = Object.keys(D.unites).filter(i => unite(i).esp === 'belier' && unite(i).grp === p.slice(2) && unite(i).supprime);
    return fil('CR trimestriel Bélier', 'belier') + `<div class="vh"><div><h1>${g.n}</h1>${g.s ? `<p class="mut">${g.s}</p>` : ''}</div><div class="acts">${creerB(p.slice(2))}${navT()}</div></div>${p === 'g_axes' ? noteR() : ''}${chq(`Chercher dans ${g.n}`)}<p class="nbcr"><b>${n}</b> CR ${n > 1 ? 'enregistrés' : 'enregistré'} sur <b>${l.length}</b></p><section class="sec">${l.map(u => { const s = trim(u, t).statut === 'termine'; return ligU(u, `<a class="row rs" href="#u_${E(u)}"><span><b>${E(unite(u).nom)}</b><small>${E(unite(u).dir || mots(p).un + ' à renseigner')}</small></span>${chipT(u, t)}<span class="go">Ouvrir</span></a>`); }).join('') || '<p class="empty">La liste est vide.</p>'}</section>${pqr}
    <div class="acts"><a class="btn pri" href="#${p}-bilan">Bilan du groupe</a>${ecole(p) ? '' : `<a class="btn" href="#${p}-mois">Effectifs mensuels</a>`}</div>${ret.length ? `<details class="plus"><summary>Dans la corbeille (${ret.length})</summary>${ret.map(i => `<div class="row"><span><b>${E(unite(i).nom)}</b></span>${btn('remettre', 'Restaurer', `data-u="${E(i)}"`)}</div>`).join('')}</details>` : ''}`;
  },
  entite(p) {
    const u = p.slice(2), t = TM(), n = rubT(u, t).filter(Boolean).length;
    return fil(gr(u).n, 'g_' + unite(u).grp) + `<div class="vh"><div><h1>${E(unite(u).nom)}</h1><p class="mut">${E(unite(u).dir || mots(p).un + ' à renseigner')} ${chipT(u, t)}</p></div><div class="acts">${btn('modif', 'Modifier', `data-u="${E(u)}"`)}${navT()}</div></div><div class="tiles home duo"><a class="tile" style="--c:${gr(u).c}" href="#${p}-saisie">${ICS}<b>${'Saisie'}</b><span>${n ? `${n} ${n > 1 ? 'rubriques remplies' : 'rubrique remplie'} sur 6` : 'Remplir le bilan trimestriel'}</span></a><a class="tile" href="#${p}-bilan">${ICB}<b>${'Bilan'}</b><span>Voir les chiffres par trimestre, année ou période</span></a></div>`;
  },
  saisie(p) {
    const W = mots(p), u = p.slice(2), t = TM(), r = trim(u, t), ms = moisT(t), n = S.et, ok = rubT(u, t), c = calculs(u, t), C = (k, l, d, w, note) => champ(r, k, l, w ?? 1, d, note), a = lit(r, 'act') || {}, av = (x, y, m) => a[x] > a[y] && a[y] != null ? `<p class="note"><b>À vérifier.</b> ${m}</p>` : '';
    const spi = q => `<p class="q">${E(titreCR(u, q))}</p><p class="mut">${role(u, q)}</p>${ms.map((m, i) => `<h3>${nM(m)}</h3><div class="grp sept">${CRK.map(k => C(`cr${q}.m${i}.${k}`, k, '', 0)).join('')}</div>`).join('')}<h3>Livres entièrement lus de ${nM(ms[0]).toLowerCase()} à ${nM(ms[2]).toLowerCase()}</h3>${[...LIVK].slice(0, Math.max(6, [...LIVK].findLastIndex(k => garni(r['liv' + q]?.['l' + k])) + 3)).map((k, i) => `<div class="grp deux" style="margin-bottom:10px">${C(`liv${q}.l${k}.t`, `Titre ${i + 1}`, '', 0)}${C(`liv${q}.l${k}.a`, 'Auteur', '', 0)}</div>`).join('')}`;
    const txt = n === 7 ? msgTrim(u, t) : '', corps = [
      () => `<p class="q">Effectifs</p>${(z => z.effFin == null ? '' : `<p class="note"><b>Effectifs mensuels :</b> ${aff(z.effFin)} ${z.effFin > 1 ? 'personnes' : 'personne'} dans ${pl(liste('a_' + u, ms).length, infoE('a_' + u).u)}, ${finL(ms)}.</p>`)(agg(liste('a_' + u, ms), ms))}${Object.entries(W.E).map(([k, l]) => { const rep = r.eff?.[k]?.a == null && debut(u, t, k) != null; return `<h3>${l}</h3>${k === 'qua' && W.quaD ? `<p class="mut sm" style="margin:-6px 0 10px">${W.quaD}</p>` : ''}<div class="grp">${C(`eff.${k}.a`, 'Fin ' + nM(addM(t, -1)).toLowerCase(), debut(u, t, k), 1, rep ? '<span class="calc">Repris du trimestre précédent</span>' : '')}${C(`eff.${k}.f`, 'Fin ' + nM(ms[2]).toLowerCase())}${k === 'qua' ? C('eff.qua.t', W.quaT) : ''}<div class="f"><span>Variation</span><b class="num" style="font-size:26px" data-calc="v-${k}">${c['v-' + k]}</b></div></div>`; }).join('')}`,
      () => `<p class="q">Nombre de jeûnes complets</p><h3>${W.chef}</h3><div class="grp j">${Object.entries(JT).map(([k, l]) => C('jd.' + k, l)).join('')}</div><h3>Les autres</h3><div class="grp j">${Object.entries(JT).map(([k, l]) => C('ja.' + k, l)).join('')}</div><p class="mut" style="display:flex;flex-wrap:wrap;gap:4px 16px"><b>Total</b>${Object.keys(JT).map(k => calc('j-' + k, c['j-' + k])).join('')}</p>
        <h3>Évangélisation en salle</h3>${av('salE', 'salI', 'Il y a plus d’engagés que d’invités.')}<div class="grp">${C('act.salN', 'Nombre')}${C('act.salI', ecole(p) ? W.A.salI : 'Total invités')}${C('act.salE', 'Total engagés')}</div><h3>Autres actions évangéliques</h3><p class="mut sm">Plein air, sorties massives, etc.</p>${av('actE', 'actC', 'Il y a plus d’engagés que de contactés.')}<div class="grp">${C('act.actN', 'Nombre d’actions')}${C('act.actC', ecole(p) ? W.A.actC : 'Total contactés')}${C('act.actE', 'Total engagés')}</div>
        <h3>Résultats</h3><div class="grp j">${['rep', 'int', 'bap', 'bri'].map(k => C('act.' + k, W.A[k])).join('')}</div><h3>${W.vie}</h3>${NOMS.map(k => `<div class="nn">${C('act.' + k, ACT[k])}${C('noms.' + k, 'Les noms', '', 0)}</div>`).join('')}`,
      () => `<p class="q">Finances</p><p class="mut">Pour chaque mois : l’effectif, puis le nombre de frères qui ont donné. Le pourcentage se calcule seul.</p>${ms.map((m, i) => `<h3>${nM(m)}</h3><div class="grp j">${C(`fin.m${i}.e`, 'Effectif')}${Object.entries(FI).map(([k, l]) => C(`fin.m${i}.n.${k}`, l, null, 1, calc(`p-${i}-${k}`, c[`p-${i}-${k}`]))).join('')}</div>`).join('')}<h3>Somme par rubrique (F CFA)</h3><div class="grp j">${Object.entries(FI).map(([k, l]) => C('som.' + k, l)).join('')}</div><p class="nbcr">Total du trimestre : <b data-calc="som">${c.som}</b></p>`,
      () => `<p class="q">Témoignages retenus</p><div class="grp deux">${zone(r, 'tem.a', 'Témoignage 1', 6)}${zone(r, 'tem.b', 'Témoignage 2', 6)}</div><p class="q" style="margin-top:22px">Plan de conquête, ${nomT(addM(t, 3))}</p>${garni(trim(u, addM(t, -3)).plan) ? `<p class="note"><b>Prévu pour ce trimestre :</b> ${E(trim(u, addM(t, -3)).plan)}</p>` : ''}${zone(r, 'plan', 'Ce que vous prévoyez', 7)}<p class="q" style="margin-top:22px">Remarques</p>${zone(r, 'note', 'Précisions sur les chiffres de ce CR', 4)}`,
      () => spi(1), () => spi(2),
      () => `<p class="q">${r.statut === 'termine' ? 'Ce CR est enregistré. Vous pouvez encore le corriger.' : 'Vérifiez, puis enregistrez le CR.'}</p><div class="chk">${ETP.slice(0, 6).map((l, i) => `<button type="button" data-a="et" data-n="${i + 1}" class="${ok[i] ? 'ok' : ''}"><i>${ok[i] ? '✓' : i + 1}</i><span>${i > 3 ? E(titreCR(u, i - 3)) : l}</span><em>${ok[i] ? 'Rempli' : 'À compléter'}</em></button>`).join('')}</div><h3>Le message à envoyer</h3><pre class="msg">${E(txt).replace(/\*([^*\n]+)\*/g, '<b>$1</b>')}</pre><div class="acts">${btn('envoyer', 'Envoyer', `data-p="${E(p)}"`, 'pri')}${btn('export', 'Word, PDF, Excel', `data-t="${E(p)}"`)}</div>`
    ][n - 1]();
    return fil(E(unite(u).nom), p) + `<div class="vh"><div><h1>${E(unite(u).nom)} : saisie</h1><p class="mut">Bilan trimestriel ${chipT(u, t)}</p></div>${navT()}</div><nav class="etapes sept7" aria-label="Rubriques du CR">${ETP.map((l, i) => `<button type="button" data-a="et" data-n="${i + 1}" class="${ok[i] ? 'ok' : ''}" ${n === i + 1 ? 'aria-current="step"' : ''}><i>${ok[i] ? '✓' : i + 1}</i>${l}</button>`).join('')}</nav>${r.note && (n === 1 || n === 7) ? `<p class="note"><b>Remarques :</b> ${E(r.note)}</p>` : ''}<section class="card pas">${corps}</section>
    <div class="foot">${n > 1 ? btn('et', 'Précédent', `data-n="${n - 1}"`) : `<a class="btn" href="#${p}">Retour</a>`}<span class="sv" id="sv"></span>${n < 7 ? btn('et', 'Suivant', `data-n="${n + 1}"`, 'pri gros') : r.statut === 'termine' ? btn('finir', 'Remettre en cours', 'data-s="cours"') : btn('finir', 'Enregistrer le CR', 'data-s="termine"', 'pri gros')}</div>`;
  },
  bilan(p) {
    const W = mots(p), [ts, per] = perT(), ids = ents(p, ts), a = aggT(ids, ts), seul = p.startsWith('u_'), L = ligT(p), muet = seul || ts.length > 1 ? [] : ids.filter(u => !garniT(u, TM())), tx = f => ids.flatMap(u => ts.flatMap(t => f(trim(u, t)).filter(garni).map(x => `<tr><td class="l"><b>${E(unite(u).nom)}</b><br><small class="mut">${nomT(t)}</small></td><td class="l" style="white-space:pre-line">${E(x)}</td></tr>`))).join(''), tem = tx(r => [r.tem?.a, r.tem?.b]), plan = tx(r => [r.plan]);
    return (p === 'belier' ? fil('CR trimestriel Bélier', 'belier') : fil(E(nomP(p)), p)) + `<div class="vh"><div><h1>${E(p === 'belier' ? 'CR trimestriel Bélier' : nomP(p))} : bilan</h1>${seul ? `<p class="mut">${E(unite(p.slice(2)).dir || '')}</p>` : ''}</div>${btn('export', 'Word, PDF, Excel', `data-t="${E(p)}"`, 'pri')}</div>${barT(per)}
    ${figs([[W.dis, aff(a.dis)], ['Variation', vsg(a.disV)], [W.ass, aff(a.ass)], [W.qua, aff(a.qua) + (a.quaT != null ? `<small>sur ${aff(a.quaT)}</small>` : '')], ['Repentances', aff(a.rep)], ['Intégrés', aff(a.int)], ['Baptêmes', aff(a.bap)], ['Finances', argent(a.som)]])}${W.quaD ? `<p class="mut sm" style="margin:-14px 0 20px">${W.quaD}</p>` : ''}
    ${muet.length ? `<p class="note"><b>Rien de saisi pour ce trimestre (${muet.length}) :</b> ${muet.map(u => E(unite(u).nom)).join(', ')}.</p>` : ''}
    ${L.some(z => z[1].dis != null) ? `<section class="card"><h2>${W.dis} ${seul ? 'par trimestre' : 'par entité'}</h2>${barres(L.filter(z => z[1].dis != null).map(([n, b]) => [n, b.dis]))}</section>` : ''}
    ${tabT(p).map(([h, col]) => `<section class="sec"><h2>${h}</h2><div class="scroll"><table><thead><tr><th>${seul ? 'Trimestre' : 'Entité'}</th>${col.map(z => `<th>${z[1]}</th>`).join('')}</tr></thead><tbody>${L.map(([n, b, u], i) => (p === 'belier' && (!i || unite(L[i - 1][2]).grp !== unite(u).grp) ? `<tr class="cat"><td colspan="${col.length + 1}">${GRP[unite(u).grp]?.n || 'Autres'}</td></tr>` : '') + `<tr><td>${u ? `<a href="#u_${E(u)}" style="color:inherit">${E(n)}</a>` : E(n)}</td>${col.map(([k]) => `<td>${cellT(k, b[k])}</td>`).join('')}</tr>`).join('')}${seul ? (f => f ? `<tr class="tot"><td>${f.t}<small>${f.n}</small></td>${f.c.map(z => `<td>${cellT(z.k, z.v)}${z.x ? `<small>${z.x}</small>` : ''}</td>`).join('')}</tr>` : '')(finT(p.slice(2), col)) : `<tr class="tot"><td>${p === 'belier' ? 'Total sans les écoles' : 'Total'}</td>${col.map(([k]) => `<td>${cellT(k, a[k])}</td>`).join('')}</tr>`}${(e => e.length ? `<tr class="cat"><td colspan="${col.length + 1}">Écoles, déjà comptées dans les zones</td></tr>${e.map(([n, b, u]) => `<tr><td><a href="#u_${E(u)}" style="color:inherit">${E(n)}</a></td>${col.map(([k]) => `<td>${cellT(k, b[k])}</td>`).join('')}</tr>`).join('')}` : '')(ligE(p, ts))}</tbody></table></div>${seul && h === 'Effectifs' && ruptT(p.slice(2)) ? `<p class="note" style="margin-top:10px"><b>À savoir :</b> ${ruptT(p.slice(2))}</p>` : ''}</section>`).join('')}
    ${ecole(p) ? `<p class="note">${NOTE_E}</p>` : ''}${p === 'belier' ? blocE(ts) : ''}${tem ? `<section class="sec"><h2>Témoignages</h2><table><tbody>${tem}</tbody></table></section>` : ''}${plan ? `<section class="sec"><h2>Plans de conquête</h2><table><tbody>${plan}</tbody></table></section>` : ''}`;
  }
};
/* ---------- Effectifs mensuels des zones, départements et axes : la somme de leurs assemblées ---------- */
const ART = { zones: ['une zone', 'la zone'], ecoles: ['une école', 'l’école'], axes: ['un axe', 'l’axe'], deps: ['un département', 'le département'] };
const creerB = (g, c = '') => ecrit() ? btn('ajout', `+ Créer ${ART[g][0]}`, `data-e="g_${g}"`, c) : '';
/* localités pas encore rattachées à un axe : on propose de les ranger là où l'on voit les axes */
const tmpU = () => Object.keys(D.unites).find(i => unite(i).tmp && !unite(i).supprime);
const noteR = () => { const t = tmpU(), l = t ? assB(t) : [], n = sum(l.map(u => connu(u, derM() || S.m)?.n)); return l.length && ecrit() ? `<p class="note"><b>${l.length > 1 ? `${l.length} villages ne sont pas encore rangés` : 'Un village n’est pas encore rangé'} dans un axe</b>${n == null ? '' : ` (${pl(n, 'personne')})`}. ${btn('rang', 'Ranger les villages', `data-de="${E(t)}"`, 'pri')}</p>` : ''; };
const ORDM = ['zones', 'axes', 'deps'], assE = (u, ms) => liste('a_' + u, ms);
const entsM = (p, ms) => Object.keys(D.unites).filter(i => { const x = unite(i); return x.esp === 'belier' && ORDM.includes(x.grp) && (p === 'belier' || p === 'g_' + x.grp) && (x.tmp && !x.supprime ? assE(i, ms).length > 0 : !x.supprime || assE(i, ms).some(a => ms.some(m => aEff(a, m)))); })
  .sort((a, b) => ORDM.indexOf(unite(a).grp) - ORDM.indexOf(unite(b).grp) || !!unite(a).tmp - !!unite(b).tmp || (unite(a).ordre ?? 999) - (unite(b).ordre ?? 999) || unite(a).nom.localeCompare(unite(b).nom, 'fr', { numeric: true }));
const aggM = (p, ms) => agg(entsM(p, ms).flatMap(u => assE(u, ms)), ms), nomM = p => p === 'belier' ? 'Zones, axes et départements' : GRP[p.slice(2)].n;
function partiesM(p) {
  const [ms, per] = periode(), ids = entsM(p, ms), li = (t, a, n) => [t, n, ...EFF.map(k => vs(k, a[k]))], det = ids.flatMap(u => assE(u, ms).map(a => [unite(u).nom, unite(a).nom, ...EFF.map(k => vs(k, agg([a], ms)[k]))]));
  return [{ nom: 'Effectifs mensuels', blocs: [{ t: 'titre', x: `Effectifs : ${nomM(p)}`.toUpperCase() }, { t: 'p', x: per }, tbl(['Entité', 'Assemblées ou localités', ...EFF.map(k => libE(k, ms))], [...ids.map(u => li(unite(u).nom, agg(assE(u, ms), ms), assE(u, ms).length)), li('Total', aggM(p, ms), sum(ids.map(u => assE(u, ms).length)))], { total: true }), ...(t => t ? [{ t: 'p', x: 'Total incomplet : ' + t }] : [])(couvT(ids, ms)), ...(t => t ? [{ t: 'p', x: 'Début incomplet : ' + t }] : [])(debT(ids, ms)), ...(t => t ? [{ t: 'p', x: 'À compléter : ' + t }] : [])(recT(ids.flatMap(u => assE(u, ms)), ms)), ...(t => t ? [{ t: 'p', x: 'Remarque : ' + t }] : [])(notR(ids.map(u => 'a_' + u), ms)), ...((b, t) => b ? [{ t: 'h', x: 'Mois par mois' }, b, ...(t ? [{ t: 'p', x: t }] : [])] : [])(ms.length > 1 && tbMois(ids.flatMap(u => assE(u, ms)), ms), noteMo(ids.flatMap(u => assE(u, ms)), ms)), ...(l => l.length ? [{ t: 'h', x: 'Adultes, agneaux et intégrés' }, tbl(['Entité', ...Object.values(ZC)], [...l, ['Total', ...Object.keys(ZC).map((k, i) => vs('', sum(l.map(x => x[i + 1] === '' ? null : x[i + 1]))))]], { total: true })] : [])(ids.map(u => [u, zoneZ('a_' + u, ms)]).filter(x => !zVide(x[1])).map(([u, z]) => [unite(u).nom, ...Object.keys(ZC).map(k => vs('', z[k]))])), ...(det.length ? [{ t: 'h', x: 'Détail' }, tbl(['Entité', 'Assemblée ou localité', ...EFF.map(k => libE(k, ms))], [...det, li('Total', aggM(p, ms), det.length)], { total: true })] : [])] }];
}
function msgM(p) {
  const [ms, per] = periode(), ids = entsM(p, ms), a = aggM(p, ms);
  return ['*EFFECTIFS MENSUELS*', p === 'belier' ? ESP.eglise.n : GRP[p.slice(2)].n, per, '', ...EFF.map(q => `${libE(q, ms)} : *${val(q, a[q])}*`), ...(t => t ? ['', 'Total incomplet : ' + t] : [])(couvT(ids, ms)), ...(t => t ? ['', 'À compléter : ' + t] : [])(recT(ids.flatMap(u => assE(u, ms)), ms)), ...ORDM.flatMap(g => { const l = ids.filter(u => unite(u).grp === g && assE(u, ms).length); return l.length ? ['', `*${GRP[g].n}*`, ...l.map(u => { const z = agg(assE(u, ms), ms); return `• ${unite(u).nom} : ${aff(z.effFin)}${z.vari ? ` (${val('vari', z.vari)})` : ''}`; })] : []; })].join('\n');
}
const lienM = (p, b) => p === 'belier' ? `eglise-effectifs${b ? '-bilan' : ''}` : `${p}-mois${b ? 'bilan' : ''}`;
/* accueil des effectifs : les trois groupes, puis le bilan de l'ensemble */
const vueE = () => fil(ESP.eglise.n, 'eglise') + `<div class="vh"><div><h1>Effectifs mensuels</h1><p class="mut">Choisissez un groupe, puis écrivez l’effectif de chaque assemblée ou localité.</p></div>${lienBase}</div>${chq('Chercher une zone, une assemblée, un dirigeant')}${pqr}<div class="tiles home tri3">${ORDM.map(g => { const l = entsM('g_' + g, [S.m]), m = S.m > derM() && derM() ? derM() : S.m, t = aggM('g_' + g, [m]).effFin; return `<a class="tile" style="--c:${GRP[g].c}" href="#g_${g}-mois">${GRP[g].i}<b>${GRP[g].n}<small>${pl(l.filter(u => !unite(u).tmp).length, GRP[g].u)}${t == null ? '' : `, effectif ${aff(t)} fin ${lmi(m)}`}</small></b></a>`; }).join('')}<a class="tile glob" href="#eglise-effectifs-bilan">${ICB}<b>Bilan des effectifs<small>Tous les groupes réunis</small></b></a></div>`;
function vueM(p) {
  const ms = [S.m], ids = entsM(p, ms), a = aggM(p, ms), muet = ids.filter(u => assE(u, ms).length && !assE(u, ms).every(x => rap(x, S.m).x?.effFin != null));
  return fil(PART.effectifs.t, 'eglise-effectifs') + `<div class="vh"><div><h1>${p === 'belier' ? 'Effectifs' : nomM(p)} : saisie</h1><p class="mut">Effectifs mensuels par assemblée</p></div><div class="acts">${p === 'belier' ? '' : creerB(p.slice(2))}${nav(lm(S.m), 'Mois')}</div></div>${p === 'belier' ? '' : barC(p.slice(2))}${p === 'g_axes' || p === 'belier' ? noteR() : ''}${chq(`Chercher dans ${p === 'belier' ? 'les effectifs' : nomM(p)}`)}${derN(ids.flatMap(u => assE(u, ms)), ms)}${a.effFin == null ? '' : `<p class="nbcr">Total fin ${lmi(S.m)} : <b>${aff(a.effFin)}</b><small>${a.vari == null ? '' : `Variation ${val('vari', a.vari)}`}</small></p>`}
  ${muet.length ? `<p class="note"><b>À compléter pour ce mois (${muet.length}) :</b> ${muet.map(u => E(unite(u).nom)).join(', ')}.${a.effFin == null ? '' : ' Leur dernier effectif connu est compté dans le total.'}</p>` : ''}
  ${ORDM.map(g => [g, ids.filter(u => unite(u).grp === g)]).filter(z => z[1].length).map(([g, l]) => `<section class="sec">${p === 'belier' ? `<h2>${GRP[g].n}</h2>` : ''}${l.map(u => { const z = agg(assE(u, ms), ms), n = assE(u, ms).length; return ligU(u, `<a class="row rs" href="#u_${E(u)}-mois"><span><b>${E(unite(u).nom)}</b><small>${n ? pl(n, infoE('a_' + u).u) : infoE('a_' + u).U + 's à ajouter'}</small></span><span class="sm num"><b>${z.effFin == null ? '' : aff(z.effFin)}</b>${z.vari ? ` (${val('vari', z.vari)})` : ''}</span><span class="go">Saisir</span></a>`); }).join('')}</section>`).join('')}${pqr}<div class="acts"><a class="btn pri" href="#${lienM(p, 1)}">Voir le bilan</a></div>`;
}
function vueMB(p) {
  const [ms, per] = periode(), ids = entsM(p, ms), a = aggM(p, ms), li = (t, i, c = '') => { const b = agg(i, ms); return `<tr${c}><td>${t}</td>${EFF.map(q => `<td>${val(q, b[q])}</td>`).join('')}</tr>`; }, tous = l => l.flatMap(u => assE(u, ms));
  const c = a.effFin == null && a.nouv == null ? '' : (t => t ? `<p class="note"><b>Total incomplet :</b> ${E(t)}</p>` : '')(couvT(ids, ms)) + (t => t ? `<p class="note"><b>Début incomplet :</b> ${E(t)}</p>` : '')(debT(ids, ms)) + recN(tous(ids), ms) + notH(ids.map(u => 'a_' + u), ms) + figs(EFF.map(q => [libE(q, ms), val(q, a[q])])) + `<div class="g2"><section class="card"><h2>${p === 'belier' ? 'Effectif par groupe' : `Effectif par ${GRP[p.slice(2)].u}`}</h2>${barres(p === 'belier' ? ORDM.map(g => [GRP[g].n, aggM('g_' + g, ms).effFin]) : ids.map(u => [unite(u).nom, agg(assE(u, ms), ms).effFin]))}</section><section class="card"><h2>Effectif ${colP().t}</h2>${colonnes(colP().l.map(z => aggM(p, z[1]).effFin), aff, colP().l.map(z => z[0]))}</section></div>
    ${ORDM.map(g => [g, ids.filter(u => unite(u).grp === g)]).filter(z => z[1].length).map(([g, l]) => `<section class="sec"><h2>${GRP[g].n}</h2><div class="scroll"><table><thead><tr><th>${GRP[g].U}</th><th>Début</th><th>${finL(ms).replace('fin', 'Fin')}</th><th>Variation</th><th>Nouveaux</th></tr></thead><tbody>${l.map(u => li(`<a href="#u_${E(u)}-moisbilan" style="color:inherit">${E(unite(u).nom)}</a>`, assE(u, ms))).join('')}${li('Total', tous(l), ' class="tot"')}</tbody></table></div></section>`).join('')}${vueTb('Mois par mois', ms.length > 1 && tbMois(tous(ids), ms), noteMo(tous(ids), ms))}`;
  return fil(p === 'belier' ? PART.effectifs.t : nomM(p), p === 'belier' ? 'eglise-effectifs' : lienM(p)) + `<div class="vh"><div><h1>${p === 'belier' ? 'Effectifs' : nomM(p)} : bilan</h1><p class="mut">${p === 'belier' ? nomM(p) : 'Effectifs mensuels par assemblée'}</p></div><div class="acts">${c ? envoi(`data-g="${p}"`) + btn('export', 'Word, PDF, Excel', `data-t="m_${p}"`) : ''}${plusB(`data-t="m_${p}"`)}</div></div>${barre(per)}${c || `<p class="empty">Rien de saisi pour ${pourP(per)}. <a href="#${lienM(p)}" style="color:inherit">Aller à la saisie</a></p>${derN(tous(ids), ms)}`}`;
}
/* ---------- Base des assemblées : une page par zone, axe ou département ----------
   Rien n'est saisi deux fois : les noms et contacts sont ceux des assemblées (« unites »), les chiffres ceux des effectifs du mois (« rapports »), les listes celles des membres. */
const mB = () => S.mb || derM() || S.m, assB = e => liste('a_' + e, []);
/* adultes et agneaux du mois ; à défaut, ceux de la liste des membres si elle est complète et donne le même total */
function adAg(u, m) {
  const x = rap(u, m).x || {}; if (x.adu != null || x.agn != null) return { adu: x.adu ?? null, agn: x.agn ?? null };
  const l = m >= derM() && aMembres() ? lignesM(u) : [], n = AGE.map(t => l.filter(([, y]) => y.a === t).length); return l.length && n[0] + n[1] === l.length && connu(u, m)?.n === l.length ? { adu: n[0], agn: n[1], liste: true } : { adu: null, agn: null };
}
function totB(ids, m) {
  const a = ids.map(u => adAg(u, m)), k = a.filter(x => x.adu != null && x.agn != null), z = ids.length && ids.length === assB(unite(ids[0]).esp.slice(2)).length ? zMois(unite(ids[0]).esp, m) : {}, t = { eff: sum(ids.map(u => connu(u, m)?.n)), adu: sum(k.map(x => x.adu)), agn: sum(k.map(x => x.agn)), part: k.length && k.length < ids.length ? k.length : 0 };
  return k.length < ids.length && z.adu != null && z.agn != null ? { ...t, adu: z.adu, agn: z.agn, part: 0, ent: true } : t;
}
const navB = () => { const m = mB(); return `<div class="mo mn"><button type="button" data-a="pasb" data-n="-1" aria-label="Mois précédent">‹</button><span class="prd"><select data-prb="mo" aria-label="Mois">${MOIS.map((x, i) => `<option value="${p2(i + 1)}" ${p2(i + 1) === m.slice(5) ? 'selected' : ''}>${x}</option>`).join('')}</select><select data-prb="an" aria-label="Année">${annees().map(y => `<option ${y === m.slice(0, 4) ? 'selected' : ''}>${y}</option>`).join('')}</select></span><button type="button" data-a="pasb" data-n="1" aria-label="Mois suivant">›</button></div>`; };
const lienBase = '<a class="btn bas" href="#base">Base des assemblées</a>', CB = [['nom', 'nom'], ['sz', 'sous-zone'], ['dir', 'dirigeant'], ['contact', 'contact du dirigeant'], ['tres', 'trésorier'], ['tresC', 'contact du trésorier']], CBN = [['adu', 'adultes'], ['agn', 'agneaux'], ['effFin', 'effectif total']];
function vueBase() {
  const m = mB(), G1 = ORDM.map(g => [g, entsM('g_' + g, [m]).filter(e => !unite(e).supprime)]), ids = G1.flatMap(z => z[1]).flatMap(assB), r = k => `${ids.filter(u => unite(u)[k]).length}<small>sur ${aff(ids.length)}</small>`;
  return fil('Accueil', 'accueil') + `<div class="vh"><div><h1>Base des assemblées</h1><p class="mut">Dirigeants, trésoriers, effectifs et listes, par zone, axe et département</p></div>${navB()}</div>` + figs([['Assemblées et localités', aff(ids.length)], [`Effectif fin ${lmi(m)}`, aff(totB(ids, m).eff)], ['Dirigeants renseignés', r('dir')], ['Trésoriers renseignés', r('tres')]]) + chq('Chercher une zone, une assemblée, un dirigeant') + noteR() +
    G1.map(([g, l]) => `<section class="sec"><div class="ch"><h2>${GRP[g].n}</h2>${creerB(g)}</div>${l.map(e => { const a = assB(e), n = aMembres() ? a.filter(u => lignesM(u).length).length : 0, t = totB(a, m).eff, U = infoE('a_' + e).u; return `<a class="row rs" href="#b_${E(e)}" ${dq(unite(e).nom, unite(e).dir)}><span><b>${E(unite(e).nom)}</b><small>${E(unite(e).dir || (unite(e).tmp ? '' : 'Dirigeant à renseigner'))}</small><small>${a.length ? pl(a.length, U) + (n ? `, ${n} avec la liste des membres` : '') : `Aucune ${U} pour l’instant`}</small></span><span class="num"><b>${t == null ? '' : aff(t)}</b></span><span class="go">Ouvrir</span></a>`; }).join('')}</section>`).join('') + pqr;
}
/* ce qui mérite un coup d'œil sur une ligne : rien n'est corrigé tout seul */
function ctlB(u, m) {
  const x = rap(u, m).x || {}, c = connu(u, m), n = m >= derM() && aMembres() ? lignesM(u).length : 0; /* la liste est celle d'aujourd'hui : on ne la compare pas à un mois passé */
  return [x.adu != null && x.agn != null && c && x.adu + x.agn !== c.n && `${aff(x.adu)} + ${aff(x.agn)} = ${aff(x.adu + x.agn)}, pas ${aff(c.n)}`, n && c && n !== c.n && `${pl(n, 'nom')} dans la liste, effectif ${aff(c.n)}`].filter(Boolean).map(t => `<small class="neg">${t}</small>`).join('');
}
const piedB = (ids, m) => { const t = totB(ids, m), c = v => `<td class="nbx"><b>${v == null ? '–' : aff(v)}</b></td>`; return `<tr><td></td><td><b>Total</b></td><td colspan="5"><small>${t.ent ? 'Adultes et agneaux : chiffres donnés pour toute l’entité' : t.part ? `Adultes et agneaux : connus pour ${t.part} sur ${ids.length}` : ''}</small></td>${c(t.adu)}${c(t.agn)}${c(t.eff)}<td colspan="2"></td></tr>`; };
function vueBE(e) {
  const x = D.unites[e]; if (!x || x.esp !== 'belier' || !ORDM.includes(x.grp)) return fil('Base des assemblées', 'base') + '<p class="empty">Cette entité n’existe plus.</p>';
  const m = mB(), ids = assB(e), U = infoE('a_' + e), noms = aMembres();
  const li = (u, i) => { const y = unite(u), r = rap(u, m).x || {}, a = adAg(u, m), c = connu(u, m), ph = { adu: a.adu, agn: a.agn, effFin: c?.n }, l = noms ? lignesM(u).length : 0, d = `, ${E(y.nom)}`;
    return `<tr data-u="${E(u)}" id="asb-${E(u)}" ${dq(y.nom, y.dir, y.sz, y.tres)} class="${i && (unite(ids[i - 1]).sz || '') !== (y.sz || '') ? 'dg' : ''}"><td>${i + 1}</td>${CB.map(([k, t]) => `<td><input data-b="${k}" aria-label="${t.replace(/^./, q => q.toUpperCase())}${d}" ${/ntact|tresC/.test(k) ? 'inputmode="tel"' : ''} ${k === 'sz' ? 'list="lszb"' : ''} autocomplete="off" maxlength="120" value="${E(y[k] ?? '')}"></td>`).join('')}${CBN.map(([k, t]) => `<td class="nbx"><input data-bx="${k}" aria-label="${t.replace(/^./, q => q.toUpperCase())}${d}" inputmode="numeric" autocomplete="off" value="${E(r[k] ?? '')}" placeholder="${E(ph[k] ?? '')}"></td>`).join('')}<td class="lb">${noms ? `<a href="#l_${E(u)}">${l ? `Liste (${l})` : 'Créer la liste'}</a>` : ''}<span data-ct>${ctlB(u, m)}</span></td><td>${ecrit() ? `<button type="button" data-a="modif" data-u="${E(u)}" aria-label="Modifier, déplacer ou supprimer${d}">⋯</button>` : ''}</td></tr>`; };
  return fil('Base des assemblées', 'base') + `<div class="vh"><div><h1>${E(groupeT(e))}</h1><p class="mut">${x.tmp ? 'Groupe provisoire' : x.dir ? `Dirigeants : ${E(x.dir)}${x.contact ? ` · ${telU(x.contact)}` : ''}` : 'Dirigeant à renseigner'}</p></div><div class="acts">${ecrit() ? btn('modif', x.tmp ? 'Modifier' : `Modifier ${ART[x.grp][1]}`, `data-u="${E(e)}"`) : ''}${ids.length ? rangB(`data-de="${E(e)}"`, x.tmp ? 'Ranger dans un axe' : `Déplacer des ${U.u}s`, x.tmp ? 'pri' : '') : ''}${navB()}</div></div>` + (!ids.length ? `<div class="empty"><p style="margin-bottom:14px">Aucune ${U.u} n’est encore enregistrée ici.</p>${ecrit() ? `<div class="acts" style="justify-content:center">${rangB(`data-v="${E(e)}"`, 'Y ranger des villages ou assemblées déjà enregistrés', 'pri')}${btn('ajout', `Ajouter une nouvelle ${U.u}`, `data-e="a_${E(e)}"`)}</div>` : ''}</div>` :
    `<div class="flt" style="align-items:center;margin-bottom:12px"><b>Toutes les ${U.u}s en un seul fichier</b><div class="acts">${btn('listf', 'PDF avec page de garde', `data-f="pdf" data-z="1" data-u="${E(e)}"`, 'pri')}${btn('listf', 'Excel', `data-f="xlsx" data-z="1" data-u="${E(e)}"`)}</div>${ids.length > 3 ? chq(`Chercher dans ${x.nom}`) : ''}</div>
<div class="scroll xl xb" data-p="${E(page)}"><table><thead><tr><th>N°</th><th>${U.U}</th><th>Sous-zone</th><th>Dirigeant</th><th>Contact du dirigeant</th><th>Trésorier</th><th>Contact du trésorier</th><th>Adultes</th><th>Agneaux</th><th>Effectif total<small>fin ${lmi(m)}</small></th><th>Membres</th><th></th></tr></thead><tbody>${ids.map(li).join('')}</tbody><tfoot id="xbt">${piedB(ids, m)}</tfoot></table></div><datalist id="lszb">${[...new Set(ids.map(u => unite(u).sz).filter(Boolean))].map(z => `<option value="${E(z)}">`).join('')}</datalist>
${ecrit() ? `<div class="acts">${btn('ajout', `+ Ajouter une ${U.u}`, `data-e="a_${E(e)}"`)}</div>` : ''}<p class="mut" style="margin-top:12px">${ecrit() ? 'Écrivez dans les cases, tout s’enregistre seul. ' : ''}Un chiffre en gris n’est pas encore saisi pour fin ${lmi(m)} : c’est le dernier effectif connu${noms ? ', ou le compte de la liste des membres' : ''}.</p>`);
}
const vueB = () => sub.startsWith('mois') && !ecole(page) && (!page.startsWith('u_') || D.unites[page.slice(2)]) ? !page.startsWith('u_') ? sub === 'mois' ? vueM(page) : vueMB(page) : sub === 'mois' ? V.effectifs(espC()) : V.bilan(espC(), 'effectifs') : page === 'belier' ? sub ? VB.bilan(page) : VB.belier() : page.startsWith('g_') ? sub ? VB.bilan(page) : VB.groupe(page) : D.unites[page.slice(2)] ? sub === 'saisie' ? VB.saisie(page) : sub ? VB.bilan(page) : VB.entite(page) : '<p class="empty">Cette fiche est introuvable.</p>';

/* ---------- CR global : visualiser, comparer et générer des bilans ----------
   Trois domaines, jamais additionnés entre eux : effectifs et vie de prière (Église de Yamoussoukro), CR Bélier (trimestriel).
   Un indicateur rend un nombre, ou [numérateur, dénominateur] pour un taux ou une moyenne : le total d'un taux se calcule sur les sommes.
   Une comparaison ne porte que sur les lignes qui ont un chiffre aux deux périodes. */
const G = () => S.g ||= { d: 'eff', p: 'belier', k: '', cmp: 'prec', inc: ['eff', 'vie', 'belier'], sec: ['retenir', 'cles', 'evol', 'detail'] };
const assG = i => deEnt(unite(i).esp) ? [i] : null;
const pcRat = (n, d) => n == null || !d ? null : [n, d];
const effG = (i, P) => agg(assG(i) || assE(i, P.ms), P.ms), belG = (i, P) => aggT([i], P.ts);
const vieG = (k, P) => seances('eglise', k, P.ms).map(z => z[1]);
/* en vue Mois, un total ; au-delà, une moyenne par réunion */
const moisG = () => perG('vie').ms.length === 1;
const moyG = (x, tot, moy) => { const l = (k, P) => vieG(k, P).map(a => a[x]).filter(z => z != null); return moisG() ? { t: tot, f: 'n', c: 1, v: (k, P) => sum(l(k, P)) } : { t: moy, f: 'm', c: 1, v: (k, P) => { const z = l(k, P); return pcRat(sum(z), z.length); } }; };
/* taux d'engagement : seules les paires complètes et cohérentes comptent */
const engG = (i, P) => { let n = 0, d = 0; for (const t of P.ts) { const a = trim(i, t).act || {}; for (const [x, y] of [['salE', 'salI'], ['actE', 'actC']]) if (a[x] != null && a[y] != null && a[x] <= a[y]) { n += a[x]; d += a[y]; } } return pcRat(n, d); };
const donG = (i, P) => { let n = 0, d = 0; for (const t of P.ts) for (const m of Object.values(trim(i, t).fin || {})) if (m?.e && m.n?.dim != null) { n += m.n.dim; d += m.e; } return pcRat(n, d); };
/* f : n nombre, p pourcentage, F somme, h durée, m moyenne ; st : photo à une date, et non un cumul ; c : chiffre clé */
function indG(d, p) {
  if (d === 'eff') return {
    fin: { t: 'Effectif', td: libE('effFin', perG('eff').ms), f: 'n', st: 1, c: 1, v: (i, P) => effG(i, P).effFin }, vari: { t: 'Variation de l’effectif', f: 'n', s: 1, c: 1, v: (i, P) => effG(i, P).vari },
    croi: { t: 'Taux de croissance', f: 'p', s: 1, c: 1, v: (i, P) => { const a = effG(i, P); return pcRat(a.vari, a.effAvant); } }, nouv: { t: 'Nouveaux frères', f: 'n', c: 1, v: (i, P) => effG(i, P).nouv },
    ...Object.fromEntries(Object.entries(ZC).map(([k, t]) => [k, { t, f: 'n', st: k !== 'int', v: (i, P) => assG(i) ? null : zoneZ('a_' + i, P.ms)[k] }]))
  };
  if (d === 'vie') return {
    n: { t: 'Nombre de réunions', f: 'n', c: 1, v: (k, P) => cnt(seances('eglise', k, P.ms)) || null }, moy: moyG('presents', PRES, preS(false)),
    min: { t: 'Temps total', f: 'h', c: 1, v: (k, P) => sum(vieG(k, P).map(a => a.minutes)) }, vol: { t: 'Volume de prière', f: 'h', c: 1, v: (k, P) => PART[k].ens ? null : sum(vieG(k, P).map(volume)) },
    ...Object.fromEntries(['adu', 'agn'].map(x => [x, moyG(x, `${CHN[x]} (total)`, `${CHN[x]} en moyenne`)])), ...Object.fromEntries(['inv', 'eng', 'nt', 'gue'].map(x => [x, { t: CHN[x], f: 'n', c: x === 'inv' || x === 'eng', v: (k, P) => sum(vieG(k, P).map(a => a[x])) }])),
    teng: { t: 'Engagés sur invités', f: 'p', v: (k, P) => { const l = vieG(k, P).filter(a => a.inv && a.eng != null && a.eng <= a.inv); return pcRat(sum(l.map(a => a.eng)), sum(l.map(a => a.inv))); } }
  };
  const W = mots(p), s = (k, t, x) => ({ t, f: 'n', v: (i, P) => belG(i, P)[k], ...x });
  return {
    dis: s('dis', W.dis, { st: 1, c: 1 }), croi: { t: `Croissance : ${W.dis.toLowerCase()}`, f: 'p', s: 1, c: 1, v: (i, P) => { const a = belG(i, P); return pcRat(a.disV, a.disA); } },
    ass: s('ass', W.ass, { st: 1, c: 1 }), qua: s('qua', W.qua, { st: 1 }), couv: { t: `Part atteinte : ${W.quaT.replace(/^Total (des )?/, '')}`, f: 'p', st: 1, v: (i, P) => { const a = belG(i, P); return pcRat(a.quaT == null ? null : a.qua, a.quaT); } },
    ...Object.fromEntries(Object.entries(W.A).map(([k, t]) => [k, s(k, t, { c: ['rep', 'int', 'bap'].includes(k) })])),
    eng: { t: 'Taux d’engagement', f: 'p', c: 1, v: engG }, tint: { t: 'Intégrés sur repentances', f: 'p', v: (i, P) => { const a = belG(i, P); return pcRat(a.rep == null ? null : a.int, a.rep); } },
    jeu: s('jeu', 'Jeûnes complets'), som: s('som', 'Finances', { f: 'F', c: 1 }), ...Object.fromEntries(Object.entries(FI).map(([k, t]) => [k, s(k, `${t} (somme)`, { f: 'F' })])), don: { t: 'Frères qui donnent la dîme', f: 'p', v: donG }
  };
}
const nG = x => Array.isArray(x) ? x[1] ? x[0] / x[1] : null : x ?? null;
const totG = l => { const b = l.filter(x => x != null); return !b.length ? null : Array.isArray(b[0]) ? [sum(b.map(x => x[0])), sum(b.map(x => x[1]))] : sum(b); };
const fG = (q, x, signe) => { const v = nG(x); if (v == null) return '–'; const a = Math.abs(v), t = q.f === 'p' ? `${aff(r1(a * 100))} %` : q.f === 'F' ? argent(Math.round(a)) : q.f === 'h' ? duree(Math.round(a)) : aff(q.f === 'm' ? r1(a) : a); return (v < 0 ? '-' : (signe || q.s) && v > 0 ? '+' : '') + t; };
const eG = (q, e) => e == null ? '–' : q.f === 'p' ? `${e < 0 ? '-' : e > 0 ? '+' : ''}${aff(r1(Math.abs(e) * 100))} point${Math.abs(e) >= .02 ? 's' : ''}` : e === 0 ? 'Stable' : fG(q, e, 1);
/* une période décalée de n fois sa longueur ; le CR Bélier va par trimestre */
function perG(d, n = 0, m0 = S.m) {
  if (libre()) { const tr = d === 'belier', b = x => addM(tr ? TM(x) : x, n), l = suite(b(S.du), b(S.au), tr ? 3 : 1); return { ms: tr ? l.flatMap(moisT) : l, ts: tr ? l : [...new Set(l.map(m => TM(m)))], n: nomLi(l[0], l.at(-1), tr ? nomT : lm) }; } /* ici n compte des mois */
  const an = S.per === 'an', tr = !an && (d === 'belier' || S.per === 'trim'), m = addM(m0, n * (an ? 12 : tr ? 3 : 1)), y = m.slice(0, 4), t = TM(m);
  const ms = an ? MOIS.map((_, i) => `${y}-${p2(i + 1)}`) : tr ? moisT(t) : [m];
  return { ms, ts: an ? [1, 4, 7, 10].map(i => `${y}-${p2(i)}`) : [t], n: an ? `Année ${y}` : tr ? nomT(t) : lm(m) };
}
const cmpG = d => libre() ? (n => perG(d, G().cmp === 'prec' || n > 12 ? -n : -12))(perG(d).ms.length) : perG(d, S.per === 'an' || G().cmp === 'prec' ? -1 : S.per === 'trim' || d === 'belier' ? -4 : -12);
const perimG = d => { const p = G().p; return d === 'vie' ? 'belier' : d === 'eff' && ecole(p) ? 'belier' : p.startsWith('u_') && !D.unites[p.slice(2)] ? 'belier' : p; };
function ligG(d, p, P) {
  if (d === 'vie') return Object.keys(PART).filter(k => !PART[k].eff); const u = p.slice(2);
  if (d === 'eff') return p.startsWith('u_') ? assE(u, P.ms) : entsM(p, P.ms); return p.startsWith('u_') ? [u] : ents(p, P.ts);
}
const auP = n => estLi(n) ? 'à la période ' + n.toLowerCase() : /^\d/.test(n) ? 'au ' + n : /^Année/.test(n) ? 'à l’' + n.toLowerCase() : 'à ' + n.toLowerCase();
const nomLG = (d, i) => d === 'vie' ? PART[i].t : unite(i).nom, unG = (d, p) => d === 'vie' ? 'sous-partie' : p.startsWith('u_') ? d === 'eff' ? infoE('a_' + p.slice(2)).u : 'entité' : p === 'belier' ? 'entité' : GRP[p.slice(2)].u;
const saisiG = (d, i, P) => d === 'vie' ? vieG(i, P).length > 0 : d === 'eff' ? (assG(i) || assE(i, P.ms)).some(a => P.ms.some(m => aEff(a, m))) : P.ts.some(t => garniT(i, t));
/* l'effectif reconduit ne sert de comparaison que s'il a déjà été saisi une fois, ce que garantit effEnd */
function calG(d, p, k, P = perG(d), C = cmpG(d)) {
  const q = indG(d, p)[k], l = [...new Set([...ligG(d, p, P), ...ligG(d, p, C)])].map(i => ({ i, n: nomLG(d, i), a: q.v(i, P), b: q.v(i, C) }));
  const deux = l.filter(x => nG(x.a) != null && nG(x.b) != null), A = totG(l.map(x => x.a)), B = totG(l.map(x => x.b)), a = nG(totG(deux.map(x => x.a))), b = nG(totG(deux.map(x => x.b)));
  for (const x of l) x.e = nG(x.a) != null && nG(x.b) != null ? nG(x.a) - nG(x.b) : null;
  if (d === 'vie') { const x = nG(A), y = nG(B), ok = x != null && y != null; return { q, l, A, B, e: ok ? x - y : null, r: ok && y > 0 ? (x - y) / y : null, nc: 0, na: 0 }; } /* une réunion absente est un vrai zéro : on compare les totaux */
  return { q, l, A, B, e: deux.length ? a - b : null, r: deux.length && b > 0 && q.f !== 'p' && !q.s ? (a - b) / b : null, nc: deux.length, na: l.filter(x => nG(x.a) != null).length };
}
/* évolution : 12 mois, ou 8 trimestres pour le Bélier et pour le choix « Trimestre », dans les années lues */
function evoG(d, p, k) {
  const q = indG(d, p)[k], y = +S.m.slice(0, 4), tr = d === 'belier' || (libre() ? S.du < addM(S.au, -12) : S.per !== 'mois'), out = [];
  if (libre()) { const l = perG(d)[tr ? 'ts' : 'ms'].filter(m => m <= NOWM), der = m => l.length ? l : [m]; return der(TM()).map(m => { const P = { ms: tr ? moisT(m).filter(x => d === 'belier' || (x >= S.du && x <= S.au)) : [m], ts: [TM(m)] }; return { c: tr ? `T${Math.ceil(+m.slice(5) / 3)}` : nM(m).slice(0, 1), y: m.slice(0, 4), n: tr ? nomT(m) : lm(m), v: totG(ligG(d, p, P).map(i => q.v(i, P))) }; }); }
  for (let n = tr ? -7 : -11; n <= 0; n++) {
    const fin = S.per === 'an' ? `${y}-12` : S.m, m = addM(fin, n * (tr ? 3 : 1)), t = TM(m); if (+m.slice(0, 4) < y - 1 || (tr ? t : m) > NOWM) continue;
    const P = { ms: tr ? moisT(t) : [m], ts: [t] }; out.push({ c: tr ? `T${Math.ceil(+m.slice(5) / 3)}` : MOIS[+m.slice(5) - 1].slice(0, 1), y: m.slice(0, 4), n: tr ? nomT(t) + (d === 'eff' && k !== 'nouv' && finP(P.ms) && finP(P.ms) !== P.ms[2] ? ` (${finL(P.ms)})` : '') : lm(m), v: totG(ligG(d, p, P).map(i => q.v(i, P))) });
  }
  return out;
}
const DOMG = { eff: ['Effectifs', 'Église de Yamoussoukro'], vie: ['Réunions et prière', 'Église de Yamoussoukro'], belier: ['CR trimestriel Bélier', 'Zones, écoles, axes, départements'] };
const nomPG = (d, p) => d === 'vie' ? 'Toutes les réunions' : p === 'belier' ? d === 'eff' ? 'Zones, axes et départements' : 'Bélier : zones, axes et départements' : p === 'g_ecoles' ? 'Conquête des écoles' : nomP(p);
const cleG = (d, p) => { const o = indG(d, p), k = G().k; return o[k] ? k : Object.keys(o)[0]; };
const lst = (l, n = 6) => l.slice(0, n).join(', ') + (l.length > n ? ` et ${l.length - n} autre${l.length > n + 1 ? 's' : ''}` : '');
/* phrases tirées des chiffres ; chaque règle se tait quand les données ne suffisent pas. Rend [genre, texte]. */
function retG(d, p) {
  const P = perG(d), C = cmpG(d), I = indG(d, p), L = ligG(d, p, P), out = [], ok = L.filter(i => saisiG(d, i, P)), non = L.filter(i => !saisiG(d, i, P)); if (!ok.length) return [];
  const per = auP(C.n), c = {}, get = k => c[k] ||= calG(d, p, k, P, C), un = unG(d, p);
  const evo = (k, nom) => { const x = get(k); if (x.A == null) return; const base = x.nc && x.nc < x.na && d !== 'vie' ? `, sur ${pl(x.nc, un)} comparable${x.nc > 1 ? 's' : ''}` : ''; out.push(['', `${nom} : ${fG(x.q, x.A)}${x.e == null ? '' : `. ${x.e === 0 ? `Stable par rapport ${per}${base}` : `${eG(x.q, x.e)}${x.r == null ? '' : ` (${x.r > 0 ? '+' : '-'}${aff(r1(Math.abs(x.r) * 100))} %)`} par rapport ${per}${base}`}`}.`]); };
  const bouge = k => { const l = get(k).l.filter(x => x.e != null && x.i !== 'autres'); if (l.length < 2) return; const h = l.reduce((a, b) => b.e > a.e ? b : a), b = l.reduce((a, b) => b.e < a.e ? b : a); if (h.e > 0) out.push(['', `Plus forte hausse : ${h.n}, ${eG(get(k).q, h.e)}.`]); if (b.e < 0) out.push(['', `Plus forte baisse : ${b.n}, ${eG(get(k).q, b.e)}.`]); };
  const poids = k => { const x = get(k), l = x.l.filter(z => z.a > 0).sort((a, b) => b.a - a.a); if (l.length >= 4 && l[0].a / x.A >= .3) out.push(['', `${l[0].n} représente ${aff(r1(l[0].a / x.A * 100))} % du total (${x.q.t.toLowerCase()}).`]); };
  if (d === 'eff') {
    evo('fin', I.fin.td); bouge('fin'); poids('fin'); evo('nouv', 'Nouveaux frères'); if (get('adu').A != null && get('agn').A != null) out.push(['', `Dans les entités qui le précisent : ${pl(get('adu').A, 'adulte')} et ${aff(get('agn').A)} agneaux.`]); evo('int', 'Intégrés'); const n = get('nouv').A, v = get('vari').A;
    if (n > 0 && v != null && v < n) out.push(['À vérifier', `${pl(n, 'nouveau').replace('nouveaus', 'nouveaux')} pour une variation de ${val('vari', v)} : ${pl(n - v, 'départ')} ou des chiffres à compléter.`]);
    const e = evoG(d, p, 'fin').map(x => nG(x.v)).filter(x => x != null); if (get('fin').e > 0 && get('fin').nc === get('fin').na && e.length >= 4 && e.at(-1) > Math.max(...e.slice(0, -1))) out.push(['', 'C’est l’effectif le plus haut de la période affichée dans l’évolution.']);
  } else if (d === 'vie') {
    evo('n', 'Réunions tenues'); evo('moy', I.moy.t); evo('vol', 'Volume de prière'); const m = get('moy').l.filter(x => nG(x.a) != null).sort((a, b) => nG(b.a) - nG(a.a)); if (m.length > 1) out.push(['', moisG() ? `Le plus de présences : ${m[0].n}, ${fG(get('moy').q, m[0].a)} au total.` : `Réunion la plus suivie : ${m[0].n}, ${fG(get('moy').q, m[0].a)} présents en moyenne.`]); bouge('moy');
    const sans = L.flatMap(k => vieG(k, P)).filter(a => a.presents == null).length; if (sans) out.push(['À compléter', `${pl(sans, 'réunion')} sans nombre de présents.`]); const te = nG(get('teng').A) != null && get('teng').A; if (te && te[1] >= 10) out.push(['', `Sur ${aff(te[1])} invités, ${pl(te[0], 'engagé')}, soit ${fG(I.teng, te)}.`]);
  } else {
    evo('dis', I.dis.t); bouge('dis'); evo('rep', I.rep.t); evo('bap', 'Baptêmes'); const T = x => get(x).A;
    if (T('tint') && T('tint')[1] >= 5) out.push(['', `Sur ${pl(T('tint')[1], 'repentance')}, ${pl(T('tint')[0], 'intégré')}, soit ${fG(I.tint, T('tint'))}.`]);
    if (T('eng') && T('eng')[1] >= 10) { out.push(['', `Sur ${aff(T('eng')[1])} invités ou contactés, ${pl(T('eng')[0], 'engagé')}, soit ${fG(I.eng, T('eng'))}.`]); const b = get('eng').l.filter(x => x.a?.[1] >= 10).sort((x, y) => nG(y.a) - nG(x.a)); if (b.length > 1) out.push(['', `Meilleur taux d’engagement : ${b[0].n}, ${fG(I.eng, b[0].a)}.`]); }
    evo('som', 'Finances'); poids('som'); if (p === 'g_ecoles') { const x = partE(P.ts); if (x) out.push(['', `Les écoles représentent ${aff(r1(x[0] / x[1] * 100))} % des disciples des zones (${aff(x[0])} sur ${aff(x[1])}).`]); }
    const inc = ok.filter(i => P.ts.some(t => { const a = trim(i, t).act || {}, q = trim(i, t).eff?.qua || {}; return (a.salI != null && a.salE > a.salI) || (a.actC != null && a.actE > a.actC) || (q.t != null && q.f > q.t); })); if (inc.length) out.push(['À vérifier', `Des chiffres se contredisent (plus d’engagés que d’invités, ou plus d’atteints que le total) : ${lst(inc.map(i => nomLG(d, i)))}.`]);
  }
  if (non.length && !(d === 'belier' && L.length === 1)) out.push(['À compléter', d === 'vie' ? `Rien de noté : ${lst(non.map(i => nomLG(d, i)))}.` : `${ok.length} sur ${pl(L.length, un)} ${ok.length > 1 ? 'ont' : 'a'} saisi. ${non.length > 1 ? 'Manquent' : 'Manque'} : ${lst(non.map(i => nomLG(d, i)))}.`]);
  return out;
}
const triG = l => [...l].filter(x => nG(x.a) != null || nG(x.b) != null).sort((x, y) => (nG(y.a) ?? -Infinity) - (nG(x.a) ?? -Infinity));
/* colonnes : une seule couleur, la ligne de base passe à zéro quand il y a des valeurs négatives ; toucher une colonne donne son chiffre */
function evolG(q, l) {
  const v = l.map(x => nG(x.v)), nn = v.filter(x => x != null); if (nn.length < 2) return '<p class="mut" style="margin-top:12px">L’évolution s’affichera dès que deux périodes auront des chiffres.</p>';
  const hi = Math.max(0, ...nn), lo = Math.min(0, ...nn), R = hi - lo || 1, der = v.findLastIndex(x => x != null);
  return `<p class="gsel" id="gsel" aria-live="polite">${l[der].n} : <b>${fG(q, l[der].v)}</b></p><div class="gev" style="grid-template-columns:repeat(${l.length},minmax(0,1fr))">${l.map((x, i) => `<button type="button" data-a="gpt" data-t="${E(`${x.n} : `)}" data-v="${E(x.v == null ? 'pas de chiffre' : fG(q, x.v))}" aria-label="${E(`${x.n} : ${x.v == null ? 'pas de chiffre' : fG(q, x.v)}`)}" title="${E(`${x.n} : ${x.v == null ? 'pas de chiffre' : fG(q, x.v)}`)}" ${i === der ? 'aria-pressed="true"' : ''}><span class="gz">${v[i] == null ? '' : `<i style="bottom:${(Math.min(0, v[i]) - lo) / R * 100}%;height:${Math.max(1, Math.abs(v[i]) / R * 100)}%"></i>`}<u style="bottom:${-lo / R * 100}%"></u></span><em>${x.c}${!i || l[i - 1].y !== x.y ? `<small>${x.y}</small>` : ''}</em></button>`).join('')}</div>`;
}
const classG = (q, l) => { const x = Math.max(1e-9, ...l.map(z => Math.abs(nG(z.a) || 0))); return l.map(z => { const v = nG(z.a); return `<div class="gcl"><span>${E(z.n)}</span><b class="num">${fG(q, z.a)}</b><small>${z.e == null ? '' : eG(q, z.e)}</small><i style="width:${v == null ? 0 : Math.max(.6, Math.abs(v) / x * 100)}%" class="${v < 0 ? 'mo2' : ''}"></i></div>`; }).join(''); };
const SECG = { retenir: 'Points à retenir', cles: 'Chiffres clés et comparaison', evol: 'Évolution', detail: 'Tableau détaillé' };
function vueG() {
  const g = G(), d = g.d, p = perimG(d), P = perG(d), C = cmpG(d), I = indG(d, p), k = cleG(d, p), X = calG(d, p, k, P, C), R = retG(d, p), cl = triG(X.l), vide = !R.length;
  const sel = (id, l, o, v) => `<label class="f"><span>${l}</span><select class="in" id="g-${id}" data-gs="${id}">${o.map(([a, b]) => Array.isArray(b) ? `<optgroup label="${E(a)}">${b.map(([x, y]) => `<option value="${E(x)}" ${x === v ? 'selected' : ''}>${E(y)}</option>`).join('')}</optgroup>` : `<option value="${E(a)}" ${a === v ? 'selected' : ''}>${E(b)}</option>`).join('')}</select></label>`;
  const grs = Object.keys(GRP).filter(x => d === 'belier' || x !== 'ecoles'), lu = x => d === 'belier' ? ents('g_' + x, P.ts) : entsM('g_' + x, P.ms), perim = [['Ensemble', [['belier', nomPG(d, 'belier')], ...grs.map(x => ['g_' + x, GRP[x].n])]], ...grs.map(x => [GRP[x].n, lu(x).map(i => ['u_' + i, unite(i).nom])])];
  const coche = (n, o, t) => `<label class="gch"><input type="checkbox" data-gc="${n}" value="${o}" ${g[n].includes(o) ? 'checked' : ''}><span>${t}</span></label>`;
  return fil('Accueil', 'accueil') + `<div class="vh"><div><h1>CR global</h1><p class="mut">Choisissez, comparez, puis générez votre bilan.</p></div></div>
  <div class="gdom" role="group" aria-label="Domaine">${Object.entries(DOMG).map(([x, [n, s]]) => `<button type="button" data-a="gdom" data-v="${x}" aria-pressed="${x === d}"><b>${n}</b><small>${s}</small></button>`).join('')}</div>
  ${d === 'belier' ? barT(P.n) : barre(P.n)}
  <div class="flt">${d === 'vie' ? '' : sel('p', d === 'belier' ? 'Zone, école, axe ou département' : 'Zone, axe ou département', perim, p)}${S.per === 'an' || libre() && P.ms.length > 12 ? '' : sel('cmp', 'Comparer avec', [['prec', 'Période précédente'], ['an', 'Même période, un an avant']], g.cmp)}</div>
  ${d === 'belier' && ecole(p) ? `<p class="note">${NOTE_E}</p>` : ''}${vide ? `<p class="empty" style="margin-bottom:16px">Rien de saisi pour ${/^Année/.test(P.n) ? 'l’' : /^\d/.test(P.n) ? 'le ' : ''}${pourP(P.n)} : ${E(nomPG(d, p))}. <a href="#${d === 'belier' ? 'belier' : d === 'eff' ? 'eglise-effectifs' : 'eglise'}" style="color:inherit">Aller à la saisie</a></p>${d === 'eff' ? derN(ligG(d, p, P).flatMap(i => assG(i) || assE(i, P.ms)), P.ms) : ''}` : `${d === 'eff' ? recN(ligG(d, p, P).flatMap(i => assG(i) || assE(i, P.ms)), P.ms) : ''}
  <section class="card gret"><h2>À retenir</h2><ul>${R.map(([t, x]) => `<li>${t ? `<b class="gt ${t.startsWith('À') ? 'av' : ''}">${t}</b> ` : ''}${E(x)}</li>`).join('')}</ul></section>
  <h2>Chiffres clés</h2>${`<dl class="figs quatre">${Object.entries(I).filter(z => z[1].c).map(([x, q]) => { const z = calG(d, p, x, P, C); return d === 'vie' && z.A == null && z.B == null ? '' : `<div><dt>${E(q.td || q.t)}</dt><dd class="num">${fG(q, z.A)}<small>${z.e == null ? 'Pas de comparaison' : `${eG(q, z.e)}${z.r == null || !z.e ? '' : ` (${z.r > 0 ? '+' : '-'}${aff(r1(Math.abs(z.r) * 100))} %)`}`}</small></dd></div>`; }).join('')}</dl>`}<p class="mut sm" style="margin:-14px 0 22px">Écarts par rapport ${auP(C.n)}${d === 'vie' ? '' : ', seulement sur ce qui a été saisi aux deux périodes'}.</p>
  <section class="card"><h2>Explorer un chiffre</h2>${sel('k', 'Indicateur', Object.entries(I).map(([x, q]) => [x, q.t]), k)}<div class="g2" style="margin-top:18px"><div><h3>Évolution</h3>${evolG(X.q, evoG(d, p, k))}</div><div><h3>${cl.length > 1 ? `Classement par ${unG(d, p)}` : 'Chiffre de la période'}</h3>${cl.length ? classG(X.q, cl) : '<p class="mut">Aucun chiffre pour cet indicateur.</p>'}</div></div>
  ${cl.length ? `<details class="plus"><summary>Voir le tableau</summary><div class="scroll"><table><thead><tr><th>${unG(d, p).replace(/^./, x => x.toUpperCase())}</th><th>${P.n}</th><th>${C.n}</th><th>Écart</th></tr></thead><tbody>${cl.map(z => `<tr><td>${E(z.n)}</td><td>${fG(X.q, z.a)}</td><td>${fG(X.q, z.b)}</td><td>${eG(X.q, z.e)}</td></tr>`).join('')}</tbody></table></div></details>` : ''}</section>`}
  ${d === 'belier' && p === 'belier' ? blocE(P.ts, 1) : ''}<section class="card"><h2>Générer un bilan</h2><p class="mut">${P.n === perG('eff').n ? P.n : `${perG('eff').n} (${P.n.toLowerCase()} pour le Bélier)`}. Chaque domaine garde ses propres chiffres.</p><div class="gtt">${btn('gtout', 'Tout sélectionner', 'data-n="1"')}${btn('gtout', 'Tout désélectionner', 'data-n=""')}</div><h3>Domaines</h3><div class="gchs">${Object.entries(DOMG).map(([x, [n]]) => coche('inc', x, n + (x !== 'vie' && perimG(x) !== 'belier' ? ` : ${E(nomPG(x, perimG(x)))}` : x === 'belier' ? ' et ses écoles, sans les additionner' : ''))).join('')}</div><h3>Contenu</h3><div class="gchs">${Object.entries(SECG).map(([x, t]) => coche('sec', x, t)).join('')}</div><div class="acts" style="margin-top:16px">${btn('genere', 'Télécharger : Word, PDF, Excel', '', 'pri')}${btn('gmsg', 'Message à envoyer')}${plusB('data-t="G"')}</div></section>`;
}
const choixG = () => Object.keys(DOMG).filter(d => G().inc.includes(d));
const partsG = () => choixG().flatMap(d => { const p = perimG(d); return d === 'belier' && p === 'belier' ? [[d, p], [d, 'g_ecoles']] : [[d, p]]; }), titG = (d, p) => d === 'belier' && p === 'g_ecoles' ? 'Conquête des écoles' : DOMG[d][0];
const nbX = (q, x) => nG(x) == null ? '' : ['p', 'h', 'F', 'm'].includes(q.f) || q.s ? fG(q, x) : nG(x);
function docG(quoi = partsG(), sec = G().sec) {
  const ok = x => sec.includes(x), parties = quoi.map(([d, p]) => {
    const P = perG(d), C = cmpG(d), I = indG(d, p), R = retG(d, p), blocs = [{ t: 'titre', x: `Bilan : ${titG(d, p)}`.toUpperCase() }, { t: 'p', x: `${d === 'belier' && ecole(p) ? NOTE_E : DOMG[d][1]}\n${nomPG(d, p)}\n${P.n}, comparaison par rapport ${auP(C.n)}` }], cles = Object.entries(I).filter(z => z[1].c);
    if (!R.length) return { nom: titG(d, p), blocs: [...blocs, { t: 'p', x: `Rien de saisi pour cette période.${p === 'g_ecoles' ? ` Écoles attendues : ${ligG(d, p, P).map(i => nomLG(d, i)).join(', ')}.` : ''}` }] };
    if (ok('retenir')) blocs.push({ t: 'h', x: 'À retenir' }, { t: 'liste', x: R.map(([t, x]) => (t ? t + ' : ' : '') + x) });
    if (ok('cles')) blocs.push({ t: 'h', x: 'Chiffres clés' }, tbl(['Indicateur', P.n, C.n, 'Écart'], Object.values(I).map((q, i) => [q, calG(d, p, Object.keys(I)[i], P, C)]).filter(z => z[1].A != null || z[1].B != null).map(([q, z]) => [q.td || q.t, nbX(q, z.A), nbX(q, z.B), z.e == null ? '' : eG(q, z.e)])), ...(d === 'vie' ? [] : [{ t: 'p', x: 'L’écart ne porte que sur ce qui a été saisi aux deux périodes.' }]));
    if (ok('evol')) { const e = cles.map(([k, q]) => [q, evoG(d, p, k)]); blocs.push({ t: 'h', x: 'Évolution' }, tbl(['Période', ...e.map(z => z[0].t)], e[0][1].map((x, i) => [x.n, ...e.map(([q, l]) => nbX(q, l[i].v))]).filter(l => l.slice(1).some(x => x !== '')))); }
    if (ok('detail')) { const l = ligG(d, p, P); blocs.push({ t: 'h', x: `Détail par ${unG(d, p)}` }, tbl([unG(d, p).replace(/^./, x => x.toUpperCase()), ...cles.map(z => z[1].td || z[1].t)], [...l.map(i => [nomLG(d, i), ...cles.map(([, q]) => nbX(q, q.v(i, P)))]).filter(x => x.slice(1).some(y => y !== '')), [p === 'belier' && d === 'belier' ? 'Total sans les écoles' : 'Total', ...cles.map(([, q]) => nbX(q, totG(l.map(i => q.v(i, P)))))]], { total: true })); }
    return { nom: titG(d, p), blocs };
  });
  return { fichier: `Bilan_Bélier_${slP(perG(choixG().length === 1 ? choixG()[0] : 'eff').n)}`, paysage: true, parties };
}
function msgG() {
  const ok = x => G().sec.includes(x);
  return ['*BILAN*', ...partsG().flatMap(([d, p]) => { const P = perG(d), C = cmpG(d), R = retG(d, p), I = indG(d, p); return ['', `*${titG(d, p).toUpperCase()}*`, d === 'belier' && p === 'g_ecoles' ? 'Déjà comptées dans les zones' : nomPG(d, p), P.n, ...(!R.length ? ['Rien de saisi pour cette période.'] : [...(ok('cles') ? Object.entries(I).filter(z => z[1].c).map(([k, q]) => [q, calG(d, p, k, P, C)]).filter(z => z[1].A != null).map(([q, z]) => `${q.td || q.t} : *${fG(q, z.A)}*${z.e ? ` (${eG(q, z.e)})` : ''}`) : []), ...(ok('retenir') ? ['', ...R.map(([t, x]) => `• ${t ? t + ' : ' : ''}${x}`)] : []), ...(ok('detail') ? ['', `_Par ${unG(d, p)}_`, ...triG(calG(d, p, Object.keys(I)[0], P, C).l).map(z => `• ${z.n} : ${fG(Object.values(I)[0], z.a)}`)] : [])])]; })].join('\n');
}

/* ---------- Bilan de plusieurs mois ----------
   Les mois se cochent librement, même non consécutifs et sur plusieurs années. Un seul document : chaque mois, puis un récapitulatif.
   Ce qui se compte s'additionne ; un effectif est une photo, il ne s'additionne jamais : on donne son évolution. Le CR Bélier va par trimestre. */
const auMois = (m, f) => { const { m: a, per } = S; S.m = m; S.per = 'mois'; try { return f(); } finally { S.m = a; S.per = per; } };
/* « Janvier à mars 2026 », « Janvier, avril 2026 et juin 2026 » */
const suiteM = L => L.length > 2 && L.every((m, i) => !i || m === addM(L[i - 1], 1));
const nomL = L => { if (suiteM(L)) { const [a, b] = [L[0], L.at(-1)]; return `${a.slice(0, 4) === b.slice(0, 4) ? nM(a) : lm(a)} à ${lmi(b)}`; } const o = {}; L.forEach(m => (o[m.slice(0, 4)] ||= []).push(nM(m).toLowerCase())); return Object.entries(o).map(([y, l]) => `${l.length > 1 ? l.slice(0, -1).join(', ') + ' et ' + l.at(-1) : l[0]} ${y}`).join(' ; ').replace(/^./, c => c.toUpperCase()); };
const duAu = (a, b) => `${/^\d/.test(a) ? 'du ' : /^[AO]/.test(a) ? 'd’' : 'de '}${a.toLowerCase()} ${/^\d/.test(b) ? 'au' : 'à'} ${b.toLowerCase()}`;
const enP = n => `${/^\d/.test(n) ? 'au' : 'en'} ${n.toLowerCase()}`;
/* années demandées mais pas affichées : lues une fois, le temps de préparer le bilan ; l'année d'avant sert aux effectifs reconduits et aux comparaisons */
async function lireAns(L) {
  const ys = [...new Set(L.flatMap(m => [+m.slice(0, 4) - 1, +m.slice(0, 4)]))].filter(y => !vuAn(y + '-01')), X = { rapports: {}, seances: {}, trims: {} };
  await Promise.all(ys.flatMap(y => Object.keys(X).map(async c => { const s = await db.collection(c).where('mois', '>=', `${y}-01`).where('mois', '<=', `${y}-12`).limit(1000).get(); if (s.metadata?.fromCache && !s.docs.length) throw new Error('hors ligne'); for (const d of s.docs) X[c][d.id] = d.data(); })));
  return X;
}
function avecAns(X, f) {
  const av = {}; for (const c in X) { av[c] = D[c]; D[c] = { ...X[c], ...D[c] }; } derC = undefined;
  try { return f(); } finally { Object.assign(D, av); derC = undefined; }
}
/* ce qui est demandé : q.t = 'G' (CR global), 'm_groupe' (effectifs), ou q.e et q.p (une entité ou une réunion) */
const domR = q => q.t === 'G' ? partsG().map(([d, p]) => ({ d, p })) : q.t ? [{ d: 'eff', p: q.t.slice(2) }] : PART[q.p].eff ? [{ d: 'eff', p: 'u_' + q.e.slice(2) }] : [{ d: 'vie', p: 'belier', k: q.p }];
const nomR = x => x.k ? PART[x.k].t : x.d === 'eff' ? `Effectifs : ${x.p.startsWith('u_') ? unite(x.p.slice(2)).nom : nomM(x.p)}` : titG(x.d, x.p);
/* indicateurs du récapitulatif ; col : seulement dans le tableau mois par mois */
function indR({ d, p, k }) {
  const I = indG(d, p); if (d === 'belier') return I;
  if (d === 'eff') return { nb: { t: 'Assemblées ou localités comptées', f: 'n', st: 1, col: 1, c: 1, a: 1, v: (i, P) => effG(i, P).effFin == null ? null : 1 }, deb: { t: 'Effectif au début', f: 'n', st: 1, col: 1, c: 1, v: (i, P) => effG(i, P).effAvant }, fin: { ...I.fin, t: 'Effectif à la fin', td: '' }, vari: { ...I.vari, t: 'Variation', ne: 1 }, nouv: I.nouv, adu: { ...I.adu, c: 1 }, agn: { ...I.agn, c: 1 }, int: { ...I.int, c: 1 } };
  const som = x => moyG(x, CHN[x], CHN[x]), ens = k && PART[k].ens;
  return { n: { ...I.n, t: k ? PART[k].pl.replace(/^./, c => c.toUpperCase()) : I.n.t }, moy: I.moy, par: { t: 'Présents par réunion', f: 'm', c: !!k, v: (i, P) => { const l = vieG(i, P).map(a => a.presents).filter(z => z != null); return pcRat(sum(l), l.length); } },
    ...Object.fromEntries(['hom', 'fem', 'adu', 'agn'].map(x => [x, som(x)])), ...Object.fromEntries(['inv', 'eng', 'nt', 'gue'].map(x => [x, { ...I[x], c: k || I[x].c }])), min: { ...I.min, t: ens ? 'Durée totale' : I.min.t }, vol: I.vol };
}
function recap(x, L) {
  const { d, p } = x, bel = d === 'belier', I = indR(x), un = bel ? 'trimestre' : 'mois';
  const tous = bel ? [...new Set(L.map(m => TM(m)))].map(t => ({ ms: moisT(t), ts: [t], n: nomT(t) })) : L.map(m => ({ ms: [m], ts: [TM(m)], n: lm(m) }));
  const lig = P => x.k ? [x.k] : d === 'eff' && p.startsWith('u_') ? [p.slice(2)] : ligG(d, p, P), ass = (P, l = lig(P)) => l.flatMap(i => assE(i, P.ms)), saisi = P => lig(P).some(i => d === 'eff' ? saisiG(d, i, P) || !zVide(zoneZ('a_' + i, P.ms)) : saisiG(d, i, P));
  const Ps = tous.filter(saisi), non = tous.filter(P => !Ps.includes(P)), rows = q => P => q.a ? ass(P) : lig(P), tot = (q, P) => totG(rows(q)(P).map(i => q.v(i, P)));
  const K = Object.entries(I).map(([k, q]) => ({ k, q, l: Ps.map(P => ({ P, v: tot(q, P) })) })).filter(z => z.l.some(y => nG(y.v) != null) && (z.q.f !== 'n' && z.q.f !== 'F' && z.q.f !== 'h' || z.l.some(y => nG(y.v)) || z.q.c));
  const num = (q, v) => v == null ? '' : ['p', 'h', 'F'].includes(q.f) || q.s ? fG(q, q.f === 'n' ? r1(v) : v) : r1(v);
  /* totaux et statistiques, à partir de deux périodes chiffrées */
  const S1 = K.filter(z => !z.q.col).map(({ q, l }) => {
    const h = l.filter(y => nG(y.v) != null), rat = Array.isArray(h[0]?.v), T = totG(h.map(y => y.v)), o = { q, tot: q.st || q.s || rat ? null : T }; if (h.length < 2) return o;
    const nE = new Set(h.map(y => rows(q)(y.P).filter(i => nG(q.v(i, y.P)) != null).length)); o.varie = d !== 'vie' && !!q.st && nE.size > 1;
    const w = h.map(y => nG(y.v)), pic = v => ({ v, l: h.filter(y => nG(y.v) === v) }); if (!o.varie) { o.moy = rat ? nG(T) : sum(w) / h.length; const M = Math.max(...w), m = Math.min(...w); if (M !== m) { o.haut = pic(M); o.bas = pic(m); } }
    if (q.ne) return o; const [A, Z] = [h[0], h.at(-1)]; let a = nG(A.v), z = nG(Z.v);
    if (d !== 'vie') { const e = [...new Set([...rows(q)(A.P), ...rows(q)(Z.P)])].map(i => [q.v(i, A.P), q.v(i, Z.P)]), c = e.filter(y => nG(y[0]) != null && nG(y[1]) != null); o.nc = c.length; o.na = Math.max(...[0, 1].map(j => e.filter(y => nG(y[j]) != null).length)); a = c.length ? nG(totG(c.map(y => y[0]))) : null; z = c.length ? nG(totG(c.map(y => y[1]))) : null; }
    if (a != null && z != null) { o.e = z - a; o.r = a > 0 && q.f !== 'p' && !q.s ? (z - a) / a : null; o.de = A.P.n; o.au = Z.P.n; } return o;
  });
  const evo = o => o.e == null ? '' : `${eG(o.q, o.q.f === 'm' ? r1(o.e) : o.e)}${o.r == null || !o.e ? '' : ` (${o.r > 0 ? '+' : '-'}${aff(r1(Math.abs(o.r) * 100))} %)`}`, ext = (o, y) => y ? `${fG(o.q, y.v)} (${y.l.length > 2 ? `${y.l.length} ${bel ? 'trimestres' : 'mois'}` : y.l.map(z => z.P.n.toLowerCase()).join(' et ')})` : '', part = o => o.nc != null && o.nc < o.na;
  const nomI = q => q.td || q.t, dix = l => l.length > 12 ? [l.slice(0, 12), ...dix(l.slice(12))] : [l], titre = (h, i, n) => ({ t: 'h', x: n > 1 ? `${h} (${i + 1} sur ${n})` : h });
  /* une ligne par entité, une colonne par mois */
  const croise = (h, tete, l, q, somme = 1) => { const R = l.map(i => [i, Ps.map(P => q.v(i, P))]).filter(z => z[1].some(v => nG(v) != null)); if (!R.length) return []; const T = Ps.map((_, j) => totG(R.map(z => z[1][j]))), fl = v => { const h = v.filter(y => nG(y) != null); return h.length < 2 && q.st ? '' : q.st ? val('vari', nG(h.at(-1)) - nG(h[0])) : num(q, nG(totG(h))); }, D2 = dix(Ps.map((_, j) => j));
    return D2.flatMap((js, n) => { const fin = n === D2.length - 1, li = (t, v, der = 1) => [t, ...js.map(j => num(q, nG(v[j]))), ...(fin ? [der ? fl(v) : ''] : [])]; return [titre(h, n, D2.length), tbl([tete, ...js.map(j => Ps[j].n), ...(fin ? [q.st ? 'Évolution' : 'Total'] : [])], [...R.map(([i, v]) => li(nomLG(d, i), v)), ...(R.length > 1 && somme ? [li(bel && p === 'belier' ? 'Total sans les écoles' : 'Total', T, !q.st)] : [])], { total: R.length > 1 && !!somme })]; }); };
  /* dernière ligne : total de ce qui s'additionne, moyenne des effectifs et des taux ; l'autre genre est écrit dans la case */
  const vz = K.some(z => z.q.st && z.q.c && !z.q.col && S1.find(o => o.q === z.q)?.varie), finC = z => { const q = z.q, h = z.l.map(y => y.v).filter(v => nG(v) != null); if (!h.length) return ''; const niv = !!q.st || Array.isArray(h[0]), T = totG(h); if (niv && (h.length < 2 || q.st && d !== 'vie' && vz)) return ''; const v = num(q, !niv ? T : Array.isArray(T) ? nG(T) : ['h', 'F'].includes(q.f) ? Math.round(sum(h) / h.length) : sum(h) / h.length); return niv === (d === 'eff') ? v : `${vt(v)} (${niv ? 'moyenne' : 'total'})`; };
  const ligs = f => [...new Set(Ps.flatMap(f))], cles = K.filter(z => z.q.c || z.q.col), blocs = [], deux = Ps.length > 1, notes = [];
  if (non.length) notes.push(`Rien de saisi : ${non.map(P => P.n.toLowerCase()).join(', ')}.`);
  if (deux) {
    if (d === 'eff') notes.push('Un effectif ne s’additionne pas d’un mois à l’autre : le tableau donne sa moyenne et son évolution.');
    const pa = S1.find(o => o.q.st && part(o)), nb = d === 'eff' && K.find(z => z.k === 'nb')?.l.map(y => y.v);
    if (d === 'eff' && pa) notes.push(`L’évolution de l’effectif ne compare que les entités qui ont un chiffre ${enP(pa.de)} et ${enP(pa.au)} (${aff(pa.nc)} sur ${aff(pa.na)}).`);
    if (S1.some(o => o.varie)) notes.push(`Toutes les entités n’ont pas un chiffre chaque mois : la moyenne, le plus haut et le plus bas de l’effectif ne sont donc pas donnés.`.replace('chaque mois', bel ? 'chaque trimestre' : 'chaque mois').replace('de l’effectif ', bel ? '' : 'de l’effectif '));
    else if (nb && new Set(nb).size > 1) notes.push(`Le nombre d’assemblées ou de localités comptées change d’un mois à l’autre (de ${aff(Math.min(...nb))} à ${aff(Math.max(...nb))}) : la moyenne, le plus haut et le plus bas en dépendent.`);
    if (d === 'eff' && Ps.some(P => recT(ass(P), P.ms))) notes.push('Certains chiffres sont repris d’un mois précédent, faute de saisie : voir « À compléter » dans le mois concerné.');
    if (bel && S1.some(part)) notes.push('L’évolution ne compare que les entités qui ont un chiffre au premier et au dernier trimestre.');
    if (d === 'vie') notes.push(NOTE_P); if (S1.some(o => o.moy != null)) notes.push(`Les moyennes sont calculées sur les ${bel ? 'trimestres' : 'mois'} qui ont un chiffre.`);
    dix(cles).forEach((c, i, a) => blocs.push(titre(bel ? 'Trimestre par trimestre' : 'Mois par mois', i, a.length), tbl([bel ? 'Trimestre' : 'Mois', ...c.map(z => nomI(z.q))], [...Ps.map((P, j) => [P.n, ...c.map(z => num(z.q, nG(z.l[j].v)))]), [`${d === 'eff' ? 'Moyenne' : 'Total'} (${Ps.length} ${bel && Ps.length > 1 ? 'trimestres' : un})`, ...c.map(z => finC(z))]], { total: true })));
    blocs.push({ t: 'h', x: 'Totaux et statistiques' }, tbl(['Indicateur', 'Total', `Moyenne par ${un}`, 'Plus haut', 'Plus bas', `Évolution, ${duAu(Ps[0].n, Ps.at(-1).n)}`], S1.filter(o => o.tot != null || o.moy != null || o.e != null).map(o => [nomI(o.q), num(o.q, nG(o.tot)), o.moy == null ? '' : num(o.q, ['h', 'F'].includes(o.q.f) ? Math.round(o.moy) : o.moy), ext(o, o.haut), ext(o, o.bas), evo(o) + (o.e != null && (o.de !== Ps[0].n || o.au !== Ps.at(-1).n) ? `, ${duAu(o.de, o.au)}` : '')]), { larg: [22, 12, 14, 18, 18, 16] }));
    if (d === 'eff') blocs.push(...(p.startsWith('u_') ? croise('Effectif par assemblée', infoE('a_' + p.slice(2)).U, ligs(P => ass(P)), I.fin) : croise('Effectif par entité', 'Entité', ligs(lig), I.fin)));
    else if (d === 'vie' && !x.k) blocs.push(...croise('Réunions par sous-partie', 'Sous-partie', ligs(lig), I.n), ...croise('Présences par sous-partie', 'Sous-partie', ligs(lig), I.moy));
    else if (bel && !p.startsWith('u_')) blocs.push(...croise(`${I.dis.t} par ${unG(d, p)}`, unG(d, p).replace(/^./, c => c.toUpperCase()), ligs(lig), I.dis), ...croise(`${I.rep.t} par ${unG(d, p)}`, unG(d, p).replace(/^./, c => c.toUpperCase()), ligs(lig), I.rep));
  }
  const ligneM = o => { const l = [o.tot == null ? '' : `total *${fG(o.q, o.tot)}*`, o.moy == null ? '' : `moyenne ${fG(o.q, ['h', 'F'].includes(o.q.f) ? Math.round(o.moy) : o.q.f === 'p' ? o.moy : r1(o.moy))} par ${un}`, o.haut ? `plus haut ${ext(o, o.haut)}` : '', o.bas ? `plus bas ${ext(o, o.bas)}` : '', evo(o) ? `évolution ${evo(o)}` : ''].filter(Boolean); return l.length ? `• ${nomI(o.q)} : ${l.join(', ')}` : ''; };
  const parU = q => q.f === 'm' ? `${nomI(q)} (moyenne)` : nomI(q);
  const msg = [`*${nomR(x).toUpperCase()}*`, ...(bel && p === 'g_ecoles' ? ['Déjà comptées dans les zones'] : []), ...Ps.flatMap((P, j) => ['', `*${P.n}*`, ...cles.filter(z => !z.q.col && nG(z.l[j].v) != null).map(z => `${parU(z.q)} : *${fG(z.q, z.l[j].v)}*`)]), ...(deux ? ['', '*Totaux et statistiques*', ...S1.filter(o => o.q.c).map(ligneM).filter(Boolean)] : []), ...(notes.length ? ['', ...notes.filter(n => !/^Les moyennes|^Un effectif/.test(n))] : [])];
  return { x, Ps, blocs, notes, msg, deux };
}
const recaps = (q, L) => domR(q).map(x => auMois(L[0], () => recap(x, L)));
function docP(q, L) {
  const R = recaps(q, L), ok = R.filter(z => z.Ps.length); if (!ok.length) return null;
  const G1 = q.t === 'G', sec = G().sec.filter(x => x !== 'evol'), court = { eff: 'Effectifs', vie: 'Réunions' }, parties = [];
  if (!G1) for (const P of ok[0].Ps) parties.push(...auMois(P.ms[0], () => (q.t ? docT(q.t) : docPart(q.e, q.p)).parties).map(z => ({ ...z, nom: P.n })));
  else if (sec.length) {
    for (const m of L) for (const z of ok) if (z.x.d !== 'belier' && z.Ps.some(P => P.ms[0] === m)) parties.push(...auMois(m, () => docG([[z.x.d, z.x.p]], sec).parties).map(y => ({ ...y, nom: `${court[z.x.d]} ${lmi(m)}` })));
    for (const z of ok) if (z.x.d === 'belier') for (const P of z.Ps) parties.push(...auMois(P.ts[0], () => docG([['belier', z.x.p]], sec).parties).map(y => ({ ...y, nom: `${z.x.p === 'g_ecoles' ? 'Écoles' : 'Bélier'} T${Math.ceil(+P.ts[0].slice(5) / 3)} ${P.ts[0].slice(0, 4)}` })));
  }
  for (const z of R) if (z.deux || z.notes.length || G1 && !z.Ps.length) parties.push({ nom: 'Récap. ' + (G1 ? z.x.d === 'belier' ? z.x.p === 'g_ecoles' ? 'écoles' : 'Bélier' : court[z.x.d].toLowerCase() : 'des mois'), blocs: [{ t: 'titre', x: `Récapitulatif : ${nomR(z.x)}`.toUpperCase() }, { t: 'p', x: [nomL(L), ...(z.x.d === 'belier' && ecole(z.x.p) ? [NOTE_E] : z.x.d === 'belier' ? ['Le CR Bélier va par trimestre : ce sont les trimestres des mois choisis.'] : []), ...z.notes].join('\n') }, ...z.blocs] });
  const nom = G1 ? 'Bilan_Bélier' : q.t ? `Effectifs_${slug(nomM(q.t.slice(2)))}` : `${slug(PART[q.p].t)}_${deEnt(q.e) ? slug(infoE(q.e).n) : q.e}`;
  return { fichier: `${nom}_${L.length > 1 ? `${L.length}-mois_${slug(lm(L[0]))}_${slug(lm(L.at(-1)))}` : slug(lm(L[0]))}`, paysage: true, parties };
}
function msgP(q, L) { const R = recaps(q, L), ok = R.filter(z => z.Ps.length); return ok.length ? [q.t === 'G' ? '*BILAN*' : `*${L.length > 1 ? 'BILAN DE PLUSIEURS MOIS' : 'BILAN'}*`, nomL(L), ...ok.flatMap(z => ['', ...z.msg])].join('\n') : null; }
/* fenêtre de choix des mois */
const pageP = d => { const y = d.y, L = [...d.ms].sort(), q = d.q, ans = annees().filter(x => x <= NOWM.slice(0, 4)); return `<p class="mut" style="margin-bottom:14px">${E(q.t === 'G' ? choixG().map(x => DOMG[x][0]).join(', ') : nomR(domR(q)[0]))}. Touchez les mois voulus, même s’ils ne se suivent pas. Vous pouvez changer d’année et continuer.</p>
<div class="mo mn" style="margin-bottom:12px"><button type="button" data-a="plan" data-n="-1" aria-label="Année précédente">‹</button><span class="prd"><i>Année</i><select id="plan" data-plan="1" aria-label="Année">${ans.map(x => `<option ${x === y ? 'selected' : ''}>${x}</option>`).join('')}</select></span><button type="button" data-a="plan" data-n="1" aria-label="Année suivante">›</button></div>
<div class="mcx">${MOIS.map((t, i) => { const m = `${y}-${p2(i + 1)}`; return `<button type="button" data-a="plm" aria-label="${t} ${y}" data-m1="${m}" aria-pressed="${d.ms.includes(m)}" ${m > NOWM ? 'disabled' : ''}>${['Janv.', 'Févr.', 'Mars', 'Avril', 'Mai', 'Juin', 'Juil.', 'Août', 'Sept.', 'Oct.', 'Nov.', 'Déc.'][i]}</button>`; }).join('')}</div>
<div class="gtt" style="margin-top:0">${btn('plt', `Tout sélectionner en ${y}`, 'data-n="1"')}${btn('plt', 'Tout désélectionner', 'data-n=""')}</div>
<p id="plr" style="margin-bottom:14px" aria-live="polite">${L.length ? `<b>${L.length} mois choisi${L.length > 1 ? 's' : ''} :</b> ${E(nomL(L).replace(/^./, c => c.toLowerCase()))}.` : 'Aucun mois choisi.'}</p>
<h3>Télécharger un seul fichier</h3><div class="fmt">${[['docx', 'Word'], ['pdf', 'PDF'], ['xlsx', 'Excel']].map(([f, t]) => btn('plf', t, `data-f="${f}"`)).join('')}</div><div class="acts" style="margin-top:12px">${btn('plmsg', 'Un seul message à envoyer', '', 'pri')}</div><p class="mut" id="mx" role="status" style="margin-top:12px"></p>`; };

/* ---------- Recherche dans la page où l'on est ----------
   Le champ filtre ce que la page montre (attribut data-q). Sur une page de zones, d'axes ou de départements, il trouve aussi leurs assemblées.
   Accents, majuscules, apostrophes et espaces ne comptent pas. */
const LOUPE = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg>', colle = s => norm(s).replace(/ /g, ''), VIDES = /^(sr|soeur|fr|frere|chez|la|le|les|l|de|du|d)$/;
const trouve = (q, l) => { const h = ' ' + norm(l.join(' ')), m = norm(q).split(' ').filter(Boolean); return m.length > 0 && (m.every(x => h.includes(' ' + x)) || l.some(x => colle(x).includes(colle(q)))); };
const chq = t => `<label class="chl pq">${LOUPE}<input type="search" id="pq" placeholder="${E(t)}" aria-label="${E(t)}" autocomplete="off" enterkeyhint="search" value="${E(S.pq || '')}"></label>`, pqr = '<div id="pqr" aria-live="polite"></div>', dq = (...l) => `data-q="${E(l.filter(Boolean).join(' | '))}"`;
/* assemblées des groupes montrés par la page ; sur une page de tuiles, les zones, axes, départements et écoles aussi */
function dedans() {
  const tr = page === 'belier', tuiles = tr || (page === 'eglise' && !sub), g = page.startsWith('g_') ? [page.slice(2)] : tr ? Object.keys(GRP) : ORDM, L = [], EM = 'Effectifs du mois';
  for (const [i, x] of Object.entries(D.unites)) {
    if (x.supprime) continue;
    if (tuiles && x.esp === 'belier' && g.includes(x.grp) && !(tr && x.tmp)) L.push({ r: 0, n: x.nom, d: x.dir, t: x.tmp ? 'Groupe provisoire' : GRP[x.grp].U, q: [x.nom, x.dir || ''], l: [tr ? ['Ouvrir', `u_${i}`] : [EM, `u_${i}-mois`]] });
    const e = deEnt(x.esp) && x.esp.slice(2), z = e && D.unites[e]; if (!z || z.supprime || !g.includes(z.grp)) continue;
    L.push({ r: 1, n: x.nom, d: x.dir, t: [infoE(x.esp).U, z.nom, x.sz].filter(Boolean).join(', '), q: [x.nom, x.dir || '', x.sz || '', x.tres || ''], l: page === 'base' ? [['Ouvrir', `b_${e}`, 'asb-' + i]] : [[EM, `u_${e}-mois`, 'as-' + i], ...(aMembres() ? [['Membres', 'l_' + i]] : [])] });
  }
  return L;
}
function filtreP() {
  const app = $('app'), q = norm(S.pq || '') ? S.pq : '', els = [...app.querySelectorAll('[data-q]')], R = $('pqr'), T = app.querySelector('.tiles.home'), L = R && q ? dedans() : [];
  const essai = w => { let n = 0; for (const x of els) { x.hidden = !!w && !trouve(w, x.dataset.q.split(' | ')); if (!x.hidden) n++; } const l = L.filter(x => trouve(w, x.q)).sort((a, b) => a.r - b.r || !trouve(w, [a.n]) - !trouve(w, [b.n]) || a.n.localeCompare(b.n, 'fr', { numeric: true })); return [n, l]; };
  let [n, l] = essai(q); if (q && !n && !l.length) { const w = norm(q).split(' ').filter(x => !VIDES.test(x)).join(' '); if (w) [n, l] = essai(w); }
  if (T) T.hidden = !!q; $('app').classList.toggle('cherche', !!q);
  for (const h of app.querySelectorAll('.sec')) if (h.querySelector('[data-q]')) h.hidden = !!q && ![...h.querySelectorAll('[data-q]')].some(x => !x.hidden);
  for (const h of app.querySelectorAll('.szh')) { let x = h.nextElementSibling, v = false; while (x && !x.classList.contains('szh')) { v ||= !!x.dataset.q && !x.hidden; x = x.nextElementSibling; } h.hidden = !!q && !v; }
  const rien = q && !n && !l.length ? `<p class="empty">Rien trouvé pour « ${E(q.trim())} » sur cette page.</p>` : ''; $('pqv').innerHTML = R ? '' : rien;
  if (R) R.innerHTML = rien || (l.length ? `<section class="sec">${l.slice(0, 40).map(x => `<div class="row rch"><span><b>${E(x.n)}</b><small>${E(x.t)}</small>${x.d ? `<small>Dirigeant : ${E(x.d)}</small>` : ''}</span><span class="acts">${x.l.map(([t, h, c]) => btn('rgo', t, `data-h="${E(h)}" data-c="${E(c || '')}" aria-label="${E(`${x.n} : ${t}`)}"`)).join('')}</span></div>`).join('')}${l.length > 40 ? `<p class="mut">${aff(l.length - 40)} autres résultats. Précisez le nom.</p>` : ''}</section>` : '');
}
/* amène l'élément à l'écran et l'entoure un instant */
function viser(x) { if (!x) return; x.scrollIntoView({ block: x.tagName === 'TR' ? 'nearest' : 'center' }); x.classList.add('vise'); setTimeout(() => x.classList.remove('vise'), 3000); }

/* ---------- Fenêtres ---------- */
const BRO = 'cr-eglise-brouillon', lireB = () => { try { return JSON.parse(localStorage.getItem(cleJ(BRO)) || '{}') || {}; } catch { return {}; } };
/* une réunion commencée et pas enregistrée reste sur l'appareil */
const garderB = (c, d) => { const o = lireB(); if (d) o[c] = d; else delete o[c]; try { localStorage.setItem(cleJ(BRO), JSON.stringify(o)); } catch { /* stockage fermé */ } };
const cleB = d => `${d.e}-${d.p}-${d.id || 'neuf'}`;
const aideS = v => { const t = totS(v), n = lire(String(v.presents ?? '')); return t == null ? 'Il se calcule tout seul quand vous écrivez le détail.' : n === t ? 'Calculé avec le détail ci-dessus.' : `Le détail donne ${aff(t)}.`; };
function modal(d) {
  window.CR_EXT?.quitte?.(); S.modal = d; const b = $('sheet'); b.hidden = !d; if (!d) return; $('toast').textContent = '';
  const v = d.v || {}, tete = t => `<div class="ch"><h2>${t}</h2><button type="button" class="x" data-a="fermer" aria-label="Fermer">×</button></div>`, inp = (k, l, x = '', w = '') => `<label class="f ${w}"><span>${l}</span><input class="in" id="m-${k}" data-m="${k}" value="${E(v[k] ?? '')}" ${x}></label>`;
  const ass = d.k === 'ajout' ? deEnt(d.e) && !d.pls : d.u && deEnt(unite(d.u).esp), ia = ass ? infoE(d.e || unite(d.u).esp) : 0;
  const fDir = () => inp('dir', 'Nom du dirigeant', 'autocomplete="off"', 'w') + inp('contact', 'Contact du dirigeant (téléphone)', 'type="tel" autocomplete="off" placeholder="07 00 00 00 00"', 'w') + inp('tres', 'Nom du trésorier', 'autocomplete="off"') + inp('tresC', 'Contact du trésorier', 'type="tel" autocomplete="off"'), fSz = e => inp('sz', 'Sous-zone (facultatif)', 'list="lsz" autocomplete="off"') + `<datalist id="lsz">${[...new Set(liste(e).map(u => unite(u).sz).filter(Boolean))].map(z => `<option value="${E(z)}">`).join('')}</datalist>`;
  if (d.k === 'ajout' && ass) $('pn').innerHTML = tete(`Ajouter une ${ia.u}`) + `<p class="mut" style="margin-bottom:12px">${E(ia.n)}</p><div class="grp">${inp('nom', `Nom de la ${ia.u}`.replace('la a', 'l’a'), 'autocomplete="off" maxlength="80"', 'w')}${fDir()}${fSz(d.e)}</div><div class="acts" style="margin-top:14px">${btn('okajout', 'Ajouter', '', 'pri gros')}${btn('ajoutp', 'Ajouter plusieurs noms d’un coup')}</div>`;
  else if (d.k === 'ajout' && !d.pls && d.e.startsWith('g_')) { const g = d.e.slice(2); $('pn').innerHTML = tete(`Créer ${ART[g][0]}`) + `<div class="grp">${inp('nom', `Nom de ${ART[g][1]}`.replace('de le ', 'du '), 'autocomplete="off" maxlength="80"', 'w')}${inp('dir', g === 'ecoles' ? 'Missionnaires' : 'Responsables', 'placeholder="Séparez les noms par une virgule" autocomplete="off"', 'w')}${inp('contact', 'Contact (téléphone, facultatif)', 'type="tel" autocomplete="off" placeholder="07 00 00 00 00"', 'w')}</div><div class="acts" style="margin-top:14px">${btn('okajout', `Créer ${ART[g][1]}`, '', 'pri gros')}${d.sel ? '' : btn('ajoutp', 'Ajouter plusieurs noms d’un coup')}</div>`; }
  else if (d.k === 'rang') $('pn').innerHTML = tete(d.de && unite(d.de).tmp ? 'Ranger les villages' : `Déplacer des ${motR(d.de)}s`) + pageR(d);
  else if (d.k === 'supu') $('pn').innerHTML = tete(`Supprimer ${E(unite(d.u).nom)} ?`) + `<p style="margin-bottom:10px">${ass ? `Cette ${ia.u} ira` : 'Cet élément ira'} dans la corbeille, d’où vous pourrez ${ass ? 'la' : 'le'} restaurer avec toutes ses données.</p><p style="margin-bottom:16px">${ass ? 'Elle ne sera plus proposée dans les prochaines saisies. Ses anciens effectifs sont gardés, et les totaux des mois passés ne changent pas.' : 'Ses chiffres déjà saisis sont gardés, et les totaux des périodes passées ne changent pas.'}</p>${!ass && ORDM.includes(unite(d.u).grp) && assB(d.u).length ? `<label class="f" style="margin-bottom:16px"><span>Que deviennent ses ${pl(assB(d.u).length, infoE('a_' + d.u).u)} ?</span><select class="in" id="m-dest" data-m="dest">${optU(v.dest, d.u, `<option value="" ${v.dest ? '' : 'selected'}>Dans la corbeille, avec ${ART[unite(d.u).grp][1]}</option>`)}</select></label>` : ''}<div class="acts">${btn('retirer', 'Oui, supprimer', '', 'dan gros')}${btn('fermer', 'Annuler')}</div>`;
  else if (d.k === 'ajout') $('pn').innerHTML = tete(`Ajouter des ${(deEnt(d.e) ? infoE(d.e) : ESP[d.e] || GRP[d.e.slice(2)]).u}s`) + `<label class="f"><span>Un nom par ligne</span><textarea class="in" id="m-noms" data-m="noms" rows="7">${E(v.noms || '')}</textarea></label><div class="acts" style="margin-top:14px">${btn('okajout', 'Ajouter', '', 'pri gros')}</div>`;
  else if (d.k === 'modif') $('pn').innerHTML = tete(ass ? `Modifier la ${ia.u}`.replace('la a', 'l’a') : unite(d.u).tmp ? 'Modifier' : `Modifier ${ART[unite(d.u).grp][1]}`) + `<div class="grp">${inp('nom', ass ? `Nom de la ${ia.u}`.replace('la a', 'l’a') : 'Nom', '', 'w')}${ass ? fDir() : inp('dir', 'Responsables', 'placeholder="Séparez les noms par une virgule"', 'w') + inp('contact', 'Contact (facultatif)', 'type="tel"') + (ORDM.includes(unite(d.u).grp) ? `<div class="w">${btn('rang', unite(d.u).tmp ? 'Ranger ses villages dans un axe' : 'Y ranger des villages ou assemblées déjà enregistrés', unite(d.u).tmp ? `data-de="${E(d.u)}"` : `data-v="${E(d.u)}"`)}</div>` : '')}${ass ? fSz(unite(d.u).esp) + inp('nba', 'Nombre d’assemblées (facultatif)', 'inputmode="numeric"') + `<label class="f w"><span>Rattachée à</span><select class="in" id="m-esp" data-m="esp">${optU(v.esp.slice(2), '', '', 'a_')}</select></label>` : ''}</div><div class="acts">${btn('okmodif', 'Enregistrer', '', 'pri gros')}${btn('supu', ass ? `Supprimer la ${ia.u}`.replace('la a', 'l’a') : 'Supprimer', '', 'dan')}</div>`;
  else if (d.k === 'seance') { const p = PART[d.p], lieux = [...new Set([...Object.values(D.seances).filter(a => a.esp === d.e).map(a => a.lieu), ...Object.values(D.unites).filter(x => deEnt(x.esp) && !x.supprime).map(x => x.nom)].filter(Boolean))].slice(0, 40);
    $('pn').innerHTML = tete(d.id ? `Modifier ${p.le}` : p.noter) + `<div class="grp">${inp('date', p.jours ? 'Premier jour' : 'Date', `type="date" max="${jour()}"`, p.jours ? '' : 'w')}${p.jours ? inp('fin', 'Dernier jour', `type="date" max="${jour()}"`) : ''}${inp('lieu', 'Lieu', 'list="lieux"', 'w')}<datalist id="lieux">${lieux.map(x => `<option value="${E(x)}">`).join('')}</datalist>${p.f.map(k => k === 'jour' ? inp(k, CHT[k], 'inputmode="numeric" autocomplete="off"') : k === 'heure' ? inp(k, CHT[k], 'placeholder="00h00" autocomplete="off"') : k === 'theme' ? `<label class="f w"><span>${CHT.theme}</span><textarea class="in" id="m-theme" data-m="theme" rows="2">${E(v.theme || '')}</textarea></label>` : inp(k, nomC(k, d.p), `list="l-${k}"`, 'w') + `<datalist id="l-${k}">${[...new Set(Object.values(D.seances).filter(a => !a.supprime && (k !== 'nom' || a.part === d.p)).map(a => a[k]).filter(Boolean))].slice(0, 40).map(x => `<option value="${E(x)}">`).join('')}</datalist>`).join('')}${champN(d.p, v).map(k => inp(k, CHN[k], 'inputmode="numeric" autocomplete="off"')).join('')}${inp('presents', 'Total des présents', 'inputmode="numeric" autocomplete="off"', 'w')}<p class="mut sm w" id="ms" style="margin:-8px 0 0">${aideS(v)}</p>${inp('h', p.ens ? 'Durée : heures' : 'Temps de prière : heures', 'inputmode="numeric" autocomplete="off"')}${inp('min', 'Minutes', 'inputmode="numeric" autocomplete="off"')}<label class="f w"><span>Observations (facultatif)</span><textarea class="in" id="m-note" data-m="note">${E(v.note || '')}</textarea></label></div><p class="neg" id="mx" role="alert" style="margin-bottom:10px"></p><div class="acts">${btn('okseance', 'Enregistrer', '', 'pri gros')}${d.id ? btn('supprimer', 'Supprimer', '', 'dan') : btn('vider', 'Effacer')}</div>`; }
  else if (d.k === 'ext') { const [t, corps, bas] = CR_EXT.fenetres[d.id](v); $('pn').innerHTML = tete(t) + corps + (bas ? `<div class="acts" style="margin-top:14px">${bas}</div>` : ''); }
  else if (d.k === 'plus') $('pn').innerHTML = tete('Plusieurs mois') + pageP(d);
  else if (d.k === 'envoi') $('pn').innerHTML = tete('Envoyer') + `<pre class="msg">${E(d.txt).replace(/\*([^*\n]+)\*/g, '<b>$1</b>')}</pre><div class="acts"><a class="btn pri" target="_blank" rel="noopener" href="https://wa.me/${d.num || ''}?text=${E(encodeURIComponent(d.txt))}">Envoyer par WhatsApp</a>${btn('copier', 'Copier le message')}</div>`;
  else $('pn').innerHTML = tete('Quel fichier voulez-vous ?') + `${window.CR_EXT ? '<p class="mut" style="margin-bottom:12px">Vous le verrez avant de le télécharger ou de le partager.</p>' : ''}<div class="fmt">${[['docx', 'Word'], ['pdf', 'PDF'], ['xlsx', 'Excel']].map(([f, t]) => btn('fmt', t, `data-f="${f}"`)).join('')}</div><p class="mut" id="mx" role="status" style="margin-top:12px"></p>`;
  setTimeout(() => $('pn').focus(), 0);
}

/* ---------- Ranger plusieurs localités d'un coup : d'où, vers où, lesquelles ---------- */
const optU = (sel, sauf, avant = '', pre = '') => avant + ORDM.map(g => [g, Object.keys(D.unites).filter(i => { const x = unite(i); return x.esp === 'belier' && x.grp === g && !x.supprime && i !== sauf && (!x.tmp || i === sel || !pre); }).sort((a, b) => !!unite(a).tmp - !!unite(b).tmp || (unite(a).ordre ?? 999) - (unite(b).ordre ?? 999) || unite(a).nom.localeCompare(unite(b).nom, 'fr'))]).filter(z => z[1].length).map(([g, l]) => `<optgroup label="${GRP[g].n}">${l.map(i => `<option value="${pre}${E(i)}" ${i === sel ? 'selected' : ''}>${E(unite(i).nom)}</option>`).join('')}</optgroup>`).join('');
const motR = de => D.unites[de]?.tmp ? 'village' : D.unites[de] ? infoE('a_' + de).u : 'assemblée', unR = de => motR(de) === 'village' ? 'un village' : 'une ' + motR(de), txtR = d => d.sel.length ? `Ranger ${pl(d.sel.length, motR(d.de))}` : `Cochez au moins ${unR(d.de)}`;
function pageR(d) {
  const l = d.de ? assB(d.de) : [], m = derM() || S.m, src = Object.keys(D.unites).filter(i => i !== d.vers && unite(i).esp === 'belier' && !unite(i).supprime && ORDM.includes(unite(i).grp) && assB(i).length);
  return `<div class="grp"><label class="f"><span>Prendre dans</span><select class="in" id="rg-de" data-rg="de">${src.map(i => `<option value="${E(i)}" ${i === d.de ? 'selected' : ''}>${E(unite(i).nom)} (${assB(i).length})</option>`).join('')}</select></label><label class="f"><span>Ranger dans</span><select class="in" id="rg-vers" data-rg="vers"><option value="">Choisissez…</option><option value="+">+ Créer un nouvel axe</option>${optU(d.vers, d.de)}</select></label></div>
${!l.length ? '<p class="empty">Il n’y a rien à ranger ici.</p>' : `${l.length > 8 ? `<label class="chl pq" style="margin-bottom:10px">${LOUPE}<input type="search" id="rg-q" data-rgq="1" placeholder="Chercher ${unR(d.de)}, un dirigeant" aria-label="Chercher ${unR(d.de)}, un dirigeant" autocomplete="off"></label>` : ''}<div class="gtt" style="margin-top:0">${btn('rgt', 'Tout sélectionner', 'data-n="1"')}${btn('rgt', 'Tout désélectionner', 'data-n=""')}</div>
<div class="gchs rgl">${l.map(u => { const c = connu(u, m); return `<label class="gch" data-rq="${E(norm([unite(u).nom, unite(u).dir].filter(Boolean).join(' ')))}"><input type="checkbox" data-rgc="${E(u)}" ${d.sel.includes(u) ? 'checked' : ''}><span><b>${E(unite(u).nom)}</b><small>${E([unite(u).dir, c && pl(c.n, 'personne')].filter(Boolean).join(', ') || 'Dirigeant à renseigner')}</small></span></label>`; }).join('')}</div>`}
<div class="rgb"><p class="neg" id="mx" role="status"></p><div class="acts">${btn('okrang', txtR(d), 'id="rg-ok"', 'pri gros')}${btn('fermer', 'Terminer')}</div></div>`;
}

/* ---------- Liste des membres d'une assemblée : un tableau qui se remplit comme dans Excel ----------
   Une fiche par assemblée dans « listes », une ligne par personne. Rien ici ne change les effectifs du mois. */
const LC = [['n', 'Noms et prénoms', 27], ['c', 'Contact', 15], ['f', 'Faiseur de disciple', 18], ['p', 'Profession', 19], ['a', 'Adulte ou agneau', 9]], AGE = ['Adulte', 'Agneau'];
const aMembres = () => !!D.listes && ecrit(), idL = () => 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
/* toujours dans cet ordre : adultes, agneaux, puis âge à préciser ; de A à Z dans chaque groupe */
const rangL = x => (AGE.indexOf(x.a) + 3) % 3, lignesM = u => Object.entries(D.listes?.[u]?.m || {}).filter(([, x]) => !x.supprime && LC.some(([k]) => x[k])).sort(([i, a], [j, b]) => rangL(a) - rangL(b) || !a.n - !b.n || String(a.n || '').localeCompare(String(b.n || ''), 'fr') || (a.o ?? 0) - (b.o ?? 0) || (i < j ? -1 : 1));
const resuL = u => { const l = lignesM(u), n = AGE.map(t => l.filter(([, x]) => x.a === t).length), z = l.length - n[0] - n[1]; return l.length ? `${pl(l.length, 'personne')} dans la liste : ${pl(n[0], 'adulte')}, ${aff(n[1])} agneau${n[1] > 1 ? 'x' : ''}${z ? `, ${aff(z)} à préciser` : ''}.` : 'Aucune personne dans la liste.'; };
const ligneL = (i, r, x, c = '') => `<tr data-r="${r}" class="${x ? c : 'vide'}"><td>${i}</td>${LC.map(([k, t]) => `<td>${k === 'a' ? `<select data-l="a" aria-label="${t}, ligne ${i}"><option value=""></option>${AGE.map(o => `<option ${x?.a === o ? 'selected' : ''}>${o}</option>`).join('')}</select>` : `<input data-l="${k}" aria-label="${t}, ligne ${i}" ${/c$/.test(k) ? 'inputmode="tel"' : ''} autocomplete="off" maxlength="120" value="${E(x?.[k] ?? '')}">`}</td>`).join('')}<td><button type="button" data-a="oter" data-r="${r}" aria-label="Supprimer la ligne ${i}">×</button></td></tr>`;
const blancs = (n, i) => Array.from({ length: n }, (_, j) => ligneL(i + j + 1, idL())).join('');
function vueL(u) {
  const x = D.unites[u], e = x?.esp, retour = x && deEnt(e) ? [infoE(e).n, lienE(e, 'effectifs', 'saisie')] : ['Accueil', 'accueil'];
  if (!x || !aMembres()) return fil(...retour) + `<p class="empty">${x ? 'La liste des membres est réservée aux secrétaires et aux responsables.' : 'Cette assemblée n’existe plus.'}</p>`;
  const l = lignesM(u);
  return fil(...retour) + `<div class="vh"><div><h1>Membres : ${E(x.nom)}</h1><p class="mut" id="lr">${resuL(u)}</p></div>${l.length > 5 ? `<label class="chl">${LOUPE}<input type="search" id="lq" placeholder="Chercher une personne" aria-label="Chercher une personne dans la liste" autocomplete="off" value="${E(S.lq || '')}"></label>` : ''}</div>${l.length ? `<div class="flt" style="align-items:center;margin-bottom:12px"><b>Télécharger la liste</b><div class="acts">${[['docx', 'Word'], ['xlsx', 'Excel'], ['pdf', 'PDF']].map(([f, t]) => btn('listf', t, `data-f="${f}" data-u="${E(u)}"`, f === 'docx' ? 'pri' : '')).join('')}</div></div>` : ''}
<div class="scroll xl"><table><thead><tr><th>N°</th>${LC.map(c => `<th>${c[1]}</th>`).join('')}<th></th></tr></thead><tbody id="xl" data-u="l_${E(u)}">${l.map(([r, y], i) => ligneL(i + 1, r, y, i && rangL(y) !== rangL(l[i - 1][1]) ? 'dg' : '')).join('')}${blancs(l.length ? 3 : 8, l.length)}</tbody></table></div><div class="acts">${btn('plusl', '+ Ajouter des lignes')}</div><p class="mut" style="margin-top:12px">Écrivez dans les cases, tout s’enregistre seul. Vous pouvez aussi copier des lignes dans Excel et les coller ici, dans la première case voulue. La liste se classe seule après la saisie : adultes, puis agneaux, de A à Z. Cette liste ne change pas l’effectif du mois.</p>`;
}
const ordreL = u => Math.max(0, ...Object.values(D.listes[u]?.m || {}).map(x => x.o || 0)) + 1;
/* recherche dans la liste : les lignes qui ne correspondent pas sont seulement cachées */
function filtreL() {
  const q = $('lq') && S.lq || '', u = page.slice(2); let n = 0;
  for (const tr of $('xl').children) { const x = D.listes[u]?.m?.[tr.dataset.r]; tr.hidden = !!norm(q) && !(x && trouve(q, LC.map(([k]) => x[k] || ''))); if (!tr.hidden) n++; }
  $('lr').textContent = norm(q) ? n ? `${pl(n, 'personne')} trouvée${n > 1 ? 's' : ''}.` : 'Personne avec ce nom dans la liste.' : resuL(u);
}
/* le classement attend que l'on quitte le tableau : une ligne ne bouge jamais pendant la saisie */
let derL = ''; const ordreX = () => { const m = D.listes?.[page.slice(2)]?.m || {}; return [...$('xl').children].map(x => x.dataset.r).filter(r => m[r] && !m[r].supprime && LC.some(([k]) => m[r][k])).join(); };
function classerL() {
  const a = document.activeElement; if (!page.startsWith('l_') || !$('xl') || S.modal || down || $('app').contains(a) && a.matches('input,select')) return;
  if (ordreX() !== lignesM(page.slice(2)).map(x => x[0]).join()) render(1);
}
addEventListener('focusout', () => page.startsWith('l_') && setTimeout(classerL, 700));
function ecrisL(u, m) { derL = Object.keys(m).at(-1); let o = ordreL(u); const c = D.listes[u]?.m || {}; put('listes', u, { unite: u, m: Object.fromEntries(Object.entries(m).map(([r, x]) => [r, c[r] ? x : { ...x, o: o++, supprime: false }])) }); }
/* cellules copiées dans Excel : colonnes séparées par des tabulations, guillemets autour des cases qui ont un retour à la ligne */
function cellules(s) {
  s = s.replace(/\r/g, '').replace(/\n+$/, ''); const l = [['']]; let q = false;
  for (let i = 0; i < s.length; i++) { const c = s[i], r = l.at(-1), j = r.length - 1; if (q) { if (c !== '"') r[j] += c === '\n' ? ' ' : c; else if (s[i + 1] === '"') { r[j] += c; i++; } else q = false; } else if (c === '"' && !r[j]) q = true; else if (c === '\t') r.push(''); else if (c === '\n') l.push(['']); else r[j] += c; }
  return (q ? s.split('\n').map(x => x.split('\t')) : l).map(r => r.map(x => x.trim()));
}
addEventListener('paste', e => {
  const t = e.target, d = t.dataset; if (!d?.l || !page.startsWith('l_')) return; let q = cellules(e.clipboardData?.getData('text/plain') || ''); if (q.length < 2 && q[0].length < 2) return; e.preventDefault();
  const u = page.slice(2), k0 = LC.findIndex(c => c[0] === d.l), tete = /^(n|no|numero|noms?( et)?( prenoms?)?)$/;
  if (!k0 && q.length > 1 && tete.test(norm(q[0][0]))) { /* ligne de titres : chaque colonne va à sa place, les autres sont laissées */
    const t = q.shift().map(norm), r = [/^noms?\b/, /^(contact|tel|telephone|numero)s?\b(?!.*(faiseur|\bfd\b))/, /^(faiseur|fd\b)/, /profession/, /adulte|agneau|^age$/].map((x, k) => t.findIndex((y, i) => x.test(y) && !(k === 1 && !i))); if (r[0] >= 0 && r.some((c, k) => k && c >= 0)) q = q.map(l => r.map(c => l[c] ?? ''));
  }
  if (!k0 && q.every(r => /^\d{0,4}$/.test(r[0])) && q.some(r => r[1])) q = q.map(r => r.slice(1)); /* colonne de numéros */
  if (!k0) q = q.map(r => r.length === 6 && /^(adulte|agneau)/.test(norm(r[5])) ? r.filter((_, i) => i !== 3) : r); /* ancien tableau, avec le contact du faiseur de disciple */
  const tr = [...$('xl').children].filter(x => !x.hidden).map(x => x.dataset.r), i0 = tr.indexOf(t.closest('tr').dataset.r), c = D.listes[u]?.m || {}, m = {}, av = {}; let n = 0, ages = 0;
  q.forEach((r, i) => {
    const id = tr[i0 + i] || idL(); r.slice(0, LC.length - k0).forEach((v, j) => {
      const k = LC[k0 + j][0]; if (!v) return; if (k === 'a') { const g = /^ad/.test(norm(v)) ? 'Adulte' : /^ag/.test(norm(v)) ? 'Agneau' : ''; if (!g) { ages++; return; } v = g; }
      if (/c$/.test(k) && /^\d{9}$/.test(v)) v = '0' + v; /* Excel retire le zéro du début */
      (m[id] = m[id] || {})[k] = v.slice(0, 120); (av[id] = av[id] || {})[k] = c[id]?.[k] ?? '';
    }); if (m[id]) n++;
  });
  if (!n) return; ecrisL(u, m); S.lq = ''; render(1); toast(`${pl(n, 'ligne')} collée${n > 1 ? 's' : ''}, liste classée.${ages ? ` ${pl(ages, 'case')} « Adulte ou agneau » à préciser.` : ''}`, () => { ecrisL(u, av); render(1); });
});
addEventListener('keydown', e => {
  const t = e.target; if (!t.dataset?.l || t.tagName !== 'INPUT' || !['Enter', 'ArrowDown', 'ArrowUp'].includes(e.key) || e.isComposing) return; e.preventDefault();
  let r = t.closest('tr'); do r = r[e.key === 'ArrowUp' ? 'previousElementSibling' : 'nextElementSibling']; while (r?.hidden); r?.querySelector(`[data-l=${t.dataset.l}]`)?.focus();
});

/* ---------- Actions ---------- */
/* corbeille : rien n'est effacé, l'élément est seulement marqué, avec la date et l'auteur ; il se restaure avec ses données */
const jeter = (c, i) => put(c, i, { supprime: true, supLe: new Date().toISOString(), supPar: window.CR_EXT?.nom?.() || '' });
const neufU = (e, nom, plus) => { const i = slug(nom).replace(/-/g, '_') + '_' + Math.random().toString(36).slice(2, 8); put('unites', i, { nom, ...plus, supprime: false, ...(e.startsWith('g_') ? { esp: 'belier', grp: e.slice(2) } : { esp: e }) }); return i; };
/* des assemblées déplacées emportent tous leurs effectifs, même ceux des années qui ne sont pas affichées. Rien n'est déplacé si ces effectifs n'ont pas pu être lus.
   Les anciennes fiches gardent leur copie : elle n'est plus comptée, car une assemblée ne compte que dans son entité actuelle. Rend de quoi annuler. */
async function deplacer(ids, vers) {
  const e = 'a_' + vers, l = ids.filter(u => D.unites[u] && unite(u).esp !== e), av = l.map(u => [u, unite(u).esp]), R = {}, P = {}; if (!l.length) return () => {};
  for (const de of new Set(av.map(x => x[1]))) {
    const q = await db.collection('rapports').where('unite', '==', de).limit(1000).get(); if (duCache(q)) throw new Error('hors ligne');
    for (const x of q.docs) R[x.id] = x.data(); for (const [i, x] of Object.entries(D.rapports)) if (i.slice(8) === de) R[i] = x;
  }
  for (const [i, d] of Object.entries(R)) for (const [u, de] of av) if (i.slice(8) === de && d.a?.[u]?.x) (P[i.slice(0, 7)] ||= {})[u] = { x: d.a[u].x };
  for (const m of Object.keys(P).filter(m => !vuAn(m))) { const ref = db.doc(`rapports/${m}_${e}`), x = { unite: e, esp: 'belier', mois: m, a: P[m], maj: new Date().toISOString() }; await ((await ref.get()).exists ? ref.update(x) : ref.set(x)); }
  for (const m of Object.keys(P).filter(vuAn)) put('rapports', `${m}_${e}`, { unite: e, esp: 'belier', mois: m, a: P[m] });
  if (unite(vers).supprime) put('unites', vers, { supprime: false }); for (const u of l) put('unites', u, { esp: e }); derC = undefined;
  return async () => { for (const de of new Set(av.map(x => x[1]))) await deplacer(av.filter(x => x[1] === de).map(x => x[0]), de.slice(2)); };
}
/* lecture venue de l'appareil et non du serveur : elle peut être incomplète */
const duCache = q => !!q.metadata?.fromCache;
/* une seule écriture à la fois, avec un message si le réseau manque */
let enDep = false; const faireDep = async f => { if (enDep) return; if (!isReady()) return toast('Connexion en cours, réessayez dans un instant.'); enDep = true; try { return await f(); } catch (x) { console.warn(x); const t = 'Il faut une connexion pour déplacer une assemblée ou un village avec ses effectifs. Rien n’a été déplacé.'; $('mx') && S.modal ? $('mx').textContent = t : toast(t); } finally { enDep = false; } };
const annuleD = f => () => faireDep(async () => { await f(); render(1); toast('Annulé'); });
const memeL = (e, x) => e.startsWith('g_') ? x.esp === 'belier' && x.grp === e.slice(2) : x.esp === e;
const estB = () => page === 'belier' || /^[gu]_/.test(page);
const versM = m => { if (m !== S.m) { S.m = m; ecouter(); } };
const A = {
  pasb: d => A.moisb(addM(mB(), +d.n)), moisb(m) { S.mb = m; if (!vuAn(m)) { S.m = m; ecouter(); } render(1); },
  rgo(d) { location.hash = d.h; if (d.c) setTimeout(() => viser($(d.c)), 80); },
  menu: () => $('shell').classList.toggle('open'), retry: () => { failed = false; flushAll(); sync(); }, fermer: () => { modal(null); render(1); }, annuler: () => { const f = tF; $('toast').textContent = ''; f?.(); },
  aumois(d) { S.m = d.m; if (libre()) S.per = 'mois'; ecouter(); render(1); },
  pas(d) { S.m = addM(S.m, +d.n * (page === 'global' ? S.per === 'an' ? 12 : S.per === 'trim' || G().d === 'belier' ? 3 : 1 : estB() && !sub.startsWith('mois') ? sub === 'bilan' && S.per === 'an' ? 12 : 3 : sub === 'saisie' || (sub === 'mois' && page.startsWith('u_')) || S.per === 'mois' ? 1 : S.per === 'trim' ? 3 : 12)); ecouter(); render(1); }, per(d) { S.per = d.v; if (libre() && !S.du) { const y = S.m.slice(0, 4); S.du = `${y}-01`; S.au = S.m.slice(0, 4) < NOWM.slice(0, 4) ? `${y}-12` : NOWM; if (S.du > S.au) S.du = S.au; } ecouter(); render(1); },
  ajout: d => modal({ k: 'ajout', e: d.e, v: {} }), modif: d => modal({ k: 'modif', u: d.u, v: Object.fromEntries(['nom', 'dir', 'contact', ...(deEnt(unite(d.u).esp) ? ['sz', 'nba', 'esp', 'tres', 'tresC'] : [])].map(k => [k, String(unite(d.u)[k] ?? '')])) }), unseul(d) { neufU(d.e, ESP[d.e].tout); render(1); },
  ajoutp: () => modal({ k: 'ajout', e: S.modal.e, pls: 1, v: {} }), supu() { const u = S.modal.u; modal({ k: 'supu', u, v: { dest: unite(u).grp === 'axes' && !unite(u).tmp ? tmpU() || 'axe_villages' : '' } }); },
  rang(d) { const de = d.de || (tmpU() && assB(tmpU()).length ? tmpU() : Object.keys(D.unites).find(i => i !== d.v && unite(i).esp === 'belier' && !unite(i).supprime && ORDM.includes(unite(i).grp) && assB(i).length)) || ''; modal({ k: 'rang', de, vers: d.v || '', sel: [], v: {} }); },
  rgt(d) { const x = [...$('pn').querySelectorAll('[data-rgc]')].filter(i => !i.closest('label').hidden); for (const i of x) i.checked = !!d.n; A.rgn(); },
  rgn() { S.modal.sel = [...$('pn').querySelectorAll('[data-rgc]:checked')].map(i => i.dataset.rgc); $('rg-ok').textContent = txtR(S.modal); $('mx').textContent = ''; },
  async okrang() {
    const d = S.modal, n = d.sel.length; if (!n) return $('mx').textContent = `Cochez au moins ${unR(d.de)}.`; if (!d.vers) { $('mx').textContent = 'Choisissez où les ranger.'; return $('rg-vers').focus(); } $('mx').textContent = 'Déplacement…';
    const f = await faireDep(() => deplacer(d.sel, d.vers)); if (!f) return; const nom = unite(d.vers).nom; render(1); if (assB(d.de).length) modal({ ...d, sel: [] }); else modal(null); toast(`${pl(n, motR(d.de))} rangé${motR(d.de) === 'village' ? '' : 'e'}${n > 1 ? 's' : ''} dans ${nom}, avec ${n > 1 ? 'leurs' : 'ses'} effectifs`, annuleD(async () => { modal(null); await f(); }));
  },
  okajout() {
    if (deEnt(S.modal.e) && !S.modal.pls) {
      if (!isReady()) return toast('Connexion en cours, réessayez dans un instant.'); const { e, v } = S.modal, w = Object.fromEntries(['dir', 'contact', 'sz', 'tres', 'tresC'].map(k => [k, (v[k] || '').trim()]).filter(x => x[1])), nom = (v.nom || '').trim(); if (!norm(nom)) return toast('Le nom est obligatoire.');
      const q = Object.values(D.unites).find(x => x.esp === e && norm(x.nom) === norm(nom)); if (q) return toast(q.supprime ? `${q.nom} est dans la corbeille : vous pouvez la restaurer en bas de cette page.` : `${q.nom} existe déjà.`);
      neufU(e, nom, w); modal(null); render(1); return toast(`${nom} est dans la liste`);
    }
    if (S.modal.e.startsWith('g_') && !S.modal.pls) {
      if (!isReady()) return toast('Connexion en cours, réessayez dans un instant.'); const { e, v, sel, de } = S.modal, g = e.slice(2), nom = (v.nom || '').trim(); if (!norm(nom)) return toast('Le nom est obligatoire.');
      const q = Object.values(D.unites).find(x => memeL(e, x) && norm(x.nom) === norm(nom)); if (q) return toast(q.supprime ? `${q.nom} est dans la corbeille : vous pouvez l’y restaurer.` : `${q.nom} existe déjà.`);
      const i = neufU(e, nom, { dir: (v.dir || '').trim(), ...(v.contact?.trim() ? { contact: v.contact.trim() } : {}), ordre: Math.max(0, ...Object.values(D.unites).filter(x => memeL(e, x) && !x.tmp).map(x => +x.ordre || 0)) + 1 }), t = tmpU(); modal(null); render(1);
      if (sel || g === 'axes' && t && assB(t).length) modal({ k: 'rang', de: de || t, vers: i, sel: sel || [], v: {} }); return toast(`${nom} est créé${g === 'zones' || g === 'ecoles' ? 'e' : ''}${sel ? '' : g === 'axes' && S.modal ? '. Cochez maintenant ses villages.' : ''}`);
    }
    if (!isReady()) return toast('Connexion en cours, réessayez dans un instant.'); const { e, v } = S.modal, deja = new Set(Object.values(D.unites).filter(x => memeL(e, x) && !x.supprime).map(x => norm(x.nom))); let n = 0;
    for (const nom of (v.noms || '').split('\n').map(x => x.trim().slice(0, 80)).filter(x => norm(x))) if (!deja.has(norm(nom))) { deja.add(norm(nom)); neufU(e, nom); n++; }
    if (!n) return toast('Aucun nouveau nom à ajouter.'); modal(null); render(1); toast(`${pl(n, 'nom')} ajouté${n > 1 ? 's' : ''}`);
  },
  async okmodif() { const { u, v } = S.modal; if (!v.nom.trim()) return toast('Le nom est obligatoire.'); if (!isReady()) return toast('Connexion en cours, réessayez dans un instant.'); const ch = v.esp && v.esp !== unite(u).esp; if (ch && !await faireDep(() => deplacer([u], v.esp.slice(2)))) return; put('unites', u, Object.fromEntries(Object.entries(v).map(([k, x]) => [k, x.trim()]))); modal(null); render(1); if (ch) toast(`Rattachée à ${unite(v.esp.slice(2)).nom}, avec ses effectifs`); },
  async retirer() {
    const { u, v } = S.modal, g = unite(u).grp, de = page === 'b_' + u ? 'base' : 'g_' + g, ids = g && v?.dest ? assB(u) : []; let f = null;
    if (ids.length) { if (!D.unites[v.dest]) put('unites', v.dest, { nom: 'Villages à répartir par axe', dir: '', esp: 'belier', grp: 'axes', ordre: 50, tmp: true, supprime: false }); f = await faireDep(() => deplacer(ids, v.dest)); if (!f) return; }
    jeter('unites', u); modal(null); if (g && page.slice(2) === u) location.hash = de; else render(1); toast(`Dans la corbeille.${f ? ` Ses ${pl(ids.length, infoE('a_' + u).u)} sont dans ${unite(v.dest).nom}, avec leurs effectifs.` : ' Ses chiffres sont gardés.'}`, () => { A.remettre({ u }); if (f) annuleD(f)(); });
  }, remettre(d) { put('unites', d.u, { supprime: false }); render(1); },
  et(d) { S.et = +d.n; render(1); scrollTo(0, 0); },
  finir(d) { const u = page.slice(2); put('trims', TM() + '_' + u, { unite: u, mois: TM(), statut: d.s }); render(1); toast(d.s === 'termine' ? 'CR enregistré. Vous pouvez l’envoyer.' : 'CR remis en cours'); },
  gecole() { G().p = 'g_ecoles'; render(1); scrollTo(0, 0); }, gdom(d) { G().d = d.v; G().k = ''; render(1); }, gpt(d, b) { $('gsel').innerHTML = `${E(d.t)}<b>${E(d.v)}</b>`; for (const x of b.parentNode.children) x.toggleAttribute('aria-pressed', false); b.setAttribute('aria-pressed', 'true'); },
  gtout(d) { G().inc = d.n ? Object.keys(DOMG) : []; G().sec = d.n ? Object.keys(SECG) : []; render(1); },
  genere: () => choixG().length && G().sec.length ? A.export({ t: 'G' }) : toast('Cochez au moins un domaine et un contenu.'), gmsg: () => choixG().length && G().sec.length ? modal({ k: 'envoi', txt: msgG() }) : toast('Cochez au moins un domaine et un contenu.'),
  noter(d) { const b = { k: 'seance', e: d.e, p: d.k, v: { date: S.m === NOWM ? jour() : '', lieu: Object.values(D.seances).filter(a => a.part === d.k && !a.supprime).sort((a, b) => a.date < b.date ? 1 : -1)[0]?.lieu || '' } }; modal(lireB()[cleB(b)] || b); },
  ouvrir(d) { const a = D.seances[d.i], b = { k: 'seance', e: a.esp, p: a.part, id: d.i, v: { ...a, h: a.minutes == null ? '' : Math.floor(a.minutes / 60), min: a.minutes == null ? '' : a.minutes % 60 } }; modal(lireB()[cleB(b)] || b); },
  vider() { const d = S.modal; garderB(cleB(d), null); modal({ ...d, v: { date: '' } }); },
  okseance() {
    const d = S.modal, v = d.v, p = PART[d.p], ko = (t, k) => { $('mx').textContent = t; $('m-' + k)?.focus(); };
    if (!isReady()) return ko('Connexion en cours, réessayez dans un instant. Votre saisie est gardée.');
    if (!/^\d{4}-\d\d-\d\d$/.test(v.date || '')) return ko('Indiquez la date.', 'date'); if (v.date > jour()) return ko('Cette date est dans le futur. Vérifiez-la.', 'date');
    if (p.jours && v.fin && v.fin < v.date) return ko('Le dernier jour est avant le premier.', 'fin'); if (p.jours && v.fin > jour()) return ko('Le dernier jour est dans le futur.', 'fin');
    const n = {}; const cn = champN(d.p, v); for (const k of [...cn, 'presents', 'h', 'min']) { n[k] = lire(String(v[k] ?? '')); if (n[k] === undefined) return ko('Écrivez un nombre entier.', k); }
    const t = k => String(v[k] ?? '').trim(), mois = v.date.slice(0, 7), id = d.id || `${mois}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
    put('seances', id, { esp: d.e, part: d.p, date: v.date, mois, lieu: t('lieu'), presents: n.presents, minutes: n.h == null && n.min == null ? null : (n.h || 0) * 60 + (n.min || 0), note: t('note'), supprime: false, ...(p.jours ? { fin: v.fin || v.date } : {}), ...Object.fromEntries(p.f.map(k => [k, t(k)])), ...Object.fromEntries(cn.map(k => [k, n[k]])) });
    garderB(cleB(d), null); modal(null); versM(mois); render(1); toast('Noté en ' + lm(mois).toLowerCase());
  },
  supprimer() { const d = S.modal, id = d.id; jeter('seances', id); garderB(cleB(d), null); modal(null); render(1); toast('Saisie mise dans la corbeille', () => { put('seances', id, { supprime: false }); render(1); }); },
  envoyer: d => modal({ k: 'envoi', txt: d.g ? msgM(d.g) : d.p ? msgTrim(d.p.slice(2), TM()) : d.i ? msgSeance(D.seances[d.i]) : msgBilan(d.e, d.k) }),
  plus(d) { if (d.t === 'G' && !choixG().length) return toast('Cochez au moins un domaine.'); const m = S.m > NOWM ? NOWM : S.m; modal({ k: 'plus', q: d.t ? { t: d.t } : { e: d.e, p: d.k }, y: m.slice(0, 4), ms: [m] }); },
  plan(d) { const a = annees(), y = +S.modal.y + +d.n; if (y < +a.at(-1) || y > +NOWM.slice(0, 4)) return; S.modal.y = String(y); modal(S.modal); },
  plm(d) { const o = S.modal, m = d.m1; o.ms = o.ms.includes(m) ? o.ms.filter(x => x !== m) : [...o.ms, m]; modal(o); setTimeout(() => document.querySelector(`[data-m1="${m}"]`)?.focus(), 0); },
  plt(d) { const o = S.modal; o.ms = d.n ? [...new Set([...o.ms, ...MOIS.map((_, i) => `${o.y}-${p2(i + 1)}`).filter(m => m <= NOWM)])] : []; modal(o); },
  async plv(f) { const o = S.modal, L = [...o.ms].sort(); if (!L.length) { $('mx').textContent = 'Touchez au moins un mois.'; return; } $('mx').textContent = 'Préparation…'; try { const X = await lireAns(L), r = avecAns(X, () => f(o.q, L)); if (!r) $('mx').textContent = 'Rien de saisi pour les mois choisis.'; return r; } catch (x) { console.warn(x); if ($('mx')) $('mx').textContent = 'Les chiffres de ces mois n’ont pas pu être lus. Vérifiez la connexion, puis réessayez.'; } },
  async plmsg() { const t = await A.plv(msgP); if (t) modal({ k: 'envoi', txt: t }); },
  async plf(d) { if (!dl) return toast('Le téléchargement n’est pas disponible ici.'); const doc = await A.plv(docP); if (doc) await A.ecrisF(doc, d.f); },
  async ecrisF(doc, f) { $('mx').textContent = 'Préparation du fichier…'; try { const data = await Exports[f](doc); await dl.save({ filename: `${doc.fichier}.${f}`, data }); modal(null); toast('Fichier prêt'); } catch (x) { console.warn(x); if ($('mx')) $('mx').textContent = 'Le fichier n’a pas été enregistré. Vérifiez la connexion, puis réessayez.'; } },
  async copier() { try { await navigator.clipboard.writeText(S.modal.txt); toast('Message copié'); } catch { toast('La copie a été refusée par le navigateur.'); } },
  export: d => dl ? modal({ k: 'export', t: d.t, e: d.e, p: d.k }) : toast('Le téléchargement n’est pas disponible ici.'),
  fmt(d) { const q = S.modal; return A.ecrisF(q.t === 'G' ? docG() : q.t ? docT(q.t) : docPart(q.e, q.p), d.f); },
  async listf(d, b) { if (!dl) return toast('Le téléchargement n’est pas disponible ici.'); const t = b.textContent; b.disabled = true; b.textContent = 'Préparation…'; try { const doc = d.z === '2' ? docC(d.u, d.f) : d.z ? docZ(d.u, d.f) : docL(d.u); await dl.save({ filename: `${doc.fichier}.${d.f}`, data: await Exports[d.f](doc) }); toast('Fichier prêt'); } catch (x) { console.warn(x); toast('Le fichier n’a pas été préparé. Vérifiez la connexion, puis réessayez.'); } b.disabled = false; b.textContent = t; },
  plusl() { if (S.lq) { S.lq = $('lq').value = ''; filtreL(); } const n = $('xl').children.length; $('xl').insertAdjacentHTML('beforeend', blancs(10, n)); $('xl').children[n].querySelector('input').focus(); },
  oter(d) { const u = page.slice(2), n = D.listes[u]?.m?.[d.r]?.n; if (!D.listes[u]?.m?.[d.r]) return; put('listes', u, { m: { [d.r]: { supprime: true, supLe: new Date().toISOString(), supPar: window.CR_EXT?.nom?.() || '' } } }); render(1); toast(`${n || 'Ligne'} : mise dans la corbeille`, () => { put('listes', u, { m: { [d.r]: { supprime: false } } }); render(1); }); },
  confok(d) { const c = S.conf.splice(+d.i, 1)[0]; put(...c.path.split('/'), c.p); render(1); }, confno(d) { const c = S.conf.splice(+d.i, 1)[0]; noter(c.path); render(1); }
};
const ECR = new Set(['ajout', 'unseul', 'okajout', 'ajoutp', 'supu', 'okmodif', 'retirer', 'remettre', 'noter', 'vider', 'okseance', 'supprimer', 'finir', 'confok', 'oter', 'plusl']);
addEventListener('click', e => { if (e.target.id === 'sheet') return A.fermer(); const b = e.target.closest?.('[data-a]'); if (b) !ecrit() && ECR.has(b.dataset.a) ? toast(LECT) : A[b.dataset.a](b.dataset, b); if (e.target.closest?.('.nav a')) $('shell').classList.remove('open'); });
addEventListener('keydown', e => { if (e.key === 'Escape' && S.modal) A.fermer(); });
function majE() {
  const e = espC(), l = liste(e), a = agg(l, [S.m]); $('tt').textContent = aff(a.effFin); $('tv').textContent = a.vari == null ? '' : `Variation ${val('vari', a.vari)}`;
  for (const x of document.querySelectorAll('[data-sz]')) x.textContent = aff(agg(l.filter(u => unite(u).sz === x.dataset.sz), [S.m]).effFin);
  if ($('rn')) $('rn').innerHTML = recN(l, [S.m]);
  if ($('zv')) { const t = zAl(e, S.m); $('zv').innerHTML = t; $('zv').hidden = !t; }
}
addEventListener('input', e => {
  const t = e.target, d = t.dataset;
  if (d.rgq) { const q = norm(t.value).split(' ').filter(Boolean); for (const x of $('pn').querySelectorAll('[data-rq]')) x.hidden = !q.every(w => x.dataset.rq.includes(w)); return; }
  if (d.m) { if (!S.modal) return; const v = S.modal.v, av = S.modal.k === 'seance' ? totS(v) : null; v[d.m] = t.value; if (S.modal.k === 'seance') { if (SOMME.includes(d.m) && (!v.presents || lire(String(v.presents)) === av)) $('m-presents').value = v.presents = totS(v) ?? ''; $('ms').textContent = aideS(v); } if ($('mx')) $('mx').textContent = ''; if (S.modal.k === 'seance') garderB(cleB(S.modal), S.modal); }
  else if (t.id === 'pq') { S.pq = t.value; filtreP(); }
  else if (t.id === 'lq') { S.lq = t.value; filtreL(); }
  else if (d.l) {
    const u = page.slice(2), tr = t.closest('tr'); if (!isReady()) return toast('Connexion en cours, réessayez dans un instant.'); ecrisL(u, { [tr.dataset.r]: { [d.l]: t.value } });
    tr.classList.remove('vide'); if (!tr.nextElementSibling) $('xl').insertAdjacentHTML('beforeend', blancs(1, $('xl').children.length)); if (!S.lq) $('lr').textContent = resuL(u);
  }
  else if (d.b) { const v = t.value.trim(); if (!isReady()) return toast('Connexion en cours, réessayez dans un instant.'); if (d.b !== 'nom' || v) put('unites', t.closest('tr').dataset.u, { [d.b]: v }); }
  else if (d.bx) {
    const tr = t.closest('tr'), u = tr.dataset.u, v = lire(t.value), m = mB(), esp = unite(u).esp, av = rap(u, m).x || {}, x = { [d.bx]: v }; t.setAttribute('aria-invalid', v === undefined); if (v === undefined) return; if (!isReady()) return toast('Connexion en cours, réessayez dans un instant.');
    /* le total suit adultes + agneaux, tant que personne n'a écrit un autre total */
    const tot = y => y.adu != null && y.agn != null ? y.adu + y.agn : null, n = tot({ ...av, ...x }); if (d.bx !== 'effFin' && n != null && (av.effFin == null || av.effFin === tot(av))) { x.effFin = n; tr.querySelector('[data-bx=effFin]').value = n; }
    put('rapports', m + '_' + esp, { unite: esp, esp: 'belier', mois: m, a: { [u]: { x } } }); tr.querySelector('[data-ct]').innerHTML = ctlB(u, m); $('xbt').innerHTML = piedB(assB(esp.slice(2)), m);
  }
  else if (d.t) {
    const u = page.slice(2), m = TM(), v = d.n ? lire(t.value) : t.value; if (d.n) t.setAttribute('aria-invalid', v === undefined); if (v === undefined) return;
    put('trims', m + '_' + u, { unite: u, mois: m, ...d.t.split('.').reduceRight((a, k) => ({ [k]: a }), v) }); poserCalc(u, m);
  }
  else if (d.z) {
    const v = lire(t.value); t.setAttribute('aria-invalid', v === undefined); if (v === undefined) return; const e = espC();
    put('rapports', S.m + '_' + e, { unite: e, esp: 'belier', mois: S.m, z: { [d.z]: v } }); majE();
  }
  else if (d.x) { const v = lire(t.value); t.setAttribute('aria-invalid', v === undefined); if (v === undefined) return; const u = d.u; const e = unite(u).esp; deEnt(e) ? put('rapports', S.m + '_' + e, { unite: e, esp: 'belier', mois: S.m, a: { [u]: { x: { [d.x]: v } } } }) : put('rapports', S.m + '_' + u, { unite: u, esp: e, mois: S.m, x: { [d.x]: v } }); document.querySelector(`[data-v="${CSS.escape(u)}"]`).textContent = val('vari', full(u, S.m).vari); majE(); }
});
addEventListener('change', e => {
  const z = e.target.dataset || {}; if (z.gs) { G()[z.gs] = e.target.value; ecouter(); render(1); $('g-' + z.gs)?.focus({ preventScroll: true }); return; }
  if (z.prb) { const m = mB(); return A.moisb(z.prb === 'an' ? e.target.value + m.slice(4) : m.slice(0, 5) + e.target.value); }
  if (z.b === 'nom' && !e.target.value.trim()) { e.target.value = unite(e.target.closest('tr').dataset.u).nom; return toast('Le nom est obligatoire.'); }
  if (z.rgc) return A.rgn();
  if (z.rg) { const d = S.modal, x = e.target.value; if (x === '+') return modal({ k: 'ajout', e: 'g_axes', de: d.de, sel: d.sel, v: {} }); d[z.rg] = x; if (z.rg === 'de') { d.sel = []; modal(d); } else $('mx').textContent = ''; return; }
  if (z.plan) { S.modal.y = e.target.value; modal(S.modal); return; }
  if (z.li) {
    const [k, q] = z.li.split('-'), fin = addM(TM(NOWM), 2), v0 = z.tr ? TM(S[k]) : S[k]; let v = q === 'an' ? e.target.value + v0.slice(4) : v0.slice(0, 5) + e.target.value; if (z.tr && k === 'au') v = addM(v, 2);
    S[k] = v > fin ? k === 'du' && z.tr ? TM(NOWM) : z.tr ? fin : NOWM : v; if (S.du > S.au) k === 'du' ? S.au = z.tr ? addM(S.du, 2) : S.du : S.du = z.tr ? TM(S.au) : S.au;
    ecouter(); render(1); $(e.target.id)?.focus({ preventScroll: true }); return;
  }
  if (z.pr) { S.m = z.pr === 'an' ? e.target.value + S.m.slice(4) : S.m.slice(0, 5) + e.target.value; ecouter(); render(1); return; }
  if (z.gc) { const l = G()[z.gc].filter(x => x !== e.target.value); G()[z.gc] = e.target.checked ? [...l, e.target.value] : l; return; }
  if ((e.target.dataset?.x || e.target.dataset?.z || e.target.dataset?.n || z.bx) && e.target.getAttribute('aria-invalid') === 'true') toast('Écrivez un nombre entier, par exemple 25. Cette case n’est pas enregistrée.'); });
addEventListener('pointerdown', () => down = true, true); for (const x of ['pointerup', 'pointercancel']) addEventListener(x, () => { down = false; setTimeout(() => stale && render(), 60); }, true);
addEventListener('focusout', () => setTimeout(() => stale && render(), 300));
addEventListener('pagehide', flushAll); document.addEventListener('visibilitychange', () => document.hidden && flushAll());

/* ---------- Affichage ---------- */
function render(force) {
  const a = document.activeElement; if (!force && (down || ($('app').contains(a) && a.matches('input,textarea,select')))) { stale = true; return; } stale = false;
  $('mlab2').textContent = estB() && !sub.startsWith('mois') ? page === 'belier' && sub !== 'bilan' ? '' : `T${Math.ceil(+S.m.slice(5) / 3)} ${S.m.slice(0, 4)}` : sub ? lm(S.m) : ''; sync();
  const l = (h, t, c, on = page === h && !part) => `<a href="#${h}" ${on ? 'aria-current="page"' : ''}><i ${c ? `style="background:${c}"` : ''}></i>${t}</a>`;
  $('nav').innerHTML = l('accueil', 'Accueil') + l('global', 'CR global', '#f3c34e') + l('base', 'Base des assemblées', '#f3c34e', page === 'base' || page.startsWith('b_')) + `<p>${ESP.eglise.n}</p>` + Object.entries(PART).map(([k, p]) => l(`eglise-${k}`, p.t, `color-mix(in srgb,${p.c} 60%,#fff)`, (page === 'eglise' && part === k) || (k === 'effectifs' && sub.startsWith('mois')))).join('') + '<p>CR trimestriel Bélier</p>' + Object.entries(GRP).map(([k, g]) => l('g_' + k, g.n, `color-mix(in srgb,${g.c} 60%,#fff)`, (page === 'g_' + k && !sub.startsWith('mois')) || (page.startsWith('u_') && !sub.startsWith('mois') && unite(page.slice(2)).grp === k))).join('') + l('belier-bilan', 'Bilan du trimestre', '#f3c34e', page === 'belier' && sub === 'bilan') + (window.CR_EXT ? CR_EXT.nav((h, t) => l(h, t, '#fff')) : '');
  if (!isReady()) { $('app').innerHTML = `<p class="note">${msg}</p>`; return; }
  const y = scrollY, conf = S.conf.map((c, i) => { const [k, id] = c.path.split('/'), q = D[k][id] || {}; return `<p class="note"><b>Saisie non envoyée</b> : ${E(k === 'unites' ? q.nom : k === 'listes' ? `Membres de ${unite(id).nom}` : k !== 'seances' ? `CR de ${unite(D.unites[id.slice(8)] ? id.slice(8) : id.slice(10)).nom}, ${lm(id.slice(0, 7))}` : `${PART[q.part]?.t || 'réunion'}, ${q.date ? dc(q.date) : ''}`)}. La fiche a été modifiée depuis, sur un autre appareil. ${btn('confok', 'Utiliser ma saisie', `data-i="${i}"`)} ${btn('confno', 'Garder la fiche actuelle', `data-i="${i}"`)}</p>`; }).join('');
  const xl = page.startsWith('l_') && $('xl')?.dataset.u === page && { o: ordreX(), y: document.querySelector('.xl').scrollTop };
  const xb = document.querySelector('.xb'), xp = xb?.dataset.p === page && [xb.scrollTop, xb.scrollLeft];
  $('app').innerHTML = conf + (page === 'utilisateurs' ? CR_EXT.page() : page === 'corbeille' ? CR_EXT.corbeille() : page.startsWith('l_') ? vueL(page.slice(2)) : page === 'base' ? vueBase() : page.startsWith('b_') ? vueBE(page.slice(2)) : estB() ? vueB() : page === 'eglise' && part === 'effectifs' ? !sub ? vueE() : sub === 'bilan' ? vueMB('belier') : vueM('belier') : ESP[page] ? !part ? V.entree(page) : !sub ? V.part(page, part) : sub === 'bilan' ? V.bilan(page, part) : PART[part].eff ? V.effectifs(page) : V.saisie(page, part) : page === 'global' ? vueG() : (!Object.keys(D.unites).length && frais.unites && window.CR_EXT?.vide?.() || '') + V.accueil()); if (!ecrit()) for (const x of $('app').querySelectorAll('[data-t],[data-x],[data-z],[data-b],[data-bx]')) x.matches('select') ? x.disabled = true : x.readOnly = true; if (S.lq && $('lq')) filtreL(); if ($('pq')) { if (!$('pqr')) $('pq').parentNode.insertAdjacentHTML('afterend', '<div id="pqv"></div>'); else $('pqr').insertAdjacentHTML('afterend', '<div id="pqv"></div>'); if (S.pq) filtreP(); } else $('app').classList.remove('cherche'); scrollTo(0, y); sync();
  if (xp && document.querySelector('.xb')) [document.querySelector('.xb').scrollTop, document.querySelector('.xb').scrollLeft] = xp;
  if (xl && $('xl')) { document.querySelector('.xl').scrollTop = xl.y; if (derL && xl.o !== ordreX()) { viser(document.querySelector(`#xl [data-r="${derL}"]`)); toast('Liste classée : adultes, puis agneaux, de A à Z'); } derL = ''; }
}
function route() {
  let [a, b, c] = location.hash.slice(1).split('-'); if (a === 'belier' && b === 'mois') [a, b] = ['eglise', 'effectifs']; const av = page + part + sub;
  const B = a === 'belier' || /^u_./.test(a) || (a.startsWith('g_') && !!GRP[a.slice(2)]);
  page = B || ESP[a] || (/^l_./.test(a) && window.CR_EXT) || a === 'global' || a === 'base' || /^b_./.test(a) || ((a === 'utilisateurs' || a === 'corbeille') && window.CR_EXT) ? a : 'accueil'; part = a === 'eglise' && PART[b] ? b : ''; sub = B ? b === 'bilan' || b === 'mois' || b === 'moisbilan' || (b === 'saisie' && a.startsWith('u_')) ? b : '' : part && ['saisie', 'bilan'].includes(c) ? c : '';
  if (av !== page + part + sub) { S.et = S.et0 || 1; S.lq = S.pq = ''; if (S.mb && !vuAn(S.mb)) S.mb = ''; } S.et0 = 0;
  ecouter(); render(1); if (av !== page + part + sub) { if (S.modal) modal(null); scrollTo(0, 0); }
}
addEventListener('hashchange', route);

/* ---------- Connexion : on lit l'année affichée et celle d'avant ---------- */
const vuAn = m => { const y = +m.slice(0, 4); return y >= an0 && y <= an; };
const superpose = c => { D[c] = { ...RAW[c] }; for (const o of [busy, pend]) for (const p in o) { const [k, i] = p.split('/'); if (k === c) D[c][i] = merge(D[c][i], o[p]); } };
function suivre(c, q, ko) {
  return q.onSnapshot(s => { RAW[c] = Object.fromEntries(s.docs.map(d => [d.id, d.data()])); superpose(c); vu[c] = true; if (!s.metadata.fromCache) { frais[c] = true; clearTimeout(lent); rejouer(); flushAll(); } render(); },
    ko || (() => { dead = true; msg = 'La connexion aux comptes rendus est coupée. Fermez puis rouvrez l’application. Vos saisies non envoyées sont gardées sur cet appareil.'; render(1); }));
}
let lent;
/* années nécessaires : celle qui est affichée et celle d'avant ; pour une période libre, toutes les siennes, et celles de la comparaison dans CR global */
function ansV() {
  const y = +S.m.slice(0, 4); if (!libre()) return [y - 1, y]; const d = ['eff', 'belier'].flatMap(q => [perG(q), ...(page === 'global' ? [cmpG(q)] : [])]).map(P => +P.ms[0].slice(0, 4)); return [Math.min(y, ...d) - 1, Math.max(y, +S.au.slice(0, 4))];
}
function ecouter() {
  const [a, b] = ansV(); if (!db || (libre() ? a >= an0 && b <= an : b === an && a >= an0)) return;
  stop.forEach(f => f()); an = b; an0 = a; rejoue = false;
  stop = ['rapports', 'seances', 'trims'].map(c => { vu[c] = frais[c] = false; RAW[c] = {}; return suivre(c, db.collection(c).where('mois', '>=', `${a}-01`).where('mois', '<=', `${b}-12`).limit(1000 * Math.ceil((b - a + 1) / 2))); });
}
async function demarrer(s) {
  if (s?.S) S = { ...S, ...s.S, et0: s.S.et }; S = { ...S, ...window.CR_EXT?.reprise?.() }; if (libre() && !(S.du && S.au)) S.per = 'mois'; if (!window.CR_EXT && (s?.in || location.hash.length > 1)) $('splash').hidden = true;
  $('enter').onclick = () => { $('splash').classList.add('out'); setTimeout(() => $('splash').hidden = true, 400); };
  const m = S.modal; S.modal = null; route(); if (m) modal(m);
  const patience = () => lent = setTimeout(() => { msg = 'La connexion est lente. Les comptes rendus s’afficheront dès qu’elle revient.'; if (!isReady()) render(1); }, 10000); if (!window.CR_EXT) patience(); /* en ligne, on attend d'abord la connexion de la personne */
  window.claude?.use?.('downloads').then(x => dl = x).catch(() => {});
  db = await Promise.resolve(window.claude?.use?.('db')).catch(() => null) || null;
  if (!db) { clearTimeout(lent); msg = 'Connectez-vous à Claude pour ouvrir les comptes rendus.'; return render(1); }
  if (window.CR_EXT) patience();
  /* listes des membres : données personnelles, jamais demandées pour un lecteur ; la base les lui refuse aussi */
  if (window.CR_EXT?.ecrit()) { D.listes = {}; RAW.listes = {}; suivre('listes', db.collection('listes').limit(1000), () => { delete D.listes; render(1); }); }
  suivre('unites', db.collection('unites').limit(1000)); ecouter();
}
/* version en ligne : connexion, utilisateurs et synchronisation (source/enligne/cloud.js) */
if (window.CR_EXT) {
  Object.assign(A, CR_EXT.actions, { close: () => A.fermer() }); const ouvre = (id, v) => modal({ k: 'ext', id, v });
  window.CR = { D, PART, GRP, dc, lm, unite, infoE, fil, chq, dq, toast, render, sync, btn, open: ouvre, close: () => { modal(null); render(1); }, modal: () => S.modal?.v, envoyer: (txt, num) => modal({ k: 'envoi', txt, num }),
    head: (t, s = '', b = '') => `<div class="vh"><div><h1>${t}</h1>${s ? `<p class="mut">${s}</p>` : ''}</div>${b}</div>`,
    fld: (k, l, v, w) => `<label class="f ${w ? 'w' : ''}"><span>${l}</span><input class="in" id="m-${k}" data-m="${k}" autocomplete="off" value="${E(v ?? '')}"></label>`,
    refus: (path, d) => { const { maj, ...p } = d; if (!S.conf.some(y => y.path === path)) S.conf.push({ path, p, t: Date.now() }); render(); },
    vider: flushAll, fini: () => !Object.keys(pend).length && !Object.keys(busy).length,
    libre: () => !S.modal && CR.fini() && !($('app').contains(document.activeElement) && document.activeElement.matches('input,textarea,select')), repere: () => ({ m: S.m, per: S.per, du: S.du, au: S.au, g: S.g, et0: S.et }) };
}
const hot = window.claude?.hot; hot?.snapshot?.(() => ({ S: { m: S.m, per: S.per, du: S.du, au: S.au, et: S.et, g: S.g, modal: S.modal }, in: $('splash').hidden }));
hot?.ready ? hot.ready(demarrer) : demarrer(hot?.data);
}
