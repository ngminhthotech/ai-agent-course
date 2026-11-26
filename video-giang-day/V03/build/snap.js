const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});
await p.goto('file://'+__dirname+'/page_built.html');await p.waitForTimeout(1500);
const sc=await p.evaluate(()=>window.SCENES);console.log(JSON.stringify(sc.map(s=>[s.id,+s.start.toFixed(1)])));
const ts=process.argv.slice(2).map(Number);
for(const t of ts){await p.evaluate(async t=>{await window.render(t)},t);await p.screenshot({path:`/tmp/claude-0/snap_${t}.jpg`,type:'jpeg',quality:70})}
await b.close()})();
