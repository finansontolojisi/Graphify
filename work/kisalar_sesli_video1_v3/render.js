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

// ---- altyazi zamanlama: sessizlik tespiti ile konusma araliklarina kelime dagitir ----
function speechIntervals(aud,D){
 const o=spawnSync(FFMPEG,['-hide_banner','-i',aud,'-af','silencedetect=noise=-34dB:d=0.22','-f','null','-'],{encoding:'utf8'});
 const err=(o.stderr||'');const ss=[...err.matchAll(/silence_start: ([\d.]+)/g)].map(m=>+m[1]);const se=[...err.matchAll(/silence_end: ([\d.]+)/g)].map(m=>+m[1]);
 const sil=[];for(let i=0;i<ss.length;i++)sil.push([Math.max(0,ss[i]),i<se.length?se[i]:D]);
 const sp=[];let c=0;for(const [a,b] of sil){if(a-c>0.08)sp.push([c,a]);c=Math.max(c,b)}if(D-c>0.08)sp.push([c,D]);
 return sp.length?sp:[[0,D]];
}
function buildChunks(text,sp){
 const words=text.replace(/\s+/g,' ').trim().split(' ');
 const wt=words.map(w=>w.replace(/[.,?!…]/g,'').length+2);const W=wt.reduce((a,b)=>a+b,0);
 const S=sp.reduce((a,[x,y])=>a+(y-x),0);
 const mapT=u=>{let r=u;for(const [x,y] of sp){const L=y-x;if(r<=L)return x+r;r-=L}return sp[sp.length-1][1]};
 let cum=0;const tm=words.map((w,i)=>{const a=mapT(cum/W*S);cum+=wt[i];const b=mapT(cum/W*S);return {t:w,a,b}});
 const chunks=[];let cur=[];let chars=0;
 tm.forEach((w,i)=>{cur.push(w);chars+=w.t.length+1;const end=/[.?!]$/.test(w.t),soft=/,$/.test(w.t);
  if(end||(soft&&chars>14)||chars>30||i==tm.length-1){chunks.push(cur);cur=[];chars=0}});
 for(let i=chunks.length-1;i>0;i--){if(chunks[i].length<=1){chunks[i-1]=chunks[i-1].concat(chunks[i]);chunks.splice(i,1)}}
 return chunks.map((c,i)=>{const nxt=chunks[i+1];const a=c[0].a,last=c[c.length-1].b;let b=nxt?Math.min(nxt[0].a,last+0.45):last+0.3;if(b<=a+0.25)b=a+0.25;
  // yuzde ikiye bol (2 satir)
  let lines=[c];if(c.length>3){let half=Math.ceil(c.length/2);const unit=/^(bin|TL|lira|liradan|liranın|milyon)/i;while(half>1&&(/\d/.test(c[half-1].t)||(unit.test(c[half].t)&&/\d|^bin/i.test(c[half-1].t))))half--;lines=[c.slice(0,half),c.slice(half)]}
  let prevNum=false;const L=lines.map(ln=>ln.map(w=>{const num=/\d/.test(w.t);const hl=num||(prevNum&&/^(bin|TL|lira|liradan|liranın|milyon)/i.test(w.t));prevNum=num||(prevNum&&hl);return {t:w.t,hl}}));
  return {a:+a.toFixed(2),b:+b.toFixed(2),lines:L}});
}
const t0=Date.now();
(async()=>{await new Promise(r=>srv.listen(0,'127.0.0.1',r));const port=srv.address().port;
 const b=await pw.chromium.launch(Object.assign({headless:true},process.env.EXEC?{executablePath:process.env.EXEC}:(CHANNEL=='none'?{}:{channel:CHANNEL})));
 const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('SAYFA HATASI',e.message));
 await p.goto(`http://127.0.0.1:${port}/overlay.html`);await p.evaluate(()=>document.fonts.ready);
 const ONLY=(process.env.ONLY||'').split(',').filter(Boolean).map(Number);
 let n=0;
 for(const s of CFG.shorts){if(ONLY.length&&!ONLY.includes(s.n))continue;
  const id=String(s.n).padStart(2,'0');const png=path.join(OUT,`ust_${id}.png`);
  await p.evaluate(h=>{window.READY=false;setup(h)},'');await p.waitForFunction('window.READY');await p.waitForTimeout(150);
  fs.writeFileSync(png,await p.screenshot({type:'png',omitBackground:true}));
  const aud=path.join(__dirname,'audio',`kisa_${id}.m4a`);const d=(s.to-s.ss).toFixed(2),file=path.join(OUT,`kisa_${id}_${s.slug}.mp4`),tmp=file+'.tmp.mp4';
  const D=parseFloat(d);let subs=[];
  if(s.sub&&fs.existsSync(aud)){const sp=speechIntervals(aud,D);const ch=buildChunks(s.sub,sp);
   for(let k=0;k<ch.length;k++){await p.evaluate(l=>{window.READY=false;sub(l)},ch[k].lines);await p.waitForFunction('window.READY');const f=path.join(OUT,`alt_${id}_${String(k).padStart(2,'0')}.png`);fs.writeFileSync(f,await p.screenshot({type:'png',omitBackground:true}));subs.push({f,a:ch[k].a,b:ch[k].b})}
   fs.writeFileSync(path.join(OUT,`alt_${id}.json`),JSON.stringify(ch,null,1));
   await p.evaluate(h=>{window.READY=false;setup(h)},'');await p.waitForFunction('window.READY')}
  let fgc="[0:v]split=2[a][b];[a]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,boxblur=38:4,eq=brightness=-0.18:saturation=1.15[bg];[b]scale=1080:-2[fg];[bg][fg]overlay=0:(H-h)/2+20[m];[m][1:v]overlay=0:0:format=auto[v0]";
  const hasA=fs.existsSync(aud);const aIdx=2;const sIdx0=hasA?3:2;let last='v0';
  subs.forEach((u,k)=>{fgc+=`;[${last}][${sIdx0+k}:v]overlay=0:0:format=auto:enable='between(t,${u.a},${u.b})'[v${k+1}]`;last='v'+(k+1)});
  const args=['-y','-loglevel','error','-ss',String(s.ss),'-t',d,'-i',SRC,'-loop','1','-framerate','30','-i',png];
  if(hasA)args.push('-i',aud);subs.forEach(u=>args.push('-loop','1','-framerate','30','-i',u.f));
  args.push('-filter_complex',fgc,'-map','['+last+']');
  if(hasA)args.push('-map','2:a','-c:a','aac','-b:a','160k');else args.push('-an');
  args.push('-t',d,'-r','30','-c:v','libx264','-crf','19','-preset','veryfast','-pix_fmt','yuv420p','-movflags','+faststart',tmp);
  const r=process.env.DRY?{status:0}:spawnSync(FFMPEG,args,{stdio:'inherit'});
  if(r.status!==0)throw new Error('ffmpeg hatasi: kisa '+id);
  if(!process.env.DRY)fs.renameSync(tmp,file);n++;console.log(`ilerleme %${Math.round(100*n/(ONLY.length||CFG.shorts.length))}  kisa ${id} tamam (${d} sn)`)}
 await b.close();console.log('BITTI',((Date.now()-t0)/1000).toFixed(0),'sn');srv.close();process.exit(0)})().catch(e=>{console.log('HATA',e);process.exit(1)});
