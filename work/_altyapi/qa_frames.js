// RENDER ONCESI KARE KONTROLU (bulutta). Her 0,5 sn'de sayfayi cizer, DOM/SVG sinir kutularindan olcer; goruntu almaz (sadece supheli kareler).
// Kullanim: node qa_frames.js <build klasoru> [--adim 0.5] [--bas 0] [--son dur] [--max 12]
// Ciktilar (klasor/qa/): rapor.txt (insan okur), rapor.json, izgara.jpg (yalniz supheli kareler, kirmizi kutulu, dusuk cozunurluk)
// Kontroller: yazi_tasiyor (ekran disina tasan yazi), yazi_kucuk (ekranda 22 px'ten alcak yazi), altyazi_cakisma (altyazi ile olay/maskot),
//  olay_cakisma (iki ekran ogesi ust uste), maskot_kesik (maskotun %8'den fazlasi ekran disinda), bos_alan (sahne disi/siyah gorunuyor), sayfa_hatasi.
// Dekoratif kucuk yazilar icin ogeye data-qa-ignore="1" verilebilir.
const http=require('http'),fs=require('fs'),path=require('path');
let pw;try{pw=require('playwright-core')}catch(e){try{pw=require('playwright')}catch(e2){pw=require(path.join(process.env.HOME||'/root','node_modules','playwright-core'))}}
const D=path.resolve(process.argv[2]||'.');const arg=(k,d)=>{const i=process.argv.indexOf('--'+k);return i>0?+process.argv[i+1]:d};
const ADIM=arg('adim',.5),MAXG=arg('max',12);
const EXEC=process.env.EXEC||['/opt/pw-browsers/chromium-1243/chrome-linux64/chrome'].find(f=>fs.existsSync(f));
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.woff2':'font/woff2','.png':'image/png'};
const srv=http.createServer((q,r)=>{const f=path.join(D,decodeURIComponent(q.url.split('?')[0]).replace(/^\//,'')||'page.html');fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream'});r.end(d)})});
const OLC=()=>{const W=1920,H=1080,R=[];
 const op=el=>{let o=1;for(let e=el;e&&e.nodeType==1;e=e.parentNode){if(e.id=='w')break;const a=e.getAttribute('opacity');if(a!=null)o*=parseFloat(a);if(e.style){if(e.style.opacity!=='')o*=parseFloat(e.style.opacity);if(e.style.display=='none')return 0}}return o};
 const kut=r=>({x:Math.round(r.left),y:Math.round(r.top),w:Math.round(r.width),h:Math.round(r.height)});
 const kes=(a,b)=>Math.max(0,Math.min(a.right,b.right)-Math.max(a.left,b.left))*Math.max(0,Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top));
 const ekranda=r=>r.right>0&&r.left<W&&r.bottom>0&&r.top<H;
 for(const tx of document.querySelectorAll('#w text')){if(tx.closest('[data-qa-ignore]'))continue;const o=op(tx);if(o<.5)continue;const r=tx.getBoundingClientRect();if(r.width<3||!ekranda(r))continue;const m=(tx.textContent||'').trim().slice(0,40);if(!m)continue;
  if((r.left<-3||r.top<-3||r.right>W+3||r.bottom>H+3)&&tx.closest('[data-qa^="olay"]'))R.push({tur:'yazi_tasiyor',metin:m,k:kut(r)});
  else if(r.height<22&&!tx.closest('[data-qa="kisi"]'))R.push({tur:'yazi_kucuk',metin:m,k:kut(r),px:Math.round(r.height)})}
 const olay=[...document.querySelectorAll('#w [data-qa^="olay"]')].map(g=>({g,o:op(g),r:g.getBoundingClientRect(),ad:g.getAttribute('data-qa')})).filter(x=>x.o>.5&&x.r.width>4&&ekranda(x.r)&&x.ad!='olay:baslik');
 const mas=[...document.querySelectorAll('#w [data-qa="maskot"]')].map(g=>({g,o:op(g),r:g.getBoundingClientRect(),ad:'maskot'})).filter(x=>x.o>.9&&x.r.width>4);
 const cap=document.querySelector('#cap > div');
 if(cap&&op(cap)>.5){const c=cap.getBoundingClientRect();if(c.left<0||c.right>W)R.push({tur:'yazi_tasiyor',metin:'(altyazi) '+cap.textContent.slice(0,40),k:kut(c)});
  for(const x of olay.concat(mas)){const a=kes(c,x.r);if(a>Math.min(c.width*c.height,x.r.width*x.r.height)*.04)R.push({tur:'altyazi_cakisma',metin:x.ad,k:kut(x.r),k2:kut(c)})}}
 for(let i=0;i<olay.length;i++)for(let j=i+1;j<olay.length;j++){const a=olay[i],b=olay[j];if(a.g.contains(b.g)||b.g.contains(a.g))continue;if(/carpi|cizgi|vurgu/.test(a.ad+b.ad))continue; /* bilerek ustune cizilenler */const s=kes(a.r,b.r);if(s>.15*Math.min(a.r.width*a.r.height,b.r.width*b.r.height))R.push({tur:'olay_cakisma',metin:a.ad+' + '+b.ad,k:kut(a.r),k2:kut(b.r)})}
 for(const x of mas){const r=x.r,ic=kes(r,{left:0,top:0,right:W,bottom:H});if(ic<.92*r.width*r.height)R.push({tur:'maskot_kesik',metin:'ekran disinda',px:Math.round(100-100*ic/(r.width*r.height)),k:kut(r)})}
 // bos alan: 3x3 nokta, ust katmanlar haric en ustte cizilen sey sahne mi?
 const pts=[];for(const fx of [.01,.5,.99])for(const fy of [.01,.5,.99])pts.push([fx*W,fy*H]);
 const bos=pts.filter(([x,y])=>!document.elementsFromPoint(x,y).some(e=>e instanceof SVGGraphicsElement&&e.tagName!='svg'&&e.closest('#w')));
 if(bos.length)R.push({tur:'bos_alan',metin:bos.map(p=>p.map(Math.round).join(',')).join(' ; '),k:{x:0,y:0,w:W,h:H}});
 return R};
(async()=>{await new Promise(r=>srv.listen(0,'127.0.0.1',r));const port=srv.address().port;
 const b=await pw.chromium.launch(Object.assign({headless:true},EXEC?{executablePath:EXEC}:{}));const p=await b.newPage({viewport:{width:1920,height:1080}});const hatalar=[];
 p.on('pageerror',e=>hatalar.push(e.message));
 const cfg=fs.existsSync(path.join(D,'config.json'))?JSON.parse(fs.readFileSync(path.join(D,'config.json'),'utf8')):{};
 await p.goto(`http://127.0.0.1:${port}/page.html`+(cfg.stil?`?s=${cfg.stil}`:''));await p.waitForFunction('window.READY3',null,{timeout:120000});
 await p.addStyleTag({content:'#ov,#cap,#ov *,#cap *{pointer-events:none!important}'});
 const Z=await p.evaluate(()=>window.ZAMAN?ZAMAN():{dur:(STYLES[window.STYLE].dur||29.4),sahneler:[]});
 const bas=arg('bas',0),son=arg('son',Z.dur);const kayit=[];const t0=Date.now();
 for(let t=bas;t<=son+1e-6;t=Math.round((t+ADIM)*1000)/1000){
  // gecis aninda (sahne basindan sonraki 0,5 sn) bos_alan sayilmaz
  await p.evaluate(t=>render(t),t);const R=await p.evaluate(OLC);
  const gecis=Z.sahneler.some(s=>t>=s.t0&&t<s.t0+.55&&s.t0>0);
  const masAktif=(Z.maskotlar||[]).some(m=>t>=m.t0+.7&&t<=(m.t1==null?1e9:m.t1));
  const R2=R.filter(r=>!(gecis&&r.tur=='bos_alan')&&!(r.tur=='maskot_kesik'&&!masAktif));if(R2.length)kayit.push({t,sorun:R2})}
 // ozet: ardisik ayni sorunlari birlestir
 const ozet={};for(const k of kayit)for(const s of k.sorun){const key=s.tur+'|'+s.metin;(ozet[key]=ozet[key]||{tur:s.tur,metin:s.metin,ilk:k.t,son:k.t,n:0,ornek:s}).son=k.t;ozet[key].n++}
 const liste=Object.values(ozet).sort((a,b)=>a.ilk-b.ilk);
 const Q=path.join(D,'qa');fs.mkdirSync(Q,{recursive:true});
 const txt=[`Kare kontrolu: ${bas}-${son} sn, her ${ADIM} sn, ${Math.round((son-bas)/ADIM)+1} kare, ${((Date.now()-t0)/1000).toFixed(0)} sn surdu.`,
  hatalar.length?'SAYFA HATALARI: '+[...new Set(hatalar)].join(' | '):'Sayfa hatasi yok.',
  liste.length?`${liste.length} supheli durum:`:'Supheli kare yok.',...liste.map(o=>`  ${o.ilk.toFixed(1)}-${o.son.toFixed(1)} sn  ${o.tur}: ${o.metin}${o.ornek.px?` (${o.ornek.px}${o.tur=='maskot_kesik'?'%':'px'})`:''}`)].join('\n');
 fs.writeFileSync(path.join(Q,'rapor.txt'),txt);fs.writeFileSync(path.join(Q,'rapor.json'),JSON.stringify({kareler:kayit,ozet:liste,hatalar},null,1));
 // izgara: her supheli durumun ilk karesi (en fazla MAXG), kirmizi kutulu
 const sec=[...new Set(liste.map(o=>o.ilk))].slice(0,MAXG);const imgs=[];
 for(const t of sec){await p.evaluate(t=>render(t),t);const ks=kayit.find(k=>k.t==t).sorun;
  await p.evaluate(ks=>{const w=document.getElementById('w');ks.forEach(s=>[s.k,s.k2].filter(Boolean).forEach(k=>{const d=document.createElement('div');d.className='qaK';d.style.cssText=`position:absolute;left:${k.x}px;top:${k.y}px;width:${k.w}px;height:${k.h}px;border:6px solid #ff1744;box-sizing:border-box;z-index:99`;w.appendChild(d)}))},ks);
  const buf=await p.screenshot({type:'jpeg',quality:60});await p.evaluate(()=>document.querySelectorAll('.qaK').forEach(e=>e.remove()));
  imgs.push({t,src:'data:image/jpeg;base64,'+buf.toString('base64'),lab:ks.map(s=>s.tur).filter((v,i,a)=>a.indexOf(v)==i).join(', ')})}
 if(imgs.length){const g=await b.newPage({viewport:{width:1920,height:Math.ceil(imgs.length/4)*300}});
  await g.setContent(`<body style="margin:0;background:#222;display:flex;flex-wrap:wrap;font:600 18px sans-serif;color:#fff">${imgs.map(i=>`<div style="width:480px;height:300px;position:relative"><img src="${i.src}" style="width:480px;height:270px;display:block"><div style="padding:3px 6px">${i.t.toFixed(1)} sn · ${i.lab}</div></div>`).join('')}</body>`);
  await g.screenshot({path:path.join(Q,'izgara.jpg'),type:'jpeg',quality:70,fullPage:true})}
 console.log(txt+(imgs.length?`\nizgara: ${path.join(Q,'izgara.jpg')}`:''));await b.close();srv.close()})().catch(e=>{console.log('HATA',e);process.exit(1)});
