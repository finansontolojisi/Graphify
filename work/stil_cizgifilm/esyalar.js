// CIZGI FILM ESYA KITI: yumusak, yuvarlak kenarli 3B esyalar (maskotlarin 3B pelus tarzina uyumlu).
// Her fonksiyon (ana, o) alir, THREE.Group dondurur; o.x/o.y/o.z/o.ry konum. Hareketli olanlar g.userData.her(t) tanimlar.
import {THREE,kutu,silindir,kure,grup,levha,tuvalDoku,gradyan,yRect,mat,lin,eio,mix,cl} from './cf.js';
const rnd=(()=>{let s=7;return()=>(s=(s*16807)%2147483647)/2147483647})();
export function isik(sc,o={}){const h=new THREE.HemisphereLight(o.gok||0xFFE9CF,o.yer||0x6B3A22,o.ortam??1.1);sc.add(h);
 const d=new THREE.DirectionalLight(o.renk||0xFFD7A0,o.guc??2.6);d.position.set(...(o.gunes||[-4,7,6]));d.target.position.set(...(o.hedef||[0,0,0]));sc.add(d.target);
 d.castShadow=true;d.shadow.mapSize.set(2048,2048);const c=d.shadow.camera;const e=o.alan||8;c.left=-e;c.right=e;c.top=e;c.bottom=-e;c.near=.5;c.far=40;d.shadow.radius=7;d.shadow.bias=-.0004;d.shadow.normalBias=.02;sc.add(d);
 const L=[];for(const p of (o.lambalar||[])){const l=new THREE.PointLight(p.renk||0xFFB070,p.guc||6,p.mesafe||6,1.6);l.position.set(...p.p);sc.add(l);L.push(l)}return {h,d,L}}
export function oda(ana,o={}){const g=grup({ana});const w=o.w||9,d=o.d||7,h=o.h||3.4;
 kutu(w,.12,d,o.zemin||'#C98A5A',{ana:g,y:-.12,z:-d/2+1.5,r:.02});
 if(o.parke){for(let i=0;i<Math.round(w/.45);i++)kutu(.02,.002,d,'#000',{ana:g,x:-w/2+i*.45,y:.001,z:-d/2+1.5,m:{transparent:true,opacity:.08},cast:false})}
 kutu(w,h,.2,o.duvar||'#E9A15A',{ana:g,y:0,z:-d+1.5-.1,r:.02,cast:false});
 kutu(w,.16,.06,o.supurgelik||'#FFF1DE',{ana:g,y:0,z:-d+1.5+.03,r:.02});
 if(o.desen){const tx=tuvalDoku(1024,512,(c,W,H)=>{c.fillStyle=o.duvar;c.fillRect(0,0,W,H);c.fillStyle=o.desenRenk||'rgba(255,255,255,.12)';
  for(let x=0;x<W;x+=64)for(let y=0;y<H;y+=64){if(o.desen=='nokta'){c.beginPath();c.arc(x+32+(y/64%2)*32,y+32,7,0,7);c.fill()}else if(o.desen=='serit')c.fillRect(x,0,26,H)}});
  levha(w-.02,h-.02,tx,{ana:g,y:h/2,z:-d+1.5+.005,rough:.9,recv:true})}
 if(o.solDuvar)kutu(.2,h,d,o.solDuvar,{ana:g,x:-w/2,z:-d/2+1.5,r:.02,cast:false});
 return g}
