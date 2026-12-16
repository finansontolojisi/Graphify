// ORNEK 2: video1 sesinin ilk 27,6 sn'si, kutuphane parcalariyla YENI palet (safran), yeni dizilim ve yeni karakter renkleriyle.
// Amac: ayni parcalarla farkli gorunen video kurulabildigini gostermek (cesitlilik kurali). sI.js'deki elle cizilen surumle karsilastir.
(function(){
const KK={tagH:1.55,tagM:2.2,salH:3.6,salM:3.8,eq:4.05,rentH:5.25,rentM:5.4,hal:9.75,notif:10.45,a1:12.75,a2:13.5,a3:14.2,q:15.15,book:17.2,cross:17.9,phone:19.6,flat:20.4,pay:24.4,bulb:25.0,title:25.75};
const CUES1=[[0.05,2.45,"Sana iki kişiyi tanıtacağım: Halil ve Murat."],[2.72,6.35,"İkisi de aynı işte çalışıyor, aynı maaşı alıyor ve aynı kirayı ödüyor."],
 [6.62,9.3,"Ama ay sonu geldiğinde biri rahat bir nefes alırken,"],[9.3,12.05,"diğeri kredi kartının asgari ödeme tutarına bakıyor."],
 [12.38,14.7,"Aynı maaş, aynı iş yeri, aynı fatura."],[14.95,16.4,"Peki bu fark sence nereden geliyor?"],
 [16.8,20.3,"Başta söyleyeyim, bu videoda sana nasıl zengin olacağını anlatmayacağım."],[20.62,24.1,"Bu videodan sonra bankandaki para artmayacak ya da daha yüksek bir konumda olmayacaksın."],
 [24.28,27.6,"Ama video bittiğinde kendi maaşına bakışın biraz değişmiş olmasını umuyorum."]];
const P='safran';
const ofis=()=>[['duvar',{w:1920,h:780,desen:'karo',renk:'#F2C76B',renk2:'#F7D58A'}],['pencere',{x:140,y:110,w:520,h:360,manzara:'gunduz',icerik:'gokdelen',perde:false}],['pencere',{x:1260,y:110,w:520,h:360,manzara:'gunduz',icerik:'gokdelen',perde:false}],
 ['lamba',{tur:'sarkit',x:960,y:0,ip:90}],['raf',{tur:'duvar',x:960,y:330,w:420,esyalar:['kitap','bitki','kavanoz','fincan']}],['saat',{x:960,y:180,r:46}],
 ['zemin',{y:780,h:300,tur:'tahta'}],['hali',{x:960,y:960,rx:700,ry:80,tur:'dikdortgen'}],['bitki',{x:80,y:800,tur:'buyuk',s:.8}],['bitki',{x:1850,y:800,tur:'kaktus',cicek:1}],
 ['sandalye',{x:620,y:930,tur:'ofis',renk:'#2E6E8E'}],['sandalye',{x:1300,y:930,tur:'ofis',renk:'#E8643C'}]];
const ofisOn=()=>[['masa',{x:620,y:1010,tur:'calisma',w:480}],['laptop',{x:520,y:754}],['fincan',{x:760,y:754,tur:'kupa'}],['bitki',{x:820,y:754,tur:'kucuk',s:.8}],
 ['masa',{x:1300,y:1010,tur:'calisma',w:480,flip:1}],['laptop',{x:1400,y:754,ekranRenk:'#FFD9B0'}],['fincan',{x:1160,y:754,tur:'kupa',renk:'#2E6E8E'}]];
const balkon=()=>[['gokyuzu',{mod:'gunbatimi',gunesX:1250}],['siluet',{renk:'#C97A7A',op:.55}],['kus',{x:0,y:200}],['isik_zinciri',{x:0,y:110}],['zemin',{y:760,h:320,tur:'beton',renk:'#D9A98A',renk2:'#E2B696'}],
 t=>`<rect y="560" width="1920" height="14" fill="#4A3A3A"/>${[...Array(40)].map((_,i)=>`<rect x="${i*50+20}" y="574" width="8" height="190" fill="#4A3A3A"/>`).join('')}`,
 ['bitki',{x:140,y:860,tur:'cicekli'}],['bitki',{x:300,y:860,tur:'buyuk',s:.8,faz:2}],['bitki',{x:1760,y:860,tur:'cicekli',cicekRenk:'#F09A7A'}],['sandalye',{x:960,y:900,tur:'koltuk',renk:'#7A9C5A'}]];
const mutfak=()=>[['duvar',{w:1920,h:1080,desen:'tugla',renk:'#5B4A86',renk2:'#6E5C9C',supurgelik:false}],['pencere',{x:1100,y:120,w:420,h:300,manzara:'gece',icerik:'gokdelen',perde:false}],
 ['lamba',{tur:'sarkit',x:760,y:0,ip:130,yay:300}],['tezgah',{x:0,y:1080,w:700,h:480,bulasik:1}],['buzdolabi',{x:1770,y:880}],['zemin',{y:880,h:200,tur:'karo',renk:'#3E3366',renk2:'#4C3F7A'}]];
VIDEO({id:'V1',palet:P,dur:27.64,cues:CUES1,
 kisiler:{
  ali:{age:'young',hairStyle:'curly',hair:'#2A1A12',top:'#2E6E8E',jacket:'#F2C76B',pattern:'none',scarf:false,skin:'#E2A97E'},
  cem:{age:'mid',hair:'#3A2A22',top:'#E8643C',collar:'#FFF6E6',pattern:'knit',scarf:false,glasses:1,skin:'#F0C6A0'}},
 sahneler:[
 {ad:'ofis',t:[0,6.55],mekan:ofis(),on:ofisOn(),
  kisiler:[{k:'ali',x:620,y:740,s:1.05,o:{sit:1,expr:t=>t>3.7?'smile':'calm',look:1}},{k:'cem',x:1300,y:740,s:1.05,o:{sit:1,expr:t=>t>3.7?'smile':'calm',look:-1}}],
  kamera:[[0,960,560,1.18],[1.3,700,600,1.3],[2.0,1240,600,1.3],[2.7,960,520,1.05],[6.55,960,520,1.05]],
  olay:[[KK.tagH,'etiket',[620,470],'Halil',{r:-4,bg:'#FFE2D6',bant:'#E8643C'}],[KK.tagM,'etiket',[1300,470],'Murat',{r:3,bg:'#D6EDF2',bant:'#2E6E8E'}],
   [KK.salH,'kart',[620,300],['MAAŞ · ÖRNEK','aynı'],{w:300,h:150,fs:60,t1:5.05,ekran:false}],[KK.salM,'kart',[1300,300],['MAAŞ · ÖRNEK','aynı'],{w:300,h:150,fs:60,t1:5.05,ekran:false}],
   [KK.eq,'yazi',[960,340],'=',{t1:5.05}],[KK.rentH,'etiket',[620,300],'KİRA: aynı',{fs:46}],[KK.rentM,'etiket',[1300,300],'KİRA: aynı',{fs:46}]]},
 {ad:'ay_sonu',t:[6.55,12.5],bol:{parcalar:[
   {x0:0,w:960,t0:6.6,tr:'translate(-480 0)',sahne:{mekan:balkon(),kisiler:[{k:'cem',x:960,y:840,s:1.15,o:{sit:1,expr:'smile',arm:'tea'}}],on:[['masa',{x:1300,y:1020,tur:'yuvarlak'}],['fincan',{x:1280,y:854,tur:'cay'}]]}},
   {x0:960,w:960,t0:KK.hal,tr:'translate(240 0)',sahne:{mekan:mutfak(),kisiler:[{k:'ali',x:960,y:900,s:1.2,o:{sit:1,expr:t=>t>10?'worry':'calm'}}],on:[['masa',{x:980,y:1086,tur:'yemek'}],['fincan',{x:1100,y:880,tur:'kupa',renk:'#F7EBD3'}]],soguk:.4}}]},
  olay:[[7.0,'etiket',[480,150],'biri rahat bir nefes alıyor',{fs:42,r:-2,bg:'#FFF1D6'}],[KK.hal+.2,'etiket',[1440,150],'diğeri asgari ödemeye bakıyor',{fs:38,r:2,bg:'#F1E3F6',bant:'#B79AD6'}],
   [KK.notif,'bildirim',[1440,520],['Kredi kartı ekstresi','son ödeme yarın','Asgari ödeme tutarı'],{w:460,ikon:'!',ikonRenk:'#C8452F',ekran:false}]],
  maskot:[{who:'bull',ex:'happy',hR:'thumb',fx:'spark',t0:7.9,t1:9.4,x:230,y:880,s:.6,from:'l'},{who:'bear',ex:'worry',hL:'face',fx:'sweat',t0:10.9,t1:12.2,x:1720,y:880,s:.6,from:'r'}]},
 {ad:'cadde',t:[12.5,16.65],
  mekan:[['gokyuzu',{}],['apartman',{x:360,y:820,w:1200,h:760,kat:4,renk:'#E7C9A6',perde:false,cicek:false}],t=>`<rect x="830" y="560" width="260" height="44" rx="6" fill="#22304F"/><text x="960" y="592" text-anchor="middle" font-family="Space Grotesk" font-weight="700" font-size="26" fill="#F2C76B" letter-spacing="6">OFİS</text>`,
   ['zemin',{y:820,h:260,tur:'beton',renk:'#D9C2A2',renk2:'#E3CFB0'}],['agac',{x:250,y:900,i:0}],['agac',{x:1670,y:900,i:1,faz:1}],['bank',{x:1340,y:960}],
   ['insan',{x:560,y:960,s:1.1,eylem:'telefon',i:4}],['insan',{x:1500,y:960,s:1.05,i:5,faz:2}],['guvercin',{x:420,y:1010}]],
  kisiler:[{k:'ali',x:760,y:1000,s:1.3,ayakta:1,o:{expr:t=>t>15.2?'think':'calm',arm:t=>t>15.2?'scratch':'down',bag:1}},{k:'cem',x:1160,y:1000,s:1.3,ayakta:1,o:{expr:t=>t>15.2?'think':'calm'}}],
  kamera:[[12.5,960,560,1.0],[14.9,960,560,1.0],[15.6,960,700,1.35],[16.65,960,700,1.38]],
  olay:[[KK.a1,'etiket',[520,300],'aynı maaş',{fs:46,r:-4,t1:15.2,bg:'#DFF0E2',c:'#2F7A4A'}],[KK.a2,'etiket',[960,230],'aynı iş yeri',{fs:46,r:2,t1:15.2,bg:'#FFF1D6'}],
   [KK.a3,'etiket',[1400,300],'aynı fatura',{fs:46,r:4,t1:15.2,bg:'#FFE2D6',c:'#C8452F'}],[KK.q,'soru',[960,640],'?']]},
 {ad:'kafe',t:[16.65,27.64],
  mekan:[['duvar',{w:1920,h:1080,desen:'dalga',renk:'#2E6E8E',renk2:'#3A7EA0',supurgelik:false}],['raf',{tur:'duvar',x:340,y:300,w:520,esyalar:['fincan','fincan','kavanoz','fincan','kavanoz','fincan']}],
   ['menu',{x:1340,y:130}],['pencere',{x:640,y:230,w:640,h:300,manzara:'gunduz',perde:false,yatay:false}],['bitki',{tur:'asili',x:600,y:0}],['bitki',{tur:'asili',x:1300,y:0,faz:1}],
   ['lamba',{tur:'sarkit',x:960,y:0,ip:160,yay:340}],['zemin',{y:900,h:180,tur:'karo',renk:'#B5553A',renk2:'#C9684A'}]],
  kisiler:[{k:'ali',x:700,y:860,s:1.25,o:{sit:1,expr:t=>t>24.6?'smile':'calm',arm:t=>t>24.6?'wave':'down'}},{k:'cem',x:1220,y:860,s:1.25,o:{sit:1,expr:'smile',arm:'tea'}}],
  on:[t=>'<rect x="380" y="860" width="1160" height="34" rx="10" fill="#8E3B4A" filter="url(#aCut)"/><rect x="420" y="894" width="24" height="200" fill="#5C2A32"/><rect x="1476" y="894" width="24" height="200" fill="#5C2A32"/>',
   ['fincan',{x:560,y:850,tur:'kahve'}],['fincan',{x:1380,y:850,tur:'kahve',renk:'#F2C76B',bug:false}]],
  kamera:[[16.65,960,560,1.0],[17.0,960,720,1.45],[19.3,960,720,1.45],[19.8,960,560,1.25],[23.9,960,560,1.25],[24.4,780,600,1.3],[25.6,780,600,1.3],[26.2,960,540,1.0],[27.7,960,540,1.0]],
  olay:[[KK.book,'etiket',[960,830],'HIZLI ZENGİN OL',{font:'Fraunces',fw:900,fs:26,bg:'#7A4E8C',c:'#F2C76B',bant:false,r:-4,t1:19.3}],[KK.cross,'carpi',[860,800,200,60],'',{t1:19.3}],
   [KK.phone,'kart',[960,560],['BANKAM · BAKİYE','aynı'],{t1:23.9,renk:'#22304F'}],[KK.flat,'cizgi',[740,700,1180,700],'',{t1:23.9,renk:'#2E6E8E',ekran:true}],
   [KK.pay,'etiket',[860,800],'MAAŞ BORDROSU',{font:'Space Grotesk',fw:700,fs:22,bant:false,r:-3,t1:25.6}],[KK.bulb,'fikir',[700,520],'',{t1:25.6}],
   [KK.title,'baslik',null,['Aynı maaş, *farklı hayat*','fark nereden geliyor?'],{fs:78,w:1280,y:470,karartRenk:'#1E2A2A',altT:KK.title+.6}]]}
 ]});
})();
