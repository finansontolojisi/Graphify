// 3D VURGU EKLERI (Three.js). Sahne verisinde VIDEO({... uc:[{t:[t0,t1], tur, x, y, s, ...}]}) ile kullanilir.
// Koordinatlar ekran pikseli (1920x1080, kamera disi). 3D ek 2D sahnenin ustunde, altyazi/doku katmaninin altinda cizilir.
// Turler: tek_para (donen buyuk ₺ madeni para), para_kulesi (ust uste dusen paralar; n, sure), kulce (altin kulce piramidi), kumbara (seramik domuz kumbara)
// Isik: sicak anahtar isik sol-ustten (2D 'hacim' golgelendirmesiyle ayni yon), oda ortami yansimasi, ACES ton esleme, temas golgesi.
import * as THREE from 'three';
import {RoomEnvironment} from './lib/RoomEnvironment.js';
const bitir=()=>{if(window.__ucr)window.__ucr()};
try{
const V=window.VIDEOLAR[window.STYLE]||Object.values(window.VIDEOLAR)[0];const LISTE=(V&&V.uc)||[];
if(!LISTE.length){bitir()}else{
const W=1920,H=1080;
const cv=document.createElement('canvas');cv.width=W;cv.height=H;cv.id='uc';cv.style.cssText='position:absolute;inset:0;width:1920px;height:1080px;pointer-events:none';
const R=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true,preserveDrawingBuffer:true});
R.setPixelRatio(1);R.setSize(W,H,false);R.setClearColor(0x000000,0);R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.05;R.outputColorSpace=THREE.SRGBColorSpace;
const S=new THREE.Scene();S.environment=new THREE.PMREMGenerator(R).fromScene(new RoomEnvironment(),.04).texture;S.environmentIntensity=.55;
const Z=540/Math.tan(15*Math.PI/180);const C=new THREE.PerspectiveCamera(30,W/H,10,8000);C.position.set(0,0,Z);
const key=new THREE.DirectionalLight(0xFFD9A0,2.6);key.position.set(-900,1100,1400);S.add(key);
const rim=new THREE.DirectionalLight(0xFF9A5A,1.2);rim.position.set(1200,-200,-600);S.add(rim);
S.add(new THREE.HemisphereLight(0xFFE6C8,0x5A2A18,.6));
// --- yardimcilar ---
const cl=x=>Math.max(0,Math.min(1,x)),lin=(t,a,b)=>cl((t-a)/(b-a)),eio=x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2;
const pop=x=>{x=cl(x);return x>=1?1:1+2.2*Math.pow(x-1,3)+1.2*Math.pow(x-1,2)};
const ALTIN=()=>new THREE.MeshStandardMaterial({color:0xE9B23C,metalness:.9,roughness:.26});
function golge(w){const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');const r=g.createRadialGradient(64,64,4,64,64,62);r.addColorStop(0,'rgba(40,14,4,.55)');r.addColorStop(1,'rgba(40,14,4,0)');g.fillStyle=r;g.fillRect(0,0,128,128);
 const m=new THREE.Mesh(new THREE.PlaneGeometry(w,w*.22),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false}));return m}
function yuzDoku(yazi,zemin){const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');g.fillStyle=zemin;g.fillRect(0,0,512,512);
 g.strokeStyle='rgba(120,70,10,.55)';g.lineWidth=16;g.beginPath();g.arc(256,256,214,0,7);g.stroke();g.lineWidth=5;g.beginPath();g.arc(256,256,186,0,7);g.stroke();
 g.fillStyle='rgba(110,60,8,.85)';g.font='900 250px Fraunces, serif';g.textAlign='center';g.textBaseline='middle';g.fillText(yazi,256,272);
 const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;tx.center.set(.5,.5);tx.rotation=Math.PI/2;return tx}
function para(r,h){const yan=ALTIN();const yuz=new THREE.MeshStandardMaterial({map:yuzDoku('₺','#E9B23C'),metalness:.85,roughness:.3});
 const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,64),[yan,yuz,yuz]);
 return m}