export function pencere(ana,o={}){const g=grup({ana,x:o.x,y:o.y,z:o.z});const w=o.w||1.8,h=o.h||1.5,fr=o.cerceve||'#FFF4E4';
 const m=o.manzara||'gunduz';const gok={gunduz:['#7EC8F0','#BFE6F7','#FFE7C2'],kar:['#5E7FB8','#9DB7DD','#D8E4F2'],gece:['#1D2350','#3A3570','#8A4E6E'],gunbatimi:['#F08A5D','#F9B77A','#FFE0A8']}[m];
 const tx=tuvalDoku(512,420,(c,W,H)=>{const l=c.createLinearGradient(0,0,0,H);gok.forEach((k,i)=>l.addColorStop(i/2,k));c.fillStyle=l;c.fillRect(0,0,W,H);
  if(m=='gunduz'){c.fillStyle='rgba(255,255,255,.9)';[[110,90,40],[150,80,52],[190,95,36],[380,140,30],[410,130,40]].forEach(([x,y,r])=>{c.beginPath();c.arc(x,y,r,0,7);c.fill()})}
  const bc=m=='gece'?['#2A2A55','#38306A','#24224A']:m=='kar'?['#6C7FA6','#8294B8','#5D6F98']:['#E98E6B','#F2B66B','#D77C8C','#7FB8A8'];
  for(let i=0;i<9;i++){const bw=40+rnd()*50,bh=90+rnd()*190,x=i*60-20;c.fillStyle=bc[i%bc.length];yRect(c,x,H-bh,bw,bh+20,10);c.fill();
   c.fillStyle=m=='gece'?'#FFD27A':'rgba(255,255,255,.55)';for(let yy=H-bh+16;yy<H-10;yy+=26)for(let xx=x+8;xx<x+bw-10;xx+=18)if(rnd()>.35)c.fillRect(xx,yy,9,12)}
  if(m=='kar'){c.fillStyle='#F4F8FF';c.fillRect(0,H-26,W,26)}});
 levha(w,h,tx,{ana:g,basic:true,z:-.02});
 const t=.09;kutu(w+t*2,t,.14,fr,{ana:g,y:-h/2-t,r:.03});kutu(w+t*2,t,.14,fr,{ana:g,y:h/2,r:.03});kutu(t,h,.14,fr,{ana:g,x:-w/2-t/2,y:-h/2,r:.03});kutu(t,h,.14,fr,{ana:g,x:w/2+t/2,y:-h/2,r:.03});
 kutu(t*.6,h,.1,fr,{ana:g,y:-h/2,r:.02});kutu(w+.5,.08,.32,fr,{ana:g,y:-h/2-t-.08,z:.08,r:.03});
 if(o.perde){for(const s of[-1,1]){const p=kutu(.42,h+.4,.12,o.perde,{ana:g,x:s*(w/2+.28),y:-h/2-.25,z:.12,r:.06});p.scale.set(1,1,1)}kutu(w+1.3,.06,.06,'#7A4A2A',{ana:g,y:h/2+.22,z:.14,r:.02})}
 // kar taneleri
 if(m=='kar'||o.kar){const N=90,pos=new Float32Array(N*3),sp=[];for(let i=0;i<N;i++){sp.push([rnd()*w-w/2,rnd()*h-h/2,.2+rnd()*.5,rnd()])}
  const ge=new THREE.BufferGeometry();ge.setAttribute('position',new THREE.BufferAttribute(pos,3));
  const pt=new THREE.Points(ge,new THREE.PointsMaterial({color:0xffffff,size:.045,transparent:true,opacity:.9,toneMapped:false}));pt.position.z=-.01;g.add(pt);
  g.userData.her=t=>{sp.forEach((s,i)=>{const y=((s[1]+h/2-t*s[2])%h+h)%h-h/2;pos[i*3]=s[0]+.05*Math.sin(t*1.5+s[3]*9);pos[i*3+1]=y;pos[i*3+2]=0});ge.attributes.position.needsUpdate=true}}
 return g}
export function masa(ana,o={}){const g=grup({ana,x:o.x,z:o.z,ry:o.ry});const w=o.w||2,d=o.d||.9,h=o.h||.78,c=o.renk||'#B8743F';
 kutu(w,.08,d,c,{ana:g,y:h-.08,r:.035});for(const sx of[-1,1])for(const sz of[-1,1])silindir(.035,.03,h-.08,o.ayak||'#5B3420',{ana:g,x:sx*(w/2-.12),z:sz*(d/2-.1)});
 if(o.cekmece)kutu(.6,.4,d-.1,c,{ana:g,x:w/2-.4,y:h-.5,r:.04});return g}
