// VIDEO 2 - 30 sn CIZGI FILM TESTI: maskotlar (ayi = parasi olup yokluk icinde yasayan kisi, boga = soruyu soran/yorumlayan) + yumusak 3B mekanlar.
// Palet "safran-mercan": safran sari, mercan, turkuaz, erik, sicak ahsap.
import {VIDEO,OVL,THREE,lin,eio,mix,kutu,silindir,kure,grup,levha,tuvalDoku,mat} from './cf.js';
import * as E from './esyalar.js';
const CUES=(window.CUES_V||[]).filter(c=>c[0]<29.3).map(c=>[c[0],Math.min(c[1],29.35),c[2]]);
const SOGUK=0xC8DAFF;
// ---------- S1: ev ofisi, iyi kazaniyor ----------
const S1={t:[0,5.74],arka:'#F3B562',
 kur(sc){E.isik(sc,{gunes:[-5,6,5],guc:2.4,ortam:1.05,lambalar:[{p:[2.6,1.8,-2.6],renk:0xFFB060,guc:4}]});
  E.oda(sc,{w:10,d:6,h:3.6,duvar:'#F2A65A',zemin:'#B9784A',parke:1,desen:'nokta',desenRenk:'rgba(255,240,215,.16)'});
  E.pencere(sc,{x:-2.2,y:2.05,z:-4.4,w:1.9,h:1.5,manzara:'gunduz',perde:'#E2582A'});
  E.kitaplik(sc,{x:3.3,z:-4.2,w:1.6,h:2.5});E.cerceve(sc,{x:.4,y:2.75,z:-4.35,w:.8,h:.6,konu:'dag'});E.cerceve(sc,{x:1.35,y:2.6,z:-4.35,w:.5,h:.62,konu:'soyut',rz:.04});
  E.bitki(sc,{x:-4.1,z:-3.6,s:1.5});E.lamba(sc,{x:2.2,z:-3.2,yanik:1});E.hali(sc,{x:0,z:-1.2,rx:2.4,rz:1.3,renk:'#2E8C82',renk2:'#55B3A6'});
  E.masa(sc,{x:0,z:-1.6,w:2.4,d:1,renk:'#C98448',cekmece:1});
  // masa ustu
  silindir(.07,.06,.16,'#E2582A',{ana:sc,x:-.85,y:.78,z:-1.45});kure(.05,'#FFF',{ana:sc,x:-.85,y:.97,z:-1.45,m:{transparent:true,opacity:.35}});
  E.bitki(sc,{x:.9,z:-1.75,s:.45,n:6}).position.y=.78;
  // para (zipla)
  const P=[];for(let i=0;i<5;i++){const p=E.para(sc,{x:.35+i*.14,y:.95,z:-1.25,r:.11});p.visible=false;P.push(p)}
  return {her(t){P.forEach((p,i)=>{const t0=3.15+i*.13,u=lin(t,t0,t0+.55);p.visible=t>t0;const y=.8+.06+Math.sin(Math.PI*Math.min(u,1))*.55*(1-i*.08);p.position.set(-.15+i*.16,u<1?y:.86+i*0,-1.1);
   p.userData.m.rotation.set(u<1?Math.PI/2+u*8:Math.PI/2,0,u<1?u*3:0);if(u>=1){p.position.y=.81+.018;p.userData.m.rotation.set(0,0,0)}})}}},
 kamera:[[0,[0,1.75,5.2],[0,1.25,-2],30],[2.6,[0,1.55,3.6],[0,1.2,-1.8],30],[5.74,[.35,1.45,3.0],[.1,1.15,-1.6],30]],
 aktor:[{pozlar:[[0,'ayi_laptop_ciddi'],[2.9,'ayi_para_tutan']],p:[0,.55,-2.3],h:1.35,gir:.3,nereden:'alt',zipla:[2.9]}],
 ov:(t)=>OVL.bildirim(t,3.0,5.6,1460,330,'Maaş yattı','+₺95.000','örnek rakam')+OVL.etiket(t,.9,2.7,1420,300,'İyi kazanıyor',{rot:-3})};
