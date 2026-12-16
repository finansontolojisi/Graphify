// CIZGI FILM MOTORU (maskot tarzi): Three.js ile yumusak 3B cizgi film mekanlari + referans maskot gorselleri (maskot/*.webp).
// Sahne dosyasi: import {K, VIDEO} from './cf.js'; VIDEO({dur, cues, sahneler:[{t:[t0,t1], kur:(sc,K)=>{...}, kamera:[[t,[x,y,z],[hx,hy,hz],fov]], aktor:[...], ov:(t)=>html, her:(t)=>{} }]})
// Koordinat: metre benzeri dunya birimi, y yukari. render(t) tamamen t'ye bagli (kare kare render icin).
import * as THREE from 'three';
import {RoomEnvironment} from './lib/RoomEnvironment.js';
import {RoundedBoxGeometry} from './lib/RoundedBoxGeometry.js';
export {THREE};
export const W=1920,H=1080;
// ---------- matematik ----------
export const cl=x=>Math.max(0,Math.min(1,x)),lin=(t,a,b)=>cl((t-a)/(b-a)),eio=x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2,mix=(a,b,k)=>a+(b-a)*k;
export const geri=x=>{x=cl(x);const c=1.9;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};          // easeOutBack
export const yay=x=>{x=cl(x);return x>=1?1:1-Math.exp(-6*x)*Math.cos(9*x)};                               // yaylı
export function kf(K,t){ // [[t, deger(sayi|dizi)],...] eio ara degerleme
 if(t<=K[0][0])return K[0][1];for(let i=0;i<K.length-1;i++){const[a,va]=K[i],[b,vb]=K[i+1];if(t<=b){const k=eio(lin(t,a,b));return Array.isArray(va)?va.map((v,j)=>mix(v,vb[j],k)):mix(va,vb,k)}}return K[K.length-1][1]}
// ---------- renderer ----------
const cv=document.getElementById('gl');
const R=new THREE.WebGLRenderer({canvas:cv,antialias:true,preserveDrawingBuffer:true});
R.setPixelRatio(1);R.setSize(W,H,false);R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFShadowMap;
R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.0;R.outputColorSpace=THREE.SRGBColorSpace;
const ENV=new THREE.PMREMGenerator(R).fromScene(new RoomEnvironment(),.04).texture;
const fadeCv=document.getElementById('fade'),fx=fadeCv.getContext('2d');
const OV=document.getElementById('ov');
// ---------- yapi kiti ----------
const MC={};
export function mat(c,o={}){const k=c+JSON.stringify(o);if(MC[k])return MC[k];
 return MC[k]=new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.62,metalness:0},o))}
function yerles(m,o){if(o.x!==undefined||o.y!==undefined||o.z!==undefined)m.position.set(o.x||0,o.y||0,o.z||0);if(o.ry)m.rotation.y=o.ry;if(o.rx)m.rotation.x=o.rx;if(o.rz)m.rotation.z=o.rz;
 m.castShadow=o.cast!==false;m.receiveShadow=o.recv!==false;if(o.ana)o.ana.add(m);return m}
// kutu: y = tabanin yuksekligi (alt yuzey) -> kolay yerlestirme
export function kutu(w,h,d,c,o={}){const r=Math.min(o.r??.04,w/2-.001,h/2-.001,d/2-.001);const g=new RoundedBoxGeometry(w,h,d,o.seg||4,Math.max(r,.001));g.translate(0,h/2,0);
 return yerles(new THREE.Mesh(g,o.mat||mat(c,o.m)),o)}
export function silindir(rt,rb,h,c,o={}){const g=new THREE.CylinderGeometry(rt,rb,h,o.seg||40);g.translate(0,h/2,0);return yerles(new THREE.Mesh(g,o.mat||mat(c,o.m)),o)}
export function kure(r,c,o={}){const g=new THREE.SphereGeometry(r,o.seg||32,Math.round((o.seg||32)*.7));const m=yerles(new THREE.Mesh(g,o.mat||mat(c,o.m)),o);if(o.sc)m.scale.set(...o.sc);return m}
export function grup(o={}){return yerles(new THREE.Group(),o)}
export function tuvalDoku(w,h,ciz){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');ciz(g,w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;t.__c=c;t.__g=g;t.__ciz=ciz;return t}
export function levha(w,h,doku,o={}){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),o.basic?new THREE.MeshBasicMaterial({map:doku,transparent:!!o.saydam,toneMapped:false}):new THREE.MeshStandardMaterial({map:doku,roughness:o.rough??.8,transparent:!!o.saydam}));
 if(o.alt)m.geometry.translate(0,h/2,0);return yerles(m,Object.assign({cast:false},o))}
