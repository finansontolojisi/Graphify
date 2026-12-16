// Video 1 (Halil & Murat) 30 sn test - v4: sicak koyu (palet kahve) + YUMUSAK isik/golge + 3D ekler (kart, kumbara).
// Mekanlar: aksam metro peronu, somineli salon / karanlik kucuk oda (bolunmus), apartman girisi posta kutulari, gece sahaf-okuma salonu.
// Olay zamanlari v3 ile ayni (efekt izi o zamanlara bagli).
(function(){
const KK={tagH:1.55,tagM:2.2,sal:3.4,kira:5.2,bull:7.9,hal:9.75,notif:10.45,bear:10.9,a1:12.75,a2:13.5,a3:14.2,q:15.15,ad:17.1,cross:17.9,bank:19.6,flat:20.4,bulb:25.0,title:25.75};
const CUES1=[[0.05,2.45,"Sana iki kişiyi tanıtacağım: Halil ve Murat."],[2.72,6.35,"İkisi de aynı işte çalışıyor, aynı maaşı alıyor ve aynı kirayı ödüyor."],
 [6.62,9.3,"Ama ay sonu geldiğinde biri rahat bir nefes alırken,"],[9.3,12.05,"diğeri kredi kartının asgari ödeme tutarına bakıyor."],
 [12.38,14.7,"Aynı maaş, aynı iş yeri, aynı fatura."],[14.95,16.4,"Peki bu fark sence nereden geliyor?"],
 [16.8,20.3,"Başta söyleyeyim, bu videoda sana nasıl zengin olacağını anlatmayacağım."],[20.62,24.1,"Bu videodan sonra bankandaki para artmayacak ya da daha yüksek bir konumda olmayacaksın."],
 [24.28,27.6,"Ama video bittiğinde kendi maaşına bakışın biraz değişmiş olmasını umuyorum."]];
const HAL='#9A3C34',HAL2='#D9A45A',MUR='#5E6A30',MUR2='#6E3A22',KREM='#EAD8B6';
// ---------- mekanlar ----------
const metro=()=>[t=>`<rect width="1920" height="700" fill="#263F3B"/>${[...Array(12)].map((_,i)=>[...Array(7)].map((_,j)=>`<rect x="${i*164+(j%2)*82}" y="${j*100}" width="160" height="96" rx="6" fill="${(i+j)%3?'#2F4E4A':'#35574F'}"/>`).join('')).join('')}
  <rect y="120" width="1920" height="64" fill="#A8542C"/><text x="960" y="166" text-anchor="middle" font-family="Space Grotesk" font-weight="700" font-size="38" letter-spacing="14" fill="${KREM}">MERKEZ İSTASYONU</text>
  ${[260,960,1660].map(x=>`<rect x="${x-120}" y="240" width="240" height="150" rx="10" fill="#2E1A12"/><rect x="${x-108}" y="252" width="216" height="126" rx="6" fill="#D9A45A" opacity=".85"/><text x="${x}" y="300" text-anchor="middle" font-family="Fraunces" font-weight="900" font-size="30" fill="#4E2C1A">${x==960?'2 DK':'ÇIKIŞ →'}</text>`).join('')}
  <g transform="translate(${-300+40*t} 0)"><rect x="0" y="430" width="2600" height="270" rx="30" fill="#8E3A30"/><rect x="0" y="600" width="2600" height="20" fill="#D9A45A"/>${[...Array(14)].map((_,i)=>`<rect x="${60+i*180}" y="470" width="130" height="100" rx="12" fill="#FFD58A" opacity=".85"/><rect x="${60+i*180}" y="470" width="130" height="30" rx="10" fill="#fff" opacity=".25"/>`).join('')}</g><rect y="700" width="1920" height="380" fill="#4A3024"/><rect y="700" width="1920" height="26" fill="#D9A45A" opacity=".8"/>${[...Array(40)].map((_,i)=>`<rect x="${i*50}" y="704" width="24" height="18" fill="#3E2518" opacity=".5"/>`).join('')}`,
 ['bank',{x:1500,y:860}],['cop_kutusu',{x:1760,y:860,renk:'#5E6A30'}],['insan',{x:200,y:850,s:1,eylem:'canta',i:2,faz:1}],['insan',{x:1300,y:840,s:.95,eylem:'telefon',i:5,faz:2}],
 ['lamba',{tur:'sarkit',x:520,y:0,ip:60}],['lamba',{tur:'sarkit',x:1400,y:0,ip:60}],['guvercin',{x:380,y:880,n:2}]];
const metroIsik={ortam:.28,renk:'#1E0C10',lambalar:[{x:520,y:420,r:520,guc:.22},{x:1400,y:420,r:520,guc:.22},{x:960,y:320,r:300,guc:.14}]};
const salon=()=>[['duvar',{w:1920,h:820,desen:'cizgi_nokta',renk:'#7A5A2A',renk2:'#86642E'}],['zemin',{y:820,h:260,tur:'parke'}],
 t=>`<g transform="translate(1260 420)"><rect x="-200" y="0" width="400" height="400" fill="#7A4A32"/><rect x="-230" y="-24" width="460" height="34" rx="6" fill="#5A3020"/><rect x="-130" y="120" width="260" height="280" rx="120" ry="16" fill="#1E0E08"/>
  ${[0,1,2].map(i=>{const h=70+20*Math.sin(t*7+i*2);return `<path d="M${-60+i*50} 390 q-24 ${-h/2} 0 ${-h} q24 ${h/2} 0 ${h}Z" fill="${['#F2A03A','#FFD06A','#E2702A'][i]}" opacity=".95"/>`}).join('')}<rect x="-100" y="380" width="200" height="20" rx="8" fill="#4A2818"/></g>`,
 ['tablo',{x:1150,y:180,konu:'deniz',w:220,h:150}],['saat',{x:520,y:200,r:40}],['raf',{x:240,y:820}],['bitki',{x:1800,y:820,tur:'buyuk'}],
 ['kanepe',{x:700,y:840}],['hali',{x:900,y:960,rx:520,ry:70}],['kedi',{x:1240,y:880,s:.6,kivrik:1}]];
const salonIsik={ortam:.3,renk:'#1E0C10',lambalar:[{x:1260,y:760,r:620,renk:'#FFB060',guc:t=>.26+.04*Math.sin(t*9)},{x:640,y:520,r:360,guc:.12}]};
const odacik=()=>[['duvar',{w:1920,h:820,desen:'duz',renk:'#3A2A30',renk2:'#3A2A30'}],['pencere',{x:1260,y:150,w:380,h:320,manzara:'gece',icerik:'gokdelen',perdeRenk:'#4E2A30'}],
 ['takvim',{x:660,y:200}],['zemin',{y:820,h:260,tur:'tahta',renk:'#3A2418',renk2:'#301D13'}],['sandalye',{x:960,y:960,tur:'ofis',renk:'#4A3040'}]];
const odacikIsik={ortam:.42,renk:'#120A14',lambalar:[{x:1000,y:780,r:460,renk:'#9AC8FF',guc:.2}]};
const giris=()=>[['duvar',{w:1920,h:820,desen:'karo',renk:'#6E2A30',renk2:'#7A3238'}],['zemin',{y:820,h:260,tur:'karo'}],
 t=>`<g transform="translate(560 260)"><rect x="-20" y="-20" width="840" height="420" rx="12" fill="#4E2C1A"/>${[...Array(4)].map((_,r)=>[...Array(6)].map((_,c)=>`<g transform="translate(${c*136} ${r*96})"><rect width="124" height="84" rx="6" fill="#B0702E"/><rect x="14" y="14" width="70" height="12" rx="4" fill="#4E2C1A"/><text x="104" y="70" text-anchor="end" font-family="JetBrains Mono" font-size="20" fill="#4E2C1A">${r*6+c+1}</text>${(r*6+c)%5==1?`<rect x="18" y="-8" width="60" height="30" fill="#F4EEE2" transform="rotate(-6)"/>`:''}</g>`).join('')).join('')}</g>`,
 ['lamba',{tur:'sarkit',x:960,y:0,ip:120,yay:260}],['bitki',{x:300,y:820,tur:'buyuk',s:.9}],['bitki',{x:1660,y:820,tur:'cicekli'}],['bisiklet',{x:1560,y:880}]];
const girisIsik={ortam:.3,renk:'#1E0C10',lambalar:[{x:960,y:520,r:640,guc:.22}]};
const sahaf=()=>[['duvar',{w:1920,h:820,desen:'duz',renk:'#2E4A3A',renk2:'#2E4A3A'}],['raf',{x:200,y:820}],['raf',{x:540,y:820}],['raf',{x:1380,y:820}],['raf',{x:1720,y:820}],
 ['pencere',{x:770,y:110,w:380,h:300,manzara:'gece',icerik:'sehir',perdeRenk:'#7A3A22'}],['zemin',{y:820,h:260,tur:'parke'}],['hali',{x:960,y:980,rx:620,ry:80}],
 ['lamba',{tur:'ayakli',x:660,y:840,yanik:1}],['lamba',{tur:'ayakli',x:1290,y:840,yanik:1}],['sandalye',{x:720,y:960,tur:'koltuk',renk:'#7A3A22'}],['sandalye',{x:1200,y:960,tur:'koltuk',renk:'#5E6A30',flip:1}]];
const sahafIsik={ortam:.32,renk:'#1E0C10',lambalar:[{x:640,y:640,r:480,guc:.22},{x:1300,y:640,r:480,guc:.22}]};
VIDEO({id:'V1d',palet:'kahve',dur:27.64,cues:CUES1,hacim:true,
 kisiler:{
  halil:{age:'young',hairStyle:'curly',hair:'#1A100C',top:HAL2,jacket:HAL,pattern:'none',scarf:false,skin:'#DFA47E',shoe:'#2A1A12'},
  murat:{age:'mid',hair:'#3A2418',top:KREM,collar:'#FFFFFF',jacket:MUR,pattern:'knit',scarf:false,glasses:1,skin:'#ECC09A',shoe:'#3A2015'}},
 uc:[{t:[KK.notif,12.2],tur:'kart',x:1700,y:560,s:.6,yazi:'KREDİ KARTI'},
     {t:[KK.bank+.1,23.9],tur:'kumbara',x:1330,y:330,s:.6,renk:0xC9603A}],
 sahneler:[
 {ad:'metro',t:[0,6.55],mekan:metro(),isik:metroIsik,
  kisiler:[{k:'halil',x:600,y:860,s:1.15,ayakta:1,o:{expr:t=>t>1.6?'smile':'calm',arm:[[0,'down'],[1.6,'wave'],[2.4,'down']],bag:1}},
           {k:'murat',x:930,y:860,s:1.15,ayakta:1,o:{expr:t=>t>2.2?'smile':'calm',arm:'tea',look:-1}}],
  kamera:[[0,600,560,1.45],[1.5,600,560,1.45],[2.1,930,560,1.45],[2.75,770,560,1.12],[6.55,800,560,1.08]],
  olay:[[KK.tagH,'etiket',[600,360],'Halil',{r:-4,bg:'#FFF1D6',bant:HAL,t1:3.2}],[KK.tagM,'etiket',[930,360],'Murat',{r:3,bg:'#EEF0DC',bant:MUR,t1:3.2}],
   [KK.sal,'cubuk',[1460,330],[['Halil',100],['Murat',100]],{baslik:'Maaş',alt:'aynı iş, aynı maaş · örnek',renkler:[HAL,MUR],gecikmeler:[0,0],t1:5.0}],
   [KK.kira,'cubuk',[1460,330],[['Halil',42],['Murat',42]],{baslik:'Kira',alt:'aynı kira · örnek',max:100,ikon:'⌂',ikonRenk:'#C0603A',renkler:[HAL,MUR],gecikmeler:[0,0],t1:6.4}]]},
 {ad:'ay_sonu',t:[6.55,12.5],bol:{parcalar:[
   {x0:0,w:1920,t0:6.6,tr:t=>`translate(${-480*eio(lin(t,KK.hal,KK.hal+.6))} 0)`,sahne:{mekan:salon(),isik:salonIsik,kisiler:[{k:'murat',x:700,y:740,s:1.1,o:{sit:1,expr:'smile',arm:'tea'}}]}},
   {x0:960,w:960,t0:KK.hal,tr:'translate(480 0)',sahne:{mekan:odacik(),isik:odacikIsik,kisiler:[{k:'halil',x:960,y:830,s:1.1,o:{sit:1,expr:t=>t>10.6?'worry':'calm'}}],
     on:[['masa',{x:1000,y:1080,tur:'calisma',w:600}],['laptop',{x:1060,y:824,ekranRenk:'#CFE0F6',grafik:'dus'}],['fincan',{x:820,y:824,tur:'kupa',renk:'#9A3C34'}]],soguk:.25}}]},
  olay:[[7.0,'etiket',[480,150],'biri rahat bir nefes alıyor',{fs:42,r:-2,bg:'#FFF1D6'}],[KK.hal+.2,'etiket',[1440,150],'diğeri asgari ödemeye bakıyor',{fs:38,r:2,bg:'#EDE3F0',bant:'#8E6A9A'}],
   [KK.notif,'bildirim',[1440,330],['Kredi kartı ekstresi','son ödeme yarın','Asgari ödeme tutarı'],{w:440,ikon:'!',ikonRenk:'#C8452F',ekran:false,t1:12.2}]],
  maskot:[{who:'bull',ex:'happy',hR:'thumb',fx:'spark',t0:KK.bull,t1:9.4,x:200,y:880,s:.58,from:'l'},{who:'bear',ex:'worry',hL:'face',fx:'sweat',t0:KK.bear,t1:12.2,x:1740,y:880,s:.58,from:'r'}]},
 {ad:'giris',t:[12.5,16.65],mekan:giris(),isik:girisIsik,
  kisiler:[{k:'halil',x:760,y:900,s:1.25,ayakta:1,o:{expr:t=>t>15.2?'think':'calm',arm:t=>t>15.2?'scratch':'down',look:1,bag:1}},{k:'murat',x:1160,y:900,s:1.25,ayakta:1,o:{expr:t=>t>15.2?'think':'smile',arm:'tea',look:-1}}],
  on:[['fatura',{x:740,y:900,aci:-8,s:.7}],['fatura',{x:1180,y:900,aci:7,s:.7}]],
  kamera:[[12.5,960,540,1.0],[14.9,960,540,1.0],[15.6,960,520,1.3],[16.65,960,520,1.32]],
  olay:[[KK.a1,'etiket',[420,700],'aynı maaş',{fs:46,r:-4,bg:'#DFF0E2',c:'#2F7A4A',t1:14.9}],[KK.a2,'etiket',[960,180],'aynı iş yeri',{fs:46,r:2,bg:'#FFF1D6',t1:14.9}],
   [KK.a3,'etiket',[1500,700],'aynı fatura',{fs:46,r:4,bg:'#FFE2D6',c:'#C8452F',t1:14.9}],[KK.q,'soru',[960,300],'?',{r:80}]]},
 {ad:'sahaf',t:[16.65,27.64],mekan:sahaf(),isik:sahafIsik,
  kisiler:[{k:'halil',x:720,y:800,s:1.15,o:{sit:1,expr:t=>t>24.6?'smile':'calm',arm:t=>t>24.6?'wave':'down',look:1}},{k:'murat',x:1200,y:800,s:1.15,o:{sit:1,expr:'smile',arm:'tea',look:-1}}],
  on:[['masa',{x:960,y:1010,tur:'yuvarlak',w:240,h:140}],['fincan',{x:930,y:870,tur:'cay'}],['fincan',{x:990,y:870,tur:'cay'}],['kitap_yigini',{x:960,y:1060,n:3}]],
  kamera:[[16.65,960,560,1.0],[17.0,960,560,1.0],[19.4,960,560,1.0],[19.9,960,600,1.12],[24.0,960,600,1.12],[24.5,720,600,1.3],[25.5,720,600,1.3],[26.1,960,540,1.0],[27.7,960,540,1.0]],
  olay:[[KK.ad,'bildirim',[960,300],['10 günde zengin ol!','reklam · tıkla ve kazan'],{w:520,ikon:'$',ikonRenk:'#C0603A',t1:19.3}],[KK.cross,'carpi',[700,230,520,150],'',{t1:19.3,ekran:true}],
   [KK.bank,'kart',[760,300],['BANKA HESABI · ÖRNEK','aynı kalacak'],{t1:23.9,renk:'#2E1A12',fs:70}],[KK.flat,'cizgi',[520,430,1000,430],'',{t1:23.9,renk:'#D9A45A',ekran:true}],
   [KK.bulb,'fikir',[720,420],'',{t1:25.6,s:1.1}],
   [KK.title,'baslik',null,['Aynı maaş, *farklı hayat*','fark nereden geliyor?'],{fs:84,w:1300,y:460,karartRenk:'#1E0E08',vurguRenk:'#A8542C',altT:KK.title+.7}]]}
 ]});
})();
