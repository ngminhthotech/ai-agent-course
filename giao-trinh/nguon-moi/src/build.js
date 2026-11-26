// Build giáo trình AI Agent .docx from simple markup files in content/
const fs = require('fs');
const path = require('path');
const d = require('docx');
const {
  Document, Packer, Paragraph, TextRun, ImageRun, Table, TableRow, TableCell,
  AlignmentType, HeadingLevel, BorderStyle, WidthType, ShadingType, Footer,
  PageNumber, LevelFormat, PositionalTab, PositionalTabAlignment,
  PositionalTabRelativeTo, PositionalTabLeader, PageBreak, VerticalAlign,
} = d;

const ROOT = process.cwd();
const VER = fs.readFileSync(path.join(ROOT, 'version.txt'), 'utf8').trim();
const GV = VER === 'GV';
const FONT = 'Times New Roman';
const BODY = 28; // half-points (12.5pt)
const BLUE = '1F3864';
const TITLE = GV ? 'Giáo trình Tự động hóa công việc với tác tử AI (AI Agent)' : 'Tài liệu học viên · Tự động hóa công việc với tác tử AI (AI Agent)';
const pagesFile = path.join(ROOT, 'out', 'toc-pages.json');
const tocPages = fs.existsSync(pagesFile) ? JSON.parse(fs.readFileSync(pagesFile, 'utf8')) : {};

// ---------- inline ----------
const NB = '\u00A0';
function glue(t) {
  return t
    .replace(/(\d[\d,.:]*) (giờ|phút|tiết|buổi|tin|giây|học viên|ngày|tuần|câu|trang|kênh|khung|tỉnh|bước|mục|lớp|lần|nút|điểm|tháng|năm|cảnh|ký tự|MB|%)/g, (m, a, b) => a + NB + b.replace(/ /g, NB))
    .replace(/\b(Chương|Phần|Phụ lục|Bước|Câu|mục|Mục|bước|buổi|Bài|tiết|Tiết) (\d+)/g, (m, a, b) => a + NB + b)
    .replace(/ (–|-) /g, NB + '$1 ')
    .replace(/(\d+) : (\d+)/g, '$1' + NB + ':' + NB + '$2')
    .replace(/ ([:;?!»)])/g, NB + '$1');
}
function runs(text, base = {}) {
  text = glue(text);
  const out = [];
  const re = /(\*\*[^*]+\*\*|\*[^*]+\*)/g;
  let last = 0, m;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(new TextRun({ text: text.slice(last, m.index), ...base }));
    const t = m[0];
    if (t.startsWith('**')) out.push(new TextRun({ text: t.slice(2, -2), ...base, bold: true }));
    else out.push(new TextRun({ text: t.slice(1, -1), ...base, italics: true }));
    last = m.index + t.length;
  }
  if (last < text.length) out.push(new TextRun({ text: text.slice(last), ...base }));
  return out;
}
const plain = (s) => s.replace(/\*\*/g, '').replace(/\*/g, '');

// ---------- blocks ----------
const tocEntries = []; // {level, text}
let numInstance = 0;
const TUNE = fs.existsSync(path.join(ROOT, 'out', 'tune.json')) ? JSON.parse(fs.readFileSync(path.join(ROOT, 'out', 'tune.json'), 'utf8')) : {};
const DEF_LINE = process.env.LINE ? +process.env.LINE : 340;
let blockIdx = 0, curLine = TUNE[0] || DEF_LINE; const blockKeys = [];
function newBlock(key) { blockIdx++; curLine = TUNE[blockIdx] || DEF_LINE; blockKeys.push(key); }

function para(text, opts = {}) {
  return new Paragraph({ children: runs(text, opts.run || {}), spacing: { after: 100, line: curLine, lineRule: 'atLeast' }, widowControl: true,
    alignment: opts.align || (/……|\.\.\.\./.test(text) ? AlignmentType.LEFT : AlignmentType.JUSTIFIED), ...opts.p });
}

function sectionHeader(text) {
  const brk = false;
  return new Paragraph({ pageBreakBefore: brk,
    children: [new TextRun({ text: text.replace(/^@BR /,''), bold: true, size: 32, color: BLUE })],
    spacing: { before: 280, after: 120 }, keepNext: true,
    border: { top: { style: BorderStyle.SINGLE, size: 8, color: '7F7F7F', space: 10 } },
  });
}