export function kitaplik(ana,o={}){const g=grup({ana,x:o.x,z:o.z,ry:o.ry});const w=o.w||1.4,h=o.h||2.2,c=o.renk||'#7A4A30';
 kutu(w,h,.04,c,{ana:g,z:-.16,r:.01});kutu(.06,h,.36,c,{ana:g,x:-w/2+.03,r:.02});kutu(.06,h,.36,c,{ana:g,x:w/2-.03,r:.02});kutu(w,.06,.36,c,{ana:g,y:h-.06,r:.02});kutu(w,.08,.36,c,{ana:g,r:.02});const R=['#E2582A','#2E8C82','#F2B544','#8E4E8C','#E98AA0','#3E6FB0','#F4E3C1','#6BA34A'];
 const n=o.raf||4;for(let i=0;i<n;i++){const y=.12+i*(h-.2)/n;kutu(w-.1,.035,.3,'#FFE6C8',{ana:g,y,z:.04,r:.01});let x=-w/2+.1;
  while(x<w/2-.2){const bw=.05+rnd()*.06,bh=(h/n)*(.55+rnd()*.3);if(rnd()<.12){x+=.12;continue}kutu(bw,bh,.22,R[Math.floor(rnd()*R.length)],{ana:g,x:x+bw/2,y:y+.035,z:.05,r:.012,rz:rnd()<.1?.18:0});x+=bw+.008}}
 return g}
export function bitki(ana,o={}){const g=grup({ana,x:o.x,z:o.z});const s=o.s||1;silindir(.22*s,.16*s,.36*s,o.saksi||'#D9673F',{ana:g,r:.04});
 const Y=['#4E9A4A','#5FB257','#3F8441'];for(let i=0;i<(o.n||9);i++){const a=i*2.4,r=.18*s*rnd(),y=(.5+rnd()*.7)*s;kure(.2*s*(.7+rnd()*.5),Y[i%3],{ana:g,x:Math.cos(a)*r,y,z:Math.sin(a)*r,sc:[1,1.25,1],m:{roughness:.75}})}
 g.userData.her=t=>{g.rotation.z=.02*Math.sin(t*1.1+(o.x||0))};return g}
export function lamba(ana,o={}){const g=grup({ana,x:o.x,z:o.z});const h=o.h||1.7;silindir(.2,.22,.05,'#3A2A22',{ana:g});silindir(.02,.02,h,'#3A2A22',{ana:g});
 silindir(.16,.3,.36,o.renk||'#FFE2B0',{ana:g,y:h-.1,m:{emissive:new THREE.Color(o.yanik?'#FFB35C':'#000'),emissiveIntensity:o.yanik?.9:0,roughness:.9},cast:false});
 if(o.yanik){const l=new THREE.PointLight(0xFFAE5E,o.guc||5,5,1.6);l.position.set(0,h-.2,.1);g.add(l)}return g}
export function cerceve(ana,o={}){const g=grup({ana,x:o.x,y:o.y,z:o.z,rz:o.rz});const w=o.w||.7,h=o.h||.55;kutu(w,h,.05,o.renk||'#F4E3C1',{ana:g,y:-h/2,r:.02});
 const tx=tuvalDoku(256,200,(c,W,H)=>{const k=o.konu||'dag';c.fillStyle=k=='dag'?'#9ED0E6':'#F6D7A7';c.fillRect(0,0,W,H);
  if(k=='dag'){c.fillStyle='#5F9E6E';c.beginPath();c.moveTo(0,H);c.lineTo(80,70);c.lineTo(150,H);c.fill();c.fillStyle='#7DB57A';c.beginPath();c.moveTo(90,H);c.lineTo(180,90);c.lineTo(W,H);c.fill();c.fillStyle='#FFD25A';c.beginPath();c.arc(200,50,22,0,7);c.fill()}
  else{['#E2582A','#2E8C82','#F2B544'].forEach((k2,i)=>{c.fillStyle=k2;c.beginPath();c.arc(70+i*60,100+(i%2)*30,46,0,7);c.fill()})}});
 levha(w-.1,h-.1,tx,{ana:g,z:.03});return g}
export function hali(ana,o={}){const g=grup({ana,x:o.x,z:o.z});const m=silindir(1,1,.02,o.renk||'#E98A5A',{ana:g,seg:64,cast:false});m.scale.set(o.rx||1.6,1,o.rz||.9);
 const m2=silindir(1,1,.024,o.renk2||'#F6C27A',{ana:g,seg:64,cast:false});m2.scale.set((o.rx||1.6)*.75,1,(o.rz||.9)*.72);return g}
