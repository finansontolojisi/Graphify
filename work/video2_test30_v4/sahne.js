// Video 2 30 sn test - v4: BAMBASKA gorunum. Palet zeytin; karakter Nihat (orta-ileri yas, gri sakal, gozluk, bordo yelek).
// Mekanlar: esnaf carsisi (gunduz), apartman otoparki (aksam), kis gecesi yatak odasi, mahalle marketi, banka kasasi / soguk oda, gece carsi.
(function(){
const BORDO='#8E2F3A',ZEY='#6E7A3A',KREM='#F6EBD3',GECE='#2C2A4A';
const CUES2=(window.CUES_V||[]).filter(c=>c[0]<29.3).map(c=>[c[0],Math.min(c[1],29.35),c[2]]);
// ---------- mekanlar ----------
function carsi(gece){const M=[['gokyuzu',{mod:gece?'gece':'gunduz',bulut:gece?0:3}],
  t=>`<rect x="0" y="0" width="1920" height="70" fill="${gece?'#3A2E52':'#B9483A'}"/>${[...Array(24)].map((_,i)=>`<path d="M${i*80} 70 q40 34 80 0" fill="${i%2?(gece?'#4A3A66':'#F2D49A'):(gece?'#3A2E52':'#B9483A')}"/>`).join('')}`,
  ['dukkan',{x:40,y:330,tabela:'BAHARAT',vitrin:'meyve',tente:'#C2523C',renk:'#F3E3C4'}],
  ['kuyumcu',{x:400,y:330,renk:'#EFE2C6'}],
  ['dukkan',{x:1180,y:330,tabela:'KAHVECİ',vitrin:'kahve',tente:'#4F7C8A',renk:'#F1DCC0'}],
  ['dukkan',{x:1540,y:330,tabela:'SAHAF',vitrin:'kitap',tente:'#6E7A3A',renk:'#F3E3C4'}],
  t=>`<rect x="760" y="300" width="400" height="260" fill="${gece?'#3A3050':'#D6C08E'}"/><path d="M760 300 Q960 200 1160 300Z" fill="${gece?'#4A3A66':'#B9822E'}"/><rect x="800" y="330" width="320" height="230" rx="150" ry="20" fill="${gece?'#1E1A30':'#5A3A2A'}"/><text x="960" y="290" text-anchor="middle" font-family="Fraunces" font-weight="900" font-size="34" fill="${gece?'#F2D49A':'#5A2A20'}">ESKİ ÇARŞI</text>`,
  ['isik_zinciri',{x:0,y:120}],
  ['zemin',{y:560,h:520,tur:'karo',renk:gece?'#5A4A6A':'#D9B98A',renk2:gece?'#4E4060':'#CFAE7E'}],
  ['doviz_tabelasi',{x:610,y:640,s:.7}],
  ['seyyar',{x:1700,y:900,renk:'#C2523C'}],['kedi',{x:1450,y:640,s:.6}],['guvercin',{x:300,y:960,n:3,ara:50,karisik:1}],
  ['insan',{x:250,y:700,s:.95,eylem:'canta',i:2,faz:1}],['insan',{x:1340,y:690,s:.9,eylem:'telefon',i:5,faz:2}],['insan',{x:1100,y:640,s:.8,eylem:'tepsi',i:3,faz:3}],
  ['bitki',{x:1170,y:640,tur:'buyuk',s:.6}],['cop_kutusu',{x:740,y:660,renk:ZEY}]];
 return M}
function otopark(){return [['gokyuzu',{mod:'gunbatimi',gunesX:1500,gunesY:420}],['siluet',{renk:'#8E5A6A',op:.5}],
  ['apartman',{x:-40,y:720,w:620,h:640,i:1,renk:'#E9C9A0',isik:.4}],['apartman',{x:1320,y:720,w:640,h:600,i:4,renk:'#D9B4A0',isik:.4}],
  ['reklam_panosu',{x:960,y:640,w:560,h:250,yazi:'TATİL ZAMANI',renk:'#4F7C8A',fs:52}],
  ['zemin',{y:720,h:360,tur:'beton',renk:'#9E9A8E',renk2:'#8E8A80'}],
  t=>[...Array(6)].map((_,i)=>`<path d="M${120+i*330} 1080 L${200+i*300} 740" stroke="#F4F1EA" stroke-width="8" opacity=".7"/>`).join(''),
  ['araba',{x:1500,y:960,durum:'yeni',renk:'#4F7C8A'}],['fener',{x:620,y:740,yanik:1}],['agac',{x:1900,y:740,tur:'cam',s:.8}],['kedi',{x:280,y:760,s:.55}]]}
function yatakOdasi(c){return {
 mekan:[['duvar',{w:1920,h:820,desen:'dalga',renk:'#C9C27A',renk2:'#D6D08E'}],['zemin',{y:820,h:260,tur:'tahta'}],
  ['pencere',{x:180,y:150,w:420,h:360,manzara:'kar',icerik:'sehir',perdeRenk:BORDO}],['kombi',{x:1330,y:210,sic:t=>Math.round(mix(22,16,eio(lin(t,12.2,14.2))))}],
  ['gardirop',{x:1760,y:820,renk:'#9B6B44'}],['bitki',{x:1560,y:820,tur:'buyuk',s:.7}],['raf',{tur:'duvar',x:1460,y:560,w:300,esyalar:['kitap','fincan','bitki']}],['tablo',{x:760,y:180,konu:'deniz',w:160,h:120}],['saat',{x:1080,y:220,r:40}],
  ['yatak',{x:1060,y:820,renk:'#B9483A'}],['lamba',{tur:'abajur',x:640,y:720,yanik:t=>c(t)>.5?.4:1}],['hali',{x:960,y:960,rx:560,ry:70,renk:'#4F7C8A'}],
  t=>`<rect x="560" y="720" width="160" height="100" rx="8" fill="#7F5534"/>`],
 on:[['fatura',{x:760,y:1060,aci:-6,s:.9}],['terlik',{x:1300,y:1010}]]}}
function market(){return [['duvar',{w:1920,h:800,desen:'karo',renk:'#F6EBD3',renk2:'#EFE0C0',supurgelik:false}],
  t=>`<rect x="0" y="110" width="1920" height="90" fill="${ZEY}"/><text x="960" y="172" text-anchor="middle" font-family="Fraunces" font-weight="900" font-size="44" fill="${KREM}">MAHALLE MARKETİ</text>`,
  ['market_rafi',{x:300,y:820,w:480}],['market_rafi',{x:820,y:820,w:420,etiket:'%30'}],['market_rafi',{x:1640,y:820,w:480}],
  ['indirim_tabelasi',{x:1180,y:330,s:.8}],['lamba',{tur:'sarkit',x:560,y:200,ip:40}],['lamba',{tur:'sarkit',x:1380,y:200,ip:40}],
  ['zemin',{y:820,h:260,tur:'karo',renk:'#D8CFB8',renk2:'#C9BFA6'}],['kasa',{x:1650,y:1000,renk:'#4F7C8A'}],
  ['insan',{x:160,y:900,s:1,eylem:'canta',i:6,faz:2}],['alisveris_sepeti',{x:1180,y:1010,dolu:0}]]}
function bankaKasasi(){return [t=>'<defs><radialGradient id="zG" cx="50%" cy="40%" r="75%"><stop offset="0" stop-color="#F4E3A8"/><stop offset="1" stop-color="#9E8A3A"/></radialGradient></defs><rect width="1920" height="1080" fill="url(#zG)"/><rect y="800" width="1920" height="280" fill="#6E5A2A"/>'+[...Array(9)].map((_,i)=>`<rect x="${i*220+30}" y="80" width="26" height="720" fill="#C9B26A" opacity=".55"/>`).join(''),
  ['kasa_kapagi',{x:420,y:440}],['altin',{x:300,y:830}],['altin',{x:700,y:840,s:.8}],['para',{x:520,y:860}]]}
// ---------- karakter ----------
const nihat=(x,y,s,o)=>({k:'nihat',x,y,s,o});
const cold3=t=>eio(lin(t,11.4,12.4));const Y3=yatakOdasi(cold3),Y5=yatakOdasi(()=>1);
VIDEO({id:'V2b',palet:'zeytin',dur:29.4,cues:CUES2,
 kisiler:{nihat:{age:'old',glasses:1,hair:'#BDB6AA',top:KREM,collar:'#FFFFFF',jacket:BORDO,pattern:'knit',scarf:false,skin:'#E9B48E',shoe:'#4A2E22'}},
 sahneler:[
 {ad:'carsi',t:[0,5.7],mekan:carsi(0),
  kisiler:[{k:'nihat',y:1000,s:1.2,ayakta:1,yuru:[.3,2.4,2080,1240],o:{expr:[[0,'calm'],[2.9,'smile']],arm:[[0,'down'],[2.4,'wave'],[3.1,'down']],look:-1}}],
  kamera:[[0,960,540,1.12],[2.6,1060,580,1.2],[5.7,1000,560,1.16]],
  olay:[[1.0,'etiket',[1240,440],'Nihat Bey · örnek karakter',{r:-3,bg:'#FFF1D6',bant:BORDO,t1:2.7}],
   [K.s1_bar1-.2,'cubuk',[560,330],[['ortalama',150],['Nihat Bey',420]],{baslik:'Aylık gelir',alt:'örnek rakamlar',max:420,gecikmeler:[0,K.s1_bar2-K.s1_bar1]}]],
  maskot:[{who:'bull',ex:'happy',hR:'thumb',fx:'spark',t0:4.2,t1:5.35,x:200,y:880,s:.6,from:'l'}],
  ses:[[.4,'softpop2',-22],[3.35,'rise2',-21]]},
 {ad:'otopark',t:[5.7,11.4],mekan:otopark(),
  kisiler:[{k:'nihat',x:1040,y:1010,s:1.2,ayakta:1,o:{expr:t=>t>9?'think':'calm',arm:'down',look:-1}}],
  on:[['araba',{x:520,y:1000,durum:'eski',renk:'#C9A24A',s:1.15}]],
  kamera:[[5.7,960,560,1.0],[6.2,980,600,1.05],[7.4,980,600,1.05],[7.9,560,780,1.4],[8.5,560,780,1.4],[8.9,1150,760,1.5],[9.6,1150,760,1.5],[10.0,960,360,1.5],[11.4,960,360,1.5]],
  olay:[[K.s2_card,'sayac',[1420,300],['HESAPTA DURUYOR · ÖRNEK',4850000],{t1:7.45,sure:K.s2_c1-K.s2_c0,gecik:K.s2_c0-K.s2_card}],
   [K.s2_car,'vurgu',[540,850,125],'yıllardır aynı araba',{t1:K.s2_phone-.2,ly:690}],
   [K.s2_phone,'vurgu',[1230,800,80],'ekran çatlak',{t1:K.s2_trip-.2,ly:950}],
   [K.s2_trip,'vurgu',[960,235,160],'tatil? yıllar oldu',{ly:440}]],
  ozel:t=>t>K.s2_phone-.1?`<g transform="translate(1230 800) rotate(-12) scale(${Math.min(1,(t-K.s2_phone+.1)*4)})">${PR.ciz('telefon',t,{x:0,y:0,durum:'catlak',konum:'dik',s:.55})}</g>`:'',
  ses:[[8.85,'crack',-21]]},
 {ad:'yatak_odasi',t:[11.4,15.25],mekan:Y3.mekan,on:Y3.on,soguk:cold3,
  kisiler:[nihat(1060,800,1.05,{sit:1,expr:t=>t>14.2?'shiver':'worry',arm:'down',hat:t=>cold3(t)>.5,shiver:t=>cold3(t)>.5,breath:t=>cold3(t)>.5,scarf:'#4F7C8A'})],
  kamera:[[11.4,960,540,1.0],[11.9,1420,340,1.9],[14.3,1420,340,1.9],[14.8,900,620,1.1],[15.25,900,620,1.1]],
  olay:[[12.6,'etiket',[1180,470],'fatura az gelsin…',{fs:34,r:3,bg:'#E3EEF6',bant:'#7FA6C9',t1:14.3,ekran:false}]],
  maskot:[{who:'bear',ex:'worry',hL:'face',fx:'sweat',t0:13.4,t1:14.9,x:1700,y:870,s:.64,from:'r'}],
  ses:[[11.9,'whooshS',-26],...[12.6,13,13.4,13.8,14.2].map(t=>[t,'click',-17])]},
 {ad:'market',t:[15.25,19.6],mekan:market(),
  kisiler:[{k:'nihat',x:960,y:1020,s:1.25,ayakta:1,o:{expr:'think',arm:'scratch',look:1}}],
  kamera:[[15.25,960,540,1.0],[19.6,960,580,1.07]],
  olay:[[K.s4_r,'ok',[960,400],'ZENGİN',{yon:'sol'}],[K.s4_f,'ok',[960,510],'FAKİR',{yon:'sag'}]]},
 {ad:'karsilastirma',t:[19.6,23.2],bol:{parcalar:[
   {x0:0,w:960,t0:K.s5_l,baslik:'Hesabına bakarsan… zengin',tr:'translate(-40 40) scale(.95)',sahne:{mekan:bankaKasasi(),ton:false}},
   {x0:960,w:960,t0:K.s5_r,baslik:'Hayatına bakarsan…',tr:'translate(960 0) translate(480 540) scale(.95) translate(-1000 -640)',sahne:{mekan:Y5.mekan,on:Y5.on,soguk:1,kisiler:[nihat(1060,800,1.05,{sit:1,expr:'worry',hat:1,scarf:'#4F7C8A'})]}}]},
  olay:[[K.s5_lw,'etiket',[300,880],'₺4.850.000',{font:'Fraunces',fw:900,fs:54,c:'#2F7A4A',bant:false,r:-3}]],
  ses:[[20.0,'ding2',-28]]},
 {ad:'baslik',t:[23.2,29.4],mekan:carsi(1),kamera:[[23.2,960,540,1.08],[29.4,960,520,1.16]],
  ekran:t=>`<rect width="1920" height="1080" fill="${GECE}" opacity=".35"/>`,
  olay:[[K.s6_title,'baslik',null,['Varlık içinde *yokluk*','parası olduğu hâlde yokluk içindeymiş gibi yaşamak','Buna psikoloji ne diyor?'],{karart:false,vurguRenk:BORDO,altT:K.s6_sub,soruT:K.s6_psy}]],
  ses:[[28.15,'ding',-20]]}
 ]});
})();
