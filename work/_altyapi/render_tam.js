// Tam video render (kullanicinin PC'sinde, render.bat cagirir). config.json: {name, stil, B:[parca sinirlari], only:[], test:false, outro:true}
// Akis: 8'e kadar parca -> 150 karelik chunk'lar, WORKERS isci -> parca_N.mp4 (sessiz) -> <ad>_sessiz_tam.mp4
//       -> audio/mix.m4a (anlatim+efekt) eklenir -> outro (tam videoda) eklenir -> <ad>_tam.mp4 ; ciktilar ..\..\<ad>_cikti\ icine de kopyalanir.
const http=require('http'),fs=require('fs'),path=require('path'),{spawn}=require('child_process');
let pw;try{pw=require('playwright-core')}catch(e){pw=require('playwright')}
const FPS=30,WORKERS=+(process.env.WORKERS||5),FFMPEG=process.env.FFMPEG||'ffmpeg',CHANNEL=process.env.CHANNEL||'msedge',CH=150;
const EXTRA=(process.env.EXTRA||'').split(' ').filter(Boolean);
const CFG=Object.assign({stil:'V',only:[],test:false,outro:true},JSON.parse(fs.readFileSync(path.join(__dirname,'config.json'),'utf8')));
const B=CFG.B,NP=B.length-1,DUR=B[NP];
const ONLY=(process.env.ONLY?process.env.ONLY.split(',').filter(Boolean).map(Number):CFG.only||[]);
const OUT=path.join(__dirname,'out');fs.mkdirSync(OUT,{recursive:true});
const CIKTI=path.join(__dirname,'..','..',CFG.name+'_cikti');
const OUTRO=process.env.OUTRO||path.join(__dirname,'..','..','outro','outro_baloncuk_sessiz_tam.mp4');
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.woff2':'font/woff2','.png':'image/png','.webp':'image/webp','.json':'application/json'};
const srv=http.createServer((q,r)=>{const f=path.join(__dirname,decodeURIComponent(q.url.split('?')[0]).replace(/^\//,'')||'page.html');fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream'});r.end(d)})});
const jobs=[],parts=[];
for(let i=0;i<NP;i++){if(ONLY.length&&!ONLY.includes(i+1))continue;const f0=Math.round(B[i]*FPS),f1=i==NP-1?Math.ceil(B[NP]*FPS):Math.round(B[i+1]*FPS);const ch=[];
 for(let a=f0,k=0;a<f1;a+=CH,k++){const b=Math.min(f1,a+CH);const file=path.join(OUT,`c_${i+1}_${String(k).padStart(3,'0')}.mp4`);ch.push(file);jobs.push({a,b,file})}parts.push({i:i+1,ch})}
const total=jobs.reduce((s,j)=>s+j.b-j.a,0);let done=0;const t0=Date.now();
const run=(args,ad)=>new Promise((res,rej)=>spawn(FFMPEG,['-y','-loglevel','error',...args],{stdio:'inherit'}).on('close',c=>c?rej(new Error((ad||'ffmpeg')+' hatasi')):res()));
const lst=(name,files)=>{const f=path.join(OUT,name);fs.writeFileSync(f,files.map(c=>`file '${c.replace(/\\/g,'/')}'`).join('\n'));return f};
const kopyala=f=>{try{fs.mkdirSync(CIKTI,{recursive:true});fs.copyFileSync(f,path.join(CIKTI,path.basename(f)))}catch(e){console.log('kopyalanamadi',f,e.message)}};
(async()=>{await new Promise(r=>srv.listen(0,'127.0.0.1',r));const port=srv.address().port;
 const launch=()=>pw.chromium.launch(Object.assign({headless:true,args:['--ignore-gpu-blocklist','--enable-gpu-rasterization','--enable-unsafe-swiftshader','--font-render-hinting=none'].concat(EXTRA)},process.env.EXEC?{executablePath:process.env.EXEC}:(CHANNEL=='none'?{}:{channel:CHANNEL})));
 async function worker(){const b=await launch();const p=await b.newPage({viewport:{width:1920,height:1080}});p.on('pageerror',e=>console.log('SAYFA HATASI',e.message));
  await p.goto(`http://127.0.0.1:${port}/page.html?s=${CFG.stil}`);await p.waitForFunction('window.READY3',null,{timeout:120000});
  while(jobs.length){const j=jobs.shift();if(fs.existsSync(j.file)){done+=j.b-j.a;continue}const tmp=j.file+'.tmp.mp4';
   const ff=spawn(FFMPEG,['-y','-loglevel','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-crf','17','-preset','veryfast','-pix_fmt','yuv420p','-r','30',tmp],{stdio:['pipe','inherit','inherit']});
   for(let k=j.a;k<j.b;k++){await p.evaluate(t=>render(t),k/FPS);const buf=await p.screenshot({type:'jpeg',quality:93});if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r))}
   ff.stdin.end();const code=await new Promise(r=>ff.on('close',r));if(code!==0)throw new Error('ffmpeg kodlama hatasi');fs.renameSync(tmp,j.file);done+=j.b-j.a;
   console.log(`ilerleme %${(100*done/total).toFixed(0)}  gecen ${((Date.now()-t0)/1000).toFixed(0)} sn`)}
  await b.close()}
 await Promise.all([...Array(Math.min(WORKERS,Math.max(1,jobs.length))).keys()].map(worker));
 for(const pt of parts){const out=path.join(OUT,`parca_${pt.i}.mp4`);await run(['-f','concat','-safe','0','-i',lst(`l${pt.i}.txt`,pt.ch),'-c','copy',out],'parca birlestirme');kopyala(out)}
 // tam dosya: her zaman tum parcalardan (ONLY ile yenilenen parca da girer)
 const hepsi=[...Array(NP).keys()].map(i=>path.join(OUT,`parca_${i+1}.mp4`));
 if(hepsi.every(f=>fs.existsSync(f))){
  const sessiz=path.join(OUT,CFG.name+'_sessiz_tam.mp4');await run(['-f','concat','-safe','0','-i',lst('tam.txt',hepsi),'-c','copy',sessiz],'tam birlestirme');
  const aud=path.join(__dirname,'audio','mix.m4a');let son=sessiz;
  if(fs.existsSync(aud)){const sesli=path.join(OUT,'_sesli.mp4');
   await run(['-i',sessiz,'-i',aud,'-map','0:v','-map','1:a','-c:v','copy','-af','apad','-c:a','aac','-b:a','192k','-ar','44100','-ac','2','-t',String(DUR),'-movflags','+faststart',sesli],'ses ekleme');son=sesli}
  else console.log('UYARI: audio/mix.m4a yok, sessiz teslim');
  const tam=path.join(OUT,CFG.name+'_tam.mp4');
  if(!CFG.test&&CFG.outro!==false){
   if(fs.existsSync(OUTRO)){const oh=path.join(OUT,'_outro.mp4');
    await run(['-i',OUTRO,'-f','lavfi','-i','anullsrc=r=44100:cl=stereo','-map','0:v','-map','1:a','-vf','scale=1920:1080,fps=30,format=yuv420p,setsar=1,fade=t=in:st=0:d=0.5','-c:v','libx264','-crf','17','-preset','veryfast','-c:a','aac','-b:a','192k','-shortest',oh],'outro kodlama');
    await run(['-f','concat','-safe','0','-i',lst('outro.txt',[son,oh]),'-c','copy','-movflags','+faststart',tam],'outro ekleme');console.log('outro eklendi')}
   else{console.log('UYARI: outro bulunamadi: '+OUTRO);fs.copyFileSync(son,tam)}}
  else fs.copyFileSync(son,tam);
  kopyala(sessiz);kopyala(tam);console.log('hazir: '+path.join(CIKTI,path.basename(tam)))}
 else console.log('Tum parcalar yok; tam dosya atlandi (ONLY ile tek parca yenilendiyse once digerleri render edilmeli).');
 console.log('BITTI',((Date.now()-t0)/1000).toFixed(0),'sn');srv.close();process.exit(0)})().catch(e=>{console.log('HATA',e);process.exit(1)});