export function kanepe(ana,o={}){const g=grup({ana,x:o.x,z:o.z,ry:o.ry});const w=o.w||2.4,c=o.renk||'#2E8C82';
 kutu(w,.42,.95,c,{ana:g,y:.08,r:.14});kutu(w,.75,.28,c,{ana:g,y:.3,z:-.36,r:.14});for(const s of[-1,1])kutu(.28,.62,.95,c,{ana:g,x:s*(w/2-.1),y:.08,r:.13});
 for(let i=0;i<2;i++)kutu(w/2-.32,.18,.7,c,{ana:g,x:(i-.5)*(w/2-.3),y:.48,z:.06,r:.09,m:{roughness:.85}});
 kutu(.42,.42,.14,o.yastik||'#F2B544',{ana:g,x:-w/2+.55,y:.62,z:-.12,r:.07,rz:.15});for(const s of[-1,1])silindir(.04,.03,.1,'#4A2A18',{ana:g,x:s*(w/2-.15),z:.3});return g}
export function para(ana,o={}){const g=grup({ana,x:o.x,y:o.y,z:o.z});const r=o.r||.14;
 const tx=tuvalDoku(256,256,(c,W,H)=>{c.fillStyle='#F2BE3C';c.fillRect(0,0,W,H);c.strokeStyle='rgba(140,80,10,.55)';c.lineWidth=10;c.beginPath();c.arc(128,128,108,0,7);c.stroke();
  c.fillStyle='rgba(130,70,8,.85)';c.font='900 150px Frau';c.textAlign='center';c.textBaseline='middle';c.fillText('₺',128,138)});
 const yz=new THREE.MeshStandardMaterial({map:tx,metalness:.75,roughness:.3});const yan=mat('#E9B23C',{metalness:.85,roughness:.28});
 const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,r*.18,48),[yan,yz,yz]);m.rotation.x=Math.PI/2;m.castShadow=true;g.add(m);g.userData.m=m;return g}
export function kulce(ana,o={}){const g=grup({ana,x:o.x,y:o.y,z:o.z,ry:o.ry});const ge=new THREE.CylinderGeometry(.2,.26,.11,4,1);ge.rotateY(Math.PI/4);ge.scale(1.4,1,.62);ge.translate(0,.055,0);
 const m=new THREE.Mesh(ge,mat('#F0B83A',{metalness:.85,roughness:.25}));m.castShadow=true;m.receiveShadow=true;g.add(m);return g}
