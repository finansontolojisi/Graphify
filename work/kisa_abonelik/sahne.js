// 30 sn ozgun test: "Gorunmeyen abonelikler". Palet tarcin (sicak, renkli), SABAH/GUNDUZ isigi (gunes havuzu + pencere huzmesi) + hacim golgesi + 3D (kart, para kulesi).
// Karakter Emre (genc, kivircik degil, mercan sweatshirt, turkuaz ceket). Mekanlar: sabah mutfagi, otobus duragi, gunesli balkon, sabah ofisi, park.
(function(){
const MERCAN='#E46A4E',TURK='#2F8C88',HARDAL='#F2B33D',KREM='#FFF3DE';
const CUES=window.CUES_V||[];
const sabahIsik=(x,y,ek)=>Object.assign({ortam:.06,renk:'#5A2A10',lambalar:[{x,y,r:640,renk:'#FFD27A',guc:.2}]},ek||{});
// ---------- mekanlar ----------
const mutfak=()=>[['duvar',{w:1920,h:800,desen:'karo',renk:'#F2A65A',renk2:'#F6B46E'}],['pencere',{x:1180,y:130,w:560,h:400,manzara:'gunduz',icerik:'sehir',perdeRenk:TURK}],
 ['raf',{tur:'duvar',x:520,y:300,w:460,esyalar:['kavanoz','fincan','bitki','kavanoz','fincan']}],['saat',{x:860,y:170,r:42}],['tablo',{x:170,y:170,konu:'deniz',w:170,h:130}],
 ['tezgah',{x:0,y:1080,w:420,h:380}],['buzdolabi',{x:1860,y:800,renk:'#7FC8C0'}],['zemin',{y:800,tur:'karo',renk:'#C9643C',renk2:'#D8744A'}],['bitki',{x:1140,y:800,tur:'cicekli'}],
 ['kedi',{x:1500,y:560,s:.55}]];
const mutfakOn=()=>[['masa',{x:720,y:1040,tur:'yemek',w:620}],['fincan',{x:560,y:870,tur:'kahve'}],['caydanlik',{x:900,y:870,renk:'#E46A4E'}],t=>t<9?`<g transform="translate(800 790) rotate(-18)">${PR.ciz('telefon',t,{x:0,y:0,konum:'dik',s:.42})}</g>`:'',t=>`<g transform="translate(760 862)"><ellipse rx="70" ry="14" fill="#F4E6CC"/><circle cx="-14" cy="-8" r="16" fill="#E9A93A"/><circle cx="18" cy="-6" r="13" fill="#7FB35A"/></g>`];
const durak=()=>[['gokyuzu',{mod:'gunduz',gunesX:1600,gunesY:140}],['siluet',{renk:'#F2B48A',op:.6}],
 ['apartman',{x:-20,y:800,w:420,h:620,i:0}],['apartman',{x:1460,y:800,w:480,h:640,i:3}],['dukkan',{x:420,y:610,tabela:'FIRIN',vitrin:'firin',tente:MERCAN}],['dukkan',{x:1120,y:610,tabela:'ÇİÇEKÇİ',vitrin:'meyve',tente:TURK}],
 ['agac',{x:1000,y:800,i:1,govde:260}],['kaldirim',{x:0,y:800}],['durak',{x:760,y:800,ilan:'HER AY OTOMATİK'}],['bisiklet',{x:300,y:860}],['guvercin',{x:1300,y:880,n:3}],
 ['insan',{x:1600,y:820,s:1.1,eylem:'telefon',i:3,faz:1}]];
const balkon=()=>[['gokyuzu',{mod:'gunduz',gunesX:300,gunesY:170}],['siluet',{}],['kus',{x:0,y:180,n:4}],
 ['zemin',{y:780,h:300,tur:'karo',renk:'#D9744A',renk2:'#E4845A'}],
 t=>`<rect y="600" width="1920" height="16" fill="#3E5E5A"/>${[...Array(40)].map((_,i)=>`<rect x="${i*50+20}" y="616" width="8" height="170" fill="#3E5E5A"/>`).join('')}`,
 ['bitki',{x:140,y:820,tur:'cicekli',cicekRenk:'#E46A4E'}],['bitki',{x:330,y:820,tur:'buyuk',s:.8}],['bitki',{x:1780,y:820,tur:'cicekli',cicekRenk:'#F2B33D'}],['bitki',{x:1600,y:820,tur:'kaktus',cicek:1}],
 ['camasir',{x:1100,y:330,w:600}],['sandalye',{x:960,y:920,tur:'koltuk',renk:TURK}]];
const ofis=()=>[['duvar',{w:1920,h:800,desen:'cizgi',renk:'#7FC8C0',renk2:'#8DD2CA'}],['pencere',{x:120,y:120,w:620,h:420,manzara:'gunduz',icerik:'gokdelen',perde:false}],
 ['tablo',{x:1300,y:170,konu:'soyut',w:180,h:140}],['saat',{x:1620,y:200,r:44}],['su_sebili',{x:1800,y:800}],['bitki',{x:880,y:800,tur:'buyuk',s:.8}],['zemin',{y:800,tur:'parke'}],
 ['sandalye',{x:1180,y:940,tur:'ofis',renk:MERCAN}]];
const ofisOn=()=>[['masa',{x:1180,y:1040,tur:'calisma',w:560}],['laptop',{x:1300,y:784}],['fincan',{x:1020,y:784,tur:'kupa',renk:HARDAL}],['bitki',{x:1420,y:784,tur:'kucuk',s:.7}]];
const park=()=>[['gokyuzu',{mod:'gunduz',bulut:3,gunesX:1500,gunesY:160}],['tepe',{renk:'#8DC25A'}],
 ...[[160,600,1.1,'yaz'],[420,560,.8,'yaz'],[1500,570,1,'yaz'],[1780,610,1.2,'yaz']].map(([x,y,s,m],i)=>['agac',{x,y:y+190*s,s,govde:200,i,faz:i}]),
 t=>'<path d="M760 1080 Q860 820 960 700 Q1060 820 1160 1080Z" fill="#F2D49A"/>',['cesme',{x:1240,y:860}],['bank',{x:560,y:900}],['insan',{x:1600,y:900,s:1.1,eylem:'balon',i:4,faz:2}],
 ['bebek_arabasi',{x:1450,y:930}],['guvercin',{x:1000,y:980,n:3,ara:50,karisik:1}]];
// ---------- karakter ----------
const emre=(x,y,s,o,ayakta)=>({k:'emre',x,y,s,ayakta,o});
const ab=(t0,y,ad,tutar,ek)=>[t0,'bildirim',[1460,y],[ad,tutar],Object.assign({w:460,ikon:'↻',ikonRenk:MERCAN,t1:9.05},ek||{})];
VIDEO({id:'KA',palet:'tarcin',dur:30.95,cues:CUES,hacim:true,
 kisiler:{emre:{age:'young',hair:'#2A1A12',top:MERCAN,jacket:TURK,pattern:'none',scarf:false,skin:'#E2A97E',shoe:'#F4EEE2'}},
 uc:[{t:[17.8,19.6],tur:'para_kulesi',x:1730,y:640,s:1,n:12,sure:1.2},
     {t:[20.6,23.5],tur:'kart',x:1420,y:430,s:.85,yazi:'OTOMATİK ÖDEME',renk1:'#2F8C88',renk2:'#163E3C'}],
 sahneler:[
 {ad:'mutfak',t:[0,9.05],mekan:mutfak(),on:mutfakOn(),isik:sabahIsik(1460,420,{isin:[[1460,200,900,1000,320,'#FFE2A0',.16]]}),
  kisiler:[emre(720,750,1.1,{sit:1,expr:[[0,'calm'],[3.6,'think'],[7.6,'smile']],arm:'tea'})],
  kamera:[[0,720,600,1.3],[2.6,720,600,1.3],[3.4,960,540,1.0],[9.05,960,540,1.02]],
  olay:[[0.6,'etiket',[720,330],'Emre · örnek karakter',{r:-3,bg:'#FFF1D6',bant:MERCAN,t1:3.2}],
   ab(3.7,200,'Dizi platformu','₺150 / ay'),ab(4.8,370,'Müzik','₺90 / ay'),ab(5.5,540,'Bulut depolama','₺60 / ay'),ab(7.5,710,'Spor uygulaması','₺120 / ay · hiç açılmadı',{ikonRenk:'#8E3B4A'})],
  ses:[[3.7,'softpop2',-22],[4.8,'softpop2',-22],[5.5,'softpop2',-22],[7.5,'softpop2',-22]]},
 {ad:'durak',t:[9.05,13.1],mekan:durak(),isik:sabahIsik(1600,300,{isin:[[1600,140,1000,900,260,'#FFE7B0',.12]]}),
  kisiler:[emre(980,1000,1.2,{expr:'calm',arm:'down',bag:1,look:-1},1)],
  kamera:[[9.05,960,540,1.0],[13.1,900,560,1.1]],
  olay:[[9.4,'etiket',[960,300],'tanesi küçük görünüyor',{fs:44,r:-2,bg:'#FFF1D6',t1:12.9}],[10.9,'etiket',[600,470],'₺90',{font:'Fraunces',fw:900,fs:56,r:-6,bg:'#DFF0E2',c:'#2F7A4A',t1:12.9}],[11.9,'etiket',[1340,470],'₺150',{font:'Fraunces',fw:900,fs:56,r:5,bg:'#FFE2D6',c:'#C8452F',t1:12.9}]]},
 {ad:'balkon',t:[13.1,19.75],mekan:balkon(),isik:sabahIsik(300,420,{isin:[[260,120,900,900,300,'#FFE2A0',.12]]}),
  kisiler:[emre(960,760,1.1,{sit:1,expr:t=>t>17.6?'worry':'think',arm:'scratch'})],
  on:[['hesap_makinesi',{x:640,y:1000,ekran:'500'}]],
  kamera:[[13.1,960,540,1.0],[19.75,960,560,1.06]],
  olay:[[13.4,'etiket',[300,300],'5 abonelik · örnek',{fs:40,r:-3,bg:'#FFF1D6',bant:TURK,t1:19.5}],
   [14.4,'sayac',[1380,250],['AYLIK TOPLAM · ÖRNEK',500],{sure:2.4,t1:17.6}],
   [17.8,'sayac',[1380,250],['YILLIK TOPLAM',6000],{sure:1.0,renk:'#8E3B4A'}]],
  maskot:[{who:'bear',ex:'worry',hL:'face',fx:'sweat',t0:18.2,t1:19.6,x:250,y:870,s:.6,from:'l'}]},
 {ad:'ofis',t:[19.75,23.75],mekan:ofis(),on:ofisOn(),isik:sabahIsik(430,520,{isin:[[430,200,1100,1000,340,'#FFE2A0',.14]]}),
  kisiler:[emre(1180,760,1.05,{sit:1,expr:'think',arm:'down',look:1})],
  kamera:[[19.75,960,540,1.0],[23.75,1040,560,1.08]],
  olay:[[20.0,'etiket',[560,300],'sorun para değil',{fs:46,r:-3,bg:'#FFF1D6',t1:23.5}],[21.6,'etiket',[560,430],'fark etmeden ödemek',{fs:46,r:2,bg:'#FFE2D6',c:'#C8452F',bant:MERCAN,t1:23.5}]]},
 {ad:'park',t:[23.75,30.95],mekan:park(),isik:sabahIsik(1500,360,{isin:[[1500,160,1000,1000,280,'#FFE7B0',.1]]}),
  kisiler:[emre(600,820,1.15,{sit:1,expr:[[0,'calm'],[26.4,'smile']],arm:t=>t<27.6?'down':'wave'})],
  kamera:[[23.75,960,540,1.0],[27.4,960,540,1.0],[30.95,960,520,1.08]],
  olay:[[24.2,'bildirim',[1350,330],['Spor uygulaması','₺120 / ay · hiç açılmadı'],{w:460,ikon:'↻',ikonRenk:'#8E3B4A',t1:27.4}],
   [25.9,'carpi',[1120,250,460,150],'',{t1:27.4,ekran:true}],[26.3,'etiket',[1350,480],'abonelik iptal edildi',{fs:38,r:2,bg:'#DFF0E2',c:'#2F7A4A',t1:27.4}],
   [27.75,'baslik',null,['Görünmeyen *abonelikler*','küçük bir adım: paranı yöneten sen ol'],{karart:true,karartRenk:'#5A2A10',vurguRenk:MERCAN,altT:28.6,fs:96}]],
  maskot:[{who:'bull',ex:'happy',hR:'thumb',fx:'spark',t0:26.3,t1:27.5,x:1700,y:880,s:.6,from:'r'}],
  ses:[[25.9,'crack',-24],[30.2,'ding',-20]]}
 ]});
})();
