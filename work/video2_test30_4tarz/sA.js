// TARZ A: kagit kolaj
(function(){
const NAVY='#1F2A44',CREAM='#EDE3D1',SAGE='#B9C9A7',BLUE='#AFC0CF',RED='#C2452D',GREEN='#2F6B3F',MUST='#F2C14E',PAPER='#FBF7EF';
const sv=(inner,bg)=>`<svg width="1920" height="1080" viewBox="0 0 1920 1080">${bg||''}${inner}</svg>`;
const base=c=>`<rect width="1920" height="1080" fill="${c||CREAM}"/>`;
const tornR=(x,c,pat)=>`<g filter="url(#aPaper)"><path d="M${x} -30 H1950 V1110 H${x+10} L${x-10} 990 L${x+15} 880 L${x-15} 770 L${x+12} 660 L${x-12} 560 L${x+10} 450 L${x-18} 350 L${x+8} 240 L${x-14} 120Z" fill="${c}"/></g>${pat?`<path d="M${x} 0 H1920 V1080 H${x+10} L${x-10} 990 L${x+15} 880 L${x-15} 770 L${x+12} 660 L${x-12} 560 L${x+10} 450 L${x-18} 350 L${x+8} 240 L${x-14} 120Z" fill="url(#${pat})"/>`:''}`;
const tornL=(x,c,pat)=>`<g filter="url(#aPaper)"><path d="M-30 -30 H${x} L${x+25} 60 L${x-5} 140 L${x+30} 230 L${x} 330 L${x+35} 430 L${x+5} 520 L${x+32} 610 L${x} 720 L${x+28} 820 L${x-2} 930 L${x+20} 1110 H-30Z" fill="${c}"/></g>${pat?`<path d="M0 0 H${x} L${x+25} 60 L${x-5} 140 L${x+30} 230 L${x} 330 L${x+35} 430 L${x+5} 520 L${x+32} 610 L${x} 720 L${x+28} 820 L${x-2} 930 L${x+20} 1080 H0Z" fill="url(#${pat})"/>`:''}`;
// giris: asagidan yay ile + hafif donme
const enter=(t,t0,x,y,rot,inner,o={})=>{const k=pop(t,t0,o.d||.7);if(k<=0)return'';const dy=(1-k)*(o.dy||260),dr=(1-k)*(o.dr||-8);const a=cl(k*2.2);
 return `<g transform="translate(${x+(1-k)*(o.dx||0)} ${y+dy}) rotate(${rot+dr})" opacity="${a}">${inner}</g>`};
const hand=(t,t0,d,x,y,txt,size,o={})=>{const k=eio(lin(t,t0,t0+d));if(k<=0)return'';const id='h'+Math.round(x)+'_'+Math.round(y);
 return `<clipPath id="${id}"><rect x="${x-20}" y="${y-size*1.1}" width="${(o.w||900)*k}" height="${size*1.6}"/></clipPath><text clip-path="url(#${id})" x="${x}" y="${y}" font-family="Caveat" font-weight="700" font-size="${size}" fill="${o.c||NAVY}" transform="rotate(${o.r||-3} ${x} ${y})">${txt}</text>`};
const tape=(x,y,w,r,c)=>`<rect x="${x}" y="${y}" width="${w}" height="40" fill="${c||MUST}" opacity=".78" transform="rotate(${r} ${x+w/2} ${y+20})"/>`;
const draw=(t,t0,d,path,len,c,w)=>{const k=eio(lin(t,t0,t0+d));if(k<=0)return'';return `<path d="${path}" fill="none" stroke="${c||RED}" stroke-width="${w||7}" stroke-linecap="round" stroke-dasharray="${len}" stroke-dashoffset="${len*(1-k)}"/>`};

// kagit adam
function man(t,o={}){const e=o.expr||'calm';const br=1+.012*sn(t,2.6);const blink=((t+ (o.ph||0))%3.9)<.12?.15:1;const sh=o.shiver?2.2*sn(t,47):0;
 let brow,mouth;
 if(e=='worry'){brow='M150 122 q12 -8 24 -2 M208 120 q12 -6 24 2';mouth='M176 172 q16 -10 32 0'}
 else if(e=='smile'){brow='M150 118 q12 -6 24 0 M208 118 q12 -6 24 0';mouth='M172 164 q20 18 40 0'}
 else if(e=='think'){brow='M150 114 q12 -10 24 -4 M208 122 q12 0 24 2';mouth='M178 170 q14 -2 28 2'}
 else {brow='M150 120 q12 -5 24 0 M208 120 q12 -5 24 0';mouth='M176 168 q16 6 32 0'}
 const arm=o.arm||'phone';
 const phone=`<g transform="translate(300 380) rotate(-12)"><rect width="84" height="150" rx="14" fill="#1b1b1f"/><rect x="7" y="9" width="70" height="132" rx="9" fill="#5d7a92"/><path d="M14 30 L44 70 L30 96 L64 140 M44 70 L72 60" stroke="${CREAM}" stroke-width="2.4" fill="none"/></g><path d="M290 410 q30 -10 40 14 q-18 18 -40 8Z" fill="#E7B48F"/>`;
 const armR=arm=='phone'?`<path d="M300 260 Q360 330 330 420 L296 430 Q312 350 272 300Z" fill="#B8642F"/>${phone}`:
   arm=='chin'?`<path d="M300 260 Q350 300 290 200 L262 214 Q300 280 272 300Z" fill="#B8642F"/><path d="M262 196 q20 -14 34 4 q-10 16 -34 8Z" fill="#E7B48F"/>`:
   `<path d="M300 260 Q340 360 326 470 L292 466 Q300 380 272 300Z" fill="#B8642F"/><ellipse cx="310" cy="478" rx="20" ry="16" fill="#E7B48F"/>`;
 return `<g transform="translate(${sh} 0)"><g filter="url(#aCut)">
  <path d="M120 560 L110 760 L160 760 L172 580Z" fill="#2E3A55"/><path d="M200 580 L212 760 L262 760 L250 560Z" fill="#263149"/>
  <path d="M96 752 L168 752 Q172 778 150 782 L90 782 Q80 770 96 752Z" fill="#E9E4DA"/><path d="M206 752 L276 752 Q284 770 274 782 L214 782 Q202 778 206 752Z" fill="#E9E4DA"/>
  <g transform="translate(192 612) scale(1 ${br}) translate(-192 -612)">
  <path d="M70 250 Q70 200 130 190 L250 190 Q310 200 312 250 L326 590 Q326 610 300 612 L84 612 Q58 610 58 590Z" fill="#B8642F"/>
  <path d="M64 320 H320 M62 400 H322 M60 480 H324 M60 555 H326" stroke="#8E4A20" stroke-width="5" opacity=".55"/>
  <rect x="186" y="200" width="10" height="410" fill="#8E4A20" opacity=".7"/>
  <path d="M70 250 Q70 200 130 190 L250 190 Q310 200 312 250 L326 590 Q326 610 300 612 L84 612 Q58 610 58 590Z" fill="url(#aDots)" opacity=".6"/>
  <path d="M74 270 Q30 360 52 460 L90 456 Q78 380 104 300Z" fill="#A6582A"/>
  ${armR}
  <path d="M120 180 Q190 220 262 180 L266 214 Q190 256 116 214Z" fill="${RED}"/><path d="M220 210 L232 330 L198 334 L196 220Z" fill="#A83820"/>
  <g transform="rotate(${1.5*sn(t,1.3)} 191 180)">
  <rect x="166" y="150" width="50" height="40" fill="#D9A27E"/><ellipse cx="191" cy="104" rx="66" ry="74" fill="#E7B48F"/>
  <path d="M122 92 Q124 22 191 20 Q258 22 260 92Z" fill="${GREEN}"/><rect x="118" y="80" width="146" height="26" rx="8" fill="#245533"/><circle cx="191" cy="18" r="16" fill="${MUST}"/>
  <path d="${brow}" stroke="#3a2a20" stroke-width="5" fill="none" stroke-linecap="round"/>
  <ellipse cx="163" cy="138" rx="6" ry="${6*blink}" fill="#2a1f18"/><ellipse cx="221" cy="138" rx="6" ry="${6*blink}" fill="#2a1f18"/>
  <path d="${mouth}" stroke="#7a3b2a" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M191 140 q-8 18 2 20" stroke="#c48a68" stroke-width="4" fill="none"/>
  </g></g></g>
  ${o.breath?breath(t):''}</g>`}
function breath(t){const p=(t%1.8)/1.8;const a=Math.sin(p*Math.PI)*.85;return `<g opacity="${a}" transform="translate(${270+p*60} ${160-p*30})"><circle r="${10+p*14}" fill="#fff"/><circle cx="${18+p*10}" cy="-8" r="${8+p*10}" fill="#fff"/></g>`}

function slip(t,cnt){return `<rect width="640" height="560" fill="${PAPER}" filter="url(#aPaper)"/><rect width="640" height="70" fill="${NAVY}"/>
 <text x="34" y="46" font-family="JetBrains Mono" font-size="22" fill="${CREAM}" letter-spacing="5">HESAP ÖZETİ · 12/2026</text>
 <g font-family="JetBrains Mono" font-size="21" fill="#4a4a4a"><text x="34" y="125">Vadesiz TL</text><text x="606" y="125" text-anchor="end">•••• 4127</text>
 <line x1="34" y1="148" x2="606" y2="148" stroke="${NAVY}" stroke-dasharray="4 6" opacity=".4"/><text x="34" y="196" font-size="19" letter-spacing="4">KULLANILABİLİR BAKİYE</text></g>
 <text x="30" y="318" font-family="Fraunces" font-weight="900" font-size="94" fill="${GREEN}" letter-spacing="-3">${TL(cnt)}</text>
 <g font-family="JetBrains Mono" font-size="20" fill="#4a4a4a"><line x1="34" y1="372" x2="606" y2="372" stroke="${NAVY}" stroke-dasharray="4 6" opacity=".4"/>
 <text x="34" y="414">Son 12 ay giden</text><text x="606" y="414" text-anchor="end" fill="${RED}">−₺38.400</text>
 <text x="34" y="452">Son 12 ay gelen</text><text x="606" y="452" text-anchor="end" fill="${GREEN}">+₺1.290.000</text>
 <text x="34" y="490">Tatil / eğlence</text><text x="606" y="490" text-anchor="end">₺0</text></g>`}
const stamp=`<circle r="74" fill="none" stroke="${RED}" stroke-width="6"/><circle r="62" fill="none" stroke="${RED}" stroke-width="2"/><text y="12" text-anchor="middle" font-family="Space Grotesk" font-weight="700" font-size="34" fill="${RED}" letter-spacing="3">ÖRNEK</text>`;
const polaroid=`<g filter="url(#aCut)"><rect width="300" height="330" fill="${PAPER}"/><rect x="18" y="18" width="264" height="230" fill="#D9C7A8"/><rect x="18" y="170" width="264" height="78" fill="#9A8D78"/>
 <g transform="translate(44 120)"><path d="M0 70 Q0 52 18 48 L58 42 L92 12 Q100 6 112 6 L158 6 Q170 6 178 14 L204 42 L212 46 Q220 50 220 62 L220 76 L0 76Z" fill="#7C3B2C"/><path d="M100 18 L152 18 L168 42 L84 42Z" fill="#cfe0e8"/><line x1="126" y1="18" x2="124" y2="42" stroke="#7C3B2C" stroke-width="5"/>
 <circle cx="50" cy="78" r="21" fill="#222"/><circle cx="50" cy="78" r="9" fill="#999"/><circle cx="176" cy="78" r="21" fill="#222"/><circle cx="176" cy="78" r="9" fill="#999"/><rect x="200" y="54" width="20" height="9" fill="${MUST}"/></g>
 <text x="150" y="298" text-anchor="middle" font-family="Caveat" font-weight="700" font-size="40" fill="${NAVY}">2011'den beri</text></g>`;
const sticky=(t,ts)=>`<g filter="url(#aCut)"><rect width="270" height="230" fill="#F6D86B"/><text x="24" y="58" font-family="JetBrains Mono" font-size="20" letter-spacing="3" fill="${NAVY}">SON TATİL</text>
 <text x="22" y="160" font-family="Fraunces" font-weight="900" font-size="104" fill="${NAVY}">2019</text><rect width="270" height="230" fill="url(#aDotsW)"/></g>${ts!=null?draw(t,ts,.45,'M20 178 L250 120',240,RED,7):''}`;
function thermo(v,big){const r=70;const frac=cl((v-10)/20);const ang=-225+270*frac;const a0=-225*Math.PI/180,a1=ang*Math.PI/180;
 const p=(a)=>[r*Math.cos(a),r*Math.sin(a)];const [x0,y0]=p(a0),[x1,y1]=p(a1);const large=(a1-a0)>Math.PI?1:0;
 return `<g filter="url(#aCut)"><circle r="88" fill="${PAPER}"/></g><circle r="${r}" fill="none" stroke="${BLUE}" stroke-width="10"/>
 <path d="M${x0} ${y0} A ${r} ${r} 0 ${large} 1 ${x1} ${y1}" stroke="${v>19?'#D9822B':'#4D7FA8'}" stroke-width="10" fill="none" stroke-linecap="round"/>
 <text y="18" text-anchor="middle" font-family="Fraunces" font-weight="900" font-size="56" fill="${NAVY}">${Math.round(v)}°</text>
 <text y="50" text-anchor="middle" font-family="JetBrains Mono" font-size="15" letter-spacing="3" fill="#4D7FA8">KOMBİ</text>`}
const crackedPhone=(t,t0)=>`<g filter="url(#aCut)"><rect width="190" height="360" rx="30" fill="#1b1b1f"/><rect x="14" y="18" width="162" height="324" rx="20" fill="#5d7a92"/></g>
 ${draw(t,t0+.25,.35,'M30 60 L92 150 L64 210 L140 330 M92 150 L160 126 M64 210 L28 240',420,CREAM,4)}`;

// SAHNELER
function s1(lt,t){let s=base(CREAM);
 s+=tornR(1030,BLUE,'aLines');
 s+=hand(t,.55,1.0,120,190,'Çevrende mutlaka vardır…',84,{w:900,r:-2});
 // gelir grafigi: defter kagidi
 s+=enter(t,K.s1_bar1-.3,150,330,-2,`<rect width="700" height="560" fill="${PAPER}" filter="url(#aPaper)"/>
   ${[...Array(10)].map((_,i)=>`<line x1="0" y1="${70+i*50}" x2="700" y2="${70+i*50}" stroke="#9fb6d1" stroke-width="2" opacity=".6"/>`).join('')}
   <line x1="60" y1="0" x2="60" y2="560" stroke="${RED}" stroke-width="2" opacity=".5"/>
   <text x="90" y="50" font-family="JetBrains Mono" font-size="20" letter-spacing="4" fill="${NAVY}">AYLIK GELİR</text>
   ${(()=>{const h1=200*eo(lin(t,K.s1_bar1,K.s1_bar1+.7)),h2=400*eo(lin(t,K.s1_bar2,K.s1_bar2+.9));
     return `<rect x="140" y="${490-h1}" width="170" height="${h1}" fill="${BLUE}" filter="url(#aCut)"/><rect x="140" y="${490-h1}" width="170" height="${h1}" fill="url(#aLines)"/>
      <rect x="400" y="${490-h2}" width="170" height="${h2}" fill="${SAGE}" filter="url(#aCut)"/><rect x="400" y="${490-h2}" width="170" height="${h2}" fill="url(#aDots)" opacity=".7"/>
      <text x="225" y="530" text-anchor="middle" font-family="Space Grotesk" font-weight="500" font-size="24" fill="${NAVY}">Ortalama</text>
      <text x="485" y="530" text-anchor="middle" font-family="Space Grotesk" font-weight="700" font-size="24" fill="${NAVY}">Onun geliri</text>`})()}`,{dy:200});
 s+=hand(t,K.s1_note,.7,600,330,'çok üstünde!',64,{w:400,r:-6,c:RED});
 s+=draw(t,K.s1_note+.4,.4,'M640 350 C 640 390, 660 410, 700 430',110,RED,5);
 s+=enter(t,K.s1_char,1220,170,0,man(t,{expr:t>K.s1_bar2?'smile':'calm',arm:'down'}),{dy:420,dr:0,d:.9});
 return sv(s)}
function s2(lt,t){let s=base(CREAM);s+=tornL(930,SAGE,'aDots');s+=tornR(1000,BLUE,'aLines');
 const cnt=4850000*eio(lin(t,K.s2_c0,K.s2_c1));
 s+=enter(t,K.s2_card,150,230,-3,slip(t,cnt),{dy:300,dr:-10});
 s+=tape(640,205,150,4);
 const sk=pop(t,K.s2_stamp,.35);if(sk>0)s+=`<g transform="translate(700 760) rotate(-14) scale(${2.2-1.2*sk})" opacity="${cl(sk*1.4)*.85}">${stamp}</g>`;
 s+=enter(t,K.s2_car,1110,170,-5,polaroid,{dy:-300,dr:12});
 s+=enter(t,K.s2_phone,1500,190,7,crackedPhone(t,K.s2_phone),{dy:350,dr:-10});
 s+=hand(t,K.s2_phone+.5,.5,1470,640,'çatlak ekran',54,{w:320,r:4});
 s+=enter(t,K.s2_trip,1200,640,-5,sticky(t,K.s2_strike),{dy:350,dr:10});
 return sv(s)}
function s3(lt,t){let s=base('#C9D6E2');
 // kar taneleri (kagit)
 for(let i=0;i<26;i++){const x=(i*173)%1920,sp=40+(i%5)*14,y=((t*sp+i*97)%1200)-60;s+=`<g transform="translate(${x+20*sn(t,.8,i)} ${y}) rotate(${t*30+i*20})" opacity=".85"><path d="M-14 0 H14 M0 -14 V14 M-10 -10 L10 10 M10 -10 L-10 10" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g>`}
 const v=mix(22,17,eio(lin(t,K.s3_c0,K.s3_c1)));
 const k=pop(t,K.s3_dial,.7);s+=`<g transform="translate(620 520) scale(${2.9*k}) rotate(${-6+3*(1-k)})">${thermo(v)}</g>`;
 s+=hand(t,K.s3_note,.9,200,190,'fatura az gelsin diye…',78,{w:900,r:-3});
 s+=enter(t,11.7,1180,180,0,man(t,{expr:'worry',arm:'down',shiver:1,breath:1}),{dy:400,dr:0});
 return sv(s)}
function s4(lt,t){let s=base(CREAM);
 s+=hand(t,K.s4_note,.8,120,180,'parası olduğu hâlde…',76,{w:800,r:-3});
 s+=`<g transform="translate(760 210)">${man(t,{expr:'think',arm:'chin'})}</g>`;
 const qk=pop(t,K.s4_q,.7);if(qk>0)s+=`<g transform="translate(1110 250) rotate(${8*sn(t,2)}) scale(${qk})"><text text-anchor="middle" y="60" font-family="Fraunces" font-weight="900" font-size="220" fill="${MUST}" stroke="${NAVY}" stroke-width="6" filter="url(#aCut)">?</text></g>`;
 s+=enter(t,K.s4_r,140,520,-6,`<rect width="460" height="200" fill="${SAGE}" filter="url(#aPaper)"/><rect width="460" height="200" fill="url(#aDots)"/><text x="230" y="130" text-anchor="middle" font-family="Fraunces" font-weight="900" font-size="88" fill="${GREEN}">ZENGİN</text>`,{dx:-500,dy:0,dr:-10});
 s+=enter(t,K.s4_f,1330,520,6,`<rect width="460" height="200" fill="#E9A592" filter="url(#aPaper)"/><rect width="460" height="200" fill="url(#aLines)"/><text x="230" y="130" text-anchor="middle" font-family="Fraunces" font-weight="900" font-size="88" fill="${RED}">FAKİR</text>`,{dx:500,dy:0,dr:10});
 s+=hand(t,K.s4_r+.4,.35,560,500,'mi?',70,{w:160,r:-8});s+=hand(t,K.s4_f+.4,.35,1240,500,'mi?',70,{w:160,r:8});
 return sv(s)}
function s5(lt,t){let s=base(CREAM);s+=tornL(930,SAGE,'aDots');s+=tornR(1000,BLUE,'aLines');
 s+=`<text x="110" y="150" font-family="Fraunces" font-style="italic" font-size="54" fill="${NAVY}" opacity="${fd(t,K.s5_l)}">Hesabına bakarsan…</text>`;
 s+=`<text x="1090" y="150" font-family="Fraunces" font-style="italic" font-size="54" fill="${NAVY}" opacity="${fd(t,K.s5_r)}">Hayatına bakarsan…</text>`;
 s+=enter(t,K.s5_l,150,230,-3,slip(t,4850000),{dy:260});
 s+=`<g transform="translate(700 760) rotate(-14)" opacity=".85">${stamp}</g>`.replace('opacity=".85"',`opacity="${.85*fd(t,K.s5_l+.3)}"`);
 s+=hand(t,K.s5_lw,.6,210,905,'zengin.',92,{w:330,r:-4});
 s+=draw(t,K.s5_lw+.5,.4,'M420 860 C 470 830, 520 820, 560 760',230,NAVY,5);
 s+=enter(t,K.s5_r,1520,210,6,polaroid,{dy:-300});
 s+=enter(t,K.s5_r+.25,1530,600,-5,sticky(t,null)+`<path d="M20 178 L250 120" stroke="${RED}" stroke-width="7" stroke-linecap="round"/>`,{dy:300});
 s+=enter(t,K.s5_r+.1,1125,205,0,`<g transform="scale(.9)">${man(t,{expr:'worry'})}</g>`,{dy:420,dr:0});
 s+=enter(t,K.s5_r+.4,1100,700,-6,thermo(17),{dy:300});
 s+=hand(t,K.s5_h,.6,1390,905,'hmm…?',78,{w:260,r:3});
 return sv(s)}
function s6(lt,t){let s=base(CREAM);
 const bk=eo(lin(t,K.s6_band,K.s6_band+.7));
 s+=`<g transform="translate(${(1-bk)*-2000} 0)"><g filter="url(#aPaper)"><path d="M-40 330 L1960 300 L1960 640 L-40 680Z" fill="${NAVY}"/></g><path d="M-40 330 L1960 300 L1960 640 L-40 680Z" fill="url(#aDotsW)" opacity=".25"/></g>`;
 const T="VARLIK İÇİNDE YOKLUK";let x=960-((T.length-1)*30);let o='';
 [...T].forEach((ch,i)=>{const k=pop(t,K.s6_title+i*.035,.55);o+=`<tspan dy="0" opacity="${cl(k*2)}">${ch}</tspan>`});
 // harf harf dusme
 let lets='';const fs=104;const cx0=document.createElement('canvas').getContext('2d');cx0.font='900 104px Fraunces';const cw=[...T].map(c=>cx0.measureText(c).width+4);const tw=cw.reduce((a,b)=>a+b,0);let cx=960-tw/2;
 [...T].forEach((ch,i)=>{const k=pop(t,K.s6_title+i*.035,.6);if(ch!=' '&&k>0)lets+=`<text x="${cx+cw[i]/2}" y="${535-(1-k)*120}" text-anchor="middle" font-family="Fraunces" font-weight="900" font-size="${fs}" fill="${CREAM}" opacity="${cl(k*2)}" transform="rotate(${(1-k)*(i%2?8:-8)} ${cx+cw[i]/2} 500)">${ch}</text>`;cx+=cw[i]});
 s+=`<g transform="rotate(-.8 960 490)">${lets}</g>`;
 s+=enter(t,K.s6_band+.3,160,250,-4,`<rect width="250" height="52" fill="${MUST}"/><text x="125" y="36" text-anchor="middle" font-family="JetBrains Mono" font-size="22" letter-spacing="4" fill="${NAVY}">BUGÜNÜN KONUSU</text>`,{dy:-200});
 s+=hand(t,K.s6_sub,1.6,330,800,'parası olduğu hâlde yokluk içindeymiş gibi yaşamak',66,{w:1300,r:-1.5});
 s+=enter(t,K.s6_psy,1440,150,8,`<rect width="330" height="250" fill="#F6D86B" filter="url(#aCut)"/><rect width="330" height="250" fill="url(#aDotsW)"/><text x="165" y="110" text-anchor="middle" font-family="Caveat" font-weight="700" font-size="58" fill="${NAVY}">Psikoloji</text><text x="165" y="180" text-anchor="middle" font-family="Caveat" font-weight="700" font-size="58" fill="${NAVY}">ne diyor?</text>`,{dy:-300,dr:-14});
 return sv(s)}
function cap(txt,a){return `<div class="capA" style="opacity:${a};transform:translate(-50%,${(1-a)*12}px) rotate(-.6deg)">${txt}</div>`}
const grain='<div class="grainA"></div>';
STYLES.A={scenes:[s1,s2,s3,s4,s5,s6],cap,overlay:()=>grain,drift:[0,-14,10,0,-12,8]};
window.A_PARTS={s1,s2,s3,s4,s5,s6,cap,man,hand,thermo,grain};
})();
