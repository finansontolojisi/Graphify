// SAHNE VERISI MOTORU: sahneler veriyle tanimlanir, motor cizer. lib.js'in render(t) dongusune STYLES[id] olarak baglanir.
// Kullanim (sahne dosyasinda):  VIDEO({id:'V3', palet:'nar', dur:612.4, cues:CUES, kisiler:{...}, sahneler:[...]})
// Sahne alanlari:
//  t:[bas,son]            mutlak saniye (son sahnede son=dur)
//  mekan:[[esya,{..}],..] arka plan + esyalar (kameranin icinde, kisilerin ARKASINDA), sirayla cizilir
//  kisiler:[{k:'ad'|o:{kemal secenekleri}, x,y,s, ayakta:1, yuru:[t0,t1,x0,x1], o:{expr:[[0,'calm'],[3,'smile']], arm:..}}]
//  on:[[esya,{..}],..]    kisilerin ONUNDE cizilen esyalar (sehpa, masa ustu)
//  olay:[[t,tur,hedef,metin,{t1,ekran,..}],..]  tur: pop|etiket|vurgu|kart|sayac|bildirim|carpi|cizgi|soru|yazi|ok|baslik|fikir
//  kamera:[[t,cx,cy,zoom],..]   kenar sinirli pan/zoom (sahne disi gosterilmez)
//  maskot:[{who:'bull'|'bear',ex,hL,hR,fx,t0,t1,x,y,s,from}]  (30 sn'de en fazla 1-2)
//  soguk: 0..1 ya da t=>..   mavi ton;  ton:false sicak tonu kapatir
//  ozel:(t,ctx)=>svg (dunya, en ustte)   ekran:(t,ctx)=>svg (kamera disi)
//  bol:{parcalar:[{x0,w,t0,sahne:{mekan,kisiler,on,olay}, tr:'translate scale', baslik:'..'}]} bolunmus ekran
//  ses:[[t,'ses',dB],..]  ek efekt (sfx_from_scene.py okur); olay ops {ses:null} o olayin sesini kapatir, {ses:'crack'} degistirir
(function(){
const M=window.MASCOT,P=window.E_PARTS;const cut='filter="url(#aCut)"';
const sv=(inner)=>`<svg width="1920" height="1080" viewBox="0 0 1920 1080">${inner}</svg>`;
window.__QA=window.__QA||{};
// ---------- yardimcilar ----------
const isZL=a=>Array.isArray(a)&&a.length&&Array.isArray(a[0])&&typeof a[0][0]=='number';
function adim(list,t){let v=list[0][1];for(const [tt,x] of list)if(t>=tt)v=x;return v}
function deger(x,t){return typeof x=='function'?x(t):isZL(x)?adim(x,t):x}
function cam(t,keys){if(!keys||!keys.length)keys=[[0,960,540,1]];let a=keys[0],b=keys[keys.length-1];for(let i=0;i<keys.length-1;i++){if(t>=keys[i][0]&&t<=keys[i+1][0]){a=keys[i];b=keys[i+1];break}}if(t<keys[0][0])b=a=keys[0];if(t>keys[keys.length-1][0])a=b=keys[keys.length-1];
 const k=a===b?0:eio((t-a[0])/(b[0]-a[0]));const z=Math.max(1,mix(a[3],b[3],k));const cx=Math.min(1920-960/z,Math.max(960/z,mix(a[1],b[1],k))),cy=Math.min(1080-540/z,Math.max(540/z,mix(a[2],b[2],k)));
 return {z,cx,cy,tr:`translate(960 540) scale(${z}) translate(${-cx} ${-cy})`}}
const vis=(t,t0,t1,d=.35)=>{const k=pop(t,t0,.6),o=t1==null?1:1-eio(lin(t,t1,t1+d));return [k,o]};
const fmtN=(n,o)=>(o.onek!=null?o.onek:'₺')+fmt(n)+(o.sonek||'');
const vurguYaz=(s,c)=>s.replace(/\*([^*]+)\*/g,`<tspan fill="${c}">$1</tspan>`);
// ---------- olay cizicileri (h: hedef, m: metin, o: secenek, p: palet) ----------
const OL={};
OL.etiket=(t,t0,h,m,o,p)=>{const [k,out]=vis(t,t0,o.t1);if(k<=0||out<=0)return'';const fs=o.fs||40,w=m.length*fs*.5+60;
 return `<g transform="translate(${h[0]} ${h[1]-(1-k)*30}) rotate(${o.r==null?-3:o.r}) scale(${.8+.2*k})" opacity="${cl(k*2)*out}"><g ${cut}><rect x="${-w/2}" y="${-Math.max(36,fs*.8)}" width="${w}" height="${Math.max(68,fs*1.6)}" rx="8" fill="${o.bg||p.paper}"/></g>${o.bant===false?'':`<rect x="-34" y="-48" width="68" height="22" fill="${o.bant||p.must}" opacity=".8" transform="rotate(-4)"/>`}<text y="${fs*.35}" text-anchor="middle" font-family="${o.font||'Caveat'}" font-weight="${o.fw||700}" font-size="${fs}" fill="${o.c||p.navy}">${m}</text></g>`};
OL.vurgu=(t,t0,h,m,o,p)=>{const [k,out]=vis(t,t0,o.t1);if(k<=0||out<=0)return'';const [x,y,r]=h;const lx=o.lx==null?x:o.lx,ly=o.ly==null?y-r-50:o.ly;const w=(m||'').length*21+60;
 return `<g opacity="${cl(k*2)*out}"><circle cx="${x}" cy="${y}" r="${r*(1.25-.25*k)+4*sn(t,4)}" fill="none" stroke="${o.renk||'#FFF3C4'}" stroke-width="7" stroke-dasharray="14 10" transform="rotate(${t*20} ${x} ${y})"/>
 ${m?`<g transform="translate(${lx} ${ly-(1-k)*20}) rotate(-3)"><g ${cut}><rect x="${-w/2}" y="-34" width="${w}" height="64" rx="8" fill="${p.paper}"/></g><rect x="-34" y="-46" width="68" height="22" fill="${p.must}" opacity=".8" transform="rotate(-4)"/><text y="12" text-anchor="middle" font-family="Caveat" font-weight="700" font-size="42" fill="${p.navy}">${m}</text></g>`:''}</g>`};
function kartGovde(t,t0,h,ust,deg,o,p){const [k,out]=vis(t,t0,o.t1,.4);if(k<=0||out<=0)return'';const w=o.w||600,hh=o.h||220,fs=o.fs||88;
 return `<g transform="translate(${h[0]} ${h[1]-(1-k)*40}) scale(${(.9+.1*k)*(1-.2*(1-out))})" opacity="${cl(k*2)*out}"><g ${cut}><rect x="${-w/2}" y="${-hh/2}" width="${w}" height="${hh}" rx="30" fill="${p.paper}"/></g>
  <text x="${-w/2+40}" y="${-hh/2+54}" font-family="JetBrains Mono" font-size="20" letter-spacing="4" fill="#8a7a66">${ust}</text>
  <text x="${-w/2+40}" y="${hh/2-30}" font-family="Fraunces" font-weight="900" font-size="${fs}" fill="${o.renk||p.green}">${deg}</text></g>`}
OL.kart=(t,t0,h,m,o,p)=>{const [ust,deg]=Array.isArray(m)?m:['',m];return kartGovde(t,t0,h,ust,deg,o,p)};
OL.sayac=(t,t0,h,m,o,p)=>{const [ust,hedef]=m;const a=o.bas||0,sure=o.sure||1.25,d=o.gecik==null?.1:o.gecik;const n=mix(a,hedef,eio(lin(t,t0+d,t0+d+sure)));return kartGovde(t,t0,h,ust,fmtN(n,o),o,p)};
OL.bildirim=(t,t0,h,m,o,p)=>{const [k,out]=vis(t,t0,o.t1,.4);if(k<=0||out<=0)return'';const [b,a,c]=m;const w=o.w||560,ic=o.ikon||'₺',ir=o.ikonRenk||p.green;
 return `<g transform="translate(${h[0]} ${h[1]-(1-k)*50}) scale(${.88+.12*k})" opacity="${cl(k*2)*out}"><g ${cut}><rect x="${-w/2}" y="-80" width="${w}" height="${c?200:150}" rx="30" fill="${p.paper}"/></g>
  <rect x="${-w/2+30}" y="-52" width="56" height="56" rx="14" fill="${ir}"/><text x="${-w/2+58}" y="-12" text-anchor="middle" font-family="Fraunces" font-weight="900" font-size="34" fill="#fff">${ic}</text>
  <text x="${-w/2+104}" y="-30" font-family="Space Grotesk" font-weight="700" font-size="28" fill="${p.navy}">${b}</text>${a?`<text x="${-w/2+104}" y="4" font-family="Space Grotesk" font-size="22" fill="#6a6a7a">${a}</text>`:''}
  ${c?`<rect x="${-w/2+30}" y="40" width="${w-60}" height="40" rx="10" fill="${o.altRenk||'#FBE3DD'}"/><text x="0" y="68" text-anchor="middle" font-family="Space Grotesk" font-weight="700" font-size="22" fill="${o.altYazi||p.red}">${c}</text>`:''}</g>`};
// cubuk: karsilastirma cubuklari; m=[[etiket,deger],..]; o.max, o.renkler, o.baslik, o.alt
OL.cubuk=(t,t0,h,m,o,p)=>{const [k,out]=vis(t,t0,o.t1,.4);if(k<=0||out<=0)return'';const w=o.w||560,mx=o.max||Math.max(...m.map(r=>r[1])),bw=w-150,hh=(o.baslik?110:50)+m.length*40;
 let s=`<g transform="translate(${h[0]} ${h[1]-(1-k)*60}) scale(${.9+.1*k})" opacity="${cl(k*2)*out}"><g ${cut}><rect x="${-w/2}" y="-90" width="${w}" height="${hh+40}" rx="34" fill="${p.paper}"/></g>`;
 if(o.baslik)s+=`<rect x="${-w/2+30}" y="-62" width="56" height="56" rx="14" fill="${o.ikonRenk||p.green}"/><text x="${-w/2+58}" y="-22" text-anchor="middle" font-family="Fraunces" font-weight="900" font-size="34" fill="#fff">${o.ikon||'₺'}</text><text x="${-w/2+104}" y="-40" font-family="Space Grotesk" font-weight="700" font-size="28" fill="${p.navy}">${o.baslik}</text>${o.alt?`<text x="${-w/2+104}" y="-8" font-family="Space Grotesk" font-size="22" fill="#6a6a7a">${o.alt}</text>`:''}`;
 const y0=o.baslik?46:-50;m.forEach(([lab,val],i)=>{const d=o.gecikmeler?o.gecikmeler[i]:i*.45;const f=eo(lin(t,t0+.2+d,t0+1.2+d));const c=(o.renkler||['#C9D3E0',p.green])[i%2];
  s+=`<text x="${-w/2+30}" y="${y0+i*40+16}" font-family="Space Grotesk" font-weight="${i==m.length-1?700:400}" font-size="20" fill="${i==m.length-1?p.navy:'#6a6a7a'}">${lab}</text><rect x="${-w/2+130}" y="${y0+i*40}" width="${Math.max(0,bw*val/mx*f)}" height="20" rx="10" fill="${c}"/>`});
 return s+'</g>'};
OL.carpi=(t,t0,h,m,o,p)=>{const k=eio(lin(t,t0,t0+.4));const out=o.t1==null?1:1-eio(lin(t,o.t1,o.t1+.35));if(k<=0||out<=0)return'';const [x,y,w,hh]=h;const L=Math.hypot(w,hh);
 return `<g opacity="${out}"><path d="M${x} ${y} L${x+w} ${y+hh}" stroke="${o.renk||p.red}" stroke-width="${o.kalin||10}" stroke-linecap="round" stroke-dasharray="${L}" stroke-dashoffset="${L*(1-cl(k*2))}"/><path d="M${x+w} ${y} L${x} ${y+hh}" stroke="${o.renk||p.red}" stroke-width="${o.kalin||10}" stroke-linecap="round" stroke-dasharray="${L}" stroke-dashoffset="${L*(1-cl(k*2-1))}"/></g>`};
OL.cizgi=(t,t0,h,m,o,p)=>{const k=eio(lin(t,t0,t0+.4));const out=o.t1==null?1:1-eio(lin(t,o.t1,o.t1+.35));if(k<=0||out<=0)return'';const [x1,y1,x2,y2]=h;const L=Math.hypot(x2-x1,y2-y1);
 return `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${o.renk||p.red}" stroke-width="${o.kalin||8}" stroke-linecap="round" stroke-dasharray="${L}" stroke-dashoffset="${L*(1-k)}" opacity="${out}"/>`};
OL.soru=(t,t0,h,m,o,p)=>{const [k,out]=vis(t,t0,o.t1);if(k<=0||out<=0)return'';const r=o.r||90;return `<g transform="translate(${h[0]} ${h[1]+6*sn(t,2)}) rotate(${6*sn(t,2)}) scale(${k})" opacity="${out}"><circle r="${r}" fill="${p.paper}" ${cut}/><text y="${r*.49}" text-anchor="middle" font-family="Fraunces" font-weight="900" font-size="${r*1.55}" fill="${p.must}" stroke="${p.navy}" stroke-width="4">${m||'?'}</text></g>`};
OL.fikir=(t,t0,h,m,o,p)=>{const [k,out]=vis(t,t0,o.t1);if(k<=0||out<=0)return'';return `<g transform="translate(${h[0]} ${h[1]+6*sn(t,2)}) scale(${k*(o.s||1)})" opacity="${out}"><circle r="${70+8*sn(t,5)}" fill="#FFE29A" opacity=".45" filter="url(#soft)"/><path d="M-26 -10 q0 -44 26 -44 q26 0 26 44 q0 16 -12 28 v14 h-28 v-14 q-12 -12 -12 -28Z" fill="#F6D77A" stroke="${p.navy}" stroke-width="4"/><rect x="-12" y="32" width="24" height="10" fill="#9AA3B2"/></g>`};
OL.yazi=(t,t0,h,m,o,p)=>{const [k,out]=vis(t,t0,o.t1);if(k<=0||out<=0)return'';return `<text x="${h[0]}" y="${h[1]}" text-anchor="middle" font-family="${o.font||'Fraunces'}" font-weight="900" font-size="${(o.fs||110)*k}" fill="${o.renk||p.navy}" opacity="${out}">${m}</text>`};
OL.ok=(t,t0,h,m,o,p)=>{const [k,out]=vis(t,t0,o.t1,.4);if(k<=0||out<=0)return'';const sag=o.yon!='sol',w=o.w||300,c=o.renk||(sag?p.red:p.green);
 const path=sag?`M20 -50 h${w} l50 50 l-50 50 h-${w}Z`:`M-20 -50 h-${w} l-50 50 l50 50 h${w}Z`;return `<g transform="translate(${h[0]} ${h[1]}) rotate(${(sag?4:-4)+(1-k)*(sag?20:-20)}) scale(${k})" opacity="${out}"><g ${cut}><path d="${path}" fill="${c}"/></g><text x="${sag?w/2+20:-w/2-20}" y="16" text-anchor="middle" font-family="Fraunces" font-weight="900" font-size="${o.fs||48}" fill="#fff">${m}</text></g>`};
OL.baslik=(t,t0,h,m,o,p)=>{const bk=pop(t,t0-.1,.9);if(bk<=0)return'';const out=o.t1==null?1:1-eio(lin(t,o.t1,o.t1+.4));const [ana,alt,soru]=Array.isArray(m)?m:[m];const W=o.w||1360,fs=o.fs||120;let s='';
 if(o.karart!==false)s+=`<rect width="1920" height="1080" fill="${o.karartRenk||'#2A1E3A'}" opacity="${.35*cl(bk)*out}" pointer-events="none"/>`;
 s+=`<g transform="translate(960 ${o.y||440}) rotate(-1.5) scale(${.85+.15*bk})" opacity="${cl(bk*2)*out}"><g ${cut}><rect x="${-W/2}" y="-140" width="${W}" height="280" rx="16" fill="${p.paper}"/></g><rect x="${-W/2}" y="-140" width="${W}" height="280" rx="16" fill="url(#ePap)"/><rect x="-80" y="-158" width="160" height="34" fill="${p.must}" opacity=".85" transform="rotate(-3)"/>
  <text y="${fs*.42}" text-anchor="middle" font-family="Fraunces" font-weight="900" font-size="${fs}" fill="${p.navy}">${vurguYaz(ana,o.vurguRenk||p.coral)}</text></g>`;
 if(alt){const sk=fd(t,o.altT||t0+1.5,.7)*out;s+=`<g opacity="${sk}" transform="translate(960 ${(o.y||440)+220+(1-sk)*20}) rotate(-1)"><rect x="-560" y="-52" width="1120" height="76" rx="8" fill="${p.navy}" opacity=".92"/><text text-anchor="middle" font-family="Caveat" font-weight="700" font-size="54" fill="${p.paper}">${alt}</text></g>`}
 if(soru){const pk=pop(t,o.soruT||t0+4.5,.6)*out;if(pk>0){const w=soru.length*17+80;s+=`<g transform="translate(960 ${(o.y||440)+360}) scale(${pk})"><g ${cut}><rect x="${-w/2}" y="-42" width="${w}" height="78" rx="39" fill="${p.must}"/></g><text y="12" text-anchor="middle" font-family="Space Grotesk" font-weight="700" font-size="34" fill="${p.navy}">${soru}</text></g>`}}
 return s};
const EKRAN_VARSAYILAN={kart:1,sayac:1,bildirim:1,baslik:1,cubuk:1};
// ---------- kisiler ----------
function kisiCiz(t,k,V){const base=Object.assign({},k.k?V.kisiler[k.k]:{},k.o||{});const o={};for(const a in base)o[a]=deger(base[a],t);
 let x=deger(k.x,t),y=deger(k.y,t);if(k.yuru){const [a,b,x0,x1]=k.yuru;x=mix(x0,x1,eo(lin(t,a,b)));if(t>=a&&t<b)o.walk=1}
 const sc=deger(k.s,t)||1;const inner=P.kemal(t,o);
 return `<g transform="translate(${x} ${y}) scale(${sc*(k.flip?-1:1)} ${sc})${k.ayakta?' translate(0 -160)':''}" data-qa="kisi"${window.__HACIM?' filter="url(#hacim)"':''}>${inner}</g>`}
// ---------- isik (sahne: isik:{ortam:0..1, renk, lambalar:[{x,y,r,renk,guc}], isin:[[x1,y1,x2,y2,w,renk,op]]}) ----------
// ortam: lamba disinda kalan alanin kararmasi (sicak koyu); lambalar: isik havuzu (karanligi deler + sicak parlama); isin: pencere/spot huzmesi
let ISIK_N=0;
function isikKatmani(t,L0,S){const D=v=>Array.isArray(v)?v:deger(v,t);const L={};for(const a in L0)L[a]=D(L0[a]);const id='ik'+(ISIK_N++%9999);const lam=(L.lambalar||[]).map(l=>{const o={};for(const a in l)o[a]=D(l[a]);return o});
 let s=`<defs>`;lam.forEach((l,i)=>{s+=`<radialGradient id="${id}m${i}"><stop offset="0" stop-color="#000"/><stop offset=".45" stop-color="#000" stop-opacity=".75"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient><radialGradient id="${id}g${i}"><stop offset="0" stop-color="${l.renk||'#FFC870'}" stop-opacity="${l.guc==null?.55:l.guc}"/><stop offset=".5" stop-color="${l.renk||'#FFC870'}" stop-opacity="${(l.guc==null?.55:l.guc)*.35}"/><stop offset="1" stop-color="${l.renk||'#FFC870'}" stop-opacity="0"/></radialGradient>`});
 s+=`<mask id="${id}" maskUnits="userSpaceOnUse" x="-400" y="-400" width="2720" height="1880"><rect x="-400" y="-400" width="2720" height="1880" fill="#fff"/>${lam.map((l,i)=>`<circle cx="${l.x}" cy="${l.y}" r="${l.r||400}" fill="url(#${id}m${i})"/>`).join('')}</mask></defs>`;
 if(L.ortam)s+=`<rect x="-400" y="-400" width="2720" height="1880" fill="${L.renk||'#2A1008'}" opacity="${L.ortam}" mask="url(#${id})" style="mix-blend-mode:multiply" pointer-events="none"/>`;
 for(const [x1,y1,x2,y2,w,c,op] of L.isin||[]){const a=Math.atan2(y2-y1,x2-x1)+Math.PI/2,dx=Math.cos(a),dy=Math.sin(a);s+=`<path d="M${x1-dx*w*.3} ${y1-dy*w*.3} L${x1+dx*w*.3} ${y1+dy*w*.3} L${x2+dx*w} ${y2+dy*w} L${x2-dx*w} ${y2-dy*w}Z" fill="${c||'#FFD58A'}" opacity="${op||.16}" filter="url(#soft)" style="mix-blend-mode:screen" pointer-events="none"/>`}
 lam.forEach((l,i)=>{s+=`<circle cx="${l.x}" cy="${l.y}" r="${(l.r||400)*.85}" fill="url(#${id}g${i})" style="mix-blend-mode:screen" pointer-events="none"/>`});
 return `<g data-qa-ignore="1">${s}</g>`}
// ---------- dunya cizimi (mekan + kisiler + on + dunya olaylari) ----------
function popHaritasi(S){const m={};for(const e of S.olay||[])if(e[1]=='pop')m[e[2]]=e[0];return m}
function esyaListesi(list,t,pal,pm){let s='';for(const it of list||[]){if(typeof it=='function'){s+=it(t);continue}const [ad,o0]=it;const o=Object.assign({},o0);if(o.id&&pm[o.id]!=null&&o.gir==null)o.gir=pm[o.id];const g=PR.ciz(ad,t,o,pal);s+=(window.__HACIM&&!HACIMSIZ[ad]&&o.hacim!==false)?`<g filter="url(#hacim)">${g}</g>`:g}return s}
const HACIMSIZ={duvar:1,zemin:1,gokyuzu:1,siluet:1,deniz:1,kaldirim:1,tepe:1,isik_zinciri:1,hali:1,yaprak:1,kar:1,bulut:1,kus:1,marti:1,guvercin:1,insan:1,camasir:1};
function olaylar(t,S,p,ekran){let s='';for(const e of S.olay||[]){const [t0,tur,h,m,o0]=e;if(tur=='pop')continue;const o=o0||{};const ek=o.ekran!=null?o.ekran:!!EKRAN_VARSAYILAN[tur];if(ek!=ekran)continue;
  const f=OL[tur];if(!f){console.warn('olay yok: '+tur);continue}const g=f(t,t0,h,m,o,p);if(g)s+=`<g data-qa="olay:${tur}">${g}</g>`}return s}
function dunya(t,S,V,p){const pm=popHaritasi(S);let w=esyaListesi(S.mekan,t,V.palet,pm);
 for(const k of S.kisiler||[])w+=kisiCiz(t,k,V);
 w+=esyaListesi(S.on,t,V.palet,pm);
 if(S.isik)w+=isikKatmani(t,S.isik,S);
 const so=deger(S.soguk,t)||0;
 if(so>0)w+=`<rect width="1920" height="1080" fill="#5E7FC0" opacity="${.22*so}" style="mix-blend-mode:multiply" pointer-events="none"/>`;else if(S.ton!==false)w+=`<rect width="1920" height="1080" fill="${S.ton||p.tint}" opacity=".08" pointer-events="none"/>`;
 w+=olaylar(t,S,p,false);if(S.ozel)w+=S.ozel(t,{p,V,S});return w}
function maskotlar(t,S){let s='';for(const m of S.maskot||[]){const g=M.mascot(t,m);if(g)s+=`<g data-qa="maskot">${g}</g>`}return s}
// ---------- sahne fonksiyonu ----------
function sahneFn(S,V,i){return function(lt,t){const p=PAL.al(S.palet||V.palet);let s='';window.__HACIM=S.hacim!=null?S.hacim:!!V.hacim;
 if(S.bol){if(S.zemin!==false)s+=`<rect width="1920" height="1080" fill="${S.zemin||'#F1E3CC'}"/><rect width="1920" height="1080" fill="url(#eFib)"/>`;
  S.bol.parcalar.forEach((q,j)=>{const k=eio(lin(t,q.t0,q.t0+.6));if(k<=0)return;const id='bol'+i+'_'+j;
   s+=`<clipPath id="${id}"><rect x="${q.x0}" y="0" width="${q.w}" height="1080"/></clipPath><g clip-path="url(#${id})" opacity="${k}"><g transform="translate(0 ${(1-k)*40})"><g transform="${typeof q.tr=='function'?q.tr(t):(q.tr||'')}">${dunya(t,q.sahne,V,p)}</g></g>`;
   if(q.baslik)s+=`<g transform="translate(${q.x0+q.w/2} 130) rotate(-2)" data-qa="olay:baslikkart"><g ${cut}><rect x="-280" y="-46" width="560" height="84" rx="10" fill="${p.paper}"/></g><text y="14" text-anchor="middle" font-family="Fraunces" font-style="italic" font-weight="700" font-size="44" fill="${p.navy}">${q.baslik}</text></g>`;
   s+='</g>';if(j>0)s+=`<rect x="${q.x0-6}" y="0" width="12" height="1080" fill="${p.paper}" opacity="${k}"/>`});
  s+=olaylar(t,S,p,false);if(S.ekran)s+=S.ekran(t,{p,V,S});s+=olaylar(t,S,p,true)+maskotlar(t,S);return sv(s)}
 const c=cam(t,S.kamera);window.__QA.cam=window.__QA.cam||{};window.__QA.cam[i]={z:c.z,cx:c.cx,cy:c.cy,t};
 s+=`<g transform="${c.tr}">${dunya(t,S,V,p)}</g>`;
 if(S.ekran)s+=S.ekran(t,{p,V,S});s+=olaylar(t,S,p,true);s+=maskotlar(t,S);
 return sv(s)}}
// ---------- kayit ----------
function VIDEO(V){V.kisiler=V.kisiler||{};const id=V.id||'V';const SS=V.sahneler;
 const SC=SS.map((S,i)=>[S.t[0],i==SS.length-1?99:S.t[1]]);
 STYLES[id]={scenes:SS.map((S,i)=>sahneFn(S,V,i)),SC,dur:V.dur,cues:V.cues||[],cap:V.cap||P.cap,
  overlay:V.overlay||(()=>'<div class="grainA"></div><div class="vigE"></div>'),drift:SS.map(()=>0)};
 window.VIDEOLAR=window.VIDEOLAR||{};window.VIDEOLAR[id]=V;if(!window.STYLE_SET){window.STYLE=id;window.STYLE_SET=1}return V}
// zaman cizelgesi (sfx_from_scene.py, qa ve shorts icin)
function ZAMAN(id){const V=window.VIDEOLAR[id||Object.keys(window.VIDEOLAR)[0]];const out={id:V.id,dur:V.dur,palet:V.palet,sahneler:[],olaylar:[],maskotlar:[],ses:[],cues:V.cues||[]};
 V.sahneler.forEach((S,i)=>{out.sahneler.push({i,ad:S.ad||('s'+(i+1)),t0:S.t[0],t1:S.t[1]});
  const ek=sub=>{for(const e of sub.olay||[]){const o=e[4]||{};const m=e[3];const ops={};for(const k in o){const v=o[k];if(v==null||['number','string','boolean'].includes(typeof v))ops[k]=v;else if(Array.isArray(v)&&v.every(x=>typeof x=='number'))ops[k]=v}
   out.olaylar.push(Object.assign(ops,{t:e[0],tur:e[1],sahne:i,metin:Array.isArray(m)?m.map(x=>Array.isArray(x)?x.join(','):x).join(' | '):(m==null?'':String(m)),n:Array.isArray(m)&&Array.isArray(m[0])?m.length:undefined}))}};
  ek(S);if(S.bol)S.bol.parcalar.forEach(q=>{ek(q.sahne);out.olaylar.push({t:q.t0,tur:'bolum',sahne:i,metin:q.baslik||''})});
  for(const m of S.maskot||[])out.maskotlar.push({who:m.who,t0:m.t0,t1:m.t1,sahne:i});for(const x of S.ses||[])out.ses.push(x)});
 out.olaylar.sort((a,b)=>a.t-b.t);return out}
window.VIDEO=VIDEO;window.ZAMAN=ZAMAN;window.SR={OL,cam,adim,deger,kisiCiz,dunya,vurguYaz};
})();
