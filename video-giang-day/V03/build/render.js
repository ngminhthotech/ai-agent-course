const { chromium } = require('playwright');
const { spawn } = require('child_process');
(async()=>{
 const [,,from,to,out]=process.argv;
 const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});
 await p.goto('file://'+__dirname+'/page_built.html');await p.waitForTimeout(1500);
 const total=await p.evaluate(()=>window.TOTAL);
 const FPS=30;const s=+from||0;const e=to?Math.min(+to,total):total;
 const ff=spawn('ffmpeg',['-y','-f','image2pipe','-framerate',''+FPS,'-c:v','mjpeg','-i','-','-c:v','libx264','-pix_fmt','yuv420p','-crf','18','-preset','veryfast',out]);
 ff.stderr.on('data',()=>{});
 for(let f=Math.round(s*FPS);f<Math.round(e*FPS);f++){
  await p.evaluate(async t=>{await window.render(t)},f/FPS);
  const buf=await p.screenshot({type:'jpeg',quality:90});
  if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));
 }
 ff.stdin.end();await new Promise(r=>ff.on('close',r));
 console.log('total',total);
 await b.close();
})();