function callout(text) {
  return new Paragraph({
    children: runs(text),
    spacing: { before: 120, after: 160, line: curLine - 10, lineRule: 'atLeast' }, keepLines: true,
    alignment: AlignmentType.JUSTIFIED,
    indent: { left: 200, right: 200 },
    shading: { type: ShadingType.CLEAR, color: 'auto', fill: 'F2F6FC' },
    border: {
      left: { style: BorderStyle.SINGLE, size: 24, color: '2E75B6', space: 8 },
      top: { style: BorderStyle.SINGLE, size: 2, color: 'BDD7EE', space: 4 },
      bottom: { style: BorderStyle.SINGLE, size: 2, color: 'BDD7EE', space: 4 },
      right: { style: BorderStyle.SINGLE, size: 2, color: 'BDD7EE', space: 4 },
    },
  });
}

const TABLE_W = 9300;
let inAppendix = false;
function table(rows) {
  const cells = rows.map(r => r.replace(/^\||\|$/g, '').split('|').map(c => c.trim()));
  const n = cells[0].length;
  // proportional widths by content length (sqrt to soften), min 900
  const len = Array(n).fill(0);
  cells.forEach(r => r.forEach((c, i) => { len[i] = Math.max(len[i], Math.min(plain(c).length, 70)); }));
  const w = len.map(l => Math.sqrt(Math.max(l, 4)));
  const sum = w.reduce((a, b) => a + b, 0);
  let widths = w.map(x => Math.max(1250, Math.round(x / sum * TABLE_W)));
  const s2 = widths.reduce((a, b) => a + b, 0);
  widths = widths.map(x => Math.round(x * TABLE_W / s2));
  widths[n - 1] += TABLE_W - widths.reduce((a, b) => a + b, 0);
  const border = { style: BorderStyle.SINGLE, size: 4, color: '8EA9C1' };
  const borders = { top: border, bottom: border, left: border, right: border };
  return new Table({
    width: { size: TABLE_W, type: WidthType.DXA }, columnWidths: widths,
    rows: cells.map((r, ri) => new TableRow({
      tableHeader: ri === 0, cantSplit: true,
      children: r.map((c, ci) => new TableCell({
        width: { size: widths[ci], type: WidthType.DXA }, borders,
        verticalAlign: VerticalAlign.CENTER,
        shading: ri === 0 ? { type: ShadingType.CLEAR, color: 'auto', fill: 'DCE6F2' } : undefined,
        margins: { top: 60, bottom: 60, left: 100, right: 100 },
        children: [new Paragraph({ keepNext: ri < cells.length - 1, children: runs(c, ri === 0 ? { bold: true, size: 26 } : { size: 26 }),
          alignment: ri === 0 ? AlignmentType.CENTER : AlignmentType.LEFT, spacing: { after: 0, line: curLine - 50, lineRule: 'atLeast' } })],
      })),
    })),
  });
}

function tocLine(level, text) {
  const key = plain(text);
  const pg = tocPages[key] != null ? String(tocPages[key]) : '0';
  return new Paragraph({
    spacing: { after: 40 },
    indent: { left: level === 2 ? 360 : 0 },
    tabStops: [{ type: d.TabStopType.RIGHT, position: 9400, leader: 'dot' }],
    children: [
      new TextRun({ text: key.replace(/\s*\(\d+ tiết\)$/, ''), bold: level === 1, size: 26 }),
      new TextRun({ text: '\t' + pg, size: 26 }),
    ],
  });
}

