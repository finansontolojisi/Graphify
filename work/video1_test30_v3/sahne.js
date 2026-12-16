// Video 1 (Halil & Murat) 30 sn test - v3: YENI gorunum. Palet lavanta; durak sabahi, sahil gun batimi / gece oda, cay ocagi, gece cati terasi.
(function(){
const KK={tagH:1.55,tagM:2.2,sal:3.4,kira:5.2,bull:7.9,hal:9.75,notif:10.45,bear:10.9,a1:12.75,a2:13.5,a3:14.2,q:15.15,ad:17.1,cross:17.9,bank:19.6,flat:20.4,bulb:25.0,title:25.75};
const CUES1=[[0.05,2.45,"Sana iki kişiyi tanıtacağım: Halil ve Murat."],[2.72,6.35,"İkisi de aynı işte çalışıyor, aynı maaşı alıyor ve aynı kirayı ödüyor."],
 [6.62,9.3,"Ama ay sonu geldiğinde biri rahat bir nefes alırken,"],[9.3,12.05,"diğeri kredi kartının asgari ödeme tutarına bakıyor."],
 [12.38,14.7,"Aynı maaş, aynı iş yeri, aynı fatura."],[14.95,16.4,"Peki bu fark sence nereden geliyor?"],
 [16.8,20.3,"Başta söyleyeyim, bu videoda sana nasıl zengin olacağını anlatmayacağım."],[20.62,24.1,"Bu videodan sonra bankandaki para artmayacak ya da daha yüksek bir konumda olmayacaksın."],
 [24.28,27.6,"Ama video bittiğinde kendi maaşına bakışın biraz değişmiş olmasını umuyorum."]];
// --- mekanlar ---
const durak=()=>[['gokyuzu',{mod:'gunduz',gunesX:300,gunesY:150}],['siluet',{}],['kus',{x:0,y:160,n:4}],
 ['apartman',{x:-20,y:800,w:380,h:640,i:0}],['apartman',{x:360,y:800,w:340,h:560,i:2}],['apartman',{x:1180,y:800,w:360,h:600,i:3}],['apartman',{x:1540,y:800,w:400,h:660,i:5}],
 ['dukkan',{x:1200,y:610,tabela:'FIRIN',vitrin:'firin',tente:'#E8784E'}],['agac',{x:1080,y:800,govde:300,i:1}],
 ['kaldirim',{x:0,y:800}],['durak',{x:760,y:800,ilan:'MAAŞ GÜNÜ'}],['fener',{x:1640,y:800}],['kedi',{x:1820,y:800,s:.6}],['guvercin',{x:200,y:850,n:3}],
 ['insan',{x:1450,y:800,s:1.1,eylem:'telefon',i:3,faz:1}],['insan',{x:1320,y:790,s:1,eylem:'tepsi',i:6,faz:2}]];
const sahil=()=>[['gokyuzu',{mod:'gunbatimi',gunesX:1250,gunesY:470}],['siluet',{renk:'#9C6A8E',op:.5}],['deniz',{x:0,y:560,h:240,mod:'gunbatimi'}],['kus',{x:0,y:220,renk:'#5A3A5A'}],
 ['zemin',{y:800,h:280,tur:'beton',renk:'#E2B696',renk2:'#D9A98A'}],t=>'<rect y="780" width="1920" height="22" fill="#8A6A5A"/>',
 ['fener',{x:420,y:800,yanik:1}],['fener',{x:1500,y:800,yanik:1}],['bank',{x:960,y:900}],['seyyar',{x:1720,y:930,renk:'#C55A6E'}],['guvercin',{x:1240,y:950,n:2}]];
const oda=()=>[['duvar',{w:1920,h:820,desen:'nokta',renk:'#46356E',renk2:'#55448A'}],['pencere',{x:1180,y:140,w:420,h:360,manzara:'kar',icerik:'gokdelen',perdeRenk:'#C55A6E'}],
 ['raf',{x:300,y:820,w:300,h:560,kat:3}],['tablo',{x:560,y:180,konu:'soyut',w:150,h:120}],['saat',{x:880,y:170,r:44}],['zemin',{y:820,h:260,tur:'tahta',renk:'#6A4A3A',renk2:'#5A3C2E'}],
 ['hali',{x:960,y:960,rx:520,ry:70,renk:'#C55A6E'}],['sandalye',{x:900,y:960,tur:'ofis',renk:'#2C2B6A'}],['lamba',{tur:'masa',x:1220,y:776,yay:200}]];
const cayOcagi=()=>[['duvar',{w:1920,h:800,desen:'cizgi',renk:'#F6D27A',renk2:'#F9DE96'}],['pencere',{x:150,y:120,w:560,h:380,manzara:'gunduz',icerik:'gokdelen',perde:false}],
 ['lamba',{tur:'sarkit',x:960,y:0,ip:100}],['lamba',{tur:'sarkit',x:1460,y:0,ip:100}],['menu',{x:820,y:150,baslik:'Duyurular',satirlar:['Maaşlar 15’inde','Toplantı: Cuma','Çay ocağı 09-18']}],
 ['zemin',{y:800,h:280,tur:'karo',renk:'#B7A6D9',renk2:'#C6B8E2'}],['tezgah',{x:1360,y:800,w:560,h:330,lavabo:true}],t=>`<g transform="translate(1520 470)"><rect x="-50" y="0" width="100" height="120" rx="12" fill="#3B3858"/><rect x="-34" y="22" width="68" height="26" fill="#7FD4FF"/><rect x="-20" y="80" width="40" height="40" fill="#2a2840"/></g>${PR.bugu(t,1520,470,1)}`,
 ['buzdolabi',{x:1820,y:800,s:.8,renk:'#E8E0F0'}],['bitki',{x:90,y:800,tur:'buyuk',s:.85}],['masa',{x:640,y:960,tur:'yuvarlak',w:200}],['fincan',{x:610,y:796,tur:'cay'}],['fincan',{x:670,y:796,tur:'cay'}],
 ['insan',{x:1660,y:790,s:1.1,eylem:'tepsi',i:2,faz:3}]];
const teras=()=>[['gokyuzu',{mod:'gece',gunesX:1600,gunesY:150}],['siluet',{gece:1,op:.9}],t=>[...Array(22)].map((_,i)=>`<rect x="${i*90+10}" y="${420+(i*37)%90}" width="10" height="12" fill="#FFD978" opacity="${.5+.4*Math.abs(Math.sin(t+i))}"/>`).join(''),
 ['isik_zinciri',{x:0,y:90}],['zemin',{y:760,h:320,tur:'tahta',renk:'#8A5C3E',renk2:'#6A432A'}],t=>`<rect y="600" width="1920" height="14" fill="#3A2E4A"/>${[...Array(40)].map((_,i)=>`<rect x="${i*50+20}" y="614" width="8" height="150" fill="#3A2E4A"/>`).join('')}`,
 ['bitki',{x:130,y:860,tur:'cicekli'}],['bitki',{x:1800,y:860,tur:'buyuk',s:.9,faz:2}],['bitki',{x:1650,y:860,tur:'kaktus',cicek:1}],['lamba',{tur:'ayakli',x:300,y:800,yay:200}]];
VIDEO({id:'V1',palet:'lavanta',dur:27.64,cues:CUES1,
 kisiler:{
  halil:{age:'young',hair:'#1F1410',top:'#F6D27A',jacket:'#4E9A8E',pattern:'none',scarf:false,skin:'#E6B08A'},
  murat:{age:'mid',hair:'#4A3328',top:'#5A86C4',collar:'#FBEFE0',jacket:'#40347A',pattern:'knit',scarf:false,glasses:1,skin:'#F0C6A0'}},
 sahneler:[
 {ad:'durak',t:[0,6.55],mekan:durak(),
  kisiler:[{k:'halil',x:600,y:800,s:1.15,ayakta:1,o:{expr:t=>t>1.6?'smile':'calm',arm:[[0,'down'],[1.6,'wave'],[2.4,'down']],bag:1}},
           {k:'murat',x:930,y:800,s:1.15,ayakta:1,o:{expr:t=>t>2.2?'smile':'calm',arm:'tea',look:-1}}],
  kamera:[[0,600,520,1.45],[1.5,600,520,1.45],[2.1,930,520,1.45],[2.75,770,540,1.12],[6.55,800,540,1.08]],
  olay:[[KK.tagH,'etiket',[600,300],'Halil',{r:-4,bg:'#FFF1D6',bant:'#4E9A8E',t1:3.2}],[KK.tagM,'etiket',[930,300],'Murat',{r:3,bg:'#E6E0F6',bant:'#40347A',t1:3.2}],
   [KK.sal,'cubuk',[1460,330],[['Halil',100],['Murat',100]],{baslik:'Maaş',alt:'aynı iş, aynı maaş · örnek',renkler:['#4E9A8E','#40347A'],gecikmeler:[0,0],t1:5.0}],
   [KK.kira,'cubuk',[1460,330],[['Halil',42],['Murat',42]],{baslik:'Kira',alt:'aynı kira · örnek',max:100,ikon:'⌂',ikonRenk:'#E8784E',renkler:['#4E9A8E','#40347A'],gecikmeler:[0,0],t1:6.4}]]},
 {ad:'ay_sonu',t:[6.55,12.5],bol:{parcalar:[
   {x0:0,w:1920,t0:6.6,tr:t=>`translate(${-480*eio(lin(t,KK.hal,KK.hal+.6))} 0)`,sahne:{mekan:sahil(),kisiler:[{k:'murat',x:960,y:770,s:1.1,o:{sit:1,expr:'smile',arm:'tea'}}],
     ozel:t=>{const k=(t%2.6)/2.6;return `<g opacity="${Math.sin(k*Math.PI)*.7}" transform="translate(${1010+k*40} ${560-k*40})"><circle r="${10+k*14}" fill="#fff"/></g>`}}},
   {x0:960,w:960,t0:KK.hal,tr:'translate(480 0)',sahne:{mekan:oda(),kisiler:[{k:'halil',x:960,y:830,s:1.1,o:{sit:1,expr:t=>t>10.6?'worry':'calm'}}],
     on:[['masa',{x:1000,y:1080,tur:'calisma',w:600}],['laptop',{x:1060,y:824,ekranRenk:'#FBE3DD',grafik:'dus'}],['telefon',{x:880,y:818,durum:'normal'}],['fincan',{x:1240,y:824,tur:'kupa',renk:'#B7A6D9'}]],soguk:.35}}]},
  olay:[[7.0,'etiket',[480,150],'biri rahat bir nefes alıyor',{fs:42,r:-2,bg:'#FFF1D6'}],[KK.hal+.2,'etiket',[1440,150],'diğeri asgari ödemeye bakıyor',{fs:38,r:2,bg:'#F1E3F6',bant:'#B7A6D9'}],
   [KK.notif,'bildirim',[1440,380],['Kredi kartı ekstresi','son ödeme yarın','Asgari ödeme tutarı'],{w:460,ikon:'!',ikonRenk:'#C8452F',ekran:false}]],
  maskot:[{who:'bull',ex:'happy',hR:'thumb',fx:'spark',t0:KK.bull,t1:9.4,x:200,y:880,s:.58,from:'l'},{who:'bear',ex:'worry',hL:'face',fx:'sweat',t0:KK.bear,t1:12.2,x:1740,y:880,s:.58,from:'r'}]},
 {ad:'cay_ocagi',t:[12.5,16.65],mekan:cayOcagi(),
  kisiler:[{k:'halil',x:800,y:820,s:1.25,ayakta:1,o:{expr:t=>t>15.2?'think':'calm',arm:t=>t>15.2?'scratch':'tea',look:1}},{k:'murat',x:1120,y:820,s:1.25,ayakta:1,o:{expr:t=>t>15.2?'think':'smile',arm:'tea',look:-1}}],
  kamera:[[12.5,960,540,1.0],[14.9,960,540,1.0],[15.6,960,520,1.3],[16.65,960,520,1.32]],
  olay:[[KK.a1,'etiket',[420,640],'aynı maaş',{fs:46,r:-4,bg:'#DFF0E2',c:'#2F7A4A',t1:14.9}],[KK.a2,'etiket',[960,250],'aynı iş yeri',{fs:46,r:2,bg:'#FFF1D6',t1:14.9}],
   [KK.a3,'etiket',[1500,640],'aynı fatura',{fs:46,r:4,bg:'#FFE2D6',c:'#C8452F',t1:14.9}],[KK.q,'soru',[960,330],'?',{r:80}]]},
 {ad:'teras',t:[16.65,27.64],mekan:teras(),
  kisiler:[{k:'halil',x:720,y:830,s:1.2,o:{sit:1,expr:t=>t>24.6?'smile':'calm',arm:t=>t>24.6?'wave':'down',look:1}},{k:'murat',x:1200,y:830,s:1.2,o:{sit:1,expr:'smile',arm:'tea',look:-1}}],
  on:[['masa',{x:960,y:1000,tur:'yuvarlak',w:260,h:150}],['fincan',{x:930,y:850,tur:'cay'}],['fincan',{x:990,y:850,tur:'cay'}],['telefon',{x:960,y:844,aci:8}]],
  kamera:[[16.65,960,560,1.0],[17.0,960,560,1.0],[19.4,960,560,1.0],[19.9,960,600,1.18],[24.0,960,600,1.18],[24.5,720,600,1.3],[25.5,720,600,1.3],[26.1,960,540,1.0],[27.7,960,540,1.0]],
  olay:[[KK.ad,'bildirim',[960,330],['10 günde zengin ol!','reklam · tıkla ve kazan'],{w:520,ikon:'$',ikonRenk:'#E8784E',t1:19.3}],[KK.cross,'carpi',[700,260,520,150],'',{t1:19.3,ekran:true}],
   [KK.bank,'kart',[960,300],['BANKA HESABI · ÖRNEK','aynı kalacak'],{t1:23.9,renk:'#22304F',fs:76}],[KK.flat,'cizgi',[700,430,1220,430],'',{t1:23.9,renk:'#4E9A8E',ekran:true}],
   [KK.bulb,'fikir',[720,420],'',{t1:25.6,s:1.1}],
   [KK.title,'baslik',null,['Aynı maaş, *farklı hayat*','fark nereden geliyor?'],{fs:84,w:1300,y:460,karartRenk:'#1C1B4C',vurguRenk:'#E8784E',altT:KK.title+.7}]]}
 ]});
})();
