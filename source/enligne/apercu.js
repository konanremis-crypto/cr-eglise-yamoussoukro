/* Aperçu d'un fichier avant de le télécharger ou de le partager. On relit toujours le vrai fichier : ce qui s'affiche est ce qui part.
   Le contenu est dans un « shadow root » : les styles de l'application ne le touchent pas, et les siens ne sortent pas. */
const Apercu = (() => {
  const J = 'https://cdn.jsdelivr.net/npm/', P = J + 'pdfjs-dist@3.11.174/', ZM = [.5, 4];
  const LIB = { pdf: [P + 'build/pdf.min.js'], docx: [J + 'jszip@3.10.1/dist/jszip.min.js', J + 'docx-preview@0.4.1/dist/docx-preview.min.js'], xlsx: [J + 'exceljs@4.4.0/dist/exceljs.min.js'] };
  const dit = {}, E = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const charge = u => dit[u] ||= new Promise((ok, ko) => { const s = document.createElement('script'); s.src = u; s.onload = ok; s.onerror = () => { delete dit[u]; s.remove(); ko(new Error('chargement')); }; document.head.append(s); });
  /* le lecteur Word prend le même nom (window.docx) que l'outil qui écrit les fichiers Word : on le range à part et on rend le nom */
  let mot; const lecteurMot = async () => { await charge(LIB.docx[0]); if (mot) return; const avant = window.docx; await charge(LIB.docx[1]); mot = window.docx; if (avant) window.docx = avant; else delete window.docx; };
  const CSS = `:host{display:block}*{box-sizing:border-box}.k{width:max-content;min-width:100%;padding:10px;color:#111;font:15px/1.4 Calibri,Carlito,"Source Sans 3",system-ui,sans-serif}
.pg{position:relative;margin:0 auto 10px;background:#fff;box-shadow:0 1px 5px #0005}.pg canvas{display:block;width:100%;height:100%}
.w{width:max-content;margin:0 auto}.w section.docx{background:#fff;margin:0 0 12px;box-shadow:0 1px 5px #0005}
.f{background:#fff;padding:14px;width:max-content;margin:0 auto;box-shadow:0 1px 5px #0005}.f table{border-collapse:collapse;table-layout:fixed}.f td{position:relative;padding:2px 4px;overflow-wrap:break-word;white-space:pre-wrap}.f img{position:absolute;left:4px;top:3px}
.o{position:sticky;left:0;display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;width:var(--l)}.o button{min-height:40px;padding:0 14px;border:1px solid #8a93a6;border-radius:8px;background:#fff;color:#111;font:600 15px/1.2 inherit;font-family:inherit;cursor:pointer}.o button[aria-pressed=true]{background:#0a1f4d;border-color:#0a1f4d;color:#fff}
.m{background:#fff;border-radius:10px;padding:18px;max-width:520px;margin:0 auto;width:var(--l)}.m p{margin:0 0 10px}.m table{width:100%;border-collapse:collapse}.m td{padding:7px 0;border-top:1px solid #ddd}.m td:last-child{text-align:right;font-weight:700}`;
  let cours = null;
  const ferme = () => { const c = cours; cours = null; c?.obs?.disconnect(); c?.ro?.disconnect(); c?.doc?.destroy?.(); };

  /* ---------- PDF : une image par page, dessinée quand on s'en approche et libérée quand on s'en éloigne ---------- */
  async function pdf(c, fic) {
    const L = window.pdfjsLib; L.GlobalWorkerOptions.workerSrc = P + 'build/pdf.worker.min.js';
    const doc = await L.getDocument({ data: new Uint8Array(await fic.arrayBuffer()), isEvalSupported: false, useSystemFonts: false, standardFontDataUrl: P + 'standard_fonts/' }).promise;
    if (cours !== c) return doc.destroy(); c.doc = doc;
    const pages = await Promise.all(Array.from({ length: doc.numPages }, (_, i) => doc.getPage(i + 1))); if (cours !== c) return;
    const lm = Math.max(...pages.map(p => p.getViewport({ scale: 1 }).width));
    const divs = pages.map((p, i) => { const d = document.createElement('div'); d.className = 'pg'; d.setAttribute('role', 'img'); d.setAttribute('aria-label', `Page ${i + 1} sur ${pages.length}`); c.k.append(d); return d; });
    const trace = async i => {
      const d = divs[i], p = pages[i], v = p.getViewport({ scale: 1 }), l = Math.round(Math.min(2600, d.clientWidth * Math.min(3, Math.max(1.5, devicePixelRatio || 1)))); if (!d.vu || d.l === l || !l) return; d.l = l; d.t?.cancel();
      const cv = document.createElement('canvas'), w = p.getViewport({ scale: l / v.width }); cv.width = w.width; cv.height = w.height;
      try { d.t = p.render({ canvasContext: cv.getContext('2d'), viewport: w }); await d.t.promise; if (d.l === l && d.vu) d.replaceChildren(cv); } catch (e) { if (d.l === l) d.l = 0; if (e?.name !== 'RenderingCancelledException') console.warn(e); }
    };
    c.pose = () => { const base = Math.min(c.l, 900); divs.forEach((d, i) => { const v = pages[i].getViewport({ scale: 1 }), l = base * c.z * v.width / lm; d.style.width = l + 'px'; d.style.height = l * v.height / v.width + 'px'; trace(i); }); };
    c.obs = new IntersectionObserver(es => es.forEach(e => { const d = e.target; d.vu = e.isIntersecting; if (d.vu) trace(divs.indexOf(d)); else { d.t?.cancel(); d.l = 0; d.replaceChildren(); } }), { root: c.hote, rootMargin: '120% 0px' });
    c.pose(); divs.forEach(d => c.obs.observe(d));
    return `${pages.length} page${pages.length > 1 ? 's' : ''}`;
  }

  /* contenu à taille fixe (Word, Excel) : réduit pour tenir en largeur, puis agrandi à la demande */
  const ajuste = (c, el, min) => { el.style.zoom = 1; const l = el.offsetWidth; c.pose = () => { el.style.zoom = Math.max(min, Math.min(1, c.l / l)) * c.z; }; c.pose(); };

  async function docx(c, fic) {
    const w = document.createElement('div'), st = document.createElement('div'); w.className = 'w'; c.k.append(st, w);
    await mot.renderAsync(fic, w, st, { inWrapper: false, ignoreLastRenderedPageBreak: true }); if (cours !== c) return;
    ajuste(c, w, .3); return 'La coupure des pages peut changer un peu dans Word';
  }

  async function xlsx(c, fic) {
    const wb = new window.ExcelJS.Workbook(); await wb.xlsx.load(await fic.arrayBuffer()); if (cours !== c) return;
    const f = document.createElement('div'), o = document.createElement('div'); f.className = 'f'; o.className = 'o';
    const coul = x => x?.argb ? '#' + x.argb.slice(-6) : '', txt = v => v == null ? '' : typeof v === 'number' ? String(v).replace('.', ',') : v.richText ? v.richText.map(r => r.font?.bold ? `<b>${E(r.text)}</b>` : E(r.text)).join('') : E(v.text ?? v.result ?? v);
    const montre = ws => {
      const n = ws.columnCount, saute = new Set(), eten = {}, ims = {};
      for (const m of ws.model.merges || []) { const [a, b] = m.split(':').map(x => ws.getCell(x)); eten[a.address] = [b.row - a.row + 1, b.col - a.col + 1]; for (let r = a.row; r <= b.row; r++) for (let k = a.col; k <= b.col; k++) if (r !== a.row || k !== a.col) saute.add(r + ':' + k); }
      for (const i of ws.getImages()) { const g = wb.getImage(+i.imageId), tl = i.range.tl, e = i.range.ext; const u8 = new Uint8Array(g.buffer); let s = ''; for (const x of u8) s += String.fromCharCode(x); ims[(tl.nativeRow + 1) + ':' + (tl.nativeCol + 1)] = `<img alt="" width="${Math.round(e?.width || 62)}" height="${Math.round(e?.height || 62)}" src="data:image/${g.extension};base64,${btoa(s)}">`; }
      const larg = Array.from({ length: n }, (_, i) => Math.round((ws.getColumn(i + 1).width || 9) * 7 + 5)); let h = `<table style="width:${larg.reduce((a, b) => a + b, 0)}px"><colgroup>${larg.map(l => `<col style="width:${l}px">`).join('')}</colgroup>`;
      for (let r = 1; r <= ws.rowCount; r++) {
        const R = ws.getRow(r); h += `<tr style="height:${Math.round((R.height || 15) * 4 / 3)}px">`;
        for (let k = 1; k <= n; k++) {
          if (saute.has(r + ':' + k)) continue; const x = R.getCell(k), s = [], [rs, cs] = eten[x.address] || [1, 1], F = x.font || {}, A = x.alignment || {}, v = x.value;
          s.push(`font-size:${Math.round((F.size || 11) * 4 / 3)}px`, `text-align:${A.horizontal || (typeof v === 'number' ? 'right' : 'left')}`, `vertical-align:${A.vertical || 'bottom'}`); if (F.bold) s.push('font-weight:700'); if (F.italic) s.push('font-style:italic');
          if (x.fill?.type === 'pattern' && coul(x.fill.fgColor)) s.push('background:' + coul(x.fill.fgColor)); for (const a of ['top', 'left', 'bottom', 'right']) { const b = x.border?.[a]; if (b?.style) s.push(`border-${a}:${b.style === 'medium' ? 2 : 1}px solid ${coul(b.color) || '#111'}`); }
          h += `<td${rs > 1 ? ` rowspan="${rs}"` : ''}${cs > 1 ? ` colspan="${cs}"` : ''} style="${s.join(';')}">${ims[r + ':' + k] || ''}${txt(v)}</td>`;
        } h += '</tr>';
      }
      f.innerHTML = h + '</table>'; [...o.children].forEach(b => b.setAttribute('aria-pressed', b.ws === ws)); ajuste(c, f, .45);
    };
    if (wb.worksheets.length > 1) { for (const ws of wb.worksheets) { const b = document.createElement('button'); b.type = 'button'; b.textContent = ws.name; b.ws = ws; b.onclick = () => { montre(ws); c.hote.scrollTo(0, 0); }; o.append(b); } c.k.append(o); }
    c.k.append(f); montre(wb.worksheets[0]); const n = wb.worksheets.length; return `${n} feuille${n > 1 ? 's' : ''}`;
  }

  /* copie de sauvegarde : ce qu'elle contient, en clair */
  async function json(c, fic) {
    const o = JSON.parse(await fic.text()), N = { unites: 'Zones, axes, départements, écoles et assemblées', rapports: 'Effectifs mensuels', seances: 'Réunions', trims: 'CR trimestriels', listes: 'Listes de membres' };
    c.k.innerHTML = `<div class="m"><p><b>Copie de toutes les données de l’application</b></p><p>Ce fichier sert à « Reprendre un fichier ». Il contient :</p><table>${Object.entries(N).filter(([k]) => o[k]).map(([k, t]) => `<tr><td>${t}</td><td>${Object.keys(o[k]).length.toLocaleString('fr-FR')}</td></tr>`).join('')}</table></div>`; return '';
  }
  const LIRE = { pdf, docx, xlsx, json };

  async function montre(hote, fic, info) {
    ferme(); const ext = fic.name.split('.').pop().toLowerCase(), sh = hote.shadowRoot || hote.attachShadow({ mode: 'open' }), c = cours = { hote, z: 1 };
    sh.innerHTML = `<style>${CSS}</style><div class="k"><div class="m"><p style="margin:0" role="status">Préparation de l’aperçu…</p></div></div>`; c.k = sh.querySelector('.k');
    const mesure = () => { c.l = Math.max(200, hote.clientWidth - 20); c.k.style.setProperty('--l', c.l + 'px'); }; mesure();
    try {
      if (!LIRE[ext]) throw new Error('format'); if (ext === 'docx') await lecteurMot(); else for (const u of LIB[ext] || []) await charge(u); if (cours !== c) return;
      const at = c.k.firstChild, t = await LIRE[ext](c, fic); if (cours !== c) return; if (ext !== 'json') at.remove(); info(t || '', !!c.pose);
      c.ro = new ResizeObserver(() => { const l = c.l; mesure(); if (Math.abs(l - c.l) > 1) c.pose?.(); }); c.ro.observe(hote);
    } catch (e) {
      console.warn(e); if (cours !== c) return; c.pose = null; info('', false);
      c.k.innerHTML = '<div class="m"><p><b>L’aperçu ne s’affiche pas.</b></p><p>Vérifiez la connexion. Le fichier est prêt : vous pouvez quand même le télécharger ou le partager.</p><div class="o" style="margin:0"><button type="button">Réessayer</button></div></div>'; c.k.querySelector('button').onclick = () => montre(hote, fic, info);
    }
  }
  /* agrandir en gardant sous les yeux l'endroit qu'on lisait */
  function zoom(n) { const c = cours; if (!c?.pose) return; const h = c.hote, y = (h.scrollTop + h.clientHeight / 2) / h.scrollHeight, x = (h.scrollLeft + h.clientWidth / 2) / h.scrollWidth; c.z = Math.min(ZM[1], Math.max(ZM[0], c.z * (n > 0 ? 1.25 : .8))); if (Math.abs(c.z - 1) < .02) c.z = 1; c.pose(); h.scrollTo(x * h.scrollWidth - h.clientWidth / 2, y * h.scrollHeight - h.clientHeight / 2); }
  return { montre, zoom, ferme };
})();