function parse(md, collectOnly) {
  const out = [];
  const lines = md.split(/\r?\n/);
  let i = 0;
  let listInst = null;
  let afterContent = false, afterPart = false;
  while (i < lines.length) {
    let line = lines[i];
    if (!line.trim()) { listInst = null; i++; continue; }
    if (line.trim() === '---') { out.push(new Paragraph({ children: [new PageBreak()] })); i++; continue; }
    if (line.startsWith('@FRONT ') || line.startsWith('@FRONT0 ')) {
      const first = line.startsWith('@FRONT0 ');
      const t = line.slice(first ? 8 : 7).trim();
      tocEntries.push({ level: 1, text: t });
      if (first) blockKeys.push(t); else newBlock(t);
      out.push(new Paragraph({ heading: HeadingLevel.HEADING_1, alignment: AlignmentType.CENTER,
        pageBreakBefore: !first, children: [new TextRun(t)] }));
      i++; continue;
    }
    if (line.startsWith('@PART ')) {
      const [t, sub] = line.slice(6).split('|').map(s => s.trim());
      const pm = t.match(/^(PHẦN \d+)\s*:\s*(.*)$/);
      inAppendix = t.startsWith('PHỤ LỤC');
      tocEntries.push({ level: 1, text: t, key: pm ? pm[2] : t });
      newBlock(pm ? pm[1] + ' ' + pm[2] : t);
      out.push(new Paragraph({ heading: HeadingLevel.HEADING_1, alignment: AlignmentType.CENTER,
        pageBreakBefore: true, spacing: { before: 120, after: 160 },
        children: pm ? [new TextRun({ text: pm[1].replace(' ', NB), size: 28, color: '2E75B6' }),
          new TextRun({ text: pm[2], break: 1 })] : [new TextRun(t)] }));
      afterPart = true;
      if (sub) out.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 240 },
        children: [new TextRun({ text: sub, bold: true, size: 30 })] }));
      i++; continue;
    }
    if (line.startsWith('@SEC ')) { const t = line.slice(5).trim(); out.push(sectionHeader(t)); afterContent = t.startsWith('📚'); i++; continue; }
    if (line.startsWith('@CENTER ')) { out.push(para(line.slice(8), { align: AlignmentType.CENTER })); i++; continue; }
    if (line.startsWith('@RIGHT ')) { out.push(para(line.slice(7), { align: AlignmentType.RIGHT, run: { bold: true } })); i++; continue; }
    if (line.trim() === '@TOC') {
      out.push({ toc: true }); i++; continue;
    }
    if (line.startsWith('## ')) {
      let t = line.slice(3).trim();
      const forceBrk = t.startsWith('!'); if (forceBrk) t = t.slice(1);
      tocEntries.push({ level: 2, text: t });
      const hm = t.match(/^((?:CHƯƠNG|PHỤ LỤC) \d+)\s*:\s*(.*?)\s*(\(\d+ tiết\))?$/);
      const isChap = t.startsWith('CHƯƠNG');
      const brkHere = forceBrk || isChap;
      if (brkHere) newBlock(hm ? hm[1] + ' ' + (hm[3] || '') + ' ' + hm[2] : t);
      const kids = hm ? [
          new TextRun({ text: hm[1].replace(' ', NB), size: isChap ? 30 : 26, color: '2E75B6' }),
          new TextRun({ text: hm[2], break: 1, size: isChap ? 38 : 32 })]
        : [new TextRun(t)];
      out.push(new Paragraph({ heading: HeadingLevel.HEADING_2, alignment: AlignmentType.CENTER,
        pageBreakBefore: forceBrk || isChap, spacing: { before: isChap ? 360 : 480, after: isChap ? 400 : 320 },
        border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: '2E75B6', space: 8 } },
        children: kids }));
      tocEntries[tocEntries.length - 1].key = hm ? hm[2] : t;
      afterContent = false; afterPart = false;
      i++; continue;
    }
    if (line.startsWith('### ')) {
      out.push(new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun(line.slice(4).trim())] }));
      i++; continue;
    }
    if (line.startsWith('#### ')) {
      out.push(new Paragraph({ keepNext: true, spacing: { before: 160, after: 80 },
        children: [new TextRun({ text: line.slice(5).trim(), bold: true })] }));
      i++; continue;
    }
    if (line.startsWith('|')) {
      const rows = [];
      while (i < lines.length && lines[i].startsWith('|')) {
        if (!/^\|\s*-{2,}/.test(lines[i])) rows.push(lines[i]);
        i++;
      }
      out.push(table(rows));
      out.push(new Paragraph({ spacing: { after: 80 }, children: [] }));
      continue;
    }
    if (line.startsWith('> ')) { out.push(callout(line.slice(2))); i++; continue; }
    let m;
    if ((m = line.match(/^(\s*)- (.*)$/))) {
      const lvl = m[1].length >= 2 ? 1 : 0;
      out.push(new Paragraph({ numbering: { reference: 'bul', level: lvl }, children: runs(m[2]),
        spacing: { after: 60, line: curLine - 10, lineRule: 'atLeast' }, alignment: AlignmentType.JUSTIFIED }));
      i++; continue;
    }
    if ((m = line.match(/^(\d+)\. (.*)$/))) {
      if (listInst === null) listInst = ++numInstance;
      out.push(new Paragraph({ numbering: { reference: 'num', level: 0, instance: listInst }, children: runs(m[2]),
        spacing: { after: 60, line: curLine - 10, lineRule: 'atLeast' }, alignment: AlignmentType.JUSTIFIED }));
      i++; continue;
    }
    if ((m = line.match(/^\s+([A-D]\. .*)$/))) {
      const opts = [];
      while (i < lines.length && (m = lines[i].match(/^\s+([A-D]\. .*)$/))) { opts.push(m[1]); i++; }
      const short = opts.every(o => plain(o).length <= 34);
      const per = short ? 2 : 1;
      for (let k = 0; k < opts.length; k += per) {
        const kids = runs(opts[k]);
        if (per === 2 && opts[k + 1]) kids.push(new TextRun({ text: '\t' }), ...runs(opts[k + 1]));
        out.push(new Paragraph({ indent: { left: 720 }, spacing: { after: 20, line: curLine - 10, lineRule: 'atLeast' }, keepNext: k + per < opts.length,
          tabStops: [{ type: d.TabStopType.LEFT, position: 5000 }], children: kids }));
      }
      continue;
    }
    if (false) {
      out.push(new Paragraph({ indent: { left: 720 }, spacing: { after: 20 }, children: runs(m[1]) }));
      i++; continue;
    }
    if ((m = line.match(/^(Câu \d+\.)(.*)$/))) {
      out.push(new Paragraph({ keepNext: true, spacing: { before: 100, after: 40, line: curLine - 10, lineRule: 'atLeast' },
        children: [new TextRun({ text: m[1], bold: true }), ...runs(m[2])] }));
      i++; continue;
    }
    out.push(para(line));
    i++;
  }
  return out;
}