// ---------- S2: kasa, para hesapta duruyor ----------
const S2={t:[5.74,7.42],arka:'#3B2A2A',env:.5,
 kur(sc){E.isik(sc,{gunes:[-3,6,6],guc:2.2,ortam:.8,renk:0xFFD9A8,lambalar:[{p:[0,2.6,1.2],renk:0xFFC27A,guc:5}]});
  const k=E.kasa(sc,{x:0,z:0,renk:'#2E8C82'});kutu(2.4,.95,.5,'#C98448',{ana:sc,x:1.7,z:1.3,r:.06});
  return {her(t){k.userData.kapak.rotation.y=-mix(.25,1.2,eio(lin(t,5.74,6.6)))}}},
 kamera:[[5.74,[.9,1.9,7.2],[.3,1.45,-.6],34],[7.42,[.7,1.8,6.2],[.4,1.4,-.6],34]],
 aktor:[{pozlar:[[5.74,'ayi_kenardan_bakan']],p:[1.7,.62,.88],h:1.05,gir:5.95,nereden:'alt',sira:2}],
 ov:(t)=>OVL.sayac(t,5.9,7.42,560,230,'HESAP BAKİYESİ',0,1240000,{on:'₺',sure:1.1,alt:'örnek'})};
// ---------- S3: sokak; eski araba, catlak telefon, tatil yok ----------
const S3={t:[7.42,11.34],arka:'#9FD8F2',sis:['#BFE6F7',14,40],
 kur(sc){E.isik(sc,{gunes:[-6,9,5],guc:2.6,ortam:1.15,alan:10});
  const gok=levha(60,22,(()=>{const t=tuvalDoku(8,256,(c,W,H)=>{const l=c.createLinearGradient(0,0,0,H);l.addColorStop(0,'#69B9E8');l.addColorStop(1,'#FFE7C2');c.fillStyle=l;c.fillRect(0,0,W,H)});return t})(),{ana:sc,basic:true,y:9,z:-14});
  kutu(40,.12,20,'#8FC46A',{ana:sc,y:-.12,z:-6});kutu(40,.14,4.2,'#B7AFA4',{ana:sc,y:-.1,z:1.6,r:.02});kutu(40,.2,2.4,'#E7D7BE',{ana:sc,y:-.05,z:-1.6,r:.04});
  for(let i=-6;i<7;i++)kutu(1.2,.02,.16,'#FFF6E0',{ana:sc,x:i*2.6,y:.05,z:2.2,cast:false});
  E.ev(sc,{x:-.6,z:-3.4,w:5,h:4.4,renk:'#F2B07A',cati:'#B5533C'});E.ev(sc,{x:-6,z:-3.6,w:4.2,h:3.8,renk:'#8FC9B8',cati:'#3E6FB0'});E.ev(sc,{x:5,z:-3.6,w:4.2,h:5,renk:'#E98AA0',cati:'#8E4E8C'});
  E.agac(sc,{x:3.9,z:-2.2,s:1.1});E.agac(sc,{x:-3.6,z:-2,s:.9,yaprak:['#E9A23B','#F2C14E','#D9822B']});E.sokakLambasi(sc,{x:-2.2,z:-1.3});
  // kapi + tatil posteri cepheye
  kutu(1,1.9,.1,'#8E4E8C',{ana:sc,x:.9,y:0,z:-2.75,r:.05});E.poster(sc,{x:2.15,y:1.4,z:-2.72,w:.95,h:1.25,rz:.05,yazi:'TATİL'});
  E.araba(sc,{x:-.2,z:.15,renk:'#7FB3A8'});
  // araba ustu toz yapragi
  return {}},
 kamera:[[7.42,[-.2,2.0,7.6],[-.1,1.0,-.5],34],[8.7,[-.1,1.9,7.0],[0,1.0,-.5],34],[9.25,[1.0,1.8,3.9],[1.0,1.45,-.6],28],[10.0,[1.05,1.8,3.7],[1.0,1.45,-.6],28],[10.55,[2.9,1.75,1.5],[2.15,1.4,-2.7],32],[11.34,[2.95,1.72,1.3],[2.15,1.4,-2.7],32]],
 aktor:[{pozlar:[[7.42,'ayi_telefona_saskin']],p:[.95,.5,-.8],h:1.3,gir:7.55,cik:10.45,nereden:'alt'}],
 ov:(t,s)=>{const[ax,ay]=s.ekran([-1.3,.9,.86]);const[tx,ty]=s.ekran([1.27,1.42,-.55]);const[px,py]=s.ekran([2.15,1.6,-2.7]);
  return OVL.etiket(t,7.8,9.1,ax,ay-170,'2009 model',{rot:-4})+OVL.halka(t,7.8,9.1,ax,ay,120)+(t>9.4&&t<10.4?OVL.catlak(t,9.45,tx,ty,1.3):'')+OVL.etiket(t,9.5,10.4,tx-330,ty-150,'Çatlak ekran',{rot:3,cls:'kirmizi'})
   +OVL.etiket(t,10.55,11.34,px-380,py-120,'Son tatil: 6 yıl önce',{rot:-3})}};
