// Dikey Shorts: ana videodan keser, 9:16 yapar (bulanik zemin), ust yazi ve alt marka rozeti ekler. Sesli (audio/kisa_NN.m4a varsa ses eklenir).
const http=require('http'),fs=require('fs'),path=require('path'),{spawnSync}=require('child_process');
let pw;try{pw=require('playwright-core')}catch(e){pw=require('playwright')}
const CHANNEL=process.env.CHANNEL||'msedge',FFMPEG=process.env.FFMPEG||'ffmpeg';
const CFG=JSON.parse(fs.readFileSync(path.join(__dirname,'config.json'),'utf8'));
const SRC=path.resolve(__dirname,process.env.SRC||CFG.src);
if(!fs.existsSync(SRC)){console.log('HATA: kaynak video bulunamadi: '+SRC);process.exit(1)}
const OUT=path.join(__dirname,'out');fs.mkdirSync(OUT,{recursive:true});
const mime={'.html':'text/html','.js':'text/javascript','.otf':'font/otf'};
const srv=http.createServer((q,r)=>{const f=path.join(__dirname,decodeURIComponent(q.url.split('?')[0]).replace(/^\//,''));fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream'});r.end(d)})});
const t0=Date.now();
(async()=>{await new Promise(r=>srv.listen(0,'127.0.0.1',r));const port=srv.address().port;
 const b=await pw.chromium.launch(Object.assign({headless:true},process.env.EXEC?{executablePath:process.env.EXEC}:(CHANNEL=='none'?{}:{channel:CHANNEL})));
 const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('SAYFA HATASI',e.message));
 await p.goto(`http://127.0.0.1:${port}/overlay.html`);await p.evaluate(()=>document.fonts.ready);
 const ONLY=(process.env.ONLY||'').split(',').filter(Boolean).map(Number);
 let n=0;
 for(const s of CFG.shorts){if(ONLY.length&&!ONLY.includes(s.n))continue;
  const id=String(s.n).padStart(2,'0');const png=path.join(OUT,`ust_${id}.png`);
  await p.evaluate(h=>{window.READY=false;setup(h)},s.hook);await p.waitForFunction('window.READY');await p.waitForTimeout(150);
  fs.writeFileSync(png,await p.screenshot({type:'png',omitBackground:true}));
  const aud=path.join(__dirname,'audio',`kisa_${id}.m4a`);const d=(s.to-s.ss).toFixed(2),file=path.join(OUT,`kisa_${id}_${s.slug}.mp4`),tmp=file+'.tmp.mp4';
  const fg="[0:v]split=2[a][b];[a]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,boxblur=38:4,eq=brightness=-0.18:saturation=1.15[bg];[b]scale=1080:-2[fg];[bg][fg]overlay=0:(H-h)/2+20[m];[m][1:v]overlay=0:0:format=auto[v]";
  const r=spawnSync(FFMPEG,['-y','-loglevel','error','-ss',String(s.ss),'-t',d,'-i',SRC,'-loop','1','-framerate','30','-i',png].concat(fs.existsSync(aud)?['-i',aud]:[]).concat(['-filter_complex',fg,'-map','[v]'],fs.existsSync(aud)?['-map','2:a','-c:a','aac','-b:a','160k']:['-an'],['-t',d,'-r','30','-c:v','libx264','-crf','19','-preset','veryfast','-pix_fmt','yuv420p','-movflags','+faststart',tmp]),{stdio:'inherit'});
  if(r.status!==0)throw new Error('ffmpeg hatasi: kisa '+id);
  fs.renameSync(tmp,file);n++;console.log(`ilerleme %${Math.round(100*n/(ONLY.length||CFG.shorts.length))}  kisa ${id} tamam (${d} sn)`)}
 await b.close();console.log('BITTI',((Date.now()-t0)/1000).toFixed(0),'sn');srv.close();process.exit(0)})().catch(e=>{console.log('HATA',e);process.exit(1)});