// ---------- content ----------
const files = fs.readdirSync(path.join(ROOT, 'content')).filter(f => f.endsWith('.md')).sort();
let body = [];
function filterVer(txt) {
  const out = []; let skip = false, inBlk = false;
  for (const ln of txt.split('\n')) {
    let m;
    if ((m = ln.match(/^@(GV|HV)\{\s*$/))) { inBlk = true; skip = m[1] !== VER; continue; }
    if (inBlk && /^@\}\s*$/.test(ln)) { inBlk = false; skip = false; continue; }
    if (skip) continue;
    if ((m = ln.match(/^@(GV|HV) (.*)$/))) { if (m[1] === VER) out.push(m[2]); continue; }
    out.push(ln);
  }
  return out.join('\n').replace(/\n{3,}/g, '\n\n');
}
for (const f of files) body = body.concat(parse(filterVer(fs.readFileSync(path.join(ROOT, 'content', f), 'utf8'))));
// expand TOC placeholder
const expanded = [];
for (const b of body) {
  if (b && b.toc) {
    expanded.push(new Paragraph({ heading: HeadingLevel.HEADING_1, alignment: AlignmentType.CENTER,
      pageBreakBefore: true, children: [new TextRun('MỤC LỤC')] }));
    for (const e of tocEntries) expanded.push(tocLine(e.level, e.text));
  } else expanded.push(b);
}
fs.writeFileSync(path.join(ROOT, 'out', 'blocks.json'), JSON.stringify(blockKeys.map(plain)));
fs.writeFileSync(path.join(ROOT, 'out', 'toc-entries.json'), JSON.stringify(tocEntries.map(e => [plain(e.text), plain(e.key || e.text)]), null, 1));

// ---------- cover ----------
const logo = fs.readFileSync(path.join(ROOT, 'assets', 'logo-000.jpg'));
const c = (text, size, extra = {}) => new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 80 },
  children: [new TextRun({ text, size, bold: true, ...extra })] });
