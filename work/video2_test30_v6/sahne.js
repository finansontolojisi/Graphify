// Video 2 30 sn test - v6: v5 + maskotlar referans gorsellerinden (maskot_gorsel.js). v5: SICAK KOYU renkler (palet kor) + isik/golge (hacim filtresi, lamba havuzlari, huzme) + 3D vurgu ekleri (Three.js).
// Karakter Levent (orta yas, kivircik sac, hafif sakal-biyik, hardal gomlek, koyu petrol hirka). Mekanlar: aksam mimar atolyesi, gece otopark,
// kis gecesi mutfak, gece pazari, banka kasasi (3D kulce) / soguk mutfak, gece sokak.
(function(){
const BAKIR='#C9703A',HARDAL='#E2A84C',PETROL='#2F4E4A',KREM='#F2E2C4';
const CUES2=(window.CUES_V||[]).filter(c=>c[0]<29.3).map(c=>[c[0],Math.min(c[1],29.35),c[2]]);
const SICAK='#FFC46E';
// ---------- mekanlar ----------
const atolye=()=>[['duvar',{w:1920,h:800,desen:'tugla'}],['pencere',{x:1220,y:130,w:520,h:380,manzara:'gece',icerik:'gokdelen',perdeRenk:'#4E1C20'}],
 ['raf',{x:240,y:800}],['tablo',{x:520,y:170,konu:'soyut',w:170,h:130}],['tablo',{x:740,y:200,konu:'dag',w:130,h:100,rot:-2}],['saat',{x:1000,y:180,r:40}],
 t=>`<g transform="translate(560 330) rotate(-3)"><rect width="260" height="180" fill="${KREM}" opacity=".9"/>${[0,1,2,3].map(i=>`<path d="M20 ${30+i*36} h${180-i*30}" stroke="#3E5E8E" stroke-width="3" opacity=".6"/>`).join('')}<path d="M150 40 l60 0 l0 90 l-60 0Z" stroke="#3E5E8E" stroke-width="3" fill="none" opacity=".6"/></g>`,
 ['zemin',{y:800,tur:'parke'}],['hali',{x:960,y:960,rx:620,ry:70}],['bitki',{x:1830,y:800,tur:'buyuk'}],['lamba',{tur:'ayakli',x:1820-260,y:800,yanik:1}],
 ['sandalye',{x:940,y:930,tur:'ofis',renk:PETROL}]];
const atolyeOn=()=>[['masa',{x:960,y:1010,tur:'calisma',w:560}],['monitor',{x:1170,y:754,grafik:'cik'}],['lamba',{tur:'masa',x:740,y:754,yanik:1}],['fincan',{x:840,y:754,tur:'kahve'}],['kitap_yigini',{x:1060,y:754,n:3}]];
function sokakGece(){return [['gokyuzu',{mod:'gece'}],['siluet',{}],
  ['apartman',{x:-40,y:720,w:620,h:640,i:1,isik:.7}],['apartman',{x:1320,y:720,w:640,h:600,i:4,isik:.7}],
  ['reklam_panosu',{x:960,y:640,w:560,h:250,yazi:'TATİL ZAMANI',renk:'#3A6A64',fs:52}],
  ['zemin',{y:720,h:360,tur:'beton',renk:'#4A3A34',renk2:'#3E302A'}],
  t=>[...Array(6)].map((_,i)=>`<path d="M${120+i*330} 1080 L${200+i*300} 740" stroke="#E8D2A8" stroke-width="8" opacity=".35"/>`).join(''),
  ['araba',{x:1520,y:960,durum:'yeni',renk:'#3E5E8E'}],['fener',{x:300,y:740,yanik:1}],['agac',{x:1880,y:740,tur:'cam',s:.8}],['kedi',{x:180,y:760,s:.55}]]}
const sokakIsik={ortam:.62,renk:'#1E0C10',lambalar:[{x:300,y:430,r:520,guc:.5},{x:960,y:250,r:360,renk:'#9AE0D0',guc:.25},{x:1040,y:760,r:420,guc:.3}],isin:[[300,420,560,1000,230,'#FFD58A',.14]]};
function mutfak(){return {
 mekan:[['duvar',{w:1920,h:800,desen:'karo'}],['pencere',{x:180,y:150,w:420,h:330,manzara:'kar',icerik:'sehir',perdeRenk:'#9A3C34'}],
  ['kombi',{x:1330,y:210,sic:t=>Math.round(mix(22,16,eio(lin(t,12.2,14.2))))}],['raf',{tur:'duvar',x:960,y:340,w:420,esyalar:['kavanoz','fincan','kavanoz','bitki']}],
  ['tezgah',{x:1560,y:1080,w:380,h:380}],['buzdolabi',{x:1820,y:800}],['zemin',{y:800,tur:'karo'}],['lamba',{tur:'sarkit',x:960,y:0,ip:200,yay:320}]],
 on:[['masa',{x:960,y:1040,tur:'yemek'}],['fincan',{x:1080,y:868,tur:'cay'}],['caydanlik',{x:820,y:868}],['fatura',{x:1220,y:1060,aci:6,s:.8}]]}}
const mutfakIsik=c=>({ortam:t=>.5+.2*c(t),renk:'#1E0C10',lambalar:[{x:960,y:600,r:t=>560-120*c(t),guc:t=>.5-.25*c(t)},{x:390,y:320,r:260,renk:'#BFD8F0',guc:.25}]});
function pazar(){return [['gokyuzu',{mod:'gece'}],['siluet',{}],['isik_zinciri',{x:0,y:110}],['isik_zinciri',{x:0,y:200}],
  ['dukkan',{x:80,y:360,tabela:'MANAV',vitrin:'meyve'}],['dukkan',{x:440,y:360,tabela:'FIRIN',vitrin:'firin'}],['dukkan',{x:1160,y:360,tabela:'KURUYEMİŞ',vitrin:'kahve'}],['dukkan',{x:1520,y:360,tabela:'SAHAF',vitrin:'kitap'}],
  ['zemin',{y:600,h:480,tur:'karo',renk:'#5A3A2C',renk2:'#4E3226'}],['seyyar',{x:1700,y:930}],['insan',{x:260,y:800,s:1,eylem:'canta',i:2,faz:1}],['insan',{x:1400,y:780,s:.95,eylem:'telefon',i:5,faz:2}],
  ['kedi',{x:820,y:640,s:.55}]]}
const pazarIsik={ortam:.55,renk:'#1E0C10',lambalar:[{x:240,y:480,r:420,guc:.45},{x:600,y:480,r:380,guc:.4},{x:1320,y:480,r:400,guc:.45},{x:1680,y:480,r:380,guc:.4},{x:960,y:780,r:460,guc:.35}]};
const kasaOda=()=>[t=>'<rect width="1920" height="1080" fill="#3A1E14"/><rect y="800" width="1920" height="280" fill="#24120C"/>'+[...Array(9)].map((_,i)=>`<rect x="${i*220+30}" y="80" width="26" height="720" fill="#5A321E"/>`).join(''),
  ['kasa_kapagi',{x:420,y:440}]];
const kasaIsik={ortam:.5,renk:'#120604',lambalar:[{x:470,y:760,r:520,renk:'#FFD27A',guc:.55}],isin:[[470,-40,470,820,320,'#FFE0A0',.18]]};
// ---------- karakter ----------
const cold3=t=>eio(lin(t,11.4,12.4));const M3=mutfak(),M5=mutfak();
const leventOtur=(o)=>({k:'levent',x:960,y:760,s:1.05,o:Object.assign({sit:1},o)});
VIDEO({id:'V2c',palet:'kor',dur:29.4,cues:CUES2,hacim:true,
 kisiler:{levent:{age:'mid',hairStyle:'curly',hair:'#241510',top:HARDAL,collar:KREM,jacket:PETROL,pattern:'knit',scarf:false,skin:'#D9A07A',shoe:'#3A2015'}},
 uc:[{t:[3.2,5.4],tur:'tek_para',x:1560,y:430,s:.9},
     {t:[K.s2_card,7.45],tur:'para_kulesi',x:1760,y:600,s:1,n:12,sure:1.2},
     {t:[K.s5_l+.2,23.2],tur:'kulce',x:470,y:740,s:.85,golgeY:120}],
 sahneler:[
 {ad:'atolye',t:[0,5.7],mekan:atolye(),on:atolyeOn(),
  kisiler:[leventOtur({x:940,expr:[[0,'calm'],[2.9,'smile']],arm:[[0,'down'],[2.3,'wave'],[3.1,'down']]})].map(k=>Object.assign(k,{x:940,y:740})),
  isik:{ortam:.5,renk:'#1E0C10',lambalar:[{x:780,y:700,r:560,guc:.55},{x:1560,y:520,r:420,guc:.4},{x:1480,y:320,r:300,renk:'#9AB8E0',guc:.2}]},
  kamera:[[0,960,540,1.1],[2.6,900,560,1.18],[5.7,920,560,1.15]],
  olay:[[1.0,'etiket',[940,330],'Levent · örnek karakter',{r:-3,bg:'#FFF1D6',bant:BAKIR,t1:2.7}],
   [K.s1_bar1-.2,'cubuk',[520,300],[['ortalama',150],['Levent',420]],{baslik:'Aylık gelir',alt:'örnek rakamlar',max:420,gecikmeler:[0,K.s1_bar2-K.s1_bar1]}]],
  maskot:[{who:'bull',poz:'boga_basparmak_goz_kirpan',t0:4.2,t1:5.35,x:210,s:.62,from:'l'}],
  ses:[[.4,'softpop2',-22],[3.35,'rise2',-21]]},
 {ad:'otopark',t:[5.7,11.4],mekan:sokakGece(),isik:sokakIsik,
  kisiler:[{k:'levent',x:1040,y:1010,s:1.2,ayakta:1,o:{expr:t=>t>9?'think':'calm',arm:'down',look:-1}}],
  on:[['araba',{x:520,y:1000,durum:'eski',renk:'#B8662C',s:1.15}]],
  kamera:[[5.7,960,560,1.0],[6.2,980,600,1.05],[7.4,980,600,1.05],[7.9,560,780,1.4],[8.5,560,780,1.4],[8.9,1150,760,1.5],[9.6,1150,760,1.5],[10.0,960,360,1.5],[11.4,960,360,1.5]],
  olay:[[K.s2_card,'sayac',[1300,300],['HESAPTA DURUYOR · ÖRNEK',4850000],{t1:7.45,sure:K.s2_c1-K.s2_c0,gecik:K.s2_c0-K.s2_card}],
   [K.s2_car,'vurgu',[540,850,125],'yıllardır aynı araba',{t1:K.s2_phone-.2,ly:690}],
   [K.s2_phone,'vurgu',[1230,800,80],'ekran çatlak',{t1:K.s2_trip-.2,ly:950}],
   [K.s2_trip,'vurgu',[960,235,160],'tatil? yıllar oldu',{ly:440}]],
  ozel:t=>t>K.s2_phone-.1?`<g transform="translate(1230 800) rotate(-12) scale(${Math.min(1,(t-K.s2_phone+.1)*4)})"><circle r="120" fill="#9AE0FF" opacity=".18" filter="url(#soft)"/>${PR.ciz('telefon',t,{x:0,y:0,durum:'catlak',konum:'dik',s:.55})}</g>`:'',
  ses:[[8.85,'crack',-21]]},
 {ad:'mutfak',t:[11.4,15.25],mekan:M3.mekan,on:M3.on,soguk:cold3,isik:mutfakIsik(cold3),
  kisiler:[leventOtur({expr:t=>t>14.2?'shiver':'worry',arm:t=>cold3(t)>.5?'down':'tea',hat:t=>cold3(t)>.5,shiver:t=>cold3(t)>.5,breath:t=>cold3(t)>.5,scarf:'#B8662C'})],
  kamera:[[11.4,960,540,1.0],[11.9,1420,340,1.9],[14.3,1420,340,1.9],[14.8,960,620,1.1],[15.25,960,620,1.1]],
  olay:[[12.6,'etiket',[1180,470],'fatura az gelsin…',{fs:34,r:3,bg:'#E3EEF6',bant:'#7FA6C9',t1:14.3,ekran:false}]],
  maskot:[{who:'bear',pozlar:[[13.4,'ayi_dusunceli'],[14.05,'ayi_alnina_el_yorgun']],t0:13.4,t1:14.9,x:1835,s:.56,from:'r'}],
  ses:[[11.9,'whooshS',-26],...[12.6,13,13.4,13.8,14.2].map(t=>[t,'click',-17])]},
 {ad:'pazar',t:[15.25,19.6],mekan:pazar(),isik:pazarIsik,
  kisiler:[{k:'levent',x:960,y:1020,s:1.25,ayakta:1,o:{expr:'think',arm:'scratch',look:1}}],
  kamera:[[15.25,960,540,1.0],[19.6,960,560,1.06]],
  olay:[[K.s4_r,'ok',[960,400],'ZENGİN',{yon:'sol'}],[K.s4_f,'ok',[960,510],'FAKİR',{yon:'sag'}]]},
 {ad:'karsilastirma',t:[19.6,23.2],bol:{parcalar:[
   {x0:0,w:960,t0:K.s5_l,baslik:'Hesabına bakarsan… zengin',tr:'translate(-40 40) scale(.95)',sahne:{mekan:kasaOda(),isik:kasaIsik,ton:false}},
   {x0:960,w:960,t0:K.s5_r,baslik:'Hayatına bakarsan…',tr:'translate(960 0) translate(480 540) scale(.95) translate(-960 -640)',
    sahne:{mekan:M5.mekan,on:M5.on,soguk:1,isik:mutfakIsik(()=>1),kisiler:[leventOtur({expr:'worry',hat:1,scarf:'#B8662C'})]}}]},
  olay:[[K.s5_lw,'etiket',[300,900],'₺4.850.000',{font:'Fraunces',fw:900,fs:54,c:'#2F7A4A',bant:false,r:-3}]],
  ses:[[20.0,'ding2',-28]]},
 {ad:'baslik',t:[23.2,29.4],mekan:sokakGece(),isik:sokakIsik,kamera:[[23.2,960,540,1.08],[29.4,960,520,1.16]],
  olay:[[K.s6_title,'baslik',null,['Varlık içinde *yokluk*','parası olduğu hâlde yokluk içindeymiş gibi yaşamak','Buna psikoloji ne diyor?'],{karart:false,vurguRenk:'#9A3C34',altT:K.s6_sub,soruT:K.s6_psy}]],
  ses:[[28.15,'ding',-20]]}
 ]});
})();
