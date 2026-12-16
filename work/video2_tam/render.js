// Video 1 tam render: 8 parca, kareleri paralel isci havuzu cizer
const http=require('http'),fs=require('fs'),path=require('path'),{spawn}=require('child_process');
let pw;try{pw=require('playwright-core')}catch(e){pw=require('playwright')}
const FPS=30,WORKERS=+(process.env.WORKERS||5),FFMPEG=process.env.FFMPEG||'ffmpeg',CHANNEL=process.env.CHANNEL||'msedge',CH=150;
const EXTRA=(process.env.EXTRA||'').split(' ').filter(Boolean);
let CFG={B:[0,102.8,190.5,288.6,356.6,439.2,538.3,634.3,763.14],name:'video',only:[]};try{CFG=Object.assign(CFG,JSON.parse(fs.readFileSync(path.join(__dirname,'config.json'),'utf8')))}catch(e){}
const B=CFG.B,NP=B.length-1;
const ONLY=(process.env.ONLY?process.env.ONLY.split(',').filter(Boolean).map(Number):CFG.only||[]); // ornek ONLY=3,4
const OUT=path.join(__dirname,'out');fs.mkdirSync(OUT,{recursive:true});
const mime={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.png':'image/png'};
const srv=http.createServer((q,r)=>{const f=path.join(__dirname,decodeURIComponent(q.url.split('?')[0]).replace(/^\//,'')||'page.html');fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream'});r.end(d)})});
const jobs=[];const parts=[];
for(let i=0;i<NP;i++){if(ONLY.length&&!ONLY.includes(i+1))continue;const f0=Math.round(B[i]*FPS),f1=i==NP-1?Math.ceil(B[NP]*FPS):Math.round(B[i+1]*FPS);const ch=[];
 for(let a=f0,k=0;a<f1;a+=CH,k++){const b=Math.min(f1,a+CH);const file=path.join(OUT,`c_${i+1}_${String(k).padStart(3,'0')}.mp4`);ch.push(file);jobs.push({a,b,file})}
 parts.push({i:i+1,ch})}
const total=jobs.reduce((s,j)=>s+j.b-j.a,0);let done=0;const t0=Date.now();
(async()=>{await new Promise(r=>srv.listen(0,'127.0.0.1',r));const port=srv.address().port;
 const launch=()=>pw.chromium.launch(Object.assign({headless:true,args:['--ignore-gpu-blocklist','--enable-gpu-rasterization','--enable-unsafe-swiftshader'].concat(EXTRA)},process.env.EXEC?{executablePath:process.env.EXEC}:(CHANNEL=='none'?{}:{channel:CHANNEL})));
 async function worker(){const b=await launch();const p=await b.newPage({viewport:{width:1920,height:1080}});p.on('pageerror',e=>console.log('SAYFA HATASI',e.message));
  await p.goto(`http://127.0.0.1:${port}/page.html`);await p.waitForFunction('window.READY3',null,{timeout:120000});await p.evaluate(t=>{window.TOTAL=t},B[NP]);
  while(jobs.length){const j=jobs.shift();if(fs.existsSync(j.file)){done+=j.b-j.a;continue}const tmp=j.file+'.tmp.mp4';
   const ff=spawn(FFMPEG,['-y','-loglevel','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-crf','18','-preset','veryfast','-pix_fmt','yuv420p','-r','30',tmp],{stdio:['pipe','inherit','inherit']});
   for(let k=j.a;k<j.b;k++){await p.evaluate(t=>render(t),k/FPS);const buf=await p.screenshot({type:'jpeg',quality:92});if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r))}
   ff.stdin.end();const code=await new Promise(r=>ff.on('close',r));if(code!==0)throw new Error('ffmpeg kodlama hatasi');fs.renameSync(tmp,j.file);done+=j.b-j.a;
   console.log(`ilerleme %${(100*done/total).toFixed(0)}  gecen ${((Date.now()-t0)/1000).toFixed(0)} sn`)}
  await b.close()}
 await Promise.all([...Array(WORKERS).keys()].map(worker));
 const joined=[];
 for(const pt of parts){const lst=path.join(OUT,`l${pt.i}.txt`);fs.writeFileSync(lst,pt.ch.map(c=>`file '${c.replace(/\\/g,'/')}'`).join('\n'));const out=path.join(OUT,`parca_${pt.i}.mp4`);
  await new Promise((res,rej)=>spawn(FFMPEG,['-y','-loglevel','error','-f','concat','-safe','0','-i',lst,'-c','copy',out],{stdio:'inherit'}).on('close',c=>c?rej(new Error('birlestirme hatasi')):res()));joined.push(out)}
 if(!ONLY.length){const lst=path.join(OUT,'tam.txt');fs.writeFileSync(lst,joined.map(c=>`file '${c.replace(/\\/g,'/')}'`).join('\n'));
  await new Promise((res,rej)=>spawn(FFMPEG,['-y','-loglevel','error','-f','concat','-safe','0','-i',lst,'-c','copy',path.join(OUT,CFG.name+'_sessiz_tam.mp4')],{stdio:'inherit'}).on('close',c=>c?rej(new Error('tam birlestirme hatasi')):res()))}
 if(!ONLY.length&&fs.existsSync(path.join(__dirname,'audio','ses.m4a'))){await new Promise((res,rej)=>spawn(FFMPEG,['-y','-loglevel','error','-i',path.join(OUT,CFG.name+'_sessiz_tam.mp4'),'-i',path.join(__dirname,'audio','ses.m4a'),'-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','192k','-shortest',path.join(OUT,'parca_SESLI_'+CFG.name+'.mp4')],{stdio:'inherit'}).on('close',c=>c?rej(new Error('ses ekleme hatasi')):res()))}
 console.log('BITTI',((Date.now()-t0)/1000).toFixed(0),'sn');srv.close();process.exit(0)})().catch(e=>{console.log('HATA',e);process.exit(1)});
