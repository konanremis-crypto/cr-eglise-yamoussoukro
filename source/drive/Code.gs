/* CR Église de Yamoussoukro : copie automatique des données dans Google Drive.
   Lit la base (lecture seule) et tient à jour, dans le dossier « CR Église de Yamoussoukro - Sauvegarde automatique » :
   - CR Église de Yamoussoukro.xlsx : le classeur, toujours le même fichier, donc toujours le même lien ;
   - Données de secours.json : à reprendre dans l'application (Utilisateurs > Reprendre un fichier) en cas de besoin ;
   - Historique : une copie des deux par jour où quelque chose a changé. Rien n'y est effacé.
   Toutes les 10 minutes, seules les nouveautés sont lues ; une lecture complète est faite chaque nuit. */
var PROJET = 'cr-eglise-yamoussoukro', COLS = ['unites', 'rapports', 'seances', 'trims'], XLSX = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
var BASE = 'https://firestore.googleapis.com/v1/projects/' + PROJET + '/databases/(default)/documents';

/* À lancer une seule fois. */
function installer() {
  ScriptApp.getProjectTriggers().forEach(function (t) { ScriptApp.deleteTrigger(t); });
  nuit();
  ScriptApp.newTrigger('toutesLes10Minutes').timeBased().everyMinutes(10).create();
  ScriptApp.newTrigger('nuit').timeBased().everyDays(1).atHour(2).create();
  var p = PropertiesService.getScriptProperties(); console.log('Dossier : https://drive.google.com/drive/folders/' + p.getProperty('DOSSIER')); console.log('Fichier : https://drive.google.com/file/d/' + p.getProperty('EXCEL') + '/view');
}



function toutesLes10Minutes() {
  seul_(function (p) {
    var D = lireSecours_(p); if (!D) return complet_(p);
    var depuis = new Date(new Date(p.getProperty('MAJ') || 0).getTime() - 3 * 36e5).toISOString(), n = 0;
    COLS.forEach(function (c) { nouveautes_(c, depuis).forEach(function (d) { if (JSON.stringify((D[c] = D[c] || {})[d.id]) !== JSON.stringify(d.x)) { D[c][d.id] = d.x; n++; } }); });
    if (n || p.getProperty('MOIS') !== ici_('yyyy-MM')) ecrire_(p, D);
  });
}
function nuit() { seul_(complet_); }

function seul_(f) { var v = LockService.getScriptLock(); if (!v.tryLock(20000)) return; try { f(PropertiesService.getScriptProperties()); } finally { v.releaseLock(); } }
function ici_(f) { return Utilities.formatDate(new Date(), 'Africa/Abidjan', f); }

function complet_(p) {
  var D = {}; COLS.forEach(function (c) { D[c] = tout_(c); }); if (!Object.keys(D.unites).length) throw new Error('Base vide ou illisible : rien n’est modifié.');
  ecrire_(p, D);
  /* archive du jour, seulement si quelque chose a changé depuis la dernière */
  var e = empreinte_(D); if (p.getProperty('ARCHIVE') === e) return;
  var h = dossier_(p, 'HISTORIQUE', 'Historique', dossier_(p, 'DOSSIER')), m = dossier_(p, 'H_' + ici_('yyyy-MM'), ici_('yyyy-MM'), h), j = ici_('yyyy-MM-dd');
  Drive.Files.copy({ name: 'CR Église de Yamoussoukro ' + j + '.xlsx', parents: [m] }, p.getProperty('EXCEL')); Drive.Files.copy({ name: 'Données de secours ' + j + '.json', parents: [m] }, p.getProperty('SECOURS')); p.setProperty('ARCHIVE', e);
}
function empreinte_(D) { return Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, JSON.stringify(COLS.map(function (c) { return Object.keys(D[c]).sort().map(function (i) { return [i, D[c][i]]; }); })), Utilities.Charset.UTF_8)); }

function ecrire_(p, D) {
  var Z = classeur(JSON.parse(JSON.stringify(D)), ici_('yyyy-MM-dd'), ici_('dd/MM/yyyy \'à\' HH:mm')), zip = Utilities.zip(Object.keys(Z).map(function (k) { return Utilities.newBlob('', 'application/xml', k).setDataFromString(Z[k], 'UTF-8'); }), 'classeur.zip').setContentType(XLSX);
  poser_(p, 'EXCEL', 'CR Église de Yamoussoukro.xlsx', zip);
  var o = { format: 'cr-eglise-yamoussoukro-1', date: new Date().toISOString() }; COLS.forEach(function (c) { o[c] = D[c]; }); poser_(p, 'SECOURS', 'Données de secours.json', Utilities.newBlob('', 'application/json', 'secours.json').setDataFromString(JSON.stringify(o), 'UTF-8'));
  var der = ''; COLS.forEach(function (c) { Object.keys(D[c]).forEach(function (i) { var m = D[c][i].maj; if (m && m > der) der = m; }); }); p.setProperty('MAJ', der || new Date(0).toISOString()); p.setProperty('MOIS', ici_('yyyy-MM'));
}

