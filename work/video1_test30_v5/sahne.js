// Video 1 (Halil & Murat) 30 sn test - v5 "sinematik referans": kullanicinin verdigi YouTube referansinin mantigi
// (koyu sinematik illustrasyon sahneleri + tek sicak lamba isigi + araya giren koyu arayuz maketleri + sari vurgulu numarali kartlar + duz beyaz altyazi).
// Mekanlar: yagmurlu gece duragi, yesil banker lambali calisma masasi / soguk telefon isikli oda (bolunmus), spot isikli bos sahne, gun batiminda sisli tepeler.
// Palet: safran (ilk kez). Olay zamanlari v3/v4 ile ayni (ses + efekt izi bu zamanlara bagli).
(function(){
const KK={tagH:1.55,tagM:2.2,sal:3.4,kira:5.2,bull:7.9,hal:9.75,notif:10.45,bear:10.9,a1:12.75,a2:13.5,a3:14.2,q:15.15,ad:17.1,cross:17.9,bank:19.6,flat:20.4,bulb:25.0,title:25.75};
const CUES1=[[0.05,2.45,"Sana iki kişiyi tanıtacağım: Halil ve Murat."],[2.72,6.35,"İkisi de aynı işte çalışıyor, aynı maaşı alıyor ve aynı kirayı ödüyor."],
 [6.62,9.3,"Ama ay sonu geldiğinde biri rahat bir nefes alırken,"],[9.3,12.05,"diğeri kredi kartının asgari ödeme tutarına bakıyor."],
 [12.38,14.7,"Aynı maaş, aynı iş yeri, aynı fatura."],[14.95,16.4,"Peki bu fark sence nereden geliyor?"],
 [16.8,20.3,"Başta söyleyeyim, bu videoda sana nasıl zengin olacağını anlatmayacağım."],[20.62,24.1,"Bu videodan sonra bankandaki para artmayacak ya da daha yüksek bir konumda olmayacaksın."],
 [24.28,27.6,"Ama video bittiğinde kendi maaşına bakışın biraz değişmiş olmasını umuyorum."]];
const HAL='#E8742A',MUR='#2F5E9A',SARI='#F5C542',KREM='#F3EBDD',UI='#14181F',UI2='#1E242E';
const R=(i,k)=>{const x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)};
const FONT=`font-family="Space Grotesk"`;
// ---------- ortak efektler ----------
const yagmur=(t,n,x0,x1,y0,y1,op=.35,renk='#BFD8E8')=>{let s=`<g stroke="${renk}" stroke-width="2" stroke-linecap="round" opacity="${op}">`;
 for(let i=0;i<n;i++){const sp=900+400*R(i,1),L=26+30*R(i,2);const y=y0+((R(i,3)*(y1-y0)+t*sp)%(y1-y0));const x=x0+R(i,4)*(x1-x0)-y*.12;s+=`<line x1="${x}" y1="${y}" x2="${x-L*.12}" y2="${y+L}"/>`}return s+'</g>'};
const halka=(t,n,x0,x1,y0,y1)=>{let s='<g fill="none" stroke="#CFE3F0">';for(let i=0;i<n;i++){const ph=(t*.9+R(i,5))%1;const x=x0+R(i,6)*(x1-x0),y=y0+R(i,7)*(y1-y0);s+=`<ellipse cx="${x}" cy="${y}" rx="${4+30*ph}" ry="${1.5+7*ph}" stroke-width="1.6" opacity="${.45*(1-ph)}"/>`}return s+'</g>'};
const bokeh=(t,n,x0,x1,y0,y1,renkler)=>{let s='';for(let i=0;i<n;i++){const r=8+22*R(i,8);s+=`<circle cx="${x0+R(i,9)*(x1-x0)+6*sn(t,.4,i)}" cy="${y0+R(i,10)*(y1-y0)}" r="${r}" fill="${renkler[i%renkler.length]}" opacity="${.18+.22*R(i,11)+.06*sn(t,1.3,i)}" filter="url(#soft)"/>`}return s};
// ---------- 1) yagmurlu gece duragi ----------
const durak=()=>[t=>{let s=`<defs><linearGradient id="dkG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0E2433"/><stop offset=".55" stop-color="#1B4152"/><stop offset="1" stop-color="#2A5560"/></linearGradient>
  <linearGradient id="dkY" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1C2E36"/><stop offset="1" stop-color="#111C22"/></linearGradient></defs>
  <rect x="-200" y="-100" width="2320" height="900" fill="url(#dkG)"/>`;
  // uzak sehir: sicak pencereli bloklar
  [[-120,360,260],[120,300,200],[300,420,240],[520,260,180],[680,380,220],[1180,320,210],[1370,240,170],[1520,400,250],[1760,300,230],[1960,380,200]].forEach(([x,y,w],i)=>{
   s+=`<rect x="${x}" y="${y}" width="${w}" height="${700-y}" fill="${['#16303D','#1A3846','#132A35'][i%3]}"/>`;
   for(let r=0;r<Math.floor((660-y)/46);r++)for(let c=0;c<Math.floor((w-20)/40);c++){if(R(i*31+r,c)>.42)continue;s+=`<rect x="${x+16+c*40}" y="${y+22+r*46}" width="18" height="24" rx="2" fill="${R(i+r,c+9)>.5?'#F2B45A':'#E8843A'}" opacity="${.55+.3*R(r,c+i)}"/>`}});
  s+=bokeh(t,16,0,1920,420,700,['#F5C542','#E8843A','#E2603A','#8FD0E0']);
  s+=`<rect x="-200" y="700" width="2320" height="400" fill="url(#dkY)"/>`;
  // islak zemin yansimalari
  s+=`<g filter="url(#soft)" opacity=".55">${[[260,'#F5C542',60],[960,'#F2B45A',220],[1540,'#E8843A',90],[700,'#8FD0E0',30],[1250,'#F2B45A',40]].map(([x,c,w])=>`<rect x="${x-w/2}" y="720" width="${w}" height="${300+20*sn(t,3,x)}" fill="${c}" opacity=".35"/>`).join('')}</g>`;
  s+=`<rect x="-200" y="700" width="2320" height="10" fill="#3A5A64"/>`;
  // sokak lambasi (sol)
  s+=`<g transform="translate(240 0)"><rect x="-8" y="180" width="16" height="530" fill="#0B1418"/><path d="M0 190 q0 -40 60 -40 h40" stroke="#0B1418" stroke-width="12" fill="none"/><path d="M80 150 h60 l-12 26 h-36Z" fill="#0B1418"/><ellipse cx="110" cy="178" rx="26" ry="8" fill="#FFE3A0"/>
   <path d="M84 180 L-60 710 L280 710 L136 180Z" fill="#FFD98A" opacity=".10"/></g>`;
  // durak
  s+=`<g transform="translate(960 0)"><rect x="-470" y="250" width="940" height="34" rx="6" fill="#0C1A20"/><rect x="-470" y="280" width="940" height="8" fill="#F5C542" opacity=".8"/>
   <rect x="-450" y="288" width="12" height="420" fill="#0C1A20"/><rect x="438" y="288" width="12" height="420" fill="#0C1A20"/>
   <rect x="-436" y="300" width="560" height="320" fill="#9FC6D4" opacity=".14"/><path d="M-436 300 h560" stroke="#CFE6EE" stroke-width="3" opacity=".35"/>
   <g transform="translate(140 300)"><rect width="290" height="320" rx="6" fill="#0C1A20"/><rect x="10" y="10" width="270" height="300" rx="4" fill="${SARI}"/><rect x="10" y="10" width="270" height="300" rx="4" fill="#FFF3C4" opacity="${.2+.05*sn(t,7)}"/>
    <text x="145" y="110" text-anchor="middle" font-family="Fraunces" font-weight="900" font-size="58" fill="#13212A">MAAŞ</text><text x="145" y="170" text-anchor="middle" font-family="Fraunces" font-weight="900" font-size="58" fill="#13212A">GÜNÜ</text>
    <rect x="70" y="200" width="150" height="6" fill="#13212A"/><text x="145" y="262" text-anchor="middle" ${FONT} font-weight="700" font-size="30" fill="#13212A">%20 indirim</text></g>
   ${[...Array(26)].map((_,i)=>`<ellipse cx="${-420+R(i,20)*540}" cy="${310+R(i,21)*300}" rx="3" ry="4.5" fill="#DDF0F6" opacity=".45"/>`).join('')}
   <rect x="-380" y="560" width="500" height="18" rx="6" fill="#3A2A20"/><rect x="-360" y="578" width="12" height="130" fill="#0C1A20"/><rect x="88" y="578" width="12" height="130" fill="#0C1A20"/>
   <rect x="-90" y="150" width="180" height="70" rx="10" fill="#0C1A20"/><text x="0" y="198" text-anchor="middle" ${FONT} font-weight="700" font-size="34" fill="${SARI}">34 ⇄ 7</text><rect x="-6" y="220" width="12" height="30" fill="#0C1A20"/>
   <path d="M-420 252 L-330 690 L240 690 L330 252Z" fill="#FFE0A0" opacity=".07"/></g>`;
  return s},
 t=>`<g opacity=".9">${halka(t,16,0,1920,760,1060)}</g>`];
const durakUst=t=>yagmur(t,150,-100,2100,-60,1100,.32);
const durakIsik={ortam:.34,renk:'#081218',lambalar:[{x:350,y:560,r:520,renk:'#FFD98A',guc:.2},{x:900,y:560,r:520,renk:'#FFE0A0',guc:.18},{x:1240,y:460,r:300,renk:'#F5C542',guc:.16}]};
// telefon maketi (ekran, referanstaki koyu arayuz araya girisleri)
function telefon(t,t0,t1){const k=eio(lin(t,t0,t0+.55)),out=1-eio(lin(t,t1,t1+.4));if(k<=0||out<=0)return'';
 const y=60*(1-k);const sat=(tt,txt,alt,tut,renk,i)=>{const kk=eo(lin(t,tt,tt+.45));if(kk<=0)return'';return `<g transform="translate(0 ${150+i*132+18*(1-kk)})" opacity="${kk}"><rect x="-230" y="0" width="460" height="112" rx="22" fill="${UI2}"/><circle cx="-180" cy="56" r="28" fill="${renk}"/><text x="-180" y="67" text-anchor="middle" ${FONT} font-weight="700" font-size="30" fill="#0E1216">${renk==SARI?'₺':'⌂'}</text>
  <text x="-134" y="46" ${FONT} font-weight="700" font-size="27" fill="${KREM}">${txt}</text><text x="-134" y="84" ${FONT} font-weight="500" font-size="23" fill="#8C97A6">${alt}</text><text x="212" y="66" text-anchor="end" ${FONT} font-weight="700" font-size="30" fill="${renk==SARI?'#7FD49A':'#F07A62'}">${tut}</text></g>`};
 return `<g opacity="${out}"><rect width="1920" height="1080" fill="#05090C" opacity="${.35*k}"/><g transform="translate(1430 ${150+y})"><rect x="-270" y="-30" width="540" height="860" rx="60" fill="#0A0D11"/><rect x="-256" y="-16" width="512" height="832" rx="48" fill="${UI}"/><rect x="-60" y="0" width="120" height="26" rx="13" fill="#0A0D11"/>
  <text x="-220" y="90" ${FONT} font-weight="700" font-size="34" fill="${KREM}">Bildirimler</text><text x="220" y="90" text-anchor="end" ${FONT} font-weight="500" font-size="24" fill="#8C97A6">ayın 1'i</text>
  ${sat(t0+.35,'Maaş yattı','Halil · örnek','+₺35.000',SARI,0)}${sat(t0+.75,'Maaş yattı','Murat · örnek','+₺35.000',SARI,1)}
  ${sat(KK.kira,'Kira ödendi','Halil · otomatik','−₺14.700','#F07A62',2)}${sat(KK.kira+.4,'Kira ödendi','Murat · otomatik','−₺14.700','#F07A62',3)}
  <rect x="-80" y="790" width="160" height="8" rx="4" fill="#3A4250"/></g></g>`}
// ---------- 2a) Murat: yesil banker lambali calisma masasi ----------
const calisma=()=>[t=>`<rect x="-200" y="-100" width="2320" height="1300" fill="#2B4A3E"/>${[...Array(26)].map((_,i)=>`<rect x="${i*80-40}" y="-100" width="40" height="900" fill="#305446" opacity=".7"/>`).join('')}
  <rect x="-200" y="560" width="2320" height="260" fill="#5A3A26"/>${[...Array(14)].map((_,i)=>`<rect x="${i*150-60}" y="580" width="130" height="220" rx="6" fill="#64422C"/>`).join('')}<rect x="-200" y="556" width="2320" height="14" fill="#7A5236"/>
  <g transform="translate(300 120)"><rect width="300" height="230" rx="8" fill="#4A2E1E"/><rect x="12" y="12" width="276" height="206" fill="#1B2A48"/><circle cx="210" cy="70" r="26" fill="#F7E7B0"/><circle cx="222" cy="62" r="24" fill="#1B2A48"/>${[...Array(8)].map((_,i)=>`<circle cx="${30+R(i,30)*240}" cy="${30+R(i,31)*120}" r="2" fill="#fff" opacity=".8"/>`).join('')}<path d="M12 190 l60 -40 l50 30 l70 -50 l106 60 v28 h-276Z" fill="#14203A"/><rect x="146" y="12" width="8" height="206" fill="#4A2E1E"/></g>
  <g transform="translate(1180 150)"><rect width="200" height="140" rx="6" fill="#7A5236"/><rect x="12" y="12" width="176" height="116" fill="#D9A45A"/><path d="M12 128 l50 -50 l40 30 l40 -60 l46 80Z" fill="#5E7A4A"/></g>`,
 ['raf',{x:1620,y:820,tur:'kitaplik'}],['saat',{x:860,y:190,r:44}],['bitki',{x:120,y:820,tur:'buyuk'}]];
const calismaOn=()=>[t=>`<g transform="translate(700 840)"><rect x="-520" y="0" width="1040" height="40" rx="8" fill="#6B3E22"/><rect x="-500" y="40" width="1000" height="260" fill="#4E2C18"/><rect x="-500" y="40" width="1000" height="10" fill="#3A2010" opacity=".6"/>
  <g transform="translate(300 0)"><ellipse cx="0" cy="-4" rx="60" ry="10" fill="#B08A3A"/><rect x="-6" y="-130" width="12" height="126" fill="#B08A3A"/><path d="M-110 -120 q110 -70 220 0 l-14 26 h-192Z" fill="#1E7A4A"/><path d="M-96 -96 h192" stroke="#F7E7A0" stroke-width="5"/><ellipse cx="0" cy="-60" rx="${200+6*sn(t,3)}" ry="70" fill="#FFE7A0" opacity=".28" filter="url(#soft)"/></g>
  <g transform="translate(-140 -6)"><rect x="-130" y="-14" width="260" height="14" rx="3" fill="#F3EBDD"/><path d="M0 -14 q-70 -26 -130 -6 M0 -14 q70 -26 130 -6" stroke="#D8CBB4" stroke-width="5" fill="none"/>${[...Array(5)].map((_,i)=>`<path d="M${-110+i*8} ${-10-i*2} q50 -18 100 -4" stroke="#B8A890" stroke-width="2" fill="none"/>`).join('')}</g>
  <g transform="translate(-380 -4)"><rect x="-38" y="-50" width="76" height="50" rx="8" fill="#F3EBDD"/><path d="M38 -40 q26 4 0 26" stroke="#F3EBDD" stroke-width="8" fill="none"/>${[0,1].map(i=>`<path d="M${-12+i*20} -60 q-10 -20 0 -40" stroke="#fff" stroke-width="4" fill="none" opacity="${.25+.15*sn(t,2,i)}"/>`).join('')}</g>
  <g transform="translate(120 -10)">${[0,1,2].map(i=>`<rect x="${-40+i*6}" y="${-i*10}" width="90" height="10" rx="2" fill="${['#C0603A','#2E6E8E','#F2C76B'][i]}"/>`).join('')}</g></g>`];
const calismaIsik={ortam:.3,renk:'#0C140F',lambalar:[{x:1000,y:760,r:560,renk:'#FFE3A0',guc:t=>.22+.02*sn(t,3)},{x:450,y:240,r:240,renk:'#A8C8FF',guc:.1}]};
// ---------- 2b) Halil: soguk, telefon isikli oda ----------
const oda=()=>[t=>`<rect x="-200" y="-100" width="2320" height="1300" fill="#1C2433"/><rect x="-200" y="820" width="2320" height="400" fill="#161B26"/>
  <g transform="translate(1180 140)"><rect width="460" height="400" rx="8" fill="#0E131C"/><rect x="14" y="14" width="432" height="372" fill="#22344E"/>${yagmur(t,40,14,446,14,386,.5,'#9CB8D8').replace('<g ','<g clip-path="url(#odaC)" ')}<clipPath id="odaC"><rect x="14" y="14" width="432" height="372"/></clipPath>${[...Array(18)].map((_,i)=>`<path d="M${30+R(i,40)*400} ${30+((R(i,41)*340+t*30*R(i,42))%340)} q-3 10 0 18" stroke="#B8D0EA" stroke-width="3" fill="none" opacity=".5"/>`).join('')}<rect x="222" y="14" width="10" height="372" fill="#0E131C"/><rect x="14" y="196" width="432" height="10" fill="#0E131C"/></g>
  <g transform="translate(700 190)"><rect width="150" height="180" rx="4" fill="#E6E0D4" opacity=".75"/><rect x="0" y="0" width="150" height="34" fill="#C0603A" opacity=".8"/>${[...Array(12)].map((_,i)=>`<rect x="${12+(i%4)*34}" y="${48+Math.floor(i/4)*42}" width="26" height="30" fill="${i==10?'#F07A62':'#B8B0A2'}" opacity=".7"/>`).join('')}</g>`];
const odaOn=()=>[t=>`<g transform="translate(1000 1000)"><rect x="-340" y="0" width="680" height="30" rx="6" fill="#2A3040"/><rect x="-320" y="30" width="640" height="200" fill="#20252F"/>
  <g transform="translate(140 -4)"><rect x="-120" y="-14" width="240" height="14" rx="4" fill="#3A4250"/><path d="M-100 -14 l20 -150 h160 l20 150Z" fill="#2E3644"/><rect x="-74" y="-150" width="148" height="120" rx="4" fill="#9FC4F0" opacity="${.8+.05*sn(t,9)}"/><path d="M-60 -120 l30 20 l30 -10 l40 50" stroke="#F07A62" stroke-width="6" fill="none"/></g>
  <g transform="translate(-180 -4)"><rect x="-34" y="-62" width="68" height="62" rx="6" fill="#7A3A30"/><rect x="-34" y="-62" width="68" height="12" fill="#5A2A22"/></g></g>`];
const odaIsik={ortam:.42,renk:'#060A12',lambalar:[{x:1100,y:860,r:440,renk:'#9AC8FF',guc:.22}]};
// ---------- 3) spot isikli sahne ----------
const sahne3=()=>[t=>`<defs><radialGradient id="spG" cx=".5" cy=".9" r=".6"><stop offset="0" stop-color="#3A2418"/><stop offset="1" stop-color="#120B08"/></radialGradient></defs><rect x="-200" y="-100" width="2320" height="1300" fill="url(#spG)"/>
  ${[...Array(9)].map((_,i)=>`<rect x="${-100+i*240}" y="-100" width="120" height="900" fill="#1A100B" opacity=".55"/>`).join('')}
  <rect x="-200" y="800" width="2320" height="400" fill="#2A1A12"/>${[...Array(20)].map((_,i)=>`<rect x="${-200+i*120}" y="800" width="4" height="400" fill="#1A0F0A"/>`).join('')}
  ${[[760,'#FFD7A0'],[1160,'#FFD7A0']].map(([x,c])=>`<path d="M${x-40} -40 L${x-260} 980 L${x+260} 980 L${x+40} -40Z" fill="${c}" opacity="${.13+.015*sn(t,2,x)}" filter="url(#soft)"/><ellipse cx="${x}" cy="960" rx="300" ry="60" fill="${c}" opacity=".28" filter="url(#soft)"/>`).join('')}
  ${[0,1,2,3,4,5,6,7].map(i=>`<circle cx="${400+i*160+20*sn(t,.3,i)}" cy="${200+((i*97+t*14)%600)}" r="2" fill="#FFE7C0" opacity=".45"/>`).join('')}`,
 t=>[[350,1],[1560,-1]].map(([x,f])=>`<g transform="translate(${x} 960) scale(${f} 1)"><rect x="-70" y="-190" width="140" height="70" rx="4" fill="#3A2A20"/><path d="M-80 -120 h160 v14 h-160Z" fill="#1E1410"/><path d="M-70 -106 L-90 0 M70 -106 L90 0 M-70 -106 L90 0 M70 -106 L-90 0" stroke="#1E1410" stroke-width="10"/><rect x="-62" y="-182" width="124" height="54" fill="${f>0?MUR:HAL}" opacity=".55"/></g>`).join('')+
  `<g transform="translate(1780 960)"><path d="M0 0 L-60 -300 M0 0 L60 -300 M0 0 L0 -300" stroke="#0E0907" stroke-width="10"/><rect x="-90" y="-400" width="170" height="110" rx="10" fill="#0E0907"/><circle cx="-110" cy="-345" r="40" fill="#0E0907"/><circle cx="-110" cy="-345" r="22" fill="#2A3A4A"/><circle cx="40" cy="-380" r="8" fill="#E2603A" opacity="${.5+.5*(Math.floor(t*2)%2)}"/></g>`];
const sahne3Isik={ortam:.38,renk:'#0A0604',lambalar:[{x:760,y:760,r:440,renk:'#FFD7A0',guc:.24},{x:1160,y:760,r:440,renk:'#FFD7A0',guc:.24}]};
// numarali kart (referanstaki koyu kart + sari numara)
const IKON={maas:`<rect x="-46" y="-30" width="92" height="60" rx="8" fill="none" stroke="${SARI}" stroke-width="7"/><circle r="14" fill="none" stroke="${SARI}" stroke-width="7"/>`,
 is:`<path d="M-40 34 v-70 h50 v70 M10 34 v-46 h34 v46 M-50 34 h100" fill="none" stroke="${SARI}" stroke-width="7"/>${[0,1,2].map(i=>`<rect x="-30" y="${-26+i*18}" width="10" height="9" fill="${SARI}"/><rect x="-8" y="${-26+i*18}" width="10" height="9" fill="${SARI}"/>`).join('')}`,
 fatura:`<path d="M-32 -42 h64 v84 l-10 -8 l-11 8 l-11 -8 l-11 8 l-11 -8 l-10 8Z" fill="none" stroke="${SARI}" stroke-width="7" stroke-linejoin="round"/><path d="M-18 -18 h36 M-18 0 h36 M-18 18 h20" stroke="${SARI}" stroke-width="6"/>`};
function numKart(t,t0,x,no,ikon,yazi,dim){const k=pop(t,t0,.7);if(k<=0)return'';return `<g transform="translate(${x} 300) scale(${k})" opacity="${dim}" data-qa="olay:kart"><rect x="-150" y="-150" width="300" height="300" rx="24" fill="${UI2}" stroke="#2E3644" stroke-width="3"/><text x="-120" y="-100" ${FONT} font-weight="700" font-size="46" fill="${SARI}">${no}</text><g transform="translate(0 -10)">${IKON[ikon]}</g><text x="0" y="110" text-anchor="middle" ${FONT} font-weight="700" font-size="36" fill="${KREM}">${yazi}</text></g>`}
function sahne3Ekran(t){const dim=1-.75*eio(lin(t,KK.q,KK.q+.4));const cik=1-eio(lin(t,16.2,16.6));let s=`<g opacity="${cik}"><rect x="${960-600*eo(lin(t,KK.a1-.2,KK.a1+.5))}" y="112" width="${1200*eo(lin(t,KK.a1-.2,KK.a1+.5))}" height="7" rx="3" fill="${SARI}"/>`;
 s+=numKart(t,KK.a1,560,1,'maas','aynı maaş',dim)+numKart(t,KK.a2,960,2,'is','aynı iş yeri',dim)+numKart(t,KK.a3,1360,3,'fatura','aynı fatura',dim);
 const q=pop(t,KK.q,.7);if(q>0)s+=`<g transform="translate(960 330) scale(${q}) rotate(${4*sn(t,2)})" data-qa="olay:soru"><rect x="-190" y="-190" width="380" height="380" rx="30" fill="${UI}" stroke="${SARI}" stroke-width="5"/><circle cx="-14" cy="-36" r="88" fill="none" stroke="${KREM}" stroke-width="16"/><path d="M50 30 L118 98" stroke="${KREM}" stroke-width="22" stroke-linecap="round"/><text x="-14" y="-6" text-anchor="middle" font-family="Fraunces" font-weight="900" font-size="104" fill="${SARI}">?</text><text x="0" y="160" text-anchor="middle" ${FONT} font-weight="700" font-size="38" fill="${KREM}">fark nerede?</text></g>`;
 return s+'</g>'}
// ---------- 4) gun batiminda sisli tepeler ----------
const tepe=()=>[t=>{let s=`<defs><linearGradient id="tpG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4A3A78"/><stop offset=".45" stop-color="#C96A7A"/><stop offset=".75" stop-color="#F2A066"/><stop offset="1" stop-color="#FCD9A0"/></linearGradient></defs>
  <rect x="-300" y="-200" width="2520" height="1400" fill="url(#tpG)"/><circle cx="${1380+10*sn(t,.2)}" cy="560" r="90" fill="#FFE7B0" opacity=".9"/><circle cx="1380" cy="560" r="220" fill="#FFD08A" opacity=".35" filter="url(#soft)"/>`;
  [['#9A6A9A',520,.2],['#7E5488',600,.35],['#62406E',690,.55],['#4A3058',790,.8]].forEach(([c,y,par],j)=>{let d=`M-300 1300 L-300 ${y}`;for(let x=-300;x<=2220;x+=60)d+=` L${x} ${y-60*Math.sin(x*.004+j*1.7)-40*Math.sin(x*.011+j)-(j==3?80*Math.exp(-Math.pow((x-1500)/300,2)):0)}`;d+=' L2220 1300Z';
   s+=`<g transform="translate(${-30*par*t/10} 0)"><path d="${d}" fill="${c}"/></g><rect x="-300" y="${y+10}" width="2520" height="60" fill="#FCE0C0" opacity="${.18-.03*j}" filter="url(#soft)"/>`});
  s+=[...Array(5)].map((_,i)=>`<path d="M${(300+i*220+t*40)%2200-150} ${200+i*40} q12 -10 24 0 q12 -10 24 0" stroke="#3A2440" stroke-width="4" fill="none"/>`).join('');
  s+=`<path d="M-300 1300 L-300 900 Q400 820 980 880 T2220 860 L2220 1300Z" fill="#3A2440"/>`;
  return s},
 ['agac',{x:180,y:900,tur:'cam',s:1.1}],['agac',{x:1820,y:880,tur:'cam',s:.9}]];
const tepeIsik={ortam:.12,renk:'#2A1020',lambalar:[{x:1380,y:560,r:700,renk:'#FFC880',guc:.2}],isin:[[1380,560,700,1100,260,'#FFD08A',.10]]};
// YouTube Studio benzeri koyu maket (referans 0:42) - genel, marka adi yok
function studio(t){const k=eio(lin(t,KK.ad,KK.ad+.5)),out=1-eio(lin(t,19.3,19.65));if(k<=0||out<=0)return'';const cr=eio(lin(t,KK.cross,KK.cross+.4));
 return `<g opacity="${out}" data-qa="olay:studio"><g transform="translate(960 ${330+40*(1-k)})" opacity="${k}"><rect x="-560" y="-190" width="1120" height="380" rx="26" fill="${UI}" stroke="#2E3644" stroke-width="3"/><text x="-510" y="-120" ${FONT} font-weight="700" font-size="34" fill="${KREM}">Video ayrıntıları</text>
  <rect x="-510" y="-90" width="1020" height="120" rx="14" fill="none" stroke="#3A4250" stroke-width="3"/><text x="-484" y="-54" ${FONT} font-weight="500" font-size="22" fill="#8C97A6">Başlık (zorunlu)</text><text x="-484" y="6" ${FONT} font-weight="700" font-size="44" fill="${KREM}">10 Günde Zengin Ol! (Ayda 100 Bin TL)</text>
  <line x1="-500" y1="-16" x2="${-500+1000*cr}" y2="-16" stroke="#F0503A" stroke-width="12" stroke-linecap="round"/>
  <rect x="-510" y="60" width="1020" height="90" rx="14" fill="none" stroke="#3A4250" stroke-width="3"/><text x="-484" y="116" ${FONT} font-weight="500" font-size="26" fill="#6A7484">Bu videoda böyle bir vaat yok.</text>${cr>.5?`<g transform="translate(470 -30) scale(${pop(t,KK.cross+.2,.5)})"><circle r="44" fill="#F0503A"/><path d="M-18 -18 L18 18 M18 -18 L-18 18" stroke="#fff" stroke-width="9" stroke-linecap="round"/></g>`:''}</g></g>`}
// banka uygulamasi karti (duz cizgi = artmayacak)
function banka(t){const k=eio(lin(t,KK.bank,KK.bank+.5)),out=1-eio(lin(t,23.9,24.3));if(k<=0||out<=0)return'';const f=eio(lin(t,KK.flat,KK.flat+.8));
 return `<g opacity="${out*k}" transform="translate(700 ${320+30*(1-k)})" data-qa="olay:banka"><rect x="-330" y="-170" width="660" height="340" rx="28" fill="${UI}" stroke="#2E3644" stroke-width="3"/><text x="-290" y="-110" ${FONT} font-weight="500" font-size="26" fill="#8C97A6">Banka hesabı · örnek</text><text x="-290" y="-40" ${FONT} font-weight="700" font-size="64" fill="${KREM}">₺20.300</text>
  <path d="M-290 100 H${-290+580*f}" stroke="${SARI}" stroke-width="7" stroke-linecap="round"/>${[0,1,2,3,4].map(i=>`<circle cx="${-290+i*145}" cy="100" r="9" fill="${SARI}" opacity="${f*5>i?1:0}"/>`).join('')}<text x="290" y="150" text-anchor="end" ${FONT} font-weight="700" font-size="28" fill="${SARI}" opacity="${f}">aynı kalacak</text></g>`}
// el yazisi not (referans 3:20 "kolay görünüyor")
function elYazi(t){const k=lin(t,24.3,25.3),out=1-eio(lin(t,25.6,25.95));if(k<=0||out<=0)return'';const s='bakış açısı';const n=Math.ceil(s.length*k);
 return `<text x="560" y="520" font-family="Caveat" font-weight="700" font-size="96" fill="#FFF1D6" style="filter:drop-shadow(0 3px 6px rgba(40,10,30,.7))" opacity="${out}" transform="rotate(-4 560 520)" data-qa="olay:not">${s.slice(0,n)}</text>`}
const cap=(txt,a)=>`<div style="position:absolute;left:50%;bottom:58px;transform:translateX(-50%);opacity:${a};font-family:'Space Grotesk';font-weight:500;font-size:38px;color:#FFFFFF;white-space:nowrap;text-shadow:0 2px 3px rgba(0,0,0,.9),0 0 22px rgba(0,0,0,.75)">${txt}</div>`;
VIDEO({id:'V1e',palet:'safran',dur:27.64,cues:CUES1,hacim:true,cap,
 kisiler:{
  halil:{age:'young',hairStyle:'curly',hair:'#1A100C',top:HAL,jacket:HAL,pattern:'none',scarf:false,skin:'#DFA47E',shoe:'#F3F0EA'},
  murat:{age:'mid',hair:'#2A1A12',top:'#FFFFFF',collar:'#FFFFFF',jacket:MUR,pattern:'none',scarf:false,glasses:1,skin:'#ECC09A',shoe:'#2A1A12'}},
 uc:[{t:[KK.notif,12.2],tur:'kart',x:1700,y:560,s:.6,yazi:'KREDİ KARTI'},
     {t:[KK.bank+.1,23.9],tur:'kumbara',x:1240,y:330,s:.6,renk:0xE8643C}],
 sahneler:[
 {ad:'durak',t:[0,6.55],mekan:durak(),isik:durakIsik,
  kisiler:[{k:'halil',x:820,y:700,s:.95,o:{sit:1,expr:t=>t>1.6?'smile':'calm',arm:[[0,'down'],[1.6,'wave'],[2.4,'down']],bag:1,look:1}},
           {k:'murat',x:1060,y:700,s:.95,o:{sit:1,expr:t=>t>2.2?'smile':'calm',arm:'tea',look:-1}}],
  kamera:[[0,960,520,1.0],[1.3,880,540,1.25],[2.1,960,540,1.25],[3.1,960,540,1.25],[3.7,1180,560,1.25],[6.55,1150,560,1.3]],
  ozel:durakUst,
  olay:[[KK.tagH,'etiket',[820,420],'Halil',{r:-4,bg:'#FFF1D6',bant:HAL,t1:3.2}],[KK.tagM,'etiket',[1060,420],'Murat',{r:3,bg:'#E6EEF8',bant:MUR,t1:3.2}]],
  ekran:t=>telefon(t,KK.sal-.25,6.35)},
 {ad:'ay_sonu',t:[6.55,12.5],bol:{parcalar:[
   {x0:0,w:1920,t0:6.6,tr:t=>`translate(${-480*eio(lin(t,KK.hal,KK.hal+.6))} 0)`,sahne:{mekan:calisma(),isik:calismaIsik,kisiler:[{k:'murat',x:700,y:780,s:1.05,o:{sit:1,expr:'smile',arm:'tea'}}],on:calismaOn()}},
   {x0:960,w:960,t0:KK.hal,tr:'translate(480 0)',sahne:{mekan:oda(),isik:odaIsik,kisiler:[{k:'halil',x:960,y:860,s:1.05,o:{sit:1,expr:t=>t>10.6?'worry':'calm'}}],on:odaOn(),soguk:.3}}]},
  olay:[[7.0,'etiket',[480,150],'biri rahat bir nefes alıyor',{fs:42,r:-2,bg:'#FFF1D6',bant:SARI}],[KK.hal+.2,'etiket',[1440,150],'diğeri asgari ödemeye bakıyor',{fs:38,r:2,bg:'#E3EAF4',bant:'#5A7AA8'}],
   [KK.notif,'bildirim',[1440,330],['Kredi kartı ekstresi','son ödeme yarın','Asgari ödeme tutarı'],{w:440,ikon:'!',ikonRenk:'#C8452F',ekran:false,t1:12.2}]],
  maskot:[{who:'bull',poz:'boga_eller_basin_arkasinda_rahat',t0:KK.bull,t1:9.4,x:180,s:.58,from:'l'},{who:'bear',poz:'ayi_kirmizi_okla_endiseli',t0:KK.bear,t1:12.2,x:1765,s:.56,from:'r'}]},
 {ad:'sahne',t:[12.5,16.65],mekan:sahne3(),isik:sahne3Isik,
  kisiler:[{k:'halil',x:760,y:960,s:1.05,ayakta:1,o:{expr:t=>t>15.2?'think':'calm',arm:t=>t>15.2?'scratch':'down',look:1,bag:1}},{k:'murat',x:1160,y:960,s:1.05,ayakta:1,o:{expr:t=>t>15.2?'think':'smile',arm:'tea',look:-1}}],
  kamera:[[12.5,960,600,1.0],[14.9,960,620,1.06],[16.65,960,620,1.08]],
  ekran:sahne3Ekran},
 {ad:'tepe',t:[16.65,27.64],mekan:tepe(),isik:tepeIsik,
  kisiler:[{k:'halil',x:1380,y:900,s:.8,ayakta:1,o:{expr:t=>t>24.6?'smile':'calm',arm:t=>t>24.6?'wave':'down',look:-1,bag:1}},{k:'murat',x:1560,y:890,s:.8,ayakta:1,o:{expr:'smile',arm:'tea',look:-1}}],
  kamera:[[16.65,960,540,1.12],[19.4,1040,540,1.08],[24.0,1180,560,1.1],[24.5,1300,620,1.3],[25.5,1300,620,1.3],[26.1,960,540,1.0],[27.7,960,540,1.0]],
  ekran:t=>studio(t)+banka(t)+elYazi(t),
  olay:[[KK.bulb,'fikir',[1300,520],'',{t1:25.6,s:1.1}],
   [KK.title,'baslik',null,['Aynı maaş, *farklı hayat*','fark nereden geliyor?'],{fs:84,w:1300,y:460,karartRenk:'#120B14',vurguRenk:'#E8643C',altT:KK.title+.7}]]}
 ]});
})();