export function gradyan(renkler,w=8,h=512,yatay=false){return tuvalDoku(yatay?512:w,yatay?w:h,(g,W,H)=>{const l=yatay?g.createLinearGradient(0,0,W,0):g.createLinearGradient(0,0,0,H);renkler.forEach((c,i)=>l.addColorStop(i/(renkler.length-1),c));g.fillStyle=l;g.fillRect(0,0,W,H)})}
// yuvarlak dikdortgen yolu (2D canvas)
export function yRect(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
// ---------- maskotlar ----------
const MI=await (await fetch('maskot/index.json')).json();const TL=new THREE.TextureLoader();const TX={};
async function poz(ad){if(!MI[ad])throw new Error('maskot yok: '+ad);if(!TX[ad]){TX[ad]=await TL.loadAsync('maskot/'+ad+'.webp');TX[ad].colorSpace=THREE.SRGBColorSpace;TX[ad].anisotropy=8}return TX[ad]}
// aktor: {pozlar:[[t,'ayi_...'],...], p:[x,y,z] (alt-orta), h:yukseklik, gir:t, cik:t, nereden:'alt'|'sol'|'sag'|'pop', sallan:1, renk:0xffffff (ton), titre:[t0,t1], zipla:[t,...], yuz:'kamera'|aci}
class Aktor{constructor(o,sc){this.o=o;this.g=new THREE.Group();this.ic=new THREE.Group();this.g.add(this.ic);this.d={};sc.add(this.g);this.g.position.set(...o.p);this.dalga=Math.random()*6}
 async yukle(){for(const[,ad]of this.o.pozlar){if(this.d[ad])continue;const tx=await poz(ad);const[w,h]=MI[ad];const hh=this.o.h||1,ww=hh*w/h;
  const ge=new THREE.PlaneGeometry(ww,hh);ge.translate(0,hh/2,0);const m=new THREE.Mesh(ge,new THREE.MeshBasicMaterial({map:tx,transparent:true,toneMapped:false,depthWrite:false,opacity:0,color:this.o.renk||0xffffff}));
  m.renderOrder=10+(this.o.sira||0);this.ic.add(m);this.d[ad]=m}}
 guncelle(t,cam){const o=this.o,P=o.pozlar;const gir=o.gir??P[0][0],cik=o.cik??1e9;
  const kg=lin(t,gir,gir+.5),kc=lin(t,cik-.4,cik);const gor=t>=gir-.01&&t<=cik+.01;this.g.visible=gor;if(!gor)return;
  // poz gecisi (capraz solma .22 sn) + gecis aninda kucuk sicrama
  let ai=0;for(let i=0;i<P.length;i++)if(t>=P[i][0])ai=i;const tg=P[ai][0],kk=ai>0?lin(t,tg,tg+.22):1;
  for(const ad in this.d)this.d[ad].material.opacity=0;
  if(ai>0&&kk<1)this.d[P[ai-1][1]].material.opacity=1-kk;this.d[P[ai][1]].material.opacity=Math.max(kk,ai==0?1:0);
  if(o.renk!==undefined)for(const ad in this.d)this.d[ad].material.color.set(typeof o.renk=='function'?o.renk(t):o.renk);
  const sic=ai>0?Math.sin(Math.PI*lin(t,tg,tg+.35))*.06:0;
  // giris/cikis
  const n=o.nereden||'alt',hh=o.h||1;let dx=0,dy=0,s=1;
  const ge=1-geri(kg),ce=eio(kc);
  if(n=='alt'){dy=-hh*.75*(ge+ce)}else if(n=='sol'){dx=-hh*1.6*(ge+ce)}else if(n=='sag'){dx=hh*1.6*(ge+ce)}else{s=Math.max(.001,geri(kg))*(1-ce)}
  // nefes, sallanma, ziplama, titreme
  const lt=t-gir;const nef=1+.012*Math.sin(lt*2.6+this.dalga);let rz=(o.sallan??1)*.025*Math.sin(lt*1.3+this.dalga);
  let zy=0;for(const z of (o.zipla||[])){const u=lin(t,z,z+.45);if(u>0&&u<1)zy+=Math.sin(Math.PI*u)*hh*.08}
  if(o.titre&&t>o.titre[0]&&t<o.titre[1]){dx+=.012*hh*Math.sin(t*70);rz+=.01*Math.sin(t*53)}
  this.ic.position.set(dx,dy+zy,0);this.ic.scale.set(s*(1-sic*.5),s*nef*(1+sic),s);this.ic.rotation.z=rz;
  if((o.yuz??'kamera')=='kamera'){const v=new THREE.Vector3();cam.getWorldPosition(v);this.g.rotation.y=Math.atan2(v.x-this.g.position.x,v.z-this.g.position.z)}else this.g.rotation.y=o.yuz}}
// ---------- sahne ----------
class Sahne{constructor(S){this.S=S;this.sc=new THREE.Scene();this.sc.environment=ENV;this.sc.environmentIntensity=S.env??.35;
  this.cam=new THREE.PerspectiveCamera(32,W/H,.05,200);this.aktor=[];this.api={}}
 async kur(){const S=this.S,sc=this.sc;if(S.arka)sc.background=new THREE.Color(S.arka);if(S.sis)sc.fog=new THREE.Fog(...S.sis);
  this.api=(S.kur&&await S.kur(sc,K))||{};this.herler=[];sc.traverse(o=>{if(o.userData.her)this.herler.push(o.userData.her)});for(const o of (S.aktor||[])){const a=new Aktor(o,sc);await a.yukle();this.aktor.push(a)}}
 ciz(t,rect){const S=this.S,k=S.kamera||[[0,[0,1.4,6],[0,1,0],32]];
  const p=kf(k.map(x=>[x[0],x[1]]),t),h=kf(k.map(x=>[x[0],x[2]]),t),f=kf(k.map(x=>[x[0],x[3]??32]),t);
  const el=S.el??1;const dx=.018*el*Math.sin(t*.7),dy=.012*el*Math.sin(t*.9+1);   // hafif el kamerasi
  this.cam.position.set(p[0]+dx,p[1]+dy,p[2]);this.cam.lookAt(h[0]+dx*.5,h[1]+dy*.5,h[2]);this.cam.fov=f;
  if(rect){this.cam.aspect=rect[2]/rect[3]}else this.cam.aspect=W/H;this.cam.updateProjectionMatrix();
  for(const f of this.herler)f(t);if(this.api.her)this.api.her(t,this);if(S.her)S.her(t,this);
  for(const a of this.aktor)a.guncelle(t,this.cam);
  if(rect){R.setScissorTest(true);R.setViewport(...rect);R.setScissor(...rect)}else{R.setScissorTest(false);R.setViewport(0,0,W,H)}
  R.render(this.sc,this.cam);R.setScissorTest(false)}
 // 3B noktayi ekran pikseline cevir (ust-sol orijin)
 ekran(v,rect){const q=new THREE.Vector3(...v).project(this.cam);const r=rect||[0,0,W,H];return [r[0]+(q.x+1)/2*r[2],H-(r[1]+(q.y+1)/2*r[3])]}}
// ---------- katman (HTML) yardimcilari ----------
const esc=s=>String(s).replace(/[&<]/g,c=>({'&':'&amp;','<':'&lt;'})[c]);
const vurgu=s=>esc(s).replace(/\*(.+?)\*/g,'<b class="vu">$1</b>');
export const OVL={
 // cikartma kart: x,y merkez; t0 giris, t1 cikis
 kart(t,t0,t1,x,y,ic,o={}){const k=geri(lin(t,t0,t0+.45)),c=eio(lin(t,t1-.3,t1));if(t<t0||t>t1)return'';const s=Math.max(.001,k*(1-c*.4)),op=1-c;
  return `<div class="kart ${o.cls||''}" style="left:${x}px;top:${y}px;opacity:${op};transform:translate(-50%,-50%) scale(${s}) rotate(${o.rot||0}deg)">${ic}</div>`},
 etiket(t,t0,t1,x,y,yazi,o={}){return this.kart(t,t0,t1,x,y,vurgu(yazi),Object.assign({},o,{cls:'etk '+(o.cls||'')}))},
 sayac(t,t0,t1,x,y,baslik,v0,v1,o={}){const k=eio(lin(t,t0+.2,t0+(o.sure||1.4)));const v=Math.round(mix(v0,v1,k));
  return this.kart(t,t0,t1,x,y,`<div class="sb">${esc(baslik)}</div><div class="sv">${o.on||''}${v.toLocaleString('tr-TR')}${o.son||''}</div>${o.alt?`<div class="sa">${esc(o.alt)}</div>`:''}`,Object.assign({cls:'say '+(o.cls||'')},o))},
 bildirim(t,t0,t1,x,y,ust,ana,alt){return this.kart(t,t0,t1,x,y,`<div class="bi">₺</div><div><div class="bu">${esc(ust)}</div><div class="ba">${esc(ana)}</div><div class="bal">${esc(alt||'')}</div></div>`,{cls:'bild'})},
 baslik(t,t0,t1,x,y,yazi,alt){return this.kart(t,t0,t1,x,y,`<div class="bt">${vurgu(yazi)}</div>${alt?`<div class="bta">${vurgu(alt)}</div>`:''}`,{cls:'bas'})},
 soru(t,t0,t1,x,y,s=1){if(t<t0||t>t1)return'';const k=geri(lin(t,t0,t0+.4))*(1-eio(lin(t,t1-.3,t1)));const r=8*Math.sin((t-t0)*3);
  return `<div class="soru" style="left:${x}px;top:${y}px;transform:translate(-50%,-50%) scale(${Math.max(.001,k*s)}) rotate(${r}deg)">?</div>`},
 // isaret halkasi
 halka(t,t0,t1,x,y,r){if(t<t0||t>t1)return'';const k=geri(lin(t,t0,t0+.4))*(1-eio(lin(t,t1-.25,t1)));
  return `<svg class="hl" style="left:${x-r}px;top:${y-r}px" width="${2*r}" height="${2*r}"><circle cx="${r}" cy="${r}" r="${r*.86*Math.max(.001,k)}" fill="none" stroke="#FFF3D6" stroke-width="9" stroke-dasharray="26 16" transform="rotate(${(t-t0)*60} ${r} ${r})"/></svg>`},
 catlak(t,t0,x,y,s=1){if(t<t0)return'';const k=lin(t,t0,t0+.25);const L=[[0,0,-38,-46],[-38,-46,-52,-90],[0,0,42,-30],[42,-30,70,-34],[0,0,10,52],[10,52,-14,80],[0,0,-46,18],[42,-30,48,-70]];
  return `<svg class="hl" style="left:${x-100*s}px;top:${y-100*s}px" width="${200*s}" height="${200*s}" viewBox="-100 -100 200 200">${L.map(([a,b,c,d])=>`<line x1="${a}" y1="${b}" x2="${mix(a,c,k)}" y2="${mix(b,d,k)}" stroke="#fff" stroke-width="3.2" stroke-linecap="round" opacity=".95"/>`).join('')}</svg>`}
};
// altyazi: cikartma serit
function altyazi(t,cues){const c=cues.find(c=>t>=c[0]-.05&&t<c[1]+.1);if(!c)return'';const k=geri(lin(t,c[0]-.05,c[0]+.25));
 return `<div class="alt" style="transform:translateX(-50%) scale(${.9+.1*k});opacity:${cl(k*1.5)}">${vurgu(c[2])}</div>`}
// ---------- VIDEO ----------
const GEC=.5;
export const K={THREE,kutu,silindir,kure,grup,levha,tuvalDoku,gradyan,yRect,mat,lin,eio,geri,yay,mix,kf,cl,W,H,R};
export async function VIDEO(V){
 const SS=[];for(const S of V.sahneler){if(S.bol)for(const b of S.bol){b.s=new Sahne(b.sahne);await b.s.kur()}const s=new Sahne(S);await s.kur();SS.push(s)}
 window.DUR=V.dur;
 function sahneCiz(s,t){const S=s.S;if(S.bol){ // bolunmus ekran: [{sahne:Sahne, rect:[x,y,w,h], t0}]
   R.setClearColor(S.bolRenk||0x2A1810,1);R.clear();for(const b of S.bol){if(t<(b.t0??S.t[0]))continue;b.s.ciz(t,b.rect)}}else s.ciz(t)}
 window.render=function(t){let i=0;for(let j=0;j<SS.length;j++)if(t>=SS[j].S.t[0])i=j;const s=SS[i];
  const k=i>0?lin(t,s.S.t[0],s.S.t[0]+GEC):1;
  if(k<1){sahneCiz(SS[i-1],t);fx.clearRect(0,0,W,H);fx.drawImage(cv,0,0);fadeCv.style.opacity=1-eio(k);fadeCv.style.display='block'}else fadeCv.style.display='none';
  sahneCiz(s,t);
  let h='';if(k<1&&SS[i-1].S.ov)h+=`<div class="kat" style="opacity:${1-eio(k)}">${SS[i-1].S.ov(t,SS[i-1])}</div>`;if(s.S.ov)h+=`<div class="kat" style="opacity:${eio(k)}">${s.S.ov(t,s)}</div>`;
  h+=altyazi(t,V.cues||[]);OV.innerHTML=h;
  document.getElementById('vin').style.background=`radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(40,14,0,${V.vinyet??.38}) 100%)`};
 window.SAHNELER=SS;window.render(0);window.READY3=true}
