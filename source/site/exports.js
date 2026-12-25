/* Un document = {titre, fichier, paysage, parties:[{nom, blocs:[...]}]}
   Blocs : {t:'titre'|'h'|'p', x:'texte'} , {t:'liste', x:[...]} , {t:'table', tete:[...], lignes:[[...]], total:bool} */
const Exports = (() => {
  const CDN = {
    docx: ['https://cdn.jsdelivr.net/npm/docx@8.5.0/build/index.umd.js'],
    pdf: ['https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js', 'https://cdn.jsdelivr.net/npm/jspdf-autotable@3.8.2/dist/jspdf.plugin.autotable.min.js'],
    xlsx: ['https://cdn.jsdelivr.net/npm/exceljs@4.4.0/dist/exceljs.min.js']
  };
  const loaded = {};
  const load = src => loaded[src] ||= new Promise((ok, ko) => {
    const s = document.createElement('script');
    s.src = src; s.onload = ok; s.onerror = () => { delete loaded[src]; ko(new Error('chargement')); };
    document.head.append(s);
  });
  const txt = v => v === null || v === undefined ? '' : typeof v === 'number' ? String(v).replace('.', ',') : String(v).replace(/[\u202f\u00a0]/g, ' ');

  /* logo de l'en-tête et de la page de garde ; sans lui, le document sort quand même. Adresse toujours neuve : depuis l'adresse LWS, celle de l'image affichée est refusée */
  let LOGO; const logo = () => LOGO ||= fetch(document.querySelector('img.logo').src.split('?')[0] + '?doc=' + Date.now()).then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(b => ({ b, u: 'data:image/jpeg;base64,' + btoa(Array.from(new Uint8Array(b), c => String.fromCharCode(c)).join('')) })).catch(() => { LOGO = null; return null; });
  const joint = (v, c) => c ? `${txt(v)}, ${txt(c)}` : txt(v), NUIT = [10, 31, 77], OR = [217, 154, 11];

  async function docx(d) {
    for (const s of CDN.docx) await load(s);
    const X = window.docx, im = await logo(); let W;
    const sansB = Object.fromEntries(['top', 'bottom', 'left', 'right', 'insideHorizontal', 'insideVertical'].map(k => [k, { style: X.BorderStyle.NONE, size: 0, color: 'FFFFFF' }]));
    const entete = b => {
      const par = (t, o = {}, al = 'LEFT') => new X.Paragraph({ alignment: X.AlignmentType[al], spacing: { after: 40 }, children: (Array.isArray(t) ? t : [[t]]).map(([x, y]) => new X.TextRun({ text: txt(x), bold: true, size: 21, ...o, ...y })) });
      const cel = (c, w, o = {}) => new X.TableCell({ width: { size: Math.round(W * w), type: X.WidthType.DXA }, verticalAlign: X.VerticalAlign.CENTER, margins: { top: 50, bottom: 50, left: 90, right: 90 }, children: c, ...o }), tab = (rows, ws, o = {}) => new X.Table({ width: { size: W, type: X.WidthType.DXA }, columnWidths: ws.map(w => Math.round(W * w)), rows, ...o });
      const I = [0, 2].map(i => b.infos.slice(i, i + 2)).filter(l => l.length), n = b.chif.length;
      return [tab([new X.TableRow({ children: [cel(im ? [new X.Paragraph({ children: [new X.ImageRun({ data: im.b, transformation: { width: 62, height: 62 } })] })] : [par('')], .12), cel([par(b.g)], .48), cel([par(b.d, {}, 'RIGHT')], .4)] })], [.12, .48, .4], { borders: sansB }),
        new X.Paragraph({ alignment: X.AlignmentType.CENTER, spacing: { before: 120, after: 140 }, border: { bottom: { style: X.BorderStyle.SINGLE, size: 12, color: 'D99A0B', space: 4 } }, children: [new X.TextRun({ text: txt(b.titre), bold: true, size: 28 })] }),
        tab(I.map(l => new X.TableRow({ children: l.map(([k, v, c]) => cel([par([[k + ' : ', { bold: false }], [joint(v, c)]])], .5)) })), [.5, .5], { borders: sansB }), new X.Paragraph({ children: [new X.TextRun({ text: '', size: 8 })], spacing: { line: 120, lineRule: X.LineRuleType.EXACT } }),
        tab([new X.TableRow({ children: b.chif.map(([k, v], i) => cel([par([[k + ' : ', { bold: false }], [String(v), { size: 26 }]], {}, 'CENTER')], 1 / n, { shading: { fill: i === n - 1 ? 'F8E3A8' : 'EFEBDD', type: X.ShadingType.CLEAR, color: 'auto' } })) })], b.chif.map(() => 1 / n)),
        new X.Paragraph({ spacing: { before: 80, after: 40 }, children: [new X.TextRun({ text: txt(b.note), italics: true, size: 19 })] })];
    };
    const cell = (v, w, o = {}) => new X.TableCell({
      width: { size: w, type: X.WidthType.DXA }, margins: { top: 30, bottom: 30, left: 60, right: 60 },
      shading: o.fond ? { fill: o.fond, type: X.ShadingType.CLEAR, color: 'auto' } : undefined,
      children: txt(v).split('\n').map(l => new X.Paragraph({ alignment: o.centre ? X.AlignmentType.CENTER : X.AlignmentType.LEFT, children: [new X.TextRun({ text: l, bold: o.gras, size: o.taille })] }))
    });
    /* page de garde du Word : les mêmes éléments que celle du PDF, sans les aplats */
    const garde = b => {
      const g = (t, size, o = {}, sp = {}) => new X.Paragraph({ alignment: X.AlignmentType.CENTER, spacing: { before: 0, after: 120, ...sp }, children: [new X.TextRun({ text: txt(t), size, color: '0A1F4D', ...o })] }), n = b.chif.length, l = Math.round(W / n);
      return [...(im ? [new X.Paragraph({ alignment: X.AlignmentType.CENTER, spacing: { before: 700, after: 300 }, children: [new X.ImageRun({ data: im.b, transformation: { width: 150, height: 150 } })] })] : []), g(b.org, 26), new X.Paragraph({ alignment: X.AlignmentType.CENTER, spacing: { after: 900 }, border: { bottom: { style: X.BorderStyle.SINGLE, size: 18, color: 'D99A0B', space: 14 } }, children: [new X.TextRun({ text: txt(b.eglise).toUpperCase(), bold: true, size: 42, color: '0A1F4D' })] }),
        g(b.titre, 30, { bold: true, color: 'A87400' }), g(b.nom, 68, { bold: true }), g(b.mois, 34, {}, { after: b.resp ? 300 : 900 }), ...(b.resp ? [g([b.resp, b.contact].filter(Boolean).join(', '), 28, { bold: true }, { after: 700 })] : []),
        new X.Table({ width: { size: l * n, type: X.WidthType.DXA }, columnWidths: b.chif.map(() => l), rows: [new X.TableRow({ children: b.chif.map(([k, v], i) => new X.TableCell({ width: { size: l, type: X.WidthType.DXA }, margins: { top: 120, bottom: 120, left: 60, right: 60 }, shading: { fill: i === 1 ? 'F8E3A8' : 'EFF2FA', type: X.ShadingType.CLEAR, color: 'auto' }, children: [g(v.toLocaleString('fr-FR'), 40, { bold: true }, { after: 20 }), g(k, 19, {}, { after: 0 })] })) })] }),
        g(b.date, 24, { bold: true }, { before: 900 }), g(b.conf, 18, { color: '55565C' })];
    };
    const bloc = b => {
      if (b.t === 'garde') return garde(b);
      if (b.t === 'entete') return entete(b);
      if (b.t === 'titre') return [new X.Paragraph({ alignment: X.AlignmentType.CENTER, spacing: { after: 160 }, children: [new X.TextRun({ text: txt(b.x), bold: true, size: 30, underline: {} })] })];
      if (b.t === 'h') return [new X.Paragraph({ keepNext: true, spacing: { before: 200, after: 90 }, children: [new X.TextRun({ text: txt(b.x), bold: true, size: 24 })] })];
      if (b.t === 'p') return txt(b.x).split('\n').map(l => new X.Paragraph({ spacing: { after: 70 }, children: [new X.TextRun(l)] }));
      if (b.t === 'liste') return b.x.map(l => new X.Paragraph({ bullet: { level: 0 }, spacing: { after: 50 }, children: [new X.TextRun(txt(l))] }));
      const n = b.tete.length, first = n > 4 ? Math.round(W * .2) : Math.floor(W / n), w = n > 1 ? Math.floor((W - first) / (n - 1)) : W;
      const ws = b.larg ? b.larg.map(x => Math.round(W * x / 100)) : b.tete.map((_, i) => i ? w : first), ts = n > 8 ? 16 : 20;
      return [new X.Table({ width: { size: ws.reduce((a, c) => a + c, 0), type: X.WidthType.DXA }, columnWidths: ws, rows: [
        new X.TableRow({ tableHeader: true, cantSplit: true, children: b.tete.map((h, i) => cell(h, ws[i], { gras: true, fond: 'EFEBDD', centre: i > 0, taille: b.petit ? 17 : ts })) }),
        ...b.lignes.map((r, k) => new X.TableRow({ cantSplit: true, children: r.map((v, i) => cell(v, ws[i], { centre: i > 0 && !b.gauche, taille: b.petit ? 17 : ts, gras: b.total && k === b.lignes.length - 1 || b.gras?.includes(k), fond: b.gras?.includes(k) ? 'F6F4EC' : undefined })) }))
      ] }), new X.Paragraph({ children: [new X.TextRun({ text: '', size: 8 })], spacing: { line: 120, lineRule: X.LineRuleType.EXACT } })];
    };
    const doc = new X.Document({
      styles: { default: { document: { run: { font: 'Calibri', size: 22 } } } },
      sections: d.parties.map(p => { const land = p.paysage ?? d.paysage; W = land ? 15000 : 10100; return {
        properties: { page: { size: { width: 11906, height: 16838, ...(land ? { orientation: X.PageOrientation.LANDSCAPE } : {}) }, margin: { top: 700, bottom: 700, left: 900, right: 900 } } },
        footers: p.garde ? undefined : { default: new X.Footer({ children: [new X.Paragraph({ alignment: X.AlignmentType.CENTER, children: [new X.TextRun({ children: ['Page ', X.PageNumber.CURRENT, ' sur ', X.PageNumber.TOTAL_PAGES], size: 18 })] })] }) },
        children: p.blocs.flatMap(bloc)
      }; })
    });
    return X.Packer.toBlob(doc);
  }

  /* page de garde : A4 debout, le nom de l'entité au centre, les chiffres en bas */
  function garde(doc, b, im) {
    const C = 105, t = (s, y, size, style, coul, w = 176) => { doc.setFont('helvetica', style).setFontSize(size).setTextColor(...coul); for (const l of doc.splitTextToSize(txt(s), w)) { doc.text(l, C, y, { align: 'center' }); y += size * .42; } return y; }, BL = [255, 255, 255], G = [85, 86, 92];
    doc.setFillColor(...NUIT).rect(0, 0, 210, 112, 'F'); doc.setFillColor(243, 195, 78).rect(0, 112, 210, 2.2, 'F');
    if (im) { doc.setFillColor(...BL).roundedRect(C - 24, 18, 48, 48, 7, 7, 'F'); doc.addImage(im.u, 'JPEG', C - 21, 21, 42, 42); }
    t(b.eglise.toUpperCase(), t(b.org, 80, 13, 'normal', BL) + 5, 21, 'bold', BL);
    let y = t(b.titre, 136, 15, 'bold', [168, 116, 0]) + 7, s = 38; doc.setFont('helvetica', 'bold'); while (s > 20 && doc.setFontSize(s).splitTextToSize(txt(b.nom), 176).length > 2) s -= 2; while (s > 14 && txt(b.nom).split(' ').some(m => doc.setFontSize(s).getTextWidth(m) > 176)) s -= 2;
    y = t(b.nom, y + s * .16, s, 'bold', NUIT) + 1; doc.setFillColor(243, 195, 78).rect(C - 22, y, 44, 1.2, 'F'); y = t(b.mois, y + 12, 17, 'normal', [40, 44, 56]);
    if (b.resp) y = t([b.resp, b.contact].filter(Boolean).join(', '), t(/,/.test(b.resp) ? 'Dirigeants' : 'Dirigeant', y + 5, 10.5, 'normal', G) + 1.5, 14, 'bold', [20, 24, 36]);
    const n = b.chif.length, l = Math.min(40, 176 / n - 4), x0 = C - (n * (l + 4) - 4) / 2, yc = Math.max(y + 5, 218);
    b.chif.forEach(([k, v], i) => { const x = x0 + i * (l + 4); doc.setFillColor(...(i === 1 ? [248, 227, 168] : [239, 242, 250])).roundedRect(x, yc, l, 24, 3, 3, 'F'); doc.setFont('helvetica', 'bold').setFontSize(20).setTextColor(...NUIT).text(txt(v.toLocaleString('fr-FR')), x + l / 2, yc + 11.5, { align: 'center' }); doc.setFont('helvetica', 'normal').setFontSize(9).setTextColor(...G).text(txt(k), x + l / 2, yc + 19, { align: 'center' }); });
    if (b.sz.length) t('Sous-zones : ' + b.sz.join(', '), yc + 32, 10, 'normal', G);
    doc.setFillColor(...NUIT).rect(0, 270, 210, 27, 'F'); t(b.conf, t(b.date, 280, 11.5, 'bold', BL) + 1, 9, 'normal', BL); doc.setTextColor(20);
  }

  async function pdf(d) {
    for (const s of CDN.pdf) await load(s); const im = await logo(), debut = [], renvois = [];
    const doc = new window.jspdf.jsPDF({ orientation: d.parties[0].paysage ?? d.paysage ? 'l' : 'p', unit: 'mm', format: 'a4', compress: true });
    const M = 14; let W, H, y = M, o;
    const mesure = () => { W = doc.internal.pageSize.getWidth(); H = doc.internal.pageSize.getHeight(); }; mesure();
    const need = h => { if (y + h > H - 14) { doc.addPage('a4', o); y = M; } };
    const write = (s, x, w, size, style, lh, align) => {
      doc.setFont('helvetica', style).setFontSize(size);
      for (const l of doc.splitTextToSize(txt(s), w)) { need(lh); doc.text(l, align ? W / 2 : x, y + lh * .75, align ? { align } : undefined); y += lh; }
    };
    const entete = b => {
      const y0 = y, L = W - 2 * M, x1 = im ? M + 21 : M; if (im) doc.addImage(im.u, 'JPEG', M, y, 17, 17, 'logo');
      doc.setFont('helvetica', 'bold').setFontSize(11).setTextColor(20); doc.text(doc.splitTextToSize(txt(b.g), L * .46), x1, y + 7); doc.text(doc.splitTextToSize(txt(b.d), L * .4), W - M, y + 7, { align: 'right' }); y = y0 + 20;
      write(b.titre, M, L, 14, 'bold', 6.6, 'center'); doc.setDrawColor(...OR).setLineWidth(.7).line(M, y + 1.5, W - M, y + 1.5); y += 5;
      const m = L / 2; for (const i of [0, 2]) { let h = 0; b.infos.slice(i, i + 2).forEach(([k, v, c], j) => { const x = M + j * m; doc.setFont('helvetica', 'normal').setFontSize(10.5).text(txt(k) + ' : ', x, y + 4); const w = doc.getTextWidth(txt(k) + ' : '); doc.setFont('helvetica', 'bold'); const e = joint(v, c), t = c && doc.getTextWidth(e) > m - w - 4 ? [...doc.splitTextToSize(txt(v), m - w - 4), txt(c)] : doc.splitTextToSize(e, m - w - 4); doc.text(t, x + w, y + 4); h = Math.max(h, t.length * 4.6); }); y += h + 1.6; }
      const n = b.chif.length, l = (L - 3 * (n - 1)) / n; y += 1; b.chif.forEach(([k, v], i) => { const x = M + i * (l + 3), f = i === n - 1; doc.setFillColor(...(f ? [248, 227, 168] : [239, 235, 221])).roundedRect(x, y, l, 9, 1.5, 1.5, 'F'); doc.setFont('helvetica', 'normal').setFontSize(10); const a = txt(k) + ' : ', w = doc.getTextWidth(a); doc.setFont('helvetica', 'bold').setFontSize(13); const c = doc.getTextWidth(txt(v)), x0 = x + (l - w - c) / 2; doc.text(txt(v), x0 + w, y + 6.3); doc.setFont('helvetica', 'normal').setFontSize(10).text(a, x0, y + 6); }); y += 12;
      if (b.note) { write(b.note, M, L, 9.5, 'italic', 4.6); y += 1; }
    };
    d.parties.forEach((p, i) => {
      o = p.paysage ?? d.paysage ? 'l' : 'p'; if (i) { doc.addPage('a4', o); y = M; mesure(); } debut[i] = doc.getNumberOfPages(); if (d.parties[0].garde) doc.outline?.add(null, txt(p.nom), { pageNumber: debut[i] });
      for (const b of p.blocs) {
        if (b.t === 'garde') garde(doc, b, im);
        else if (b.t === 'entete') entete(b);
        else if (b.t === 'titre') { write(b.x, M, W - 2 * M, 15, 'bold', 7, 'center'); y += 3; }
        else if (b.t === 'h') { need(20); y += 3; write(b.x, M, W - 2 * M, 12, 'bold', 6); y += 1; }
        else if (b.t === 'p') { write(b.x, M, W - 2 * M, 10.5, 'normal', 5.2); y += 1; }
        else if (b.t === 'liste') for (const l of b.x) { need(6); doc.setFont('helvetica', 'normal').setFontSize(10.5); doc.text('•', M + 2, y + 3.9); write(l, M + 7, W - 2 * M - 7, 10.5, 'normal', 5.2); y += .6; }
        else {
          const n = b.tete.length;
          doc.autoTable({
            startY: y, margin: { left: M, right: M, top: M, bottom: 14 }, head: [b.tete.map(txt)], body: b.lignes.map(r => r.map(txt)), theme: 'grid', rowPageBreak: 'avoid',
            styles: { font: 'helvetica', fontSize: b.petit ? 9 : n > 10 ? 7 : n > 7 ? 8 : 10, cellPadding: 1.5, halign: b.gauche ? 'left' : 'center', textColor: 20, lineColor: 150, lineWidth: .15, overflow: 'linebreak' },
            headStyles: { fillColor: [239, 235, 221], textColor: 20, fontStyle: 'bold' }, columnStyles: b.larg ? Object.fromEntries(b.larg.map((x, i) => [i, { cellWidth: (W - 2 * M) * x / 100, ...(i ? {} : { halign: 'left' }) }])) : { 0: { halign: 'left', cellWidth: n > 7 ? 32 : 'auto' } },
            didParseCell: c => { if (b.total && c.section === 'body' && c.row.index === b.lignes.length - 1) c.cell.styles.fontStyle = 'bold'; if (b.gras?.includes(c.row.index) && c.section === 'body') { c.cell.styles.fontStyle = 'bold'; c.cell.styles.fillColor = [246, 244, 236]; } },
            didDrawCell: c => { const q = b.pages?.[c.row.index]; if (q != null && c.section === 'body' && c.column.index === n - 1) renvois.push([q, doc.getNumberOfPages(), c.cell.x, c.cell.y, c.cell.width, c.cell.height]); }
          });
          y = doc.lastAutoTable.finalY + 4;
        }
      }
    });
    /* numéro de page de chaque liste, écrit une fois tout le document composé ; il se touche pour y aller */
    for (const [q, g, x, yy, w, h] of renvois) { doc.setPage(g); doc.setFont('helvetica', 'bold').setFontSize(9).setTextColor(26, 67, 184).text(String(debut[q]), x + 1.5, yy + 4.6); doc.link(x, yy, w, h, { pageNumber: debut[q] }); } doc.setTextColor(20);
    const n = doc.getNumberOfPages();
    for (let i = d.parties[0].garde ? 2 : 1; i <= n; i++) { doc.setPage(i); mesure(); doc.setFont('helvetica', 'normal').setFontSize(9); doc.text(`Page ${i} sur ${n}`, W / 2, H - 6, { align: 'center' }); }
    return doc.output('blob');
  }

  async function xlsx(d) {
    for (const s of CDN.xlsx) await load(s);
    const wb = new window.ExcelJS.Workbook(), used = new Set(), im = await logo(), idI = im && wb.addImage({ base64: im.u, extension: 'jpeg' });
    for (const p of d.parties.filter(x => !x.garde)) {
      let nom = txt(p.nom).replace(/[\\/*?:[\]]/g, ' ').slice(0, 28).trim() || 'Feuille', k = 2, base = nom;
      while (used.has(nom.toLowerCase())) nom = base + ' ' + k++;
      used.add(nom.toLowerCase());
      const ws = wb.addWorksheet(nom, { pageSetup: { paperSize: 9, orientation: d.paysage || p.paysage ? 'landscape' : 'portrait', fitToPage: true, fitToWidth: 1, fitToHeight: 0 } });
      const cols = Math.max(4, ...p.blocs.filter(b => b.t === 'table').map(b => b.tete.length));
      const { larg, ech = 1.25 } = p.blocs.find(b => b.larg) || {}; for (let i = 1; i <= cols; i++) ws.getColumn(i).width = larg ? Math.max(8, larg[i - 1] * ech) : i === 1 ? 30 : 14;
      const ligne = (v, font) => { const r = ws.addRow([txt(v)]); ws.mergeCells(r.number, 1, r.number, cols); r.getCell(1).font = font; r.getCell(1).alignment = { wrapText: true, vertical: 'top' }; const w = 30 + 14 * (cols - 1); r.height = 17 * txt(v).split('\n').reduce((a, l) => a + Math.max(1, Math.ceil(l.length / w)), 0); return r; };
      const entete = b => {
        const mi = Math.ceil(cols / 2), deux = (g, dr, o = {}) => { const r = ws.addRow([]); ws.mergeCells(r.number, 1, r.number, mi); ws.mergeCells(r.number, mi + 1, r.number, cols); for (const [c, v, h] of [[1, g, o.g], [mi + 1, dr, o.d]]) { r.getCell(c).value = typeof v === 'string' ? txt(v) : v; r.getCell(c).alignment = { horizontal: h || 'left', vertical: 'middle', wrapText: true }; } r.height = 20; return r; }, rt = ([k, v, c]) => ({ richText: [{ text: txt(k) + ' : ' }, { text: joint(v, c), font: { bold: true } }] });
        const h = deux(b.g, b.d, { g: 'center', d: 'right' }); h.height = 52; h.font = { bold: true, size: 12 }; if (im) ws.addImage(idI, { tl: { col: .1, row: h.number - .95 }, ext: { width: 62, height: 62 } });
        const t = ligne(b.titre, { bold: true, size: 14 }); t.height = 26; t.getCell(1).alignment = { horizontal: 'center', vertical: 'middle', wrapText: true }; t.getCell(1).border = { bottom: { style: 'medium', color: { argb: 'FFD99A0B' } } };
        for (const i of [0, 2]) deux(rt(b.infos[i]), rt(b.infos[i + 1])).height = 30; const c = ligne(b.chif.map(z => z.join(' : ')).join('      '), { bold: true, size: 13 }); c.height = 24; c.getCell(1).alignment = { horizontal: 'center', vertical: 'middle' }; c.getCell(1).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF8E3A8' } }; if (b.note) ligne(b.note, { italic: true });
      };
      for (const b of p.blocs) {
        if (b.t === 'entete') entete(b);
        else if (b.t === 'titre') ligne(b.x, { bold: true, size: 14 }).height = 24;
        else if (b.t === 'h') { ws.addRow([]); ligne(b.x, { bold: true, size: 12 }); }
        else if (b.t === 'p') ligne(b.x, {});
        else if (b.t === 'liste') b.x.forEach(l => ligne('• ' + l, {}));
        else [b.tete, ...b.lignes].forEach((r, i) => {
          const row = ws.addRow(r.map(v => typeof v === 'number' ? v : txt(v)));
          row.eachCell({ includeEmpty: true }, (c, j) => {
            c.border = Object.fromEntries(['top', 'left', 'bottom', 'right'].map(s => [s, { style: 'thin', color: { argb: 'FFA9A7A0' } }]));
            c.alignment = { wrapText: true, vertical: 'middle', horizontal: j === 1 || (b.gauche && i) ? 'left' : 'center' };
            if (!i) { c.font = { bold: true }; c.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFEFEBDD' } }; }
            else if (b.total && i === b.lignes.length || b.gras?.includes(i - 1)) c.font = { bold: true };
          });
        });
      }
    }
    return new Blob([await wb.xlsx.writeBuffer()]);
  }
  return { docx, pdf, xlsx };
})();