/* ---------- Drive : seulement les fichiers créés ici ---------- */
function existe_(id) { if (!id) return false; try { return !Drive.Files.get(id, { fields: 'trashed' }).trashed; } catch (e) { if (/not found|404/i.test(e.message)) return false; throw e; } }
function dossier_(p, cle, nom, parent) { var id = p.getProperty(cle); if (existe_(id)) return id; var o = { name: nom || 'CR Église de Yamoussoukro - Sauvegarde automatique', mimeType: 'application/vnd.google-apps.folder' }; if (parent) o.parents = [parent]; id = Drive.Files.create(o, null, { fields: 'id' }).id; p.setProperty(cle, id); return id; }
function poser_(p, cle, nom, blob) { var id = p.getProperty(cle); blob.setName(nom); if (existe_(id)) { Drive.Files.update({}, id, blob); return; } p.setProperty(cle, Drive.Files.create({ name: nom, parents: [dossier_(p, 'DOSSIER')], mimeType: blob.getContentType() }, blob, { fields: 'id' }).id); }
function lireSecours_(p) { var id = p.getProperty('SECOURS'); if (!existe_(id) || !existe_(p.getProperty('EXCEL'))) return null; return JSON.parse(UrlFetchApp.fetch('https://www.googleapis.com/drive/v3/files/' + id + '?alt=media', { headers: { Authorization: 'Bearer ' + ScriptApp.getOAuthToken() } }).getContentText('UTF-8')); }

/* ---------- Base : lecture seule ---------- */
function api_(url, corps) {
  var o = { headers: { Authorization: 'Bearer ' + ScriptApp.getOAuthToken(), 'x-goog-user-project': PROJET }, muteHttpExceptions: true }; if (corps) { o.method = 'post'; o.contentType = 'application/json'; o.payload = JSON.stringify(corps); }
  for (var i = 0; ; i++) { var r = UrlFetchApp.fetch(url, o), k = r.getResponseCode(); if (k === 200) return JSON.parse(r.getContentText('UTF-8')); if (i < 3 && (k === 429 || k >= 500)) { Utilities.sleep(2000 * (i + 1)); continue; } throw new Error('Lecture de la base impossible (' + k + ') : ' + r.getContentText().slice(0, 400)); }
}
function tout_(c) { var o = {}, t = ''; do { var r = api_(BASE + '/' + c + '?pageSize=300' + (t ? '&pageToken=' + encodeURIComponent(t) : '')); (r.documents || []).forEach(function (d) { o[d.name.split('/').pop()] = champs_(d.fields); }); t = r.nextPageToken; } while (t); return o; }
function nouveautes_(c, depuis) { return api_(BASE + ':runQuery', { structuredQuery: { from: [{ collectionId: c }], where: { fieldFilter: { field: { fieldPath: 'maj' }, op: 'GREATER_THAN', value: { stringValue: depuis } } } } }).filter(function (x) { return x.document; }).map(function (x) { return { id: x.document.name.split('/').pop(), x: champs_(x.document.fields) }; }); }
function champs_(f) { var o = {}; Object.keys(f || {}).sort().forEach(function (k) { o[k] = valeur_(f[k]); }); return o; }
function valeur_(v) { if ('integerValue' in v) return Number(v.integerValue); if ('doubleValue' in v) return v.doubleValue; if ('stringValue' in v) return v.stringValue; if ('booleanValue' in v) return v.booleanValue; if ('mapValue' in v) return champs_(v.mapValue.fields); if ('arrayValue' in v) return (v.arrayValue.values || []).map(valeur_); if ('timestampValue' in v) return v.timestampValue; return null; }