export function kulceYigini(ana,o={}){const g=grup({ana,x:o.x,y:o.y,z:o.z,ry:o.ry});const n=o.n||3;for(let k=0;k<n;k++)for(let i=0;i<n-k;i++)kulce(g,{x:(i-(n-k-1)/2)*.42,y:k*.115,z:(k%2)*.04});return g}
export function paraKulesi(ana,o={}){const g=grup({ana,x:o.x,y:o.y,z:o.z});const n=o.n||8;for(let i=0;i<n;i++){const c=silindir(.13,.13,.035,'#EDB83A',{ana:g,y:i*.037,m:{metalness:.85,roughness:.3}});c.position.x=(rnd()-.5)*.02}return g}
// kasa (banka kasasi duvari + yuvarlak acik kapak)
export function kasa(ana,o={}){const g=grup({ana,x:o.x,z:o.z});const c=o.renk||'#4F8C8A';
 kutu(1.7,3.4,.4,c,{ana:g,x:-2.15,z:-.2,r:.05});kutu(1.7,3.4,.4,c,{ana:g,x:2.15,z:-.2,r:.05});kutu(2.6,.3,.4,c,{ana:g,z:-.2,r:.03});kutu(2.6,.7,.4,c,{ana:g,y:2.7,z:-.2,r:.03});kutu(2.6,2.4,.1,'#3E5A60',{ana:g,y:.3,z:-1.8,r:.02});kutu(.1,2.4,1.5,'#34494F',{ana:g,x:-1.3,y:.3,z:-1.1,r:.02});kutu(.1,2.4,1.5,'#34494F',{ana:g,x:1.3,y:.3,z:-1.1,r:.02});kutu(2.6,.1,1.5,'#34494F',{ana:g,y:2.6,z:-1.1,r:.02});kutu(2.6,.1,1.5,'#4A3A30',{ana:g,y:.3,z:-1.1,r:.02});
 // ic raflar ve altinlar
 for(let k=0;k<3;k++){kutu(2.3,.05,1.1,'#8A6A4A',{ana:g,y:.45+k*.7,z:-1.1,r:.01});kulceYigini(g,{x:-.55,y:.5+k*.7,z:-1.05,n:3});paraKulesi(g,{x:.45,y:.5+k*.7,z:-1,n:6+k*2});paraKulesi(g,{x:.8,y:.5+k*.7,z:-1.2,n:9-k})}
 const l=new THREE.PointLight(0xFFC870,6,3,1.5);l.position.set(0,2,-.6);g.add(l);
 // kapi cercevesi
 const halka=new THREE.Mesh(new THREE.TorusGeometry(1.5,.14,20,64),mat('#B9C4C4',{metalness:.7,roughness:.35}));halka.position.set(0,1.5,.02);halka.castShadow=true;g.add(halka);
 // kapak (acik, sola donmus)
 const kp=grup({ana:g,x:-1.45,y:1.5,z:.1});const disk=silindir(1.38,1.38,.36,'#9FB0B0',{ana:kp,rx:Math.PI/2,m:{metalness:.65,roughness:.35}});disk.position.set(1.38,0,0);
 const tek=new THREE.Mesh(new THREE.TorusGeometry(.42,.06,16,40),mat('#E2B04C',{metalness:.8,roughness:.3}));tek.position.set(1.38,0,.22);kp.add(tek);
 for(let i=0;i<4;i++){const k2=kutu(.08,.42,.08,'#E2B04C',{ana:kp,m:{metalness:.8,roughness:.3}});k2.position.set(1.38,0,.22);k2.geometry.translate(0,0,0);k2.rotation.z=i*Math.PI/4}
 kp.rotation.y=-1.1;g.userData.kapak=kp;
 // zemin
 kutu(8,.1,6,'#5E4A3C',{ana:g,y:-.1,z:1});return g}
// eski araba (sevimli, yuvarlak): yon +x
export function araba(ana,o={}){const g=grup({ana,x:o.x,z:o.z,ry:o.ry});const c=o.renk||'#7FB3A8';
 kutu(2.9,.62,1.45,c,{ana:g,y:.32,r:.26,m:{roughness:.55,metalness:.1}});kutu(1.65,.58,1.3,c,{ana:g,x:-.18,y:.86,r:.28,m:{roughness:.55,metalness:.1}});
 const cam=mat('#8EC3D6',{roughness:.12,metalness:.25});kutu(.06,.42,1.12,'#000',{ana:g,x:.62,y:.94,r:.02,mat:cam,ry:0}).rotation.z=-.35;
 for(const zz of[.655,-.655]){kutu(.55,.34,.02,'#000',{ana:g,x:-.5,y:.98,z:zz,mat:cam,r:.01});kutu(.5,.34,.02,'#000',{ana:g,x:.12,y:.98,z:zz,mat:cam,r:.01})}
 for(const x of[-.95,.95])for(const z of[-.68,.68]){const w=silindir(.3,.3,.24,'#2B2522',{ana:g,x,y:.3,z,rx:Math.PI/2,m:{roughness:.9}});w.position.y=.3;w.geometry.translate(0,-.12,0);
  const j=silindir(.15,.15,.26,'#C9CFCF',{ana:g,x,y:.3,z,rx:Math.PI/2,m:{metalness:.6,roughness:.35}});j.geometry.translate(0,-.13,0)}
 for(const z of[-.45,.45]){kure(.12,'#FFF3C8',{ana:g,x:1.44,y:.55,z,m:{emissive:new THREE.Color('#FFE6A0'),emissiveIntensity:.2}})}
 kutu(.12,.16,1.5,'#C9CFCF',{ana:g,x:1.47,y:.2,r:.06,m:{metalness:.6,roughness:.35}});kutu(.12,.16,1.5,'#C9CFCF',{ana:g,x:-1.47,y:.2,r:.06,m:{metalness:.6,roughness:.35}});
 // pas lekeleri ve gocuk (eski)
 if(o.eski!==false){const P=mat('#9A5A34',{roughness:.95});[[.9,.45,.73,.12],[-1.2,.35,.73,.09],[.2,.28,.73,.07],[-.5,.62,.73,.05]].forEach(([x,y,z,r])=>{const s=kure(r,'#000',{ana:g,x,y,z,mat:P,cast:false});s.scale.set(1.4,1,.15)});
  const toz=tuvalDoku(256,64,(c2)=>{c2.fillStyle='rgba(120,90,60,.0)';c2.fillRect(0,0,256,64)});}
 return g}
