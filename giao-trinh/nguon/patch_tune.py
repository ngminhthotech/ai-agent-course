import sys,re
p=sys.argv[1]; s=open(p).read()
s=s.replace("let numInstance = 0;","""let numInstance = 0;
const TUNE = fs.existsSync(path.join(ROOT, 'out', 'tune.json')) ? JSON.parse(fs.readFileSync(path.join(ROOT, 'out', 'tune.json'), 'utf8')) : {};
const DEF_LINE = process.env.LINE ? +process.env.LINE : 340;
let blockIdx = 0, curLine = TUNE[0] || DEF_LINE; const blockKeys = [];
function newBlock(key) { blockIdx++; curLine = TUNE[blockIdx] || DEF_LINE; blockKeys.push(key); }""",1)
s=s.replace("spacing: { after: 100, line: 340, lineRule: 'atLeast' }","spacing: { after: 100, line: curLine, lineRule: 'atLeast' }")
s=s.replace("line: 330, lineRule: 'atLeast'","line: curLine - 10, lineRule: 'atLeast'")
# FRONT
s=s.replace("""      tocEntries.push({ level: 1, text: t });
      out.push(new Paragraph({ heading: HeadingLevel.HEADING_1, alignment: AlignmentType.CENTER,
        pageBreakBefore: !first,""","""      tocEntries.push({ level: 1, text: t });
      if (first) blockKeys.push(t); else newBlock(t);
      out.push(new Paragraph({ heading: HeadingLevel.HEADING_1, alignment: AlignmentType.CENTER,
        pageBreakBefore: !first,""")
s=s.replace("""      tocEntries.push({ level: 1, text: t, key: pm ? pm[2] : t });""","""      tocEntries.push({ level: 1, text: t, key: pm ? pm[2] : t });
      newBlock(pm ? pm[2] : t);""")
# chapter
m=re.search(r"      const isChap = t.startsWith\('CHƯƠNG'\);\n",s)
s=s.replace(m.group(0), m.group(0)+"      const brkHere = (typeof forceBrk !== 'undefined' && forceBrk) || (isChap && !afterContent && !afterPart);\n      if (brkHere) newBlock(hm ? hm[2] : t);\n",1)
s=s.replace("fs.writeFileSync(path.join(ROOT, 'out', 'toc-entries.json')","fs.writeFileSync(path.join(ROOT, 'out', 'blocks.json'), JSON.stringify(blockKeys.map(plain)));\nfs.writeFileSync(path.join(ROOT, 'out', 'toc-entries.json')",1)
open(p,'w').write(s)