// --- turler: her biri {g, guncelle(lt, k)} doner ---
const TUR={
 tek_para(o){const g=new THREE.Group();const m=para(150,24);m.rotation.x=Math.PI/2;g.add(m);
  return {g,golgeW:300,guncelle(lt){g.rotation.y=lt*2.4;g.position.y=10*Math.sin(lt*2.2)}}},
 para_kulesi(o){const g=new THREE.Group();const n=o.n||12,sure=o.sure||1.3,r=70,h=16;const ps=[];
  for(let i=0;i<n;i++){const m=para(r,h);m.position.set((i%2?3:-3),i*(h+1)-n*(h+1)/2,0);m.rotation.y=i*.7;g.add(m);ps.push(m)}
  g.rotation.x=.38;
  return {g,golgeW:260,guncelle(lt){g.rotation.y=lt*.6;ps.forEach((m,i)=>{const t0=i*sure/n,u=lin(lt,t0,t0+.35);m.visible=u>0;const y0=i*(h+1)-n*(h+1)/2;m.position.y=y0+(1-eio(u))*420;m.rotation.z=(1-u)*.6})}}},
 kulce(o){const g=new THREE.Group();const sh=new THREE.Shape();sh.moveTo(-90,-28);sh.lineTo(90,-28);sh.lineTo(70,28);sh.lineTo(-70,28);sh.closePath();
  const geo=new THREE.ExtrudeGeometry(sh,{depth:90,bevelEnabled:true,bevelSize:5,bevelThickness:5,bevelSegments:3});geo.translate(0,0,-45);const mt=ALTIN();
  [[-200,0],[0,0],[200,0],[-100,62],[100,62],[0,124]].forEach(([x,y],i)=>{const m=new THREE.Mesh(geo,mt);m.position.set(x,y-50,0);g.add(m)});
  g.rotation.x=.22;return {g,golgeW:620,guncelle(lt){g.rotation.y=.5*Math.sin(lt*.9)}}},
 kart(o){const g=new THREE.Group();const w=340,h=214,r=22;const sh=new THREE.Shape();sh.moveTo(-w/2+r,-h/2);sh.lineTo(w/2-r,-h/2);sh.quadraticCurveTo(w/2,-h/2,w/2,-h/2+r);sh.lineTo(w/2,h/2-r);sh.quadraticCurveTo(w/2,h/2,w/2-r,h/2);sh.lineTo(-w/2+r,h/2);sh.quadraticCurveTo(-w/2,h/2,-w/2,h/2-r);sh.lineTo(-w/2,-h/2+r);sh.quadraticCurveTo(-w/2,-h/2,-w/2+r,-h/2);
  const geo=new THREE.ExtrudeGeometry(sh,{depth:8,bevelEnabled:true,bevelSize:3,bevelThickness:3,bevelSegments:3});geo.translate(0,0,-4);
  const c=document.createElement('canvas');c.width=1024;c.height=644;const x=c.getContext('2d');const gr=x.createLinearGradient(0,0,1024,644);gr.addColorStop(0,o.renk1||'#7A2A22');gr.addColorStop(1,o.renk2||'#2E1410');x.fillStyle=gr;x.fillRect(0,0,1024,644);
  x.fillStyle='rgba(255,255,255,.06)';x.beginPath();x.arc(860,80,300,0,7);x.fill();x.fillStyle='#E2B04C';x.fillRect(90,230,150,110);x.strokeStyle='rgba(90,60,10,.6)';x.lineWidth=4;x.strokeRect(110,250,110,70);
  x.fillStyle='rgba(255,240,220,.9)';x.font='500 64px JetBrains Mono, monospace';x.fillText('••••  ••••  ••••  4821',90,470);x.font='700 46px Space Grotesk, sans-serif';x.fillText(o.yazi||'KREDİ KARTI',90,130);
  const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;const yuz=new THREE.MeshStandardMaterial({map:tx,metalness:.35,roughness:.35});const yan=new THREE.MeshStandardMaterial({color:0x2E1410,metalness:.4,roughness:.4});
  geo.computeBoundingBox();const uv=geo.attributes.uv;const pos=geo.attributes.position;for(let i=0;i<uv.count;i++){uv.setXY(i,(pos.getX(i)+w/2)/w,(pos.getY(i)+h/2)/h)}
  const m=new THREE.Mesh(geo,[yuz,yan]);g.add(m);
  return {g,golgeW:360,guncelle(lt){g.rotation.y=-.5+.35*Math.sin(lt*1.3);g.rotation.x=.18+.06*Math.sin(lt*1.7);g.position.y=8*Math.sin(lt*2)}}},
 kumbara(o){const g=new THREE.Group();const mt=new THREE.MeshStandardMaterial({color:o.renk||0xD9677A,metalness:.05,roughness:.35});
  const b=new THREE.Mesh(new THREE.SphereGeometry(110,48,32),mt);b.scale.set(1.25,1,1);g.add(b);const bur=new THREE.Mesh(new THREE.CylinderGeometry(34,40,40,32),mt);bur.rotation.z=Math.PI/2;bur.position.set(140,0,0);g.add(bur);
  [[-60,-90,40],[60,-90,40],[-60,-90,-40],[60,-90,-40]].forEach(([x,y,z])=>{const a=new THREE.Mesh(new THREE.CylinderGeometry(18,20,50,20),mt);a.position.set(x,y,z);g.add(a)});
  [[-30,60,20],[30,60,20]].forEach(([x,y,z])=>{const k=new THREE.Mesh(new THREE.ConeGeometry(22,40,20),mt);k.position.set(x+60,y+20,z);g.add(k)});
  const yarik=new THREE.Mesh(new THREE.BoxGeometry(70,8,14),new THREE.MeshStandardMaterial({color:0x3A1A12}));yarik.position.set(0,108,0);g.add(yarik);
  return {g,golgeW:340,guncelle(lt){g.rotation.y=-.6+.4*Math.sin(lt*1.1)}}}
};
const OGE=LISTE.map(o=>{const b=TUR[o.tur](o);const kap=new THREE.Group();kap.add(b.g);const sg=golge(b.golgeW);sg.position.set(0,-(o.golgeY||140),-60);kap.add(sg);kap.visible=false;S.add(kap);
 kap.position.set((o.x||960)-W/2,H/2-(o.y||540),0);return Object.assign(b,{o,kap})});
function ciz(t){if(!cv.parentNode){const w=document.getElementById('w'),ov=document.getElementById('ov');if(w)w.insertBefore(cv,ov||null)}
 let var_=false;for(const b of OGE){const [t0,t1]=b.o.t;if(t<t0-.01||t>t1+.5){b.kap.visible=false;continue}var_=true;b.kap.visible=true;
  const k=pop((t-t0)/.55)*(1-eio(lin(t,t1,t1+.45)));const s=(b.o.s||1)*Math.max(.001,k);b.kap.scale.set(s,s,s);b.guncelle(t-t0,k)}
 cv.style.display=var_?'block':'none';if(var_)R.render(S,C)}
const r0=window.render;window.render=function(t){r0(t);ciz(t)};window.UC={ciz};bitir()}
}catch(e){console.error('3D yuklenemedi: '+e.message);bitir()}