export function ev(ana,o={}){const g=grup({ana,x:o.x,z:o.z});const w=o.w||4,h=o.h||4.2,c=o.renk||'#F2B07A';
 kutu(w,h,1.2,c,{ana:g,z:-.6,r:.06});kutu(w+.3,.22,1.5,o.cati||'#B5533C',{ana:g,y:h,z:-.55,r:.08});
 for(let r=0;r<2;r++)for(let i=0;i<2;i++){const x=(i-.5)*w*.5,y=1.05+r*1.75;kutu(.9,1.05,.12,'#FFF4E4',{ana:g,x,y,z:.02,r:.05});kutu(.72,.88,.06,'#000',{ana:g,x,y:y+.085,z:.07,mat:mat(r?'#FFD98A':'#9FD3E6',{roughness:.2,emissive:new THREE.Color(r?'#FFB850':'#000'),emissiveIntensity:r?.25:0}),r:.03});
  kutu(1.05,.08,.24,'#FFF4E4',{ana:g,x,y:y-.06,z:.08,r:.03})}
 return g}
export function agac(ana,o={}){const g=grup({ana,x:o.x,z:o.z});const s=o.s||1;silindir(.12*s,.17*s,1.4*s,'#7A4A30',{ana:g});
 const Y=o.yaprak||['#5FB257','#4E9A4A','#7CC46A'];for(let i=0;i<7;i++){const a=i*2.1;kure(.55*s*(.7+rnd()*.4),Y[i%Y.length],{ana:g,x:Math.cos(a)*.45*s*rnd(),y:(1.6+rnd()*.9)*s,z:Math.sin(a)*.4*s*rnd(),m:{roughness:.8}})}
 g.userData.her=t=>{g.rotation.z=.012*Math.sin(t*.9+(o.x||0))};return g}
export function sokakLambasi(ana,o={}){const g=grup({ana,x:o.x,z:o.z});silindir(.05,.07,3,'#2F3A3A',{ana:g});kutu(.5,.05,.12,'#2F3A3A',{ana:g,x:.2,y:3,r:.02});
 kure(.13,'#FFE7B0',{ana:g,x:.42,y:2.9,m:{emissive:new THREE.Color(o.yanik?'#FFC060':'#000'),emissiveIntensity:o.yanik?1:0}});return g}
// kombi: ekranli; g.userData.derece(t) ile sicaklik yazisi
export function kombi(ana,o={}){const g=grup({ana,x:o.x,y:o.y,z:o.z});kutu(.62,.9,.3,'#FBF6EE',{ana:g,r:.06});silindir(.03,.03,.4,'#C9CFCF',{ana:g,x:-.15,y:-.4,m:{metalness:.6}});silindir(.03,.03,.4,'#C9CFCF',{ana:g,x:.15,y:-.4,m:{metalness:.6}});
 let son=null;const tx=tuvalDoku(256,128,()=>{});const ek=levha(.36,.18,tx,{ana:g,basic:true,y:.58,z:.155});
 g.userData.her=t=>{const d=Math.round(o.derece?o.derece(t):22);if(d===son)return;son=d;const c=tx.__g;const sog=d<19;c.fillStyle=sog?'#173C6A':'#5A1E10';c.fillRect(0,0,256,128);
  c.fillStyle=sog?'#8FD0FF':'#FFB25A';c.font='900 96px Frau';c.textAlign='center';c.textBaseline='middle';c.fillText(d+'°',128,70);tx.needsUpdate=true};g.userData.her(0);
 kure(.05,'#E2582A',{ana:g,x:.2,y:.25,z:.15});kure(.05,'#2E8C82',{ana:g,x:.06,y:.25,z:.15});return g}
