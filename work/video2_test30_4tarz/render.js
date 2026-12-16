// 30 sn test: 4 tarz (A kagit kolaj, B izometrik, C sinematik, D karisik), sesli ve efektli
const http=require('http'),fs=require('fs'),path=require('path'),{spawn}=require('child_process');
let pw;try{pw=require('playwright-core')}catch(e){pw=require('playwright')}
const FPS=30,WORKERS=+(process.env.WORKERS||5),FFMPEG=process.env.FFMPEG||'ffmpeg',CHANNEL=process.env.CHANNEL||'msedge',CH=150;
const EXTRA=(process.env.EXTRA||'').split(' ').filter(Boolean);
const CFG=JSON.parse(fs.readFileSync(path.join(__dirname,'config.json'),'utf8'));
const DUR=CFG.B[CFG.B.length-1];
const STY=(process.env.ONLY?process.env.ONLY.split(','):CFG.styles.map(s=>s.id)).filter(Boolean);
const OUT=path.join(__dirname,'out');fs.mkdirSync(OUT,{recursive:true});
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.woff2':'font/woff2','.png':'image/png'};
const srv=http.createServer((q,r)=>{const f=path.join(__dirname,decodeURIComponent(q.url.split('?')[0]).replace(/^\//,'')||'page.html');fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream'});r.end(d)})});
const jobs=[],parts=[];const NF=Math.round(DUR*FPS);
for(const id of STY){const ch=[];for(let a=0,k=0;a<NF;a+=CH,k++){const b=Math.min(NF,a+CH);const file=path.join(OUT,`c_${id}_${String(k).padStart(3,'0')}.mp4`);ch.push(file);jobs.push({id,a,b,file})}parts.push({id,ch})}
const total=jobs.reduce((s,j)=>s+j.b-j.a,0);let done=0;const t0=Date.now();
const run=(args)=>new Promise((res,rej)=>spawn(FFMPEG,args,{stdio:'inherit'}).on('close',c=>c?rej(new Error('ffmpeg hatasi '+args.join(' '))):res()));
(async()=>{await new Promise(r=>srv.listen(0,'127.0.0.1',r));const port=srv.address().port;
 const launch=()=>pw.chromium.launch(Object.assign({headless:true,args:['--ignore-gpu-blocklist','--enable-gpu-rasterization','--enable-unsafe-swiftshader','--font-render-hinting=none'].concat(EXTRA)},process.env.EXEC?{executablePath:process.env.EXEC}:(CHANNEL=='none'?{}:{channel:CHANNEL})));
 async function worker(){const b=await launch();const p=await b.newPage({viewport:{width:1920,height:1080}});p.on('pageerror',e=>console.log('SAYFA HATASI',e.message));
  await p.goto(`http://127.0.0.1:${port}/page.html`);await p.waitForFunction('window.READY3',null,{timeout:120000});
  while(jobs.length){const j=jobs.shift();if(fs.existsSync(j.file)){done+=j.b-j.a;continue}const tmp=j.file+'.tmp.mp4';
   await p.evaluate(s=>{window.STYLE=s},j.id);
   const ff=spawn(FFMPEG,['-y','-loglevel','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-crf','17','-preset','veryfast','-pix_fmt','yuv420p','-r','30',tmp],{stdio:['pipe','inherit','inherit']});
   for(let k=j.a;k<j.b;k++){await p.evaluate(t=>render(t),k/FPS);const buf=await p.screenshot({type:'jpeg',quality:93});if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r))}
   ff.stdin.end();const code=await new Promise(r=>ff.on('close',r));if(code!==0)throw new Error('ffmpeg kodlama hatasi');fs.renameSync(tmp,j.file);done+=j.b-j.a;
   console.log(`ilerleme %${(100*done/total).toFixed(0)}  gecen ${((Date.now()-t0)/1000).toFixed(0)} sn`)}
  await b.close()}
 await Promise.all([...Array(WORKERS).keys()].map(worker));
 for(const pt of parts){const st=CFG.styles.find(s=>s.id==pt.id);const lst=path.join(OUT,`l_${pt.id}.txt`);fs.writeFileSync(lst,pt.ch.map(c=>`file '${c.replace(/\\/g,'/')}'`).join('\n'));
  const sessiz=path.join(OUT,`sessiz_${pt.id}.mp4`);await run(['-y','-loglevel','error','-f','concat','-safe','0','-i',lst,'-c','copy',sessiz]);
  const aud=path.join(__dirname,'audio',`mix_${pt.id}.m4a`);
  await run(['-y','-loglevel','error','-i',sessiz,'-i',aud,'-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',path.join(OUT,`kisa_${st.file}.mp4`)]);
  console.log('hazir: kisa_'+st.file+'.mp4')}
 console.log('BITTI',((Date.now()-t0)/1000).toFixed(0),'sn');srv.close();process.exit(0)})().catch(e=>{console.log('HATA',e);process.exit(1)});
