// ORNEK 1: video2 canli testi (Tarz H) sahne verisiyle yeniden kuruldu. Elle yazilan sH.js ile karsilastirma icin.
// Yeni videoda bu dosyayi kopyalama; yeni mekan, yeni karakter, yeni palet sec (cesitlilik kurali).
(function(){
const TERRA='#D2603F';
// --- mekan kaliplari (bu videoya ozel; baska videoda yeniden dizilir) ---
function sokak(o={}){const dusk=o.dusk;const M=[['gokyuzu',{mod:dusk?'gunbatimi':'gunduz',gunes:!dusk}],['siluet',{renk:dusk?'#5C4E7E':null}]];
 [[0,330],[330,300],[630,360],[990,320],[1310,300],[1610,320]].forEach(([x,w],i)=>M.push(['apartman',{x,y:790,w,h:i%2?640:590,i,isik:dusk?1:0}]));
 M.push(['camasir',{x:650,y:330,w:300}],['dukkan',{x:990,y:600,tabela:'BAKKAL'}],['kaldirim',{x:0,y:790}],['agac',{x:560,y:790,govde:260}],['fener',{x:1560,y:790,yanik:dusk}],
  ['kedi',{x:400,y:790,s:.7}],['guvercin',{x:1340,y:845}],['insan',{x:1760,y:800,s:.9,renk:'#2F8C88',eylem:'top',faz:3}],
  ['insan',{x:450,y:470,s:1.1,renk:'#8B5A86',eylem:'sulama',faz:1}],['insan',{x:1250,y:780,s:1.2,renk:'#2F7A4A',eylem:'canta',faz:2}],['araba',{x:220,y:959,durum:'eski'}]);
 return M}
function salon(cold,kombi){const c=typeof cold=='function'?cold:()=>cold;return {
 mekan:[['duvar',{w:1920,h:800,desen:'cizgi_nokta'}],['zemin',{y:800,tur:'parke'}],['hali',{x:820,y:930}],
  ['pencere',{x:1090,y:150,manzara:t=>c(t)>0?'kar':'gunduz'}],['radyator',{x:1150,y:640}],['raf',{x:225,y:780}],
  ['takvim',{x:470,y:200,rot:-2,cizik:K.s2_strike}],['saat',{x:900,y:170}],['tablo',{x:620,y:290,rot:1.5,konu:'dag'}],['tablo',{x:820,y:300,w:120,h:150,rot:-2,konu:'aile',cerceve:'#E9A93A',zemin:'#FFF2DA'}],
  ['kombi',{x:1640,y:230,sic:kombi||22}],['bitki',{x:1800,y:800}],['lamba',{x:1070,y:790,yanik:t=>c(t)>.5?.5:1,yay:t=>c(t)>.5?60:160}],['kanepe',{x:750,y:810}],
  ['kedi',{x:1040,y:640,s:.62,kivrik:1,titre:t=>c(t)>.5}]],
 on:[t=>c(t)>.5?`<g transform="translate(740 700)"><g filter="url(#aCut)"><path d="M-150 20 Q-170 -60 -80 -70 Q0 -50 80 -70 Q170 -60 150 20 L170 110 L-170 110Z" fill="#7A9CC6"/></g><path d="M-150 20 Q-170 -60 -80 -70 Q0 -50 80 -70 Q170 -60 150 20 L170 110 L-170 110Z" fill="url(#eKnit)"/><circle cx="-34" cy="-50" r="14" fill="#E9B48E"/><circle cx="34" cy="-50" r="14" fill="#E9B48E"/></g>`:'',
  ['masa',{x:810,y:956,tur:'sehpa'}],['dergi',{x:695,y:850}],['telefon',{x:830,y:846,durum:'catlak'}],['fincan',{x:960,y:842,tur:'cay'}],['kumanda',{x:925,y:846}],['terlik',{x:590,y:1000}]]}}
const kemalOtur=(o)=>({k:'kemal',x:740,y:715,s:1.05,o:Object.assign({sit:1},o)});
const S2=salon(0),cold3=t=>eio(lin(t,11.4,12.4)),temp3=t=>mix(22,17,eio(lin(t,K.s3_c0,K.s3_c1)));const S3=salon(cold3,temp3);
const S5=salon(1,17);
VIDEO({id:'V2',palet:'kayisi',dur:29.4,cues:CUES,
 kisiler:{kemal:{}},
 sahneler:[
 {ad:'sokak',t:[0,5.7],mekan:sokak(),
  kisiler:[{k:'kemal',y:790,s:1.15,ayakta:1,yuru:[.4,2.3,-120,760],o:{expr:[[0,'calm'],[3.2,'smile']],bag:1,arm:[[0,'down'],[2.3,'wave'],[3,'down']]}}],
  kamera:[[0,960,540,1.12],[2.6,820,560,1.22],[5.7,860,560,1.18]],
  olay:[[K.s1_bar1-.2,'cubuk',[1340,300],[['ortalama',150],['Kemal',390]],{baslik:'Maaş yattı',alt:'Kemal · örnek karakter',max:390,gecikmeler:[0,K.s1_bar2-K.s1_bar1]}]],
  maskot:[{who:'bull',ex:'happy',hR:'thumb',fx:'spark',t0:4.2,t1:5.35,x:1720,y:880,s:.6,from:'r'}],
  ses:[[.4,'softpop2',-22],[3.35,'rise2',-21]]},
 {ad:'salon',t:[5.7,11.4],mekan:S2.mekan,on:S2.on,kisiler:[kemalOtur({expr:'calm',arm:'down'})],
  kamera:[[5.7,960,560,1.0],[6.2,820,600,1.08],[7.4,820,600,1.08],[7.9,1300,420,1.45],[8.6,1300,420,1.45],[9.0,840,800,1.55],[9.7,840,800,1.55],[10.1,560,330,1.6],[11.4,560,330,1.6]],
  olay:[[K.s2_card,'sayac',[560,300],['HESAPTA DURUYOR · ÖRNEK',4850000],{t1:7.45,sure:K.s2_c1-K.s2_c0,gecik:K.s2_c0-K.s2_card}],
   [K.s2_car,'vurgu',[1340,540,110],'2011 model',{t1:K.s2_phone-.2,ly:430}],
   [K.s2_phone,'vurgu',[830,846,80],'ekran çatlak',{t1:K.s2_trip-.2,ly:960}],
   [K.s2_trip,'vurgu',[555,310,140],'son tatil',{ly:500}]],
  ses:[[8.85,'crack',-21]]},
 {ad:'salon_soguk',t:[11.4,15.25],mekan:S3.mekan,on:S3.on,soguk:cold3,
  kisiler:[kemalOtur({expr:t=>t>14.4?'shiver':'worry',arm:'down',hat:t=>cold3(t)>.5,shiver:t=>cold3(t)>.5,breath:t=>cold3(t)>.5})],
  kamera:[[11.4,960,540,1.0],[11.9,1735,390,1.8],[14.3,1735,390,1.8],[14.9,860,620,1.05],[15.25,860,620,1.05]],
  maskot:[{who:'bear',ex:'worry',hL:'face',fx:'sweat',t0:13.4,t1:14.9,x:260,y:860,s:.66,from:'l'}],
  ses:[[11.9,'whooshS',-26],...[12.6,13,13.4,13.8,14.2].map(t=>[t,'click',-17])]},
 {ad:'park',t:[15.25,19.6],
  mekan:[['gokyuzu',{bulut:0,gunes:false}],['tepe',{renk:'#7FB35A'}],...[[160,600,1.1],[420,560,.8],[1500,570,1],[1780,610,1.2],[1180,540,.7]].map(([x,y,s],i)=>['agac',{x,y:y+190*s,s,govde:200,i:[0,1,2,1,0][i],faz:i}]),
   t=>'<path d="M760 1080 Q860 820 960 700 Q1060 820 1160 1080Z" fill="#E8CFA2"/>',
   ['bank',{x:330,y:882}],['seyyar',{x:1560,y:892}],['insan',{x:1700,y:900,s:1.2,renk:'#2F7A4A',faz:4}],['insan',{x:560,y:880,s:.9,renk:'#F08A6C',eylem:'balon',faz:5}],
   ['guvercin',{x:1160,y:960,n:4,ara:60,karisik:1}],['yaprak',{}],['tabela',{x:960,y:900}]],
  kisiler:[{k:'kemal',x:1480,y:1000,s:1.25,ayakta:1,o:{expr:'think',arm:'scratch',look:-1,bag:1}}],
  kamera:[[15.25,960,540,1.0],[19.6,960,560,1.06]],
  olay:[[K.s4_r,'ok',[960,540],'ZENGİN',{yon:'sol'}],[K.s4_f,'ok',[960,660],'FAKİR',{yon:'sag'}]]},
 {ad:'karsilastirma',t:[19.6,23.2],bol:{parcalar:[
   {x0:0,w:960,t0:K.s5_l,baslik:'Hesabına bakarsan… zengin',tr:'translate(-60 40) scale(.95)',sahne:{
     mekan:[t=>'<defs><radialGradient id="kG" cx="50%" cy="45%" r="70%"><stop offset="0" stop-color="#FFE8A8"/><stop offset="1" stop-color="#E5A43A"/></radialGradient></defs><rect width="1920" height="1080" fill="url(#kG)"/><rect y="780" width="1920" height="300" fill="#B9822E"/>'+[...Array(8)].map((_,i)=>`<rect x="${i*250+20}" y="140" width="40" height="640" fill="#D99A3A" opacity=".5"/>`).join(''),
      ['kasa_kapagi',{x:520,y:470}],['altin',{x:440,y:800}]],ton:false}},
   {x0:960,w:960,t0:K.s5_r,baslik:'Hayatına bakarsan…',tr:'translate(960 0) translate(480 540) scale(.95) translate(-760 -660)',sahne:{mekan:S5.mekan,on:S5.on,soguk:1,kisiler:[kemalOtur({expr:'worry'})]}}]},
  olay:[[K.s5_lw,'etiket',[300,860],'₺4.850.000',{font:'Fraunces',fw:900,fs:54,c:'#2F7A4A',bant:false,r:-3}]],
  ses:[[20.0,'ding2',-28]]},
 {ad:'baslik',t:[23.2,29.4],mekan:sokak({dusk:1}),kamera:[[23.2,960,540,1.08],[29.4,960,520,1.16]],
  ekran:t=>'<rect width="1920" height="1080" fill="#2A1E3A" opacity=".35"/>',
  olay:[[K.s6_title,'baslik',null,['Varlık içinde *yokluk*','parası olduğu hâlde yokluk içindeymiş gibi yaşamak','Buna psikoloji ne diyor?'],{karart:false,vurguRenk:TERRA,altT:K.s6_sub,soruT:K.s6_psy}]],
  ses:[[28.15,'ding',-20]]}
 ]});
})();
