/* CR Église de Yamoussoukro, version en ligne : connexion par mot de passe et données Firebase en temps réel.
   Ce script remplace la couche « window.claude » de la version Claude par Firebase (Auth + Firestore). */
(function () {
  'use strict';
  const CFG = /*FIREBASE*/null/*FIN*/;
  const VERSION = '/*VERSION*/';
  const ADMIN = { mail: '/*ADMIN_MAIL*/', nom: '/*ADMIN_NOM*/' };
  const SOURCE = window.CR_SOURCE || ''; /* ouvert depuis LWS : la dernière version est lue sur GitHub */
  /* le droit « Secrétaire » garde son nom interne « missionnaire », pour que les comptes et les règles de la base ne changent pas */
  const ROLES = { lecteur: 'Lecteur : consulte seulement', missionnaire: 'Secrétaire : remplit et modifie les CR', responsable: 'Responsable : tout, y compris les utilisateurs' };
  const RC = { lecteur: 'Lecteur', missionnaire: 'Secrétaire', responsable: 'Responsable' };
  const $ = id => document.getElementById(id);
  const E = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const toast = t => window.CR?.toast(t), redraw = () => window.CR?.render();
  let me = null, membres = [], connu = false, veut = false, pret;
  const ready = new Promise(r => pret = r);
  /* après une mise à jour, on revient là où on était */
  let nouvelle = '', maj = null; try { maj = JSON.parse(sessionStorage.getItem('cr-eglise-maj')); sessionStorage.removeItem('cr-eglise-maj'); if (maj && Date.now() - maj.t > 60000) maj = null; } catch { /* stockage fermé */ }
  if (maj?.dedans) veut = true;
  /* à chaque ouverture, ENTRER passe par la connexion ; seule une mise à jour automatique garde la personne dans l'application */
  let passe = !!maj?.dedans, fait = false;
  const reprise = () => maj?.s || {};

  const css = document.createElement('style');
  css.textContent = `.lg{display:grid;gap:10px;width:min(400px,100%)}.spi .lg{margin:0 auto 0 0}.lg b{font:800 20px/1.2 Montserrat,system-ui,sans-serif}.spi .lg p{display:block;margin:0;font-size:16px}.lg label{display:grid;gap:4px;font-size:15px;text-align:left}.lg input{min-height:50px;padding:0 14px;border-radius:12px;border:1px solid #ffffff66;background:#ffffff14;color:#fff;font-size:17px}.lg input:focus{outline:3px solid #f3c34e}.spi .lg button[type=submit]{width:100%}.spi .lg .lk{min-width:0;min-height:40px;background:none;box-shadow:none;color:#fff;text-decoration:underline;font:600 15px "Source Sans 3",system-ui,sans-serif;letter-spacing:0}.spi .lg .er{color:#ffc2b8;min-height:1.3em;font-size:15px}.spi .lg .er.ok{color:#bff0d2}
  .moi{border-top:1px solid #ffffff30;padding:12px 8px 0;font-size:14px;display:grid;gap:8px}.moi b{display:block;font-size:16px;color:#fff}.moi button{min-height:40px;border:1px solid #ffffff40;background:none;color:#fff;border-radius:9px;font-weight:600;font-size:14px}
  .spi .inst button{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-width:220px;min-height:52px;margin-top:16px;background:#ffffff14;color:#fff;border:1.5px solid #f3c34e;box-shadow:none;font:700 17px "Source Sans 3",system-ui,sans-serif;letter-spacing:0;padding:0 22px}.inst button:hover{background:#ffffff26}.inst svg{width:22px;height:22px;fill:none;stroke:#ffd768;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
  #guide{position:fixed;inset:0;z-index:80;background:#050f2bd9;display:grid;place-items:center;padding:16px}#guide[hidden]{display:none}#guide>div{background:var(--bg);color:var(--ink);border-radius:18px;padding:24px;max-width:440px;width:100%}#guide ol{padding-left:24px;font-size:18px;display:grid;gap:12px;margin:16px 0 22px}#guide .btn{width:100%;min-height:52px;font-size:17px}
  .etl{position:sticky;top:0;z-index:7;background:#f3c34e;color:#0b2550;padding:8px 16px;display:flex;flex-wrap:wrap;gap:6px 14px;align-items:center;justify-content:center;text-align:center;font-weight:600}.etl[hidden]{display:none}.etl button{min-height:40px;border:0;border-radius:9px;background:#0a1f4d;color:#fff;font-weight:700;padding:0 16px}@media(max-width:899px){.etl{top:56px}}
  @media(max-width:760px),(orientation:portrait){.spi .lg{margin:auto}.spi .inst button{margin-top:10px;width:min(400px,100%)}.splash .art{height:calc(100svh - 236px)}.splash.cnx .art{height:24svh}.splash.cnx .spi .logo{display:none}}
  body.lecteur :is([data-a=ajout],[data-a=rang],[data-a=okrang],[data-a=supu],[data-a=ajoutp],[data-a=noter],[data-a=unseul],[data-a=okseance],[data-a=supprimer],[data-a=vider],[data-a=okmodif],[data-a=retirer],[data-a=remettre],[data-a=finir]){display:none}`;
  document.head.append(css);

  /* ---------- Écran de connexion ---------- */
  const splash = $('splash'), go = $('enter'), box = document.createElement('div');
  go.after(box);
  const form = (titre, champs, bouton, plus, envoi) => {
    go.hidden = true; splash.classList.add('cnx');
    box.innerHTML = `<form class="lg" novalidate><b>${titre}</b>${champs}<button type="submit">${bouton}</button>${plus}<p class="er" role="alert"></p></form>`;
    const f = box.firstChild; f.onsubmit = e => { e.preventDefault(); envoi(f); }; ([...f.querySelectorAll('input')].find(i => !i.value))?.focus({ preventScroll: true }); return f;
  };
  const dire = (t, ok) => { const e = box.querySelector('.er'); if (e) { e.textContent = t; e.className = 'er' + (ok ? ' ok' : ''); } };
  const entrer = () => { box.innerHTML = ''; splash.classList.remove('cnx'); go.hidden = false; go.click(); };
  go.addEventListener('click', e => {
    if (fait) return;
    e.stopImmediatePropagation(); veut = true;
    if (!CFG || !window.firebase) { form('Installation à terminer', '<p>La base de données n’est pas encore reliée à cette page.</p>', 'Recharger', '', () => location.reload()); return; }
    if (passe && me?.mustChange) premierMdp(); else if (passe && !connu) go.textContent = 'CONNEXION…'; else connexion();
  }, true);

  /* ---------- Installer l'application sur l'appareil ---------- */
  let bip = window.__bip || null; const installee = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const ua = navigator.userAgent, IOS = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1), AND = /Android/i.test(ua), INTEGRE = /FBAN|FBAV|Instagram|WhatsApp|; wv\)/.test(ua);
  const bi = document.createElement('div'); bi.className = 'inst'; box.after(bi);
  const guide = () => {
    const l = INTEGRE && !bip ? ['Touchez le menu <b>⋮</b> ou <b>…</b> en haut de l’écran.', `Choisissez <b>« Ouvrir dans ${IOS ? 'Safari' : 'Chrome'} »</b>.`, 'Touchez de nouveau <b>« Installer l’application »</b>.']
      : IOS ? ['Ouvrez cette page dans <b>Safari</b>.', 'Touchez <b>Partager</b>, le carré avec une flèche vers le haut.', 'Choisissez <b>« Sur l’écran d’accueil »</b>, puis <b>Ajouter</b>.']
      : /SamsungBrowser/i.test(ua) ? ['Touchez la petite <b>flèche vers le bas</b>, en haut à droite de l’adresse.', 'Touchez <b>« Ajouter »</b> ou <b>« Installer »</b>.', 'L’application apparaît parmi vos autres applications.']
      : AND ? ['Ouvrez cette page dans <b>Chrome</b>.', 'Touchez le menu <b>⋮</b> en haut à droite.', 'Choisissez <b>« Ajouter à l’écran d’accueil »</b>, puis <b>Installer</b>.']
      : ['Ouvrez cette page dans <b>Chrome</b> ou <b>Edge</b>.', 'Cliquez sur l’icône d’installation, à droite de la barre d’adresse.', 'Confirmez avec <b>Installer</b>.'];
    let d = $('guide'); if (!d) { d = document.createElement('div'); d.id = 'guide'; document.body.append(d); }
    d.innerHTML = `<div role="dialog" aria-modal="true" aria-labelledby="gt"><h2 id="gt">Installer l’application</h2><ol>${l.map(x => `<li>${x}</li>`).join('')}</ol><button type="button" class="btn pri">J’ai compris</button></div>`;
    d.hidden = false; const b = d.querySelector('button'); b.focus(); b.onclick = () => d.hidden = true; d.onclick = e => { if (e.target === d) d.hidden = true; };
  };
  async function installer() { if (!bip) return guide(); const p = bip; bip = null; p.prompt(); const c = await p.userChoice; if (c?.outcome !== 'accepted') bip = p; montrer(); }
  function montrer() { bi.innerHTML = installee() ? '' : '<button type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M7 11l5 5 5-5M5 20h14"/></svg>Installer l’application</button>'; const b = bi.querySelector('button'); if (b) b.onclick = installer; pied(); }
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); bip = e; montrer(); });
  addEventListener('appinstalled', () => { bip = null; bi.innerHTML = ''; toast('L’application est installée sur cet appareil.'); });

  const erreur = e => { const c = e?.code || ''; return /invalid-credential|wrong-password|user-not-found|invalid-login/.test(c) ? 'Identifiant ou mot de passe incorrect.' : /too-many/.test(c) ? 'Trop d’essais. Attendez quelques minutes.' : /network/.test(c) ? 'Pas de connexion Internet. Vérifiez le réseau, puis réessayez.' : /invalid-email/.test(c) ? 'Cet identifiant n’est pas valable.' : /user-disabled/.test(c) ? 'Ce compte est désactivé.' : /already-in-use/.test(c) ? 'Cet identifiant a déjà un compte.' : /weak-password/.test(c) ? 'Mot de passe trop court.' : 'Connexion impossible pour le moment. Réessayez.'; };
  /* on se connecte avec un e-mail ou un numéro de téléphone ; le numéro devient une adresse interne */
  const DOM = '@tel.cr-eglise-yamoussoukro.app';
  const ident = s => { s = String(s || '').trim().toLowerCase(); if (s.includes('@')) return s; let n = s.replace(/\D/g, '').replace(/^00/, ''); if (n.length === 13 && n.startsWith('225')) n = n.slice(3); return n.length >= 8 ? n + DOM : ''; };
  const lisible = m => String(m || '').endsWith(DOM) ? m.slice(0, -DOM.length).replace(/(\d\d)(?=\d)/g, '$1 ') : m;

  function connexion(msg) {
    go.textContent = 'ENTRER';
    const f = form('Connexion', `<label>Téléphone ou e-mail<input id="lg-i" autocomplete="username" autocapitalize="none" value="${E(me ? lisible(me.mail) : '')}"></label><label>Mot de passe<input id="lg-p" type="password" autocomplete="current-password"></label>`, 'SE CONNECTER', '<button type="button" class="lk" id="lg-o">Mot de passe oublié ?</button>', async f => {
      const m = ident($('lg-i').value), p = $('lg-p').value; if (!m || !p) return dire('Écrivez votre téléphone (ou e-mail) et votre mot de passe.');
      const b = f.querySelector('[type=submit]'); b.disabled = true; dire('Connexion…', true);
      passe = false;
      /* on n'entre qu'une fois le mot de passe accepté, même si l'appareil connaît déjà la personne */
      const ok = c => { passe = true; if (me?.uid === c.user.uid) suite(); };
      try { ok(await auth.signInWithEmailAndPassword(m, p)); }
      catch (e) {
        /* première connexion de l'administrateur : son compte est créé à ce moment */
        if (m === ADMIN.mail && /invalid-credential|user-not-found|invalid-login/.test(e?.code || '') && p.length >= 8) { try { ok(await auth.createUserWithEmailAndPassword(m, p)); return; } catch (x) { if (!/already-in-use/.test(x?.code || '')) e = x; } }
        b.disabled = false; dire(erreur(e)); if (/network/.test(e?.code || '')) sansReseau(true);
      }
    });
    sansReseau();
    $('lg-o').onclick = async () => {
      const m = ident($('lg-i').value); if (!m) return dire('Écrivez d’abord votre téléphone ou votre e-mail.');
      if (m.endsWith(DOM)) return dire('Avec un numéro de téléphone, demandez un nouvel accès au responsable.');
      try { await auth.sendPasswordResetEmail(m); } catch (e) { if (/network|too-many/.test(e?.code || '')) return dire(erreur(e)); }
      dire('Si ce compte existe, un e-mail vient de partir. Regardez aussi dans les indésirables.', true);
    };
    if (msg) dire(msg); return f;
  }
  /* sans Internet le mot de passe ne peut pas être vérifié : la personne déjà connue de cet appareil peut continuer à saisir */
  function sansReseau(panne) {
    const f = box.querySelector('form'), x = $('lg-h'), k = me && !me.mustChange && f && $('lg-i') && (panne || navigator.onLine === false);
    if (!k) { x?.remove(); return; } if (x) return;
    const b = document.createElement('button'); b.type = 'button'; b.id = 'lg-h'; b.className = 'lk'; b.textContent = `Pas de connexion : continuer hors ligne (${me.nom})`; b.onclick = () => { passe = true; suite(); }; f.querySelector('.er').before(b);
  }
  for (const x of ['online', 'offline']) addEventListener(x, () => sansReseau());
  function suite() {
    if (!me || !passe || fait) return; if (me.mustChange) { veut = true; return premierMdp(); }
    fait = true; pret(); entrer(); setTimeout(froid, 8000); if (maj) toast('Application mise à jour.');
  }
  function premierMdp() {
    form(`Bienvenue ${E(me.nom)}`, '<p>Choisissez votre mot de passe personnel (8 caractères au moins).</p><label>Nouveau mot de passe<input id="lg-a" type="password" autocomplete="new-password"></label><label>Encore une fois<input id="lg-b" type="password" autocomplete="new-password"></label>', 'ENREGISTRER', '<button type="button" class="lk" id="lg-q">Changer de compte</button>', async f => {
      const a = $('lg-a').value; if (a.length < 8) return dire('Il faut au moins 8 caractères.'); if (a !== $('lg-b').value) return dire('Les deux mots de passe sont différents.');
      const b = f.querySelector('[type=submit]'); b.disabled = true;
      try { await auth.currentUser.updatePassword(a); await fs.doc('membres/' + me.uid).set({ mustChange: false }, { merge: true }); me.mustChange = false; suite(); }
      catch (e) { b.disabled = false; dire(/recent-login/.test(e?.code || '') ? 'Reconnectez-vous, puis choisissez votre mot de passe.' : erreur(e)); }
    });
    $('lg-q').onclick = sortir;
  }
  montrer(); if (location.hash === '#installer') { history.replaceState(null, '', location.pathname); setTimeout(() => bip || installee() || guide(), 1500); }
  if (!CFG || !window.firebase) { window.claude = { use: () => new Promise(() => {}) }; window.CR_EXT = null; return; }

  /* ---------- Firebase ---------- */
  firebase.initializeApp(CFG);
  const auth = firebase.auth(), fs = firebase.firestore();
  let persiste = true; /* faux : rien n'est gardé par Firebase à la fermeture, on attend donc la confirmation du serveur */
  try { fs.enablePersistence({ synchronizeTabs: true }).catch(() => { persiste = false; }); } catch { persiste = false; /* navigation privée */ }
  auth.languageCode = 'fr';
  let quitte = false;
  /* avant de partir : tout ce qui est saisi est remis à la base ; ce qui n'a pas pu l'être reste gardé sur l'appareil */
  async function sortir() { quitte = true; try { window.CR?.vider(); for (let i = 0; i < 40 && window.CR && !CR.fini(); i++) await new Promise(r => setTimeout(r, 100)); } catch { /* le journal garde la saisie */ } try { await auth.signOut(); } catch { /* on recharge quand même */ } location.replace(location.pathname); }
  /* pendant qu'on tape le mot de passe, les données du compte déjà connu de l'appareil se mettent à jour ; rien n'est affiché avant la connexion */
  let chaud = []; const froid = () => { chaud.forEach(f => f()); chaud = []; };
  function prechauffer() {
    if (chaud.length || fait) return; const a = new Date().getFullYear(), rien = () => {};
    chaud = [...['rapports', 'seances', 'trims'].map(c => fs.collection(c).where('mois', '>=', `${a - 1}-01`).where('mois', '<=', `${a}-12`).limit(1000)), fs.collection('unites').limit(1000)].map(q => q.onSnapshot(rien, rien));
  }
  let uMoi, uTous;
  auth.onAuthStateChanged(async u => {
    if (!u) { if (me && !quitte) return location.replace(location.pathname); connu = true; passe = false; if (veut && !$('lg-i')) connexion(); return; }
    const ref = fs.doc('membres/' + u.uid), mail = String(u.email || '').toLowerCase();
    try {
      /* la fiche gardée sur l'appareil suffit pour ouvrir ; celle du serveur est vérifiée juste après (uMoi) */
      let d = await ref.get({ source: 'cache' }).catch(() => null); if (!d?.exists || d.data().actif === false || d.data().mustChange) d = await ref.get(); let m = d.exists ? d.data() : null;
      if (!m && mail === ADMIN.mail) { m = { mail, nom: ADMIN.nom, role: 'responsable', actif: true, mustChange: false, cree: Date.now() }; await ref.set(m); }
      connu = true;
      if (!m || m.actif === false) { me = null; passe = false; await auth.signOut(); veut = true; return connexion(m ? 'Cet accès est désactivé. Contactez le responsable.' : 'Ce compte n’a pas encore d’accès. Contactez le responsable.'); }
      document.body.classList.toggle('lecteur', !['missionnaire', 'responsable'].includes(m.role)); me = { uid: u.uid, mail, nom: m.nom || mail, role: RC[m.role] ? m.role : 'lecteur', mustChange: !!m.mustChange };
      uMoi?.(); uMoi = ref.onSnapshot(x => { const v = x.data(); if (!x.metadata.fromCache && (!v || v.actif === false)) sortir(); else if (v && v.role !== me.role) recharger(); }, () => {});
      uTous?.(); uTous = null; membres = []; if (me.role === 'responsable') { uTous = fs.collection('membres').onSnapshot(s => { membres = s.docs.map(x => ({ ...x.data(), uid: x.id })); redraw(); }, () => {}); }
      if (!passe && !me.mustChange) prechauffer(); suite(); sansReseau(); if (!passe && $('lg-i') && !$('lg-i').value && document.activeElement !== $('lg-i')) $('lg-i').value = lisible(mail);
    } catch (e) { connu = true; veut = true; passe = false; connexion('Connexion impossible pour le moment. Vérifiez le réseau, puis réessayez.'); }
  });

  /* ---------- Données : même interface que la version Claude ---------- */
  /* écriture : on fusionne toujours, pour ne jamais effacer ce qu'un autre appareil a saisi ; hors ligne, Firebase garde et enverra plus tard */
  const ecrire = (path, d) => { const p = fs.doc(path).set(d, { merge: true }).catch(e => { if (fini) { window.CR?.refus(path, d); toast('Une saisie a été refusée par le serveur. Elle est gardée sur cet appareil.'); return; } throw e?.code === 'permission-denied' ? { code: 'invalid_argument' } : e; }); let fini = false; return !persiste ? p : Promise.race([p, new Promise(r => setTimeout(() => { fini = true; r(); }, 2500))]); };
  /* état réel de la synchronisation : ce qui n'est pas encore arrivé au serveur est signalé */
  const suivis = new Set(), etl = document.createElement('div'); etl.className = 'etl'; etl.hidden = true; etl.setAttribute('role', 'status'); $('app').before(etl);
  const horsLigne = () => navigator.onLine === false || [...suivis].some(x => x.loin), attente = () => [...suivis].some(x => x.att);
  const etat = () => horsLigne() ? ['', attente() ? 'Hors ligne : saisies gardées, à envoyer' : 'Hors ligne'] : attente() ? ['', 'Envoi en cours…'] : ['ok', 'Tout est synchronisé'];
  function bandeau() {
    const h = !!me && horsLigne(), k = h ? 'h' : nouvelle ? 'n' : ''; window.CR?.sync(); etl.hidden = !k; if (!k) return;
    if (k === 'h') etl.textContent = attente() ? 'Pas de connexion. Vos saisies sont gardées sur cet appareil et partiront seules au retour du réseau.' : 'Pas de connexion. Vous voyez les dernières données reçues ; vous pouvez continuer à saisir.';
    else if (!etl.querySelector('button')) { etl.innerHTML = '<span>Une nouvelle version de l’application est prête.</span><button type="button">Mettre à jour</button>'; etl.querySelector('button').onclick = async ev => { const b = ev.target; b.disabled = true; for (let i = 0; i < 100 && (!CR.fini() || (attente() && i < 50)); i++) await new Promise(r => setTimeout(r, 100)); if (!CR.fini() || (attente() && !persiste)) { b.disabled = false; return toast('Vos saisies ne sont pas encore toutes envoyées. Réessayez dans un instant.'); } recharger(); }; }
  }
  for (const x of ['online', 'offline']) addEventListener(x, bandeau);
  /* Internet marche, mais Firebase espace ses essais après une coupure : on relance la liaison nous-mêmes. Les délais s'allongent pour ne pas gêner un réseau lent. */
  const PAS = window.__essaiRel || 60000; let depuis = 0, relance = 0, pas = PAS;
  async function renouer(vite) {
    const t = Date.now(); if (!me || !horsLigne()) { depuis = 0; pas = PAS; return; }
    if (navigator.onLine === false || !fs.disableNetwork) { depuis = 0; return; }
    if (!depuis) depuis = t; if (vite ? t - Math.max(depuis, relance) < PAS / 2 : t - Math.max(depuis, relance) < pas) return;
    relance = t; pas = Math.min(pas * 2, PAS * 5);
    try { await fs.disableNetwork(); } catch { /* on rétablit quand même */ } try { await fs.enableNetwork(); } catch { /* prochain essai */ }
  }
  setInterval(renouer, PAS / 6); document.addEventListener('visibilitychange', () => { if (!document.hidden) renouer(true); }); addEventListener('online', () => renouer(true));
  const vides = () => { try { return JSON.parse(localStorage.getItem('cr-eglise-vides:' + me?.uid) || '{}'); } catch { return {}; } };
  const noteVide = (n, v) => { const o = vides(); if (!!o[n] === v) return; if (v) o[n] = 1; else delete o[n]; try { localStorage.setItem('cr-eglise-vides:' + me?.uid, JSON.stringify(o)); } catch { /* stockage fermé */ } };
  const lire = (q, n = '') => ({
    where: (a, b, c) => lire(q.where(a, b, c), n + ':' + c), limit: k => lire(q.limit(k), n), get: () => q.get(), doc: id => ({ id: id || fs.collection('x').doc().id }),
    onSnapshot(ok, ko) { let t, der; const suivi = { att: false, loin: false }; suivis.add(suivi); if (n && vides()[n]) setTimeout(() => der || ok({ docs: [], metadata: { fromCache: false, prov: true } }), 0); const un = q.onSnapshot({ includeMetadataChanges: true }, s => { der = s; clearTimeout(t); suivi.att = !!s.metadata.hasPendingWrites; if (!s.metadata.fromCache) { suivi.loin = false; if (n) noteVide(n, !s.docs.length); } ok(s); bandeau(); if (s.metadata.fromCache) t = setTimeout(() => { suivi.loin = true; bandeau(); ok({ docs: der.docs, metadata: { fromCache: false, prov: true } }); }, navigator.onLine === false ? 300 : 5000); }, ko); return () => { clearTimeout(t); suivis.delete(suivi); un(); }; }
  });
  const db = { collection: c => lire(fs.collection(c), c), doc: p => ({ set: d => ecrire(p, d), update: d => ecrire(p, d), get: async () => ({ exists: false }) }) }; /* écrire fusionne toujours : inutile de lire avant */

  /* ---------- Fichiers : on peut enregistrer ou partager directement ---------- */
  const MIME = { jpg: 'image/jpeg', pdf: 'application/pdf', docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', json: 'application/json' };
  let fic = null;
  const garder = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(fic); a.download = fic.name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); };
  /* sur ordinateur (Chrome, Edge) et certains téléphones : la fenêtre « Enregistrer sous » ; ailleurs, le dossier Téléchargements */
  const choix = () => typeof window.showSaveFilePicker === 'function';
  async function enregistrer() {
    const f = fic, ext = f.name.split('.').pop(), type = f.type.split(';')[0];
    if (!choix()) { garder(); CR.close(); return toast('Fichier enregistré dans « Téléchargements ».'); }
    try {
      const h = await window.showSaveFilePicker({ suggestedName: f.name, types: [{ description: { docx: 'Document Word', pdf: 'Document PDF', xlsx: 'Classeur Excel' }[ext] || 'Fichier', accept: { [type]: ['.' + ext] } }] });
      const w = await h.createWritable(); await w.write(f); await w.close(); CR.close(); toast(`« ${h.name} » est enregistré.`);
    } catch (e) { if (e?.name === 'AbortError') return; garder(); CR.close(); toast('Ce dossier n’est pas accessible : le fichier est dans « Téléchargements ».'); }
  }
  /* tout fichier de l'application passe par ici : il s'affiche d'abord, puis on choisit de le télécharger ou de le partager */
  const downloads = { async save({ filename, data }) { fic = new File([data], filename, { type: MIME[filename.split('.').pop()] || 'application/octet-stream' }); let part = false; try { part = !!navigator.canShare?.({ files: [fic] }); } catch { /* pas de partage */ } setTimeout(() => { CR.open('fichier', { n: filename, part }); Apercu.montre($('apv'), fic, (t, z) => { const i = $('api'); if (i) { i.textContent = t; $('apz').hidden = !z; } }); }, 60); return { status: 'saved' }; } };
  window.claude = { use: n => ready.then(() => n === 'db' ? db : n === 'downloads' ? downloads : null) };

  /* ---------- Utilisateurs ---------- */
  const resp = () => me?.role === 'responsable';
  const provisoire = () => { const c = 'abcdefghjkmnpqrstuvwxyz23456789', a = crypto.getRandomValues(new Uint32Array(8)); return [...a].map(x => c[x % c.length]).join(''); };
  const COLS = ['unites', 'rapports', 'seances', 'trims', 'listes'], FORMAT = 'cr-eglise-yamoussoukro-1';
  const IMP = (t, k = '') => `<label class="btn ${k}">${t}<input type="file" accept=".json,application/json" id="ximp" style="position:absolute;opacity:0;width:1px;height:1px"></label>`;
  /* ---------- Corbeille ----------
     Un élément supprimé reste dans la base, marqué « supprime ». Tout le monde qui saisit peut le restaurer ;
     seul un responsable peut l'effacer pour de bon, et les règles de la base l'imposent aussi. */
  let vieilles = {}, uCor; /* réunions supprimées de toutes les années, lues à l'ouverture de la page */
  const jetees = () => Object.entries({ ...vieilles, ...CR.D.seances }).filter(([, x]) => x.supprime);
  const dateH = t => { const d = new Date(t); return isNaN(d) ? '' : `${d.toLocaleDateString('fr-FR')} à ${d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}`; };
  const parent = x => String(x.esp).startsWith('a_') ? CR.D.unites[x.esp.slice(2)] : null;
  const jetes = () => [
    ...Object.entries(CR.D.unites).filter(([, x]) => x.supprime).map(([i, x]) => { const p = parent(x); return { c: 'unites', i, x, n: x.nom, d: p ? `${CR.infoE(x.esp).U} de ${p.nom}${p.supprime ? ' (aussi dans la corbeille)' : ''}` : CR.GRP[x.grp]?.U || 'Entité' }; }),
    ...jetees().map(([i, x]) => ({ c: 'seances', i, x, n: `${CR.PART[x.part]?.t || 'Réunion'}${x.date ? ` du ${CR.dc(x.date)}` : ''}`, d: [x.nom, x.lieu, x.presents != null && `${x.presents} présents`].filter(Boolean).join(' · ') })),
    ...Object.entries(CR.D.listes || {}).flatMap(([i, x]) => Object.entries(x.m || {}).filter(([, y]) => y.supprime).map(([r, y]) => ({ c: 'listes', i, r, x: y, n: y.n || 'Personne sans nom', d: `Liste des membres de ${CR.unite(i).nom}${CR.D.unites[i]?.supprime ? ' (aussi dans la corbeille)' : ''}` })))
  ].sort((a, b) => String(b.x.supLe || b.x.maj || '').localeCompare(String(a.x.supLe || a.x.maj || '')));
  function pageCorbeille() {
    if (!CR_EXT.ecrit()) return '<p class="empty">La corbeille est réservée aux personnes qui saisissent.</p>';
    if (!uCor) uCor = fs.collection('seances').where('supprime', '==', true).limit(1000).onSnapshot(s => { vieilles = Object.fromEntries(s.docs.map(x => [x.id, x.data()])); redraw(); }, () => { uCor = null; });
    const l = jetes(), { head, btn, fil } = CR;
    return fil('Accueil', 'accueil') + head('Corbeille', 'Ce qui a été supprimé reste ici, avec ses données, tant qu’un responsable ne l’efface pas.', resp() && l.length ? btn('xvider', 'Vider la corbeille', '', 'dan') : '') +
      (resp() ? '' : '<p class="note">Vous pouvez restaurer un élément. Seul un responsable peut le supprimer définitivement.</p>') + (l.length > 3 ? CR.chq('Chercher dans la corbeille') : '') +
      (l.map(e => `<div class="row corb1" ${CR.dq(e.n, e.d)}><span><b>${E(e.n)}</b><small>${E(e.d)}</small><small>${e.x.supLe ? `Supprimé le ${dateH(e.x.supLe)}${e.x.supPar ? ` par ${E(e.x.supPar)}` : ''}` : 'Date de suppression inconnue'}</small></span><div class="acts">${btn('xrest', 'Restaurer', `data-c="${e.c}" data-i="${E(e.i)}"${e.r ? ` data-r="${E(e.r)}"` : ''}`, 'pri')}${resp() ? btn('xdef', 'Supprimer définitivement', `data-c="${e.c}" data-i="${E(e.i)}"${e.r ? ` data-r="${E(e.r)}"` : ''}`, 'dan') : ''}</div></div>`).join('') || '<p class="empty">La corbeille est vide.</p>');
  }
  /* ce qu'une suppression définitive emporte : l'élément, ses effectifs, et pour une zone, un axe, un département ou une école, ses assemblées et ses CR */
  async function emporte(l) {
    const lus = async c => (await fs.collection(c).get({ source: 'server' })).docs.map(x => [x.id, x.data()]), del = new Set(l.filter(e => e.c !== 'listes').map(e => e.c + '/' + e.i)), us = new Set(l.filter(e => e.c === 'unites').map(e => e.i)), champs = [], mois = new Set(); let nT = 0, nM = 0;
    for (const i of new Set(l.filter(e => e.c === 'listes').map(e => e.i))) champs.push(['listes/' + i, l.filter(e => e.c === 'listes' && e.i === i).map(e => ['m', e.r])]);
    if (us.size) {
      const U = await lus('unites'); for (const [i, x] of U) if (String(x.esp).startsWith('a_') && us.has(x.esp.slice(2))) { us.add(i); del.add('unites/' + i); }
      for (const [i, x] of await lus('rapports')) {
        if (us.has(x.unite) || (String(x.unite).startsWith('a_') && us.has(x.unite.slice(2)))) { del.add('rapports/' + i); mois.add(x.mois); continue; }
        const k = Object.keys(x.a || {}).filter(u => us.has(u)); if (k.length) { champs.push(['rapports/' + i, k.map(u => ['a', u])]); if (k.some(u => Object.values(x.a[u]?.x || {}).some(v => v != null))) mois.add(x.mois); }
      }
      for (const [i, x] of await lus('trims')) if (us.has(x.unite)) { del.add('trims/' + i); nT++; }
      for (const [i, x] of await lus('listes')) if (us.has(i)) { del.add('listes/' + i); nM += Object.values(x.m || {}).filter(y => !y.supprime && ['n', 'c', 'f', 'fc', 'p', 'a'].some(k => y[k])).length; }
    }
    return { del: [...del], champs, mois: [...mois].filter(Boolean).sort(), nT, nM, nU: us.size - l.filter(e => e.c === 'unites').length };
  }
  async function confirmerDef(l, tout) {
    if (!resp()) return toast('Seul un responsable peut supprimer définitivement.'); if (!l.length) return; if (!navigator.onLine) return toast('Il faut une connexion pour supprimer définitivement.');
    toast('Vérification…'); try { const q = await emporte(l); toast(''); CR.open('def', { t: tout ? 'Vider la corbeille ?' : `Supprimer définitivement ${l[0].n} ?`, n: l.length, q }); } catch { toast('Lecture impossible pour le moment. Rien n’a été supprimé.'); }
  }
  window.CR_EXT = {
    quitte: () => Apercu.ferme(),
    etat, reprise, uid: () => me?.uid, nom: () => me?.nom || '', admin: () => resp(), ecrit: () => ['missionnaire', 'responsable'].includes(me?.role),
    /* base vide : le responsable y met ses données de départ */
    vide: () => resp() ? `<section class="card"><h2>L’application est vide</h2><p class="mut">Choisissez le fichier de données reçu avec le lien de l’application. Vos assemblées, effectifs et réunions y seront ajoutés.</p>${IMP('Choisir le fichier de données', 'pri gros')}</section>` : '',
    nav: l => { const n = CR_EXT.ecrit() ? jetes().length : 0, t = (CR_EXT.ecrit() ? l('corbeille', `Corbeille${n ? ` (${n})` : ''}`) : '') + (resp() ? l('utilisateurs', 'Utilisateurs') : ''); return t && '<p>Réglages</p>' + t; },
    corbeille: () => pageCorbeille(),
    page() {
      if (!resp()) return '<p class="empty">Cette page est réservée aux responsables.</p>';
      const { head, btn, fil } = CR;
      return fil('Accueil', 'accueil') + head('Utilisateurs', 'Chaque personne a son propre accès.', btn('xnew', 'Ajouter une personne', '', 'pri')) +
        membres.slice().sort((a, b) => String(a.nom).localeCompare(b.nom, 'fr')).map(m => `<button type="button" class="row" data-a="xmod" data-u="${E(m.uid)}"><span><b>${E(m.nom)}</b><small>${E(lisible(m.mail))}</small></span><span class="sm">${RC[m.role] || ''}</span><span class="chip ${m.actif === false ? 'r' : m.mustChange ? 'e' : 't'}">${m.actif === false ? 'Désactivé' : m.mustChange ? 'Pas encore connecté' : 'Actif'}</span></button>`).join('') +
        `<section class="sec" style="margin-top:34px"><h2>Sauvegarde</h2><p class="mut">Gardez une copie de toutes les données, ou reprenez celles d’un fichier.</p><div class="acts" style="margin-top:10px">${btn('xexp', 'Télécharger une copie')}${IMP('Reprendre un fichier')}</div></section>`;
    },
    fenetres: {
      def: ({ t, n, q }) => [E(t), `<p style="margin-bottom:10px"><b>Impossible de revenir en arrière.</b> ${n > 1 ? `Les ${n} éléments de la corbeille seront effacés.` : 'Cet élément sera effacé.'}</p>${q.nU ? `<p style="margin-bottom:10px">${q.nU} assemblée${q.nU > 1 ? 's' : ''} qui en dépend${q.nU > 1 ? 'ent' : ''} ser${q.nU > 1 ? 'ont effacées' : 'a effacée'} aussi.</p>` : ''}${q.mois.length ? `<p class="note"><b>Les totaux passés vont changer :</b> des effectifs sont enregistrés sur ${q.mois.length} mois (${CR.lm(q.mois[0]).toLowerCase()}${q.mois.length > 1 ? ` à ${CR.lm(q.mois.at(-1)).toLowerCase()}` : ''}). Ils seront effacés.</p>` : ''}${q.nT ? `<p class="note"><b>${q.nT} CR trimestriel${q.nT > 1 ? 's' : ''}</b> ser${q.nT > 1 ? 'ont effacés' : 'a effacé'} aussi.</p>` : ''}${q.nM ? `<p class="note"><b>${q.nM} personne${q.nM > 1 ? 's' : ''}</b> des listes de membres ser${q.nM > 1 ? 'ont effacées' : 'a effacée'} aussi.</p>` : ''}`, CR.btn('xdefok', 'Oui, supprimer définitivement', '', 'dan') + CR.btn('close', 'Annuler')],
      fichier: d => [`<small>Aperçu</small>${E(d.n)}`, `<div class="apo"><span class="mut sm" id="api" role="status"></span><span class="apz" id="apz" hidden>${CR.btn('xzoom', '−', 'data-n="-1" aria-label="Réduire"')}${CR.btn('xzoom', '+', 'data-n="1" aria-label="Agrandir"')}</span>${d.part ? CR.btn('xpart', 'Partager', 'title="WhatsApp, e-mail, Drive…"', 'pri') : ''}${CR.btn('xgard', 'Télécharger', choix() ? 'title="Vous choisirez le dossier"' : 'title="Le fichier ira dans « Téléchargements »"', d.part ? '' : 'pri')}</div><div class="apv" id="apv" tabindex="0" role="region" aria-label="Aperçu du fichier"></div>`, ''],
      xnew: d => ['Ajouter une personne', `<div class="grp">${CR.fld('nom', 'Nom et prénoms', d.nom, 'wide')}${CR.fld('mail', 'Téléphone ou e-mail', d.mail, 'wide')}<label class="f w"><span>Ce que cette personne peut faire</span><select class="in" id="m-role" data-m="role">${Object.entries(ROLES).map(([k, t]) => `<option value="${k}" ${d.role === k ? 'selected' : ''}>${t}</option>`).join('')}</select></label></div>`, CR.btn('xadd', 'Créer l’accès', '', 'pri')],
      xmod: d => [E(d.nom), `<p class="mut">${E(lisible(d.mail))}</p><label class="f" style="margin-top:12px"><span>Ce que cette personne peut faire</span><select class="in" id="m-role" data-m="role" ${d.uid === me.uid ? 'disabled' : ''}>${Object.entries(ROLES).map(([k, t]) => `<option value="${k}" ${d.role === k ? 'selected' : ''}>${t}</option>`).join('')}</select></label>`, d.uid === me.uid ? '' : CR.btn('xsave', 'Enregistrer', '', 'pri') + CR.btn('xactif', d.actif === false ? 'Réactiver l’accès' : 'Désactiver l’accès', '', 'dan')]
    },
    actions: {
      async xrest(d) { const p = d.c === 'unites' ? parent(CR.D.unites[d.i]) : d.c === 'listes' ? CR.D.unites[d.i] : null; try { await ecrire(`${d.c}/${d.i}`, { ...(d.c === 'listes' ? { m: { [d.r]: { supprime: false } } } : { supprime: false }), maj: new Date().toISOString() }); if (d.c === 'seances') delete vieilles[d.i]; toast(p?.supprime ? `Restauré. Pour le revoir, restaurez aussi ${p.nom}.` : 'Restauré avec ses données.'); redraw(); } catch { toast('Restauration refusée ou connexion coupée.'); } },
      xdef: d => confirmerDef(jetes().filter(e => e.c === d.c && e.i === d.i && e.r === d.r)), xvider: () => confirmerDef(jetes(), true),
      async xdefok(_, b) {
        if (!resp()) return toast('Seul un responsable peut supprimer définitivement.'); const { q } = CR.modal(); b.disabled = true; const maj = new Date().toISOString();
        try {
          /* les chiffres et les fiches liées d'abord, les éléments eux-mêmes en dernier : si la connexion coupe, on peut recommencer */
          const ops = [...q.champs.map(([i, k]) => w => w.update(fs.doc(i), 'maj', maj, ...k.flatMap(c => [new firebase.firestore.FieldPath(...c), firebase.firestore.FieldValue.delete()]))), ...q.del.slice().reverse().map(p => w => w.delete(fs.doc(p)))];
          for (let i = 0; i < ops.length; i += 400) { const w = fs.batch(); ops.slice(i, i + 400).forEach(f => f(w)); await w.commit(); }
          for (const p of q.del) if (p.startsWith('seances/')) delete vieilles[p.slice(8)]; CR.close(); toast('Supprimé définitivement.');
        } catch (e) { b.disabled = false; toast(e?.code === 'permission-denied' ? 'Refusé : seul un responsable peut supprimer définitivement.' : 'La suppression n’est pas terminée. Vérifiez la connexion, puis recommencez.'); }
      },
      xout: () => sortir(), xpart: () => navigator.share({ files: [fic], title: fic.name }).catch(() => {}), xgard: () => enregistrer(), xzoom: d => Apercu.zoom(+d.n),
      xnew: () => CR.open('xnew', { nom: '', mail: '', role: 'missionnaire' }), xmod: d => CR.open('xmod', { ...membres.find(m => m.uid === d.u) }),
      async xadd(_, b) {
        const d = CR.modal(), mail = ident(d.mail), nom = (d.nom || '').trim(); if (!nom) return toast('Écrivez le nom.'); if (!mail) return toast('Écrivez un numéro de téléphone ou un e-mail valable.');
        b.disabled = true; const mdp = provisoire(); let app;
        try {
          app = firebase.initializeApp(CFG, 'ajout' + Date.now()); await app.auth().setPersistence(firebase.auth.Auth.Persistence.NONE);
          const r = await app.auth().createUserWithEmailAndPassword(mail, mdp);
          await fs.doc('membres/' + r.user.uid).set({ mail, nom, role: d.role, actif: true, mustChange: true, cree: Date.now() });
          const tel = mail.endsWith(DOM) ? lisible(mail).replace(/\D/g, '') : '';
          CR.envoyer(`*CR Église de Yamoussoukro*\nBonjour ${nom},\nVoici votre accès pour remplir les comptes rendus.\n\nInstaller l’application : ${location.origin + location.pathname}#installer\nIdentifiant : ${lisible(mail)}\nMot de passe provisoire : ${mdp}\n\nÀ la première connexion, vous choisirez votre propre mot de passe.`, tel.length === 10 ? '225' + tel : '');
        } catch (e) { b.disabled = false; toast(e?.code === 'permission-denied' ? 'Création refusée : seul un responsable peut ajouter une personne.' : erreur(e)); }
        app?.delete?.();
      },
      async xsave() { const d = CR.modal(); try { await fs.doc('membres/' + d.uid).set({ role: d.role }, { merge: true }); toast('Enregistré.'); CR.close(); } catch { toast('Modification refusée.'); } },
      async xactif() { const d = CR.modal(); try { await fs.doc('membres/' + d.uid).set({ actif: d.actif === false }, { merge: true }); CR.close(); } catch { toast('Modification refusée.'); } },
      async xexp() { const o = { format: FORMAT, date: new Date().toISOString() }; try { for (const c of COLS) o[c] = Object.fromEntries((await fs.collection(c).get()).docs.map(x => [x.id, x.data()])); await downloads.save({ filename: `CR_Eglise_Yamoussoukro_sauvegarde_${new Date().toLocaleDateString('fr-CA')}.json`, data: JSON.stringify(o) }); } catch { toast('Copie impossible pour le moment.'); } }
    }
  };
  async function ecrireF(q) { const l = Object.entries(q), maj = new Date().toISOString(); for (let i = 0; i < l.length; i += 400) { const b = fs.batch(); l.slice(i, i + 400).forEach(([p, v]) => b.set(fs.doc(p), { ...v, maj }, { merge: true })); await b.commit(); } return l.length; }
  /* ce qui manque dans « la » par rapport à « v » ; une valeur déjà saisie n'est jamais remplacée */
  const objet = o => o && typeof o === 'object' && !Array.isArray(o);
  function manque(v, la, ch = [], dif = []) {
    const r = {}; for (const [k, x] of Object.entries(v)) {
      if (k === 'maj' || x == null) continue; const y = la?.[k];
      if (y == null || y === '') { if (x !== '') r[k] = x; } else if (objet(x) && objet(y)) { const z = manque(x, y, [...ch, k], dif); if (Object.keys(z).length) r[k] = z; } else if (JSON.stringify(x) !== JSON.stringify(y)) dif.push([...ch, k]);
    } return r;
  }
  document.addEventListener('change', async ev => {
    if (ev.target.id !== 'ximp' || !ev.target.files[0]) return;
    let bon = false;
    try {
      const o = JSON.parse(await ev.target.files[0].text()); if (o.format !== FORMAT) throw 0;
      const l = COLS.flatMap(c => Object.entries(o[c] || {}).map(([i, v]) => [c + '/' + i, v])); if (!l.length) throw 0; bon = true;
      toast('Lecture du fichier, ne fermez pas l’application…'); const la = {}; for (const c of COLS) if (o[c]) for (const x of (await fs.collection(c).get({ source: 'server' })).docs) la[c + '/' + x.id] = x.data();
      const dif = [], q = {}; for (const [p, v] of l) { const z = la[p] ? manque(v, la[p], [p], dif) : v; if (Object.keys(z).length) q[p] = z; }
      const n = await ecrireF(q); toast((n ? `${n} fiches reprises.` : 'Tout ce que contient ce fichier est déjà dans l’application.') + (dif.length ? ` ${dif.length} valeurs différentes : les vôtres sont gardées.` : ''));
    } catch (e) { toast(e?.code === 'permission-denied' ? 'Reprise refusée : il faut être responsable.' : bon ? 'Connexion coupée pendant la reprise. Choisissez de nouveau le même fichier.' : 'Ce fichier n’est pas une sauvegarde de CR Église de Yamoussoukro.'); }
    ev.target.value = '';
  });
  /* plein écran sur ordinateur : cache la barre de Chrome (désinstaller, extensions, menu) ; le choix est gardé */
  const PLEIN = !IOS && !AND && document.fullscreenEnabled, veutPlein = () => { try { return localStorage.getItem('cr-eglise-plein') === '1'; } catch { return false; } };
  const entrerPlein = () => { if (PLEIN && veutPlein() && !document.fullscreenElement) document.documentElement.requestFullscreen({ navigationUI: 'hide' }).catch(() => {}); };
  function basculerPlein() { const oui = !document.fullscreenElement; try { localStorage.setItem('cr-eglise-plein', oui ? '1' : ''); } catch { /* stockage fermé */ } if (oui) document.documentElement.requestFullscreen({ navigationUI: 'hide' }).catch(() => toast('Plein écran impossible ici. Essayez la touche F11.')); else document.exitFullscreen().catch(() => {}); }
  document.addEventListener('fullscreenchange', () => pied()); go.addEventListener('click', entrerPlein); box.addEventListener('click', ev => { if (ev.target.closest('[type=submit]')) entrerPlein(); });
  /* compte de la personne, en bas du menu ; installation sur le téléphone */
  function pied() { const s = document.querySelector('.side'); let d = $('moi'); if (!me || !s) return; if (!d) { d = document.createElement('div'); d.id = 'moi'; d.className = 'moi'; s.append(d); } d.innerHTML = `<span><b>${E(me.nom)}</b>${RC[me.role]}</span>${installee() ? '' : '<button type="button" id="inst">Installer l’application</button>'}${PLEIN ? `<button type="button" id="plein">${document.fullscreenElement ? 'Quitter le plein écran' : 'Plein écran'}</button>` : ''}<button type="button" data-a="xout">Se déconnecter</button>`; const pl = $('plein'); if (pl) pl.onclick = basculerPlein; const i = $('inst'); if (i) i.onclick = installer; }
  ready.then(pied);
  /* ---------- Mise à jour automatique ----------
     L'application compare sa version à celle en ligne. Elle se recharge seule quand on l'ouvre, quand on y revient ou
     quand on ne s'en sert pas ; jamais pendant une saisie : un bouton est alors proposé. */
  let agi = Date.now(), vu = Date.now(), enCours = false; for (const x of ['pointerdown', 'keydown', 'scroll', 'input']) addEventListener(x, () => agi = Date.now(), { passive: true, capture: true });
  const calme = () => { if (!splash.hidden && !splash.classList.contains('out')) return !splash.querySelector('form'); return !!window.CR?.libre() && !attente() && (document.hidden || Date.now() - vu < 4000 || Date.now() - agi > 30000); };
  function recharger() { try { sessionStorage.setItem('cr-eglise-maj', JSON.stringify({ t: Date.now(), dedans: fait, s: window.CR?.repere() })); } catch { /* stockage fermé */ } location.reload(); }
  async function verifier() {
    if (enCours || navigator.onLine === false) return; enCours = true;
    try {
      if (!nouvelle) { const v = (await (await fetch(SOURCE + 'version.json?' + Date.now(), { cache: 'no-store' })).json()).version; if (v && v !== VERSION && (await (await fetch(SOURCE || location.pathname, { cache: 'reload' })).text()).includes(`VERSION = '${v}'`)) nouvelle = v; }
      if (nouvelle) { let deja = ''; try { deja = sessionStorage.getItem('cr-eglise-essai'); } catch { /* stockage fermé */ } if (calme() && deja !== nouvelle) { try { sessionStorage.setItem('cr-eglise-essai', nouvelle); } catch { /* stockage fermé */ } recharger(); } else bandeau(); }
    } catch { /* réseau absent : on réessaiera */ } enCours = false;
  }
  if (location.protocol === 'https:' || window.__essaiMaj) { setTimeout(verifier, 1500); setInterval(verifier, window.__essaiMaj || 120000); document.addEventListener('visibilitychange', () => { if (!document.hidden) { vu = Date.now(); verifier(); } else if (nouvelle) verifier(); }); addEventListener('online', verifier); }
  if ('serviceWorker' in navigator && location.protocol === 'https:') addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
})();