// ---------- S4: kis aksami, kombi dusuk ----------
const S4={t:[11.34,15.18],arka:'#3A2E4A',
 kur(sc){const I=E.isik(sc,{gunes:[-4,6,5],guc:1.4,ortam:.75,renk:0xFFD0A0,gok:0xE8D8FF,yer:0x4A2A3A,lambalar:[{p:[2.4,1.7,-2.4],renk:0xFFA860,guc:3.2}]});
  E.oda(sc,{w:10,d:6,h:3.6,duvar:'#8E4E8C',zemin:'#7A4A34',parke:1,desen:'serit',desenRenk:'rgba(255,220,240,.07)'});
  E.pencere(sc,{x:-2.3,y:2.0,z:-4.4,w:1.8,h:1.5,manzara:'kar',perde:'#F2B544'});
  const k=E.kombi(sc,{x:1.6,y:1.7,z:-4.3,derece:t=>mix(22,16,eio(lin(t,12.3,14.1)))});E.radyator(sc,{x:-2.3,y:.15,z:-4.3});
  E.kanepe(sc,{x:0,z:-2.4,w:2.7,renk:'#E2582A',yastik:'#2E8C82'});E.lamba(sc,{x:2.6,z:-3.3,yanik:1,renk:'#FFD7A0'});E.hali(sc,{x:0,z:-1.1,rx:2.2,rz:1.1,renk:'#F2B544',renk2:'#E98A5A'});
  E.cerceve(sc,{x:-.2,y:2.8,z:-4.35,w:.9,h:.6,konu:'soyut'});E.bitki(sc,{x:-4,z:-3.6,s:1.3});
  // sehpa + cay
  E.masa(sc,{x:0,z:-.95,w:1.3,d:.6,h:.42,renk:'#C98448'});silindir(.06,.05,.13,'#FFF4E4',{ana:sc,x:.25,y:.42,z:-.9});
  kutu(1.5,.36,.34,'#F2E3C8',{ana:sc,x:0,y:.5,z:-1.95,r:.14,m:{roughness:.95}});const nf=E.nefes(sc,{x:.12,y:1.4,z:-1.9,t0:12.4});
  return {her(t){const k2=eio(lin(t,12.3,14.3));I.d.color.set(new THREE.Color(0xFFD0A0).lerp(new THREE.Color(0x9FB8FF),k2));I.h.color.set(new THREE.Color(0xE8D8FF).lerp(new THREE.Color(0xB8D0FF),k2));
   I.L[0].intensity=mix(3.2,1.2,k2);sc.background=new THREE.Color('#3A2E4A').lerp(new THREE.Color('#2A3654'),k2)}}},
 kamera:[[11.34,[0,1.75,5.6],[0,1.3,-2.4],32],[12.2,[.5,1.8,4.4],[1.0,1.6,-3.6],30],[13.9,[.6,1.8,4.1],[1.0,1.6,-3.6],30],[15.18,[0,1.6,4.8],[0,1.2,-2.2],30]],
 aktor:[{pozlar:[[11.34,'ayi_bikkin_kollar_kavusuk'],[13.6,'ayi_kollar_kavusuk_kizgin']],p:[0,.55,-2.2],h:1.25,gir:11.5,nereden:'alt',titre:[12.6,15.2],renk:t=>new THREE.Color(0xffffff).lerp(new THREE.Color(SOGUK),eio(lin(t,12.3,14.3))).getHex()}],
 ov:(t,s)=>{const[kx,ky]=s.ekran([1.6,2.25,-4.15]);return OVL.halka(t,12.4,14.3,kx,ky,150)+OVL.etiket(t,12.6,14.3,kx-330,ky-40,'Fatura az gelsin…',{cls:'mavi',rot:-3})}};