/* Construit le classeur Excel à partir des données de l'application. Aucune dépendance : le même code est testé hors de Google. */
var MOIS_ = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'];
function p2_(n) { return ('0' + n).slice(-2); }
function addM_(m, n) { var t = +m.slice(0, 4) * 12 + (+m.slice(5) - 1) + n; return Math.floor(t / 12) + '-' + p2_(t % 12 + 1); }
function lm_(m) { return MOIS_[+m.slice(5) - 1] + ' ' + m.slice(0, 4); }
function som_(a) { a = a.filter(function (v) { return v != null && v !== ''; }); return a.length ? a.reduce(function (x, y) { return x + y; }, 0) : null; }
function serie_(iso) { var p = iso.split('-'); return Math.round(Date.UTC(+p[0], +p[1] - 1, +p[2]) / 864e5) + 25569; }
function col_(n) { var s = ''; for (n++; n; n = Math.floor((n - 1) / 26)) s = String.fromCharCode(65 + (n - 1) % 26) + s; return s; }
function esc_(s) { return String(s).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/g, '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

/* ---------- Styles ---------- */
var STY_ = {}, XFS_ = [], FNT_ = [], FIL_ = [], FMT_ = [];
(function () {
  var F = function (b, i, sz, c, u) { var x = '<font>' + (b ? '<b/>' : '') + (i ? '<i/>' : '') + (u ? '<u/>' : '') + '<sz val="' + sz + '"/><color rgb="FF' + c + '"/><name val="Arial"/><family val="2"/></font>', k = FNT_.indexOf(x); return k < 0 ? FNT_.push(x) - 1 : k; };
  var B = function (c) { if (!c) return 0; var x = '<fill><patternFill patternType="solid"><fgColor rgb="FF' + c + '"/><bgColor indexed="64"/></patternFill></fill>', k = FIL_.indexOf(x); return k < 0 ? FIL_.push(x) - 1 : k; };
  var N = function (f) { if (!f) return 0; var k = FMT_.indexOf(f); if (k < 0) k = FMT_.push(f) - 1; return 170 + k; };
  FIL_.push('<fill><patternFill patternType="none"/></fill>', '<fill><patternFill patternType="gray125"/></fill>');
  var S = function (nom, o) { o = o || {}; STY_[nom] = XFS_.push('<xf numFmtId="' + N(o.f) + '" fontId="' + F(o.b, o.i, o.sz || 10, o.c || '0B1C42', o.u) + '" fillId="' + B(o.bg) + '" borderId="' + (o.bd == null ? 1 : o.bd) + '" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="' + (o.h || 'left') + '" vertical="' + (o.va || 'top') + '"' + (o.w ? ' wrapText="1"' : '') + '/></xf>') - 1; };
  var ent = '#,##0;-#,##0;0', sg = '+#,##0;-#,##0;0', d1 = '#,##0.0', h = '[h]" h "mm';
  S('def', { bd: 0 }); S('titre', { b: 1, sz: 18, bd: 0, va: 'center' }); S('sous', { c: '55565C', bd: 0, va: 'center' }); S('h2', { b: 1, sz: 13, bd: 0, va: 'center' });
  S('tete', { b: 1, c: 'FFFFFF', bg: '0A1F4D', w: 1, va: 'center' }); S('teten', { b: 1, c: 'FFFFFF', bg: '0A1F4D', w: 1, va: 'center', h: 'center' });
  S('t'); S('tw', { w: 1 }); S('tb', { b: 1 }); S('oe', { b: 1, c: 'B04600' }); S('gris', { c: '6B6C72' }); S('date', { f: 'dd/mm/yyyy', h: 'center' });
  S('n', { f: ent, h: 'right' }); S('nrec', { f: ent, h: 'right', i: 1, c: '8A8B90' }); S('sg', { f: sg, h: 'right' }); S('d1', { f: d1, h: 'right' }); S('h', { f: h, h: 'right' });
  S('tot', { b: 1, bg: 'F4F3F0' }); S('totn', { b: 1, bg: 'F4F3F0', f: ent, h: 'right' }); S('totsg', { b: 1, bg: 'F4F3F0', f: sg, h: 'right' }); S('totd', { b: 1, bg: 'F4F3F0', f: d1, h: 'right' }); S('toth', { b: 1, bg: 'F4F3F0', f: h, h: 'right' });
  S('choix', { b: 1, sz: 13, bg: 'FFE9A8', h: 'center', va: 'center', bd: 2 }); S('cat', { b: 1, bg: 'E9E7E1' }); S('lien', { u: 1, c: '1A43B8', bd: 0 }); S('ok', { b: 1, c: '1F7446' }); S('att', { b: 1, c: '8A5600' }); S('non', { b: 1, c: 'B8322A' });
})();
function styles_() {
  var b = function (c, s) { return ['left', 'right', 'top', 'bottom'].map(function (x) { return '<' + x + ' style="' + s + '"><color rgb="FF' + c + '"/></' + x + '>'; }).join(''); };
  return '<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><numFmts count="' + FMT_.length + '">' + FMT_.map(function (f, i) { return '<numFmt numFmtId="' + (170 + i) + '" formatCode="' + esc_(f) + '"/>'; }).join('') + '</numFmts><fonts count="' + FNT_.length + '">' + FNT_.join('') + '</fonts><fills count="' + FIL_.length + '">' + FIL_.join('') + '</fills><borders count="3"><border><left/><right/><top/><bottom/><diagonal/></border><border>' + b('E2E1DD', 'thin') + '<diagonal/></border><border>' + b('B04600', 'medium') + '<diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="' + XFS_.length + '">' + XFS_.join('') + '</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>';
}

/* ---------- Feuilles ---------- */
function cell_(r, c, x) {
  if (x == null) return ''; var ref = col_(c) + (r + 1), s = ' s="' + (STY_[x.s] == null ? 0 : STY_[x.s]) + '"', v = x.v;
  if (x.f) return '<c r="' + ref + '"' + s + (typeof v === 'string' ? ' t="str"' : '') + '><f>' + esc_(x.f) + '</f>' + (v == null ? '' : '<v>' + esc_(v) + '</v>') + '</c>';
  if (v == null || v === '') return '<c r="' + ref + '"' + s + '/>'; if (typeof v === 'number') return '<c r="' + ref + '"' + s + '><v>' + v + '</v></c>';
  return '<c r="' + ref + '"' + s + ' t="inlineStr"><is><t xml:space="preserve">' + esc_(v).slice(0, 32000) + '</t></is></c>';
}
function feuille_(f, dessin) {
  var n = f.lignes.length, w = f.larg || [], x = '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheetPr><tabColor rgb="FF' + (f.coul || '0A1F4D') + '"/><pageSetUpPr fitToPage="1"/></sheetPr><sheetViews><sheetView showGridLines="0" workbookViewId="0"' + (f.premier ? ' tabSelected="1"' : '') + '>';
  if (f.fige) x += '<pane' + (f.figeC ? ' xSplit="' + f.figeC + '"' : '') + ' ySplit="' + f.fige + '" topLeftCell="' + col_(f.figeC || 0) + (f.fige + 1) + '" activePane="' + (f.figeC ? 'bottomRight' : 'bottomLeft') + '" state="frozen"/>';
  x += '</sheetView></sheetViews><sheetFormatPr defaultRowHeight="15"/><cols>' + w.map(function (z, i) { return '<col min="' + (i + 1) + '" max="' + (i + 1) + '" width="' + z + '" customWidth="1"/>'; }).join('') + '</cols><sheetData>';
  x += f.lignes.map(function (l, r) { var h = (f.haut || {})[r]; return '<row r="' + (r + 1) + '"' + (h ? ' ht="' + h + '" customHeight="1"' : '') + '>' + l.map(function (c, i) { return cell_(r, i, c); }).join('') + '</row>'; }).join('') + '</sheetData>';
  if (f.filtre) x += '<autoFilter ref="A' + f.fige + ':' + col_(f.filtre - 1) + Math.max(n, f.fige + 1) + '"/>';
  if (f.fusion) x += '<mergeCells count="' + f.fusion.length + '">' + f.fusion.map(function (m) { return '<mergeCell ref="' + m + '"/>'; }).join('') + '</mergeCells>';
  (f.barres || []).forEach(function (b, i) { x += '<conditionalFormatting sqref="' + b + '"><cfRule type="dataBar" priority="' + (i + 1) + '"><dataBar><cfvo type="num" val="0"/><cfvo type="max"/><color rgb="FFF3C34E"/></dataBar></cfRule></conditionalFormatting>'; });
  if (f.liste) x += '<dataValidations count="1"><dataValidation type="list" allowBlank="0" showInputMessage="1" showErrorMessage="1" promptTitle="Mois" prompt="Choisissez un mois : tout le tableau se recalcule." errorTitle="Mois" error="Choisissez un mois dans la liste." sqref="' + f.liste[0] + '"><formula1>' + esc_(f.liste[1]) + '</formula1></dataValidation></dataValidations>';
  if (f.liens && f.liens.length) x += '<hyperlinks>' + f.liens.map(function (l) { return '<hyperlink ref="' + l[0] + '" location="' + esc_("'" + l[1] + "'!A1") + '" display="' + esc_(l[1]) + '"/>'; }).join('') + '</hyperlinks>';
  return x + '<pageMargins left="0.4" right="0.4" top="0.5" bottom="0.5" header="0.3" footer="0.3"/><pageSetup paperSize="9" orientation="landscape" fitToWidth="1" fitToHeight="0"/><headerFooter><oddFooter>&amp;L' + esc_(esc_(f.nom)) + '&amp;RPage &amp;P sur &amp;N</oddFooter></headerFooter>' + (dessin ? '<drawing r:id="rId1"/>' : '') + '</worksheet>';
}
function c_(v, s) { return { v: v, s: s || (typeof v === 'number' ? 'n' : 't') }; }
/* feuille « liste » : titre, explication, en-têtes filtrables, lignes */
function liste_(nom, titre, expl, tete, larg, lignes, o) {
  o = o || {}; var L = [[c_(titre, 'titre')], [c_(expl, 'sous')], tete.map(function (t) { return c_(t, 'tete'); })].concat(lignes); if (!lignes.length) L.push([c_('Rien de saisi pour le moment.', 'sous')]); if (o.total) L.push(o.total(L.length));
  return { nom: nom, lignes: L, larg: larg, fige: 3, figeC: o.figeC, filtre: lignes.length ? tete.length : 0, haut: { 0: 28, 2: o.hTete || 30 }, coul: o.coul, barres: o.barres };
}

/* ---------- Le classeur ---------- */
var GRP_ = { zones: 'Zones spirituelles', axes: 'Axes', deps: 'Départements', ecoles: 'Écoles' };
var PART_ = { veillees: 'Veillées', enseignements: 'Enseignements', sieges: 'Sièges de prière', croisades: 'Croisade de prière', reveil: 'Prière de Réveil', evangelisations: 'Évangélisations', cultes: 'Cultes d’ensemble', dirigeants: 'Réunions des dirigeants', ecsd: 'École de la connaissance', autres: 'Autres rencontres' };
var ACT_ = { salN: 'Évangélisations en salle', salI: 'Total invités', salE: 'Engagés en salle', actN: 'Autres actions', actC: 'Total contactés', actE: 'Engagés autres actions', rep: 'Repentances détaillées', int: 'Intégrés', bap: 'Baptêmes', bri: 'Brisements de liens', dot: 'Dots', mar: 'Mariages célébrés', nai: 'Naissances', dec: 'Décès' }, JT_ = { j40: '40JC', j29: '29 à 39JC', j22: '22 à 28JC', j15: '15 à 21JC', j08: '08 à 14JC', j04: '04 à 07JC', j01: '01 à 03JC' }, FI_ = { dim: 'Dîmes', fe: 'FE', fmi: 'FMI', fg: 'FG', fmn: 'FMN', rtvc: 'RTVC', fj: 'FJ' }, CRK_ = ['LB', 'LC', 'RDQD', 'PS', 'PG', 'RS', 'Jeûne'];

function classeur(D, maintenant, quand) {
  ['unites', 'rapports', 'seances', 'trims'].forEach(function (k) { D[k] = D[k] || {}; });
  var K = Object.keys, U = D.unites, R = D.rapports, nowm = maintenant.slice(0, 7), nom = function (u) { return U[u] ? U[u].nom : u || ''; }, OG = K(GRP_), F = [];
  var nb = function (v) { return { v: v == null ? null : v, s: 'n' }; }, jour = function (d) { return d && /^\d{4}-\d\d-\d\d$/.test(d) ? { v: serie_(d), s: 'date' } : c_(d || ''); };
  var ordre = function (a, b) { return (U[a].ordre == null ? 999 : U[a].ordre) - (U[b].ordre == null ? 999 : U[b].ordre) || U[a].nom.localeCompare(U[b].nom, 'fr', { numeric: true }); };
  var ents = K(U).filter(function (u) { return U[u].esp === 'belier' && GRP_[U[u].grp]; }).sort(function (a, b) { return OG.indexOf(U[a].grp) - OG.indexOf(U[b].grp) || ordre(a, b); });
  /* mois : du premier au dernier mois d'effectifs */
  var prem = nowm; K(R).forEach(function (i) { var m = i.slice(0, 7); if (/^\d{4}-\d\d$/.test(m) && m < prem) prem = m; }); var mois = []; for (var m = prem; m <= nowm; m = addM_(m, 1)) mois.push(m); mois = mois.slice(-36);
  /* mêmes règles que l'application : sans chiffre saisi, le dernier effectif connu est reconduit, jamais après le dernier mois saisi */
  var ligne = function (u, m) { var e = U[u].esp, r = R[m + '_' + e]; return (r && r.a && r.a[u] && r.a[u].x) || {}; };
  /* dernier mois vraiment saisi : au-delà, rien n'est reconduit */
  var der = ''; K(R).forEach(function (i) { var m = i.slice(0, 7), a = R[i].a || {}; K(a).forEach(function (u) { var x = (a[u] && a[u].x) || {}; if (x.effFin != null && m > der) der = m; if (x.effAvant != null && addM_(m, -1) > der) der = addM_(m, -1); }); });
  var fin = function (u, m) { if (m > der) return null; for (var i = 0, x = m; i < 13; i++, x = addM_(x, -1)) { var r = ligne(u, x); if (r.effFin != null) return { n: r.effFin, rec: i > 0 }; if (r.effAvant != null) return { n: r.effAvant, rec: true }; } var s = ligne(u, addM_(m, 1)); return s.effAvant != null ? { n: s.effAvant, rec: false } : null; };
  if (der) mois = mois.filter(function (m) { return m <= der; });
  var ass = {}; ents.forEach(function (e) { ass[e] = K(U).filter(function (u) { return U[u].esp === 'a_' + e; }).sort(ordre); });
  var garde = function (u, m) { return !U[u].supprime || ligne(u, m).effFin != null; };
  var finE = function (e, m) { var l = ass[e].filter(function (u) { return garde(u, m); }).map(function (u) { return fin(u, m); }).filter(Boolean); if (l.length) return { n: som_(l.map(function (x) { return x.n; })), rec: l.every(function (x) { return x.rec; }) }; var s = R[addM_(m, 1) + '_a_' + e]; return s && s.z && s.z.effAvant != null ? { n: s.z.effAvant, rec: false } : null; };
  var cellE = function (x) { return x ? { v: x.n, s: x.rec ? 'nrec' : 'n' } : nb(null); };
  var avecEff = ents.filter(function (e) { return U[e].grp !== 'ecoles' && ass[e].length; });

  /* --- Effectifs par entité --- */
  var lE = avecEff.map(function (e) { return [c_(GRP_[U[e].grp]), c_(nom(e), 'tb'), c_(U[e].dir || '')].concat(mois.map(function (mo) { return cellE(finE(e, mo)); })); });
  var totM = mois.map(function (mo) { return som_(avecEff.map(function (e) { var x = finE(e, mo); return x && x.n; })); });
  var total = function (debut, t) { return function (n) { return t.concat(mois.map(function (mo, i) { var x = col_(i + debut); return { f: 'SUBTOTAL(9,' + x + '4:' + x + n + ')', v: totM[i], s: 'totn' }; })); }; };
  var fE = liste_('Effectifs par entité', 'Effectifs par zone, axe et département', 'En gris italique : chiffre reconduit, faute de saisie ce mois-là. Case vide : pas de chiffre reçu, le total du mois est alors incomplet. Les écoles n’y sont pas : elles sont déjà comptées dans les zones.', ['Groupe', 'Entité', 'Responsables'].concat(mois.map(lm_)), [22, 30, 36].concat(mois.map(function () { return 14; })), lE, { figeC: 2, coul: 'B04600', total: total(3, [c_('Total', 'tot'), c_('', 'tot'), c_('', 'tot')]) }); fE.lignesFiltre = lE.length;

  /* --- Effectifs par assemblée --- */
  var lA = []; avecEff.forEach(function (e) { ass[e].forEach(function (u) { if (!U[u].supprime || mois.some(function (mo) { return garde(u, mo); })) lA.push([c_(GRP_[U[e].grp]), c_(nom(e)), c_(U[u].sz || ''), c_(nom(u), 'tb'), c_(U[u].dir || ''), c_(U[u].contact || '')].concat(mois.map(function (mo) { return garde(u, mo) ? cellE(fin(u, mo)) : nb(null); }))); }); });
  var fA = liste_('Effectifs par assemblée', 'Effectifs par assemblée ou localité', 'Une ligne par assemblée. Certains mois, l’effectif n’est connu que pour toute la zone : il est alors dans « Effectifs par entité ».', ['Groupe', 'Entité', 'Sous-zone', 'Assemblée ou localité', 'Dirigeant', 'Contact du dirigeant'].concat(mois.map(lm_)), [22, 26, 22, 30, 30, 20].concat(mois.map(function () { return 14; })), lA, { figeC: 4, coul: 'B04600' });

  /* --- Réunions --- */
  var S = K(D.seances).map(function (i) { return D.seances[i]; }).filter(function (a) { return a && a.date; }).sort(function (a, b) { return a.date < b.date ? 1 : -1; }), viv = S.filter(function (a) { return !a.supprime; });
  var tR = [['jour', 'Jour n°'], ['heure', 'Heure'], ['theme', 'Thème abordé'], ['dirige', 'Dirigée par'], ['orateur', 'Orateur'], ['coord', 'Coordination'], ['temo', 'Témoignages de']], nR = [['hom', 'Hommes'], ['fem', 'Femmes'], ['adu', 'Adultes'], ['agn', 'Agneaux'], ['inv', 'Invités'], ['eng', 'Engagés'], ['nt', 'Témoignages'], ['gue', 'Guérisons'], ['presents', 'Total des présents'], ['minutes', 'Durée (minutes)']];
  var ligR = function (a) { return [jour(a.date), jour(a.fin && a.fin !== a.date ? a.fin : ''), c_(PART_[a.part] || a.part), c_(a.nom || '', 'tw'), c_(a.lieu || '')].concat(tR.map(function (k) { return c_(a[k[0]] || '', 'tw'); })).concat(nR.map(function (k) { return nb(a[k[0]]); })).concat([c_(a.note || '', 'tw')]); };
  var teR = ['Date', 'Dernier jour', 'Rubrique', 'Nom de la rencontre', 'Lieu'].concat(tR.map(function (k) { return k[1]; })).concat(nR.map(function (k) { return k[1]; })).concat(['Observations']), laR = [13, 13, 26, 34, 22, 9, 10, 36, 26, 26, 26, 26].concat(nR.map(function () { return 11; })).concat([44]);
  var fR = liste_('Réunions', 'Toutes les réunions', 'Une ligne par réunion ou par jour de croisade, de la plus récente à la plus ancienne. Filtrez avec les flèches.', teR, laR, viv.map(ligR), { figeC: 3, hTete: 44, coul: '5A2EA6' });

  /* --- Réunions par mois --- */
  var g = {}; viv.forEach(function (a) { var k = a.mois + '|' + a.part, x = g[k] = g[k] || { mo: a.mois, p: a.part, n: 0, pr: [], inv: [], eng: [] }; x.n++; x.pr.push(a.presents); x.inv.push(a.inv); x.eng.push(a.eng); });
  var OP = K(PART_), lG = K(g).map(function (k) { return g[k]; }).sort(function (a, b) { return a.mo < b.mo ? 1 : a.mo > b.mo ? -1 : OP.indexOf(a.p) - OP.indexOf(b.p); }).map(function (x) { var pr = x.pr.filter(function (v) { return v != null; }); return [c_(lm_(x.mo)), c_(x.mo.slice(0, 4)), c_(PART_[x.p] || x.p, 'tb'), nb(x.n), { v: pr.length ? Math.round(som_(pr) / pr.length) : null, s: 'n' }, nb(pr.length ? Math.max.apply(null, pr) : null), nb(som_(x.inv)), nb(som_(x.eng))]; });
  var fG = liste_('Réunions par mois', 'Réunions par mois et par rubrique', 'Les présents ne sont pas additionnés d’une réunion à l’autre, car ce sont souvent les mêmes personnes : on donne la moyenne et le plus fort.', ['Mois', 'Année', 'Rubrique', 'Comptages', 'Présents en moyenne', 'Plus forte présence', 'Invités', 'Engagés'], [18, 9, 28, 12, 14, 14, 11, 11], lG, { figeC: 1, coul: '5A2EA6', hTete: 44 });

  /* --- CR trimestriel Bélier --- */
  var nomT = function (t) { return ['1er', '2e', '3e', '4e'][Math.floor(+t.slice(5) / 3)] + ' trimestre ' + t.slice(0, 4); }, plein = function (v) { return v && typeof v === 'object' ? K(v).some(function (k) { return plein(v[k]); }) : v != null && v !== ''; }, lu = function (o, p) { return p.split('.').reduce(function (a, k) { return a == null ? a : a[k]; }, o); };
  var T = K(D.trims).map(function (i) { var t = D.trims[i]; return { m: t.mois || i.slice(0, 7), u: t.unite || i.slice(8), t: t }; }).filter(function (x) { return U[x.u] && (x.t.statut === 'termine' || ['eff', 'act', 'jd', 'ja', 'fin', 'som', 'tem', 'plan', 'cr1', 'cr2', 'liv1', 'liv2', 'noms'].some(function (k) { return plein(x.t[k]); })); }).sort(function (a, b) { return a.m < b.m ? 1 : a.m > b.m ? -1 : ents.indexOf(a.u) - ents.indexOf(b.u); });
  var colT = [['eff.dis.a', 'Disciples au début'], ['eff.dis.f', 'Disciples à la fin'], ['eff.ass.a', 'Assemblées ou œuvres au début'], ['eff.ass.f', 'Assemblées ou œuvres à la fin'], ['eff.qua.a', 'Quartiers ou localités au début'], ['eff.qua.f', 'Quartiers ou localités à la fin'], ['eff.qua.t', 'Total des quartiers ou localités']].concat(K(ACT_).map(function (k) { return ['act.' + k, ACT_[k]]; })).concat(K(JT_).map(function (k) { return ['jd.' + k, 'Jeûnes ' + JT_[k] + ', responsable']; })).concat(K(JT_).map(function (k) { return ['ja.' + k, 'Jeûnes ' + JT_[k] + ', les autres']; })).concat(K(FI_).map(function (k) { return ['som.' + k, FI_[k] + ' (F CFA)']; }));
  var debutT = function (x, k) { var v = lu(x.t, 'eff.' + k + '.a'); return v != null ? v : lu(D.trims[addM_(x.m, -3) + '_' + x.u], 'eff.' + k + '.f'); };
  var idT = function (x) { return [c_(nomT(x.m)), c_(GRP_[U[x.u].grp] || ''), c_(nom(x.u), 'tb')]; };
  var fT = liste_('CR trimestriel Bélier', 'CR trimestriel Bélier : les chiffres', 'Une ligne par entité et par trimestre. Les chiffres des écoles sont déjà comptés dans ceux des zones : ne les additionnez pas.', ['Trimestre', 'Groupe', 'Entité', 'État'].concat(colT.map(function (k) { return k[1]; })), [20, 22, 30, 14].concat(colT.map(function () { return 13; })), T.map(function (x) { return idT(x).concat([c_(x.t.statut === 'termine' ? 'Enregistré' : 'En cours', x.t.statut === 'termine' ? 'ok' : 'att')]).concat(colT.map(function (k) { var a = /^eff\.(\w+)\.a$/.exec(k[0]); return nb(a ? debutT(x, a[1]) : lu(x.t, k[0])); })); }), { figeC: 3, hTete: 58, coul: '0B6E55' });
  var lX = []; T.forEach(function (x) {
    var aj = function (r, l, v) { if (plein(v)) lX.push(idT(x).concat([c_(r), c_(l), typeof v === 'number' ? nb(v) : c_(v, 'tw')])); }, mo = [0, 1, 2].map(function (i) { return MOIS_[+addM_(x.m, i).slice(5) - 1]; });
    K(x.t.noms || {}).forEach(function (k) { aj('Noms', ACT_[k] || k, x.t.noms[k]); }); aj('Témoignages', '1', lu(x.t, 'tem.a')); aj('Témoignages', '2', lu(x.t, 'tem.b')); aj('Plan de conquête', nomT(addM_(x.m, 3)), x.t.plan);
    [0, 1, 2].forEach(function (i) { var f = lu(x.t, 'fin.m' + i) || {}; aj('Finances, ' + mo[i], 'Effectif du mois', f.e); K(FI_).forEach(function (k) { aj('Finances, ' + mo[i], FI_[k] + ' (nombre de frères)', lu(f, 'n.' + k)); }); });
    [1, 2].forEach(function (n) { [0, 1, 2].forEach(function (i) { CRK_.forEach(function (k) { aj('CR spirituel ' + n + ', ' + mo[i], k, lu(x.t, 'cr' + n + '.m' + i + '.' + k)); }); }); var l = x.t['liv' + n] || {}; K(l).sort().forEach(function (k) { if (l[k]) aj('Livres lus ' + n, l[k].t || '', l[k].a || l[k].t); }); });
  });
  var fX = liste_('CR trimestriel, textes', 'CR trimestriel Bélier : témoignages, plans, finances par mois, CR spirituels', 'Une ligne par réponse saisie.', ['Trimestre', 'Groupe', 'Entité', 'Rubrique', 'Détail', 'Réponse'], [20, 22, 30, 28, 34, 80], lX, { figeC: 3, coul: '0B6E55' });

  /* --- Responsables et corbeille --- */
  var fN = liste_('Entités et responsables', 'Zones, axes, départements et écoles', 'Les entités qui rendent compte et leurs responsables.', ['Groupe', 'Entité', 'Responsables', 'Contact', 'Assemblées ou localités'], [22, 34, 44, 20, 16], ents.filter(function (e) { return !U[e].supprime; }).map(function (e) { var n = ass[e].filter(function (u) { return !U[u].supprime; }).length; return [c_(GRP_[U[e].grp]), c_(nom(e), 'tb'), c_(U[e].dir || '', 'tw'), c_(U[e].contact || ''), nb(n || null)]; }), {});
  var lC = K(U).filter(function (u) { return U[u].supprime; }).map(function (u) { return [c_('Entité ou assemblée'), c_(nom(u)), c_('')]; }).concat(S.filter(function (a) { return a.supprime; }).map(function (a) { return [c_('Réunion'), c_((PART_[a.part] || a.part) + (a.lieu ? ', ' + a.lieu : '')), jour(a.date)]; }));
  var fC = liste_('Éléments retirés', 'Éléments retirés dans l’application', 'Ils ne sont pas comptés, mais rien n’est perdu.', ['Type', 'Nom', 'Date'], [24, 50, 14], lC, {});

  /* --- Tableau de bord --- */
  var iD = -1; totM.forEach(function (v, i) { if (v != null && avecEff.some(function (e) { var x = finE(e, mois[i]); return x && !x.rec; })) iD = i; }); var mD = mois[iD], mP = iD > 0 ? mois[iD - 1] : null, an = nowm.slice(0, 4), B = [[c_('CR Église de Yamoussoukro : tableau de bord', 'titre')], [c_('Copie automatique de l’application, mise à jour le ' + quand + '.', 'sous')], [c_('Ce fichier est remplacé à chaque mise à jour : saisissez toujours dans l’application, pas ici.', 'sous')], []];
  if (mD) {
    B.push([c_('Effectifs, ' + lm_(mD).toLowerCase(), 'h2')], [c_('Entité', 'tete'), c_('Effectif', 'teten'), c_(mP ? lm_(mP) : 'Mois précédent', 'teten'), c_('Écart', 'teten')]); var tot = [], totP = [];
    ['zones', 'axes', 'deps'].forEach(function (gr) { var l = avecEff.filter(function (e) { return U[e].grp === gr; }); if (!l.length) return; B.push([c_(GRP_[gr], 'cat'), c_('', 'cat'), c_('', 'cat'), c_('', 'cat')]); l.forEach(function (e) { var a = finE(e, mD), b = mP && finE(e, mP); tot.push(a && a.n); totP.push(b && b.n); B.push([c_(nom(e)), cellE(a), cellE(b), { v: a && b ? a.n - b.n : null, s: 'sg' }]); }); });
    var c = totP.indexOf(null) < 0 && mP; B.push([c_('Total', 'tot'), { v: som_(tot), s: 'totn' }, { v: c ? som_(totP) : null, s: 'totn' }, { v: c ? som_(tot) - som_(totP) : null, s: 'totsg' }], []);
  }
  B.push([c_('Réunions de l’année ' + an, 'h2')], [c_('Rubrique', 'tete'), c_('Comptages', 'teten'), c_('Présents en moyenne', 'teten'), c_('Plus forte présence', 'teten')]);
  OP.forEach(function (p) { var l = viv.filter(function (a) { return a.part === p && a.date.slice(0, 4) === an; }), pr = l.map(function (a) { return a.presents; }).filter(function (v) { return v != null; }); B.push([c_(PART_[p]), nb(l.length), nb(pr.length ? Math.round(som_(pr) / pr.length) : null), nb(pr.length ? Math.max.apply(null, pr) : null)]); });
  B.push([], [c_('Aller à une feuille', 'h2')]); var liens = []; [fE, fA, fR, fG, fT, fX, fN, fC].forEach(function (f) { B.push([c_(f.nom, 'lien')]); liens.push(['A' + B.length, f.nom]); });
  F = [{ nom: 'Tableau de bord', lignes: B, larg: [42, 15, 20, 20], haut: { 0: 30 }, premier: 1, coul: 'F3C34E', liens: liens }, fE, fA, fR, fG, fT, fX, fN, fC];

  var X = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n', RN = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships', CT = 'application/vnd.openxmlformats-officedocument.spreadsheetml.', Z = {}, rel = function (l) { return X + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' + l.map(function (x, i) { return '<Relationship Id="rId' + (i + 1) + '" Type="' + x[0] + '" Target="' + x[1] + '"/>'; }).join('') + '</Relationships>'; };
  Z['[Content_Types].xml'] = X + '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="' + CT + 'sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="' + CT + 'styles+xml"/>' + F.map(function (f, i) { return '<Override PartName="/xl/worksheets/sheet' + (i + 1) + '.xml" ContentType="' + CT + 'worksheet+xml"/>'; }).join('') + '</Types>';
  Z['_rels/.rels'] = rel([[RN + '/officeDocument', 'xl/workbook.xml']]);
  var fil = function (f) { return f.lignesFiltre || f.lignes.length - 3; }, noms = F.map(function (f, i) { return f.filtre ? '<definedName name="_xlnm._FilterDatabase" localSheetId="' + i + '" hidden="1">' + esc_("'" + f.nom + "'!$A$3:$" + col_(f.filtre - 1) + '$' + (fil(f) + 3)) + '</definedName><definedName name="_xlnm.Print_Titles" localSheetId="' + i + '">' + esc_("'" + f.nom + "'!$3:$3") + '</definedName>' : ''; }).join('');
  Z['xl/workbook.xml'] = X + '<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="' + RN + '"><bookViews><workbookView activeTab="0" tabRatio="850"/></bookViews><sheets>' + F.map(function (f, i) { return '<sheet name="' + esc_(f.nom) + '" sheetId="' + (i + 1) + '" r:id="rId' + (i + 1) + '"/>'; }).join('') + '</sheets>' + (noms ? '<definedNames>' + noms + '</definedNames>' : '') + '<calcPr calcId="191029" fullCalcOnLoad="1"/></workbook>';
  Z['xl/_rels/workbook.xml.rels'] = rel(F.map(function (f, i) { return [RN + '/worksheet', 'worksheets/sheet' + (i + 1) + '.xml']; }).concat([[RN + '/styles', 'styles.xml']])); Z['xl/styles.xml'] = X + styles_();
  F.forEach(function (f, i) { var x = feuille_(f); if (f.filtre) x = x.replace(/<autoFilter ref="[^"]+"\/>/, '<autoFilter ref="A3:' + col_(f.filtre - 1) + (fil(f) + 3) + '"/>'); Z['xl/worksheets/sheet' + (i + 1) + '.xml'] = X + x; });
  return Z;
}
if (typeof module !== 'undefined') module.exports = { classeur: classeur };