export function radyator(ana,o={}){const g=grup({ana,x:o.x,y:o.y||.2,z:o.z});for(let i=0;i<(o.n||10);i++)kutu(.09,.62,.12,'#FBF6EE',{ana:g,x:(i-(o.n||10)/2)*.11,r:.04});return g}
// tabela/levha uzerinde yazi (rounded panel)
export function tabela(ana,o={}){const g=grup({ana,x:o.x,y:o.y,z:o.z,ry:o.ry,rz:o.rz});const w=o.w||2,h=o.h||.8;kutu(w,h,.12,o.kenar||'#3A2214',{ana:g,y:-h/2,r:.08});
 const tx=tuvalDoku(1024,Math.round(1024*h/w),(c,W,H)=>{c.fillStyle=o.renk||'#FFF7E8';yRect(c,0,0,W,H,40);c.fill();c.fillStyle=o.yaziRenk||'#3A2214';c.textAlign='center';c.textBaseline='middle';
  let fs=o.fs||H*.55;c.font=`900 ${fs}px Frau`;while(c.measureText(o.yazi).width>W*.88)c.font=`900 ${fs-=4}px Frau`;c.fillText(o.yazi,W/2,H*(o.alt?.42:.53));
  if(o.alt){c.font=`800 ${H*.2}px Bric`;c.globalAlpha=.7;c.fillText(o.alt,W/2,H*.8)}});
 levha(w-.12,h-.12,tx,{ana:g,z:.065,rough:.7});return g}
export function poster(ana,o={}){const g=grup({ana,x:o.x,y:o.y,z:o.z,rz:o.rz});const w=o.w||.9,h=o.h||1.2;
 const tx=tuvalDoku(400,540,(c,W,H)=>{const l=c.createLinearGradient(0,0,0,H);l.addColorStop(0,'#F7B267');l.addColorStop(.55,'#F4845F');l.addColorStop(.56,'#3FA7A0');l.addColorStop(1,'#2A7F7A');c.fillStyle=l;c.fillRect(0,0,W,H);
  c.fillStyle='#FFE08A';c.beginPath();c.arc(W/2,H*.5,70,Math.PI,0);c.fill();c.fillStyle='#2E5E4A';c.beginPath();c.moveTo(60,H*.56);c.quadraticCurveTo(80,H*.3,40,H*.25);c.lineTo(70,H*.56);c.fill();
  c.fillStyle='#FFF7E8';c.font='900 78px Frau';c.textAlign='center';c.fillText(o.yazi||'TATİL',W/2,110);
  // solukluk + toz
  c.fillStyle='rgba(235,225,205,.38)';c.fillRect(0,0,W,H);for(let i=0;i<300;i++){c.fillStyle=`rgba(120,100,80,${rnd()*.18})`;c.fillRect(rnd()*W,rnd()*H,2,2)}
  // orumcek agi
  c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=2;for(let a=0;a<6;a++){c.beginPath();c.moveTo(W,0);c.lineTo(W-Math.cos(a*.3)*150,Math.sin(a*.3)*150);c.stroke()}for(let r=30;r<150;r+=28){c.beginPath();c.arc(W,0,r,Math.PI/2,Math.PI);c.stroke()}});
 levha(w,h,tx,{ana:g,rough:.85});kure(.025,'#E2582A',{ana:g,y:h/2-.05,z:.02});return g}
// buhar/nefes bulutu: kucuk kureler, her(t)
export function nefes(ana,o={}){const g=grup({ana,x:o.x,y:o.y,z:o.z});const B=[];for(let i=0;i<5;i++){const k=kure(.06,'#FFFFFF',{ana:g,cast:false,m:{transparent:true,opacity:0,roughness:1}});k.material=k.material.clone();B.push(k)}
 g.userData.her=t=>{B.forEach((b,i)=>{const per=o.per||1.8,u=((t+i*.12)%per)/per;const on=(o.t0===undefined||t>o.t0)&&(o.t1===undefined||t<o.t1);
  b.visible=on&&u<.6;const k=u/.6;b.position.set(k*.35+(i-2)*.02,k*.18+Math.sin(i)*.02,0);b.scale.setScalar(.5+k*1.6);b.material.opacity=.7*(1-k)})};return g}