// ---------- S5: stüdyo, zengin mi fakir mi? (boga) ----------
const S5={t:[15.18,19.4],arka:'#F2A65A',
 kur(sc){E.isik(sc,{gunes:[-4,7,6],guc:2.3,ortam:1.05,lambalar:[{p:[-3,2.5,-1],renk:0xFFC27A,guc:4},{p:[3,2.5,-1],renk:0x9FE0D8,guc:3}]});
  kutu(14,.12,9,'#E98A5A',{ana:sc,y:-.12,z:-2});kutu(14,6,.2,'#F2B544',{ana:sc,z:-4.6,cast:false});
  // sahne zemini: yuvarlak podyum + isik daireleri
  silindir(2.2,2.3,.25,'#FFF1DE',{ana:sc,z:-1.6,seg:64});silindir(1.9,1.9,.26,'#E2582A',{ana:sc,z:-1.6,seg:64}).scale.set(1,1,1);
  for(let i=0;i<7;i++){const a=(i/6-.5)*2.6;kure(.12,'#FFE6A0',{ana:sc,x:Math.sin(a)*5.5,y:3.6-Math.abs(Math.sin(a))*.6,z:-4.4,m:{emissive:new THREE.Color('#FFC060'),emissiveIntensity:.8}})}
  const z=E.tabela(sc,{x:-2.4,y:2.5,z:-3.2,w:2.1,h:.85,yazi:'ZENGİN',renk:'#FFE08A',yaziRenk:'#7A4A08',ry:.22});
  const f=E.tabela(sc,{x:2.4,y:2.5,z:-3.2,w:2.1,h:.85,yazi:'FAKİR',renk:'#CFE3F2',yaziRenk:'#24466E',ry:-.22});
  kutu(.08,2.1,.08,'#3A2214',{ana:sc,x:-2.4,z:-3.2,r:.02});kutu(.08,2.1,.08,'#3A2214',{ana:sc,x:2.4,z:-3.2,r:.02});
  kutu(1.5,1.05,.7,'#3A2214',{ana:sc,x:0,y:.25,z:-1.35,r:.12});kutu(1.3,.06,.5,'#E2582A',{ana:sc,x:0,y:1.3,z:-1.3,r:.03});E.paraKulesi(sc,{x:-2.9,y:0,z:-2.4,n:10});E.kulceYigini(sc,{x:-2,y:0,z:-2.2,n:2});
  return {her(t){const a=lin(t,16.6,17.2),b=lin(t,17.4,18.0);z.rotation.z=.04*Math.sin(t*2)*(a>0?1:0);z.scale.setScalar(Math.max(.001,E2(a)));f.scale.setScalar(Math.max(.001,E2(b)));f.rotation.z=-.04*Math.sin(t*2)}}},
 kamera:[[15.18,[0,1.7,6.4],[0,1.5,-2],30],[19.4,[0,1.65,5.4],[0,1.55,-2],30]],
 aktor:[{pozlar:[[15.18,'boga_cene_dusunceli'],[16.64,'boga_supheci_dusunceli'],[18.3,'boga_omuz_silken']],p:[0,1.0,-1.9],h:1.75,gir:15.35,nereden:'alt',zipla:[18.3]}],
 ov:(t)=>OVL.soru(t,16.7,19.3,1230,250,1)+OVL.soru(t,17.0,19.3,690,300,.7)};
function E2(x){x=Math.max(0,Math.min(1,x));const c=1.9;return x<=0?0:1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)}
// ---------- S6: bolunmus ekran: hesap zengin / hayat soguk ----------
const SOL={arka:'#3B2A2A',env:.5,kur(sc){E.isik(sc,{gunes:[-3,6,6],guc:2.2,ortam:.9,lambalar:[{p:[0,2.6,1.2],renk:0xFFC27A,guc:5}]});const k=E.kasa(sc,{renk:'#2E8C82'});k.userData.kapak.rotation.y=-1.25;kutu(2.6,.9,.5,'#C98448',{ana:sc,x:0,z:1.3,r:.06});return{}},
 kamera:[[19.4,[0,1.55,4.6],[0,1.35,-.4],40],[23.2,[0,1.5,4.1],[0,1.35,-.4],40]],aktor:[{pozlar:[[19.4,'ayi_para_yelpazeli']],p:[0,.55,.85],h:1.2,gir:19.6,nereden:'alt'}]};