const cover = [
  new Paragraph({ spacing: { before: 600 }, alignment: AlignmentType.CENTER,
    children: [new ImageRun({ type: 'jpg', data: logo, transformation: { width: 130, height: 87 } })] }),
  c('HỌC VIỆN DESIGN24', 26),
  new Paragraph({ spacing: { before: 2200 }, children: [] }),
  c(GV ? 'GIÁO TRÌNH GIẢNG DẠY' : 'TÀI LIỆU HỌC VIÊN', 24),
  new Paragraph({ spacing: { before: 120 }, children: [] }),
  c('TỰ ĐỘNG HÓA CÔNG VIỆC', 40),
  c('VỚI TÁC TỬ AI (AI AGENT)', 40),
  new Paragraph({ spacing: { before: 120 }, children: [] }),
  c('Thiết kế, giao việc và giám sát trợ lý AI trong doanh nghiệp', 26),
  c('Dành cho người đi làm ở mọi ngành nghề', 26, { color: '2E75B6' }),
  new Paragraph({ spacing: { before: 160 }, children: [] }),
  c('Thời lượng: 13 buổi (12 buổi học và 1 buổi kiểm tra), mỗi buổi 2 tiết', 22, { bold: false, italics: true }),
  c('Không yêu cầu kiến thức lập trình hay công nghệ thông tin', 22, { bold: false, italics: true }),
  new Paragraph({ spacing: { before: 3000 }, children: [] }),
  c('LƯU HÀNH NỘI BỘ', 24),
  c('2026', 24),
];

const pageBorder = { style: BorderStyle.DOUBLE, size: 12, color: '2F4F8F', space: 24 };
const doc = new Document({
  creator: 'Học viện Design24',
  title: TITLE,
  styles: {
    default: { document: { run: { font: FONT, size: BODY } } },
    paragraphStyles: [
      { id: 'Heading1', name: 'Heading 1', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { font: FONT, size: 40, bold: true, color: BLUE },
        paragraph: { spacing: { before: 120, after: 120 }, keepNext: true, outlineLevel: 0 } },
      { id: 'Heading2', name: 'Heading 2', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { font: FONT, size: 32, bold: true, color: BLUE },
        paragraph: { spacing: { before: 320, after: 140 }, keepNext: true, outlineLevel: 1 } },
      { id: 'Heading3', name: 'Heading 3', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { font: FONT, size: 29, bold: true },
        paragraph: { spacing: { before: 200, after: 80 }, keepNext: true, outlineLevel: 2 } },
    ],
  },
  numbering: { config: [
    { reference: 'bul', levels: [
      { level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT,
        style: { paragraph: { indent: { left: 640, hanging: 320 } } } },
      { level: 1, format: LevelFormat.BULLET, text: '–', alignment: AlignmentType.LEFT,
        style: { paragraph: { indent: { left: 1080, hanging: 320 } } } } ] },
    { reference: 'num', levels: [
      { level: 0, format: LevelFormat.DECIMAL, text: '%1.', alignment: AlignmentType.LEFT,
        style: { paragraph: { indent: { left: 640, hanging: 360 } } } } ] },
  ] },
  sections: [
    { properties: { page: { margin: { top: 1134, bottom: 1134, left: 1300, right: 1134 }, borders: {
        pageBorderTop: pageBorder, pageBorderBottom: pageBorder, pageBorderLeft: pageBorder, pageBorderRight: pageBorder } } },
      children: cover },
    { properties: { page: { margin: { top: 1134, bottom: 1134, left: 1300, right: 1134 } } },
      footers: { default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER,
        children: [new TextRun({ text: TITLE + '  |  Trang ', italics: true, size: 20 }),
          new TextRun({ children: [PageNumber.CURRENT], italics: true, size: 20 })] })] }) },
      children: expanded.filter(Boolean) },
  ],
});

Packer.toBuffer(doc).then(buf => {
  fs.writeFileSync(path.join(ROOT, 'out', 'GiaoTrinh_AIAgent.docx'), buf);
  console.log('written', expanded.length, 'blocks');
});