const SAG={arka:'#2A3654',kur(sc){E.isik(sc,{gunes:[-4,6,5],guc:1.2,ortam:.8,renk:0xA8C0FF,gok:0xB8D0FF,yer:0x2A2A4A});E.oda(sc,{w:8,d:6,h:3.6,duvar:'#5E5A86',zemin:'#5A4A54'});
  E.pencere(sc,{x:-1.2,y:2.0,z:-4.4,w:1.6,h:1.4,manzara:'kar',perde:'#B8A060'});E.kombi(sc,{x:1.5,y:1.7,z:-4.3,derece:()=>16});E.kanepe(sc,{x:0,z:-2.4,w:2.6,renk:'#9A5A4A'});
  kutu(1.5,.36,.34,'#D8CDBE',{ana:sc,x:0,y:.5,z:-1.95,r:.14,m:{roughness:.95}});E.nefes(sc,{x:.1,y:1.4,z:-1.9});return{}},
 kamera:[[19.4,[0,1.55,3.8],[0,1.25,-2.4],40],[23.2,[0,1.5,3.4],[0,1.25,-2.4],40]],aktor:[{pozlar:[[19.4,'ayi_hungur_aglayan']],p:[0,.55,-2.2],h:1.2,gir:21.2,nereden:'alt',titre:[21.4,23.3],renk:SOGUK}]};
const S6={t:[19.4,23.18],bol:[{sahne:SOL,rect:[0,0,955,1080]},{sahne:SAG,rect:[965,0,955,1080],t0:20.9}],bolRenk:0x3A2214,
 ov:(t)=>OVL.etiket(t,19.75,23.18,478,170,'Hesaba bak: *zengin*',{rot:-3})+OVL.etiket(t,21.25,23.18,1440,170,'Hayata bak: yokluk',{rot:3,cls:'mavi'})};
// ---------- S7: konu basligi ----------
const S7={t:[23.18,29.4],arka:'#E98A5A',
 kur(sc){E.isik(sc,{gunes:[-4,7,6],guc:2.4,ortam:1.05,lambalar:[{p:[0,2.8,-1],renk:0xFFC27A,guc:4}]});
  kutu(14,.12,9,'#B9784A',{ana:sc,y:-.12,z:-2});E.oda(sc,{w:14,d:6,h:5,duvar:'#2E8C82',zemin:'#B9784A',desen:'nokta',desenRenk:'rgba(255,255,255,.08)'});
  const pano=E.tabela(sc,{x:0,y:3.05,z:-3.6,w:4.4,h:1.6,yazi:'Parası var, hayatı yok',alt:'Bu videonun konusu',renk:'#FFF7E8'});
  E.bitki(sc,{x:-4.3,z:-3.4,s:1.6});E.bitki(sc,{x:4.3,z:-3.4,s:1.4});E.lamba(sc,{x:3.2,z:-3.6,yanik:1});E.hali(sc,{x:0,z:-1.4,rx:3,rz:1.2,renk:'#F2B544',renk2:'#E2582A'});
  kutu(6.2,.9,.8,'#FFF1DE',{ana:sc,x:0,y:0,z:-.7,r:.18});kutu(6.3,.12,.9,'#E2582A',{ana:sc,x:0,y:.88,z:-.7,r:.05});kutu(6.24,.14,.05,'#2E8C82',{ana:sc,x:0,y:.36,z:-.28,r:.03});for(let i=0;i<9;i++)kure(.06,['#F2B544','#E2582A','#8E4E8C'][i%3],{ana:sc,x:-2.8+i*.7,y:.62,z:-.28});E.paraKulesi(sc,{x:-.5,y:1.0,z:-.6,n:7});E.kanepe(sc,{x:-2.9,z:-2.9,w:2,renk:'#8E4E8C',ry:.3});
  return {her(t){const k=E2(lin(t,23.5,24.1));pano.scale.setScalar(Math.max(.001,k));pano.rotation.z=.02*Math.sin(t*1.6)}}},
 kamera:[[23.18,[0,1.9,7.2],[0,2,-2],32],[25,[0,1.85,6.6],[0,1.95,-2],32],[28.0,[.4,1.7,5.6],[.4,1.75,-2],32],[29.4,[.6,1.65,5.2],[.6,1.7,-2],32]],
 aktor:[{pozlar:[[23.18,'boga_yana_isaret'],[24.9,'boga_kollar_kavusuk_ozguvenli'],[28.1,'boga_cene_dusunceli2']],p:[-1.7,.55,-1.35],h:1.75,gir:23.4,nereden:'sol',zipla:[24.9]},
  {pozlar:[[24.9,'ayi_alnina_el_yorgun'],[28.1,'ayi_buyutec']],p:[1.9,.55,-1.35],h:1.65,gir:25.0,nereden:'sag',zipla:[28.1]}],
 ov:(t)=>OVL.etiket(t,28.2,29.4,1360,560,'Psikoloji ne diyor?',{rot:-3})};
await VIDEO({dur:29.4,cues:CUES,sahneler:[S1,S2,S3,S4,S5,S6,S7]});
