// TARZ H: canli, dolu, sicak gercek mekanlar + kamera gozu tek tek yonlendirir
(function(){const M=window.MASCOT,P=window.E_PARTS;
const NAVY='#22304F',PAPER='#FBF6EC',CREAM='#F6E9D2',TERRA='#D2603F',MUST='#E9A93A',TEAL='#2F8C88',CORAL='#F08A6C',PINK='#E98AA0',SAGE='#8DB27A',GREEN='#2F7A4A',RED='#C8452F',WOOD='#A8683F',PLUM='#8B5A86';
const sh=P.sh;
const sv=(inner)=>`<svg width="1920" height="1080" viewBox="0 0 1920 1080">${inner}</svg>`;
const ease3=(k)=>eio(k);
// kamera: anahtar kareler [t, cx, cy, zoom]
function cam(t,keys){let a=keys[0],b=keys[keys.length-1];for(let i=0;i<keys.length-1;i++){if(t>=keys[i][0]&&t<=keys[i+1][0]){a=keys[i];b=keys[i+1];break}}if(t<keys[0][0])b=a=keys[0];if(t>keys[keys.length-1][0])a=b=keys[keys.length-1];
 const k=a===b?0:ease3((t-a[0])/(b[0]-a[0]));const z=Math.max(1,mix(a[3],b[3],k));const cx=Math.min(1920-960/z,Math.max(960/z,mix(a[1],b[1],k))),cy=Math.min(1080-540/z,Math.max(540/z,mix(a[2],b[2],k)));return `translate(960 540) scale(${z}) translate(${-cx} ${-cy})`}
const tex=(x,y,w,h,op=.6)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#ePap)" opacity="${op}"/>`;
const cut='filter="url(#aCut)"';
// vurgu halkasi + etiket (tek tek)
function focus(t,t0,t1,x,y,r,label,lx,ly,col){const k=pop(t,t0,.6),o=1-eio(lin(t,t1,t1+.35));if(k<=0||o<=0)return'';
 const w=label.length*21+60;return `<g opacity="${cl(k*2)*o}"><circle cx="${x}" cy="${y}" r="${r*(1.25-.25*k)+4*sn(t,4)}" fill="none" stroke="${col||'#FFF3C4'}" stroke-width="7" stroke-dasharray="14 10" transform="rotate(${t*20} ${x} ${y})"/>
 <g transform="translate(${lx} ${ly-(1-k)*20}) rotate(-3)"><g ${cut}><rect x="${-w/2}" y="-34" width="${w}" height="64" rx="8" fill="${PAPER}"/></g><rect x="-34" y="-46" width="68" height="22" fill="${MUST}" opacity=".8" transform="rotate(-4)"/><text y="12" text-anchor="middle" font-family="Caveat" font-weight="700" font-size="42" fill="${NAVY}">${label}</text></g></g>`}

// ================= SOKAK =================
function street(t,o={}){let s='';const dusk=o.dusk;
 s+=`<defs><linearGradient id="hSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${dusk?'#3C3F78':'#7EC3E6'}"/><stop offset=".6" stop-color="${dusk?'#C9627A':'#FBD9A8'}"/><stop offset="1" stop-color="${dusk?'#F2A066':'#FCE7C2'}"/></linearGradient></defs><rect width="1920" height="1080" fill="url(#hSky)"/>`;
 if(!dusk)s+=`<circle cx="1650" cy="170" r="70" fill="#FFE29A" opacity=".9"/><circle cx="1650" cy="170" r="120" fill="#FFE29A" opacity=".25"/>`;
 for(let i=0;i<4;i++){const x=((t*12+i*520)%2400)-240;s+=`<g transform="translate(${x} ${110+i*28})" opacity=".85"><ellipse cx="0" cy="0" rx="70" ry="24" fill="#fff"/><ellipse cx="40" cy="-14" rx="50" ry="26" fill="#fff"/><ellipse cx="-40" cy="-8" rx="40" ry="20" fill="#fff"/></g>`}
 // arka siluet binalar
 s+=`<path d="M0 560 V380 h120 v-60 h90 v80 h140 v-120 h110 v90 h160 v-70 h120 v110 h150 v-90 h140 v60 h170 v-130 h120 v100 h150 v-50 h150 v80 h100 V560Z" fill="${dusk?'#5C4E7E':'#E7B9A0'}" opacity=".7"/>`;
 // on binalar
 const B=[[0,330,'#D9714E','#F7D3A2'],[330,300,'#E9B14E','#FFF0C8'],[630,360,'#3F9590','#CFEDE6'],[990,320,'#E98A7C','#FFE2D6'],[1310,300,'#8FAF6E','#F2F4D8'],[1610,320,'#C9634A','#FAD8B6']];
 B.forEach(([x,w,c,win],i)=>{const top=i%2?150:200;s+=`<g ${cut}><rect x="${x}" y="${top}" width="${w}" height="${790-top}" fill="${c}"/></g>${tex(x,top,w,790-top,.5)}<rect x="${x-6}" y="${top-18}" width="${w+12}" height="22" fill="${sh(c,-.25)}"/>`;
  for(let r=0;r<3;r++)for(let k=0;k<2;k++){const wx=x+40+k*(w/2),wy=top+50+r*150,ww=w/2-80,wh=90;const lit=dusk?((i+r+k)%3!=0):((i+r+k)%4==0);
   s+=`<rect x="${wx}" y="${wy}" width="${ww}" height="${wh}" rx="6" fill="${lit?'#FFD978':sh(win,-.05)}"/><rect x="${wx}" y="${wy}" width="${ww}" height="${wh}" rx="6" fill="none" stroke="${PAPER}" stroke-width="5"/><line x1="${wx+ww/2}" y1="${wy}" x2="${wx+ww/2}" y2="${wy+wh}" stroke="${PAPER}" stroke-width="4"/>`;
   if((i*7+r*3+k)%3==0)s+=`<path d="M${wx} ${wy} h${ww*.35} q-10 ${wh*.6} -${ww*.35} ${wh*.9}Z" fill="${['#E35D5D','#F2C14E','#6FB3A8'][(i+r)%3]}" opacity=".9"/>`;
   if(r<2&&(i+k)%2==0){s+=`<rect x="${wx-8}" y="${wy+wh}" width="${ww+16}" height="14" fill="${sh(c,-.3)}"/>`;for(let p=0;p<3;p++)s+=`<g transform="translate(${wx+12+p*(ww/3)} ${wy+wh}) rotate(${4*sn(t,1.2,p+i)})"><circle cx="0" cy="-10" r="12" fill="${['#5FA65A','#E26D8A','#F2B33D'][p]}"/></g>`}}});
 // balkonda camasir ipi
 s+=`<path d="M650 330 Q800 360 950 330" stroke="#555" stroke-width="2" fill="none"/>`;[[690,'#E35D5D'],[760,'#F2C14E'],[840,'#6FB3A8'],[900,'#fff']].forEach(([x,c],i)=>{s+=`<g transform="translate(${x} ${340+6*Math.sin((x-650)/300*Math.PI)}) rotate(${5*sn(t,2,i)})"><rect x="-18" y="0" width="36" height="${40+i%2*16}" fill="${c}"/></g>`});
 // bakkal (zemin kati)
 s+=`<g transform="translate(990 600)"><rect width="320" height="190" fill="#F3E3C4"/>${[...Array(8)].map((_,i)=>`<rect x="${i*40}" y="-30" width="40" height="44" fill="${i%2?'#E35D5D':'#FFF6E6'}"/>`).join('')}<path d="M0 14 ${[...Array(8)].map((_,i)=>`q20 18 40 0`).join(' ')}" fill="#E35D5D"/>
  <text x="160" y="-42" text-anchor="middle" font-family="Fraunces" font-weight="900" font-size="34" fill="${NAVY}">BAKKAL</text>
  <rect x="20" y="120" width="120" height="60" fill="${WOOD}"/>${[...Array(6)].map((_,i)=>`<circle cx="${36+i*18}" cy="116" r="10" fill="${['#F28C28','#E35D5D','#F2C14E'][i%3]}"/>`).join('')}
  <rect x="180" y="60" width="120" height="130" fill="#6E4B3A"/><rect x="190" y="70" width="100" height="70" fill="#FFE7A8" opacity=".8"/></g>`;
 // kaldirim, yol
 s+=`<rect y="790" width="1920" height="60" fill="#D9C2A2"/>${[...Array(24)].map((_,i)=>`<line x1="${i*80}" y1="790" x2="${i*80}" y2="850" stroke="#C4AA86" stroke-width="3"/>`).join('')}<rect y="850" width="1920" height="230" fill="#6F6A73"/>${[...Array(10)].map((_,i)=>`<rect x="${i*200+40}" y="950" width="110" height="12" rx="6" fill="#EEE7D6"/>`).join('')}`;
 // agac + fener
 s+=`<g transform="translate(560 790)"><rect x="-14" y="-260" width="28" height="260" fill="#7A4E35"/><g transform="rotate(${2*sn(t,1)} 0 -260)"><circle cx="0" cy="-320" r="110" fill="#E9963A" ${cut}/><circle cx="-70" cy="-280" r="70" fill="#D9714E"/><circle cx="70" cy="-290" r="76" fill="#F2B33D"/></g></g>`;
 s+=`<g transform="translate(1560 790)"><rect x="-8" y="-330" width="16" height="330" fill="#2F3A4A"/><path d="M-36 -330 h72 l-14 -44 h-44Z" fill="#2F3A4A"/><circle cx="0" cy="-310" r="${dusk?60:0}" fill="#FFD978" opacity=".45"/></g>`;
 // kedi duvarda, guvercinler, cocuk
 s+=`<g transform="translate(400 790) scale(.7)">${P.cat(t,{})}</g>`;
 for(let i=0;i<3;i++){const px=1340+i*50,hop=Math.abs(sn(t,5,i))*6;s+=`<g transform="translate(${px} ${845-hop})"><ellipse rx="16" ry="11" fill="#8E95A8"/><circle cx="12" cy="-10" r="8" fill="#8E95A8"/><path d="M19 -10 l7 2 l-7 2" fill="${MUST}"/></g>`}
 s+=`<g transform="translate(1760 800) scale(.9)"><circle cx="${-40}" cy="${-30-40*Math.abs(sn(t,3.2))}" r="16" fill="${CORAL}"/><g transform="translate(0 0)">${tinyH(TEAL,t,3)}</g></g>`;
 // balkonda cicek sulayan teyze
 s+=`<g transform="translate(450 470) scale(1.1)">${tinyH(PLUM,t,1,`<path d="M16 -36 l30 10 l-4 8 l-30 -8Z" fill="${TEAL}"/>`)}</g><path d="M502 476 q6 10 2 22" stroke="#7FC2FF" stroke-width="3" fill="none" opacity="${.6+.4*sn(t,6)}"/>`;
 // bakkal amca
 s+=`<g transform="translate(1250 780) scale(1.2)">${tinyH(GREEN,t,2,`<rect x="-16" y="-10" width="32" height="22" fill="#fff"/>`)}</g>`;
 // eski araba park
 s+=`<g transform="translate(220 905)" ${cut}><path d="M-160 20 q0 -40 30 -46 l60 -10 l56 -50 h120 l46 50 l36 8 q26 6 26 48Z" fill="#B03A2E"/><circle cx="-90" cy="24" r="30" fill="#222"/><circle cx="-90" cy="24" r="12" fill="#999"/><circle cx="130" cy="24" r="30" fill="#222"/><circle cx="130" cy="24" r="12" fill="#999"/><path d="M-60 -76 h70 v46 h-98Z M24 -76 h78 l38 46 h-116Z" fill="#CFE3F2"/><rect x="170" y="-8" width="24" height="12" fill="${MUST}"/></g>`;
 return s}
function tinyH(c,t,ph,act=''){const b=2*sn(t,3,ph);return `<g transform="translate(0 ${b})" ${cut}><rect x="-18" y="-50" width="36" height="52" rx="14" fill="${c}"/><circle cx="0" cy="-70" r="19" fill="#EDB993"/><path d="M-19 -74 q19 -22 38 0 q-6 -14 -19 -14 q-13 0 -19 14Z" fill="#3B2A22"/><circle cx="-6" cy="-70" r="2.4" fill="#2a1d16"/><circle cx="6" cy="-70" r="2.4" fill="#2a1d16"/><path d="M-5 -62 q5 4 10 0" stroke="#8A3B2E" stroke-width="2" fill="none"/>${act}</g>`}

// ================= OTURMA ODASI =================
function living(t,o={}){let s='';const cold=o.cold||0;const v=o.temp==null?22:o.temp;
 // duvar
 s+=`<rect width="1920" height="800" fill="${'#E9A866'}"/>`;
 for(let i=0;i<26;i++)s+=`<rect x="${i*76}" y="0" width="38" height="800" fill="#F1B877" opacity=".55"/>`;
 for(let j=0;j<8;j++)for(let i=0;i<26;i++)s+=`<circle cx="${i*76+57}" cy="${50+j*100+(i%2)*50}" r="4" fill="#fff" opacity=".35"/>`;
 s+=tex(0,0,1920,800,.6)+`<rect y="760" width="1920" height="40" fill="#8A5234"/>`;
 // zemin (parke)
 s+=`<rect y="800" width="1920" height="280" fill="#B8774A"/>`;for(let i=0;i<14;i++)s+=`<line x1="${i*150-200}" y1="800" x2="${i*170-420}" y2="1080" stroke="#9C5F38" stroke-width="3"/>`;for(let j=0;j<4;j++)s+=`<line x1="0" y1="${840+j*70}" x2="1920" y2="${840+j*70}" stroke="#A9693F" stroke-width="2"/>`;
 // hali
 s+=`<ellipse cx="820" cy="930" rx="620" ry="110" fill="${TERRA}" ${cut}/><ellipse cx="820" cy="930" rx="560" ry="90" fill="none" stroke="${MUST}" stroke-width="8" stroke-dasharray="20 14"/><ellipse cx="820" cy="930" rx="460" ry="64" fill="none" stroke="${CREAM}" stroke-width="5"/>`;
 // pencere
 s+=`<g><rect x="1090" y="150" width="440" height="430" fill="${cold?'#3E4F82':'#8EC6E8'}"/>`;
 // pencere disi: karsi bina, agac, eski araba
 s+=`<rect x="1090" y="420" width="440" height="160" fill="${cold?'#4F5E8A':'#BFD9E9'}"/><rect x="1120" y="250" width="150" height="250" fill="${cold?'#5A4F7A':'#E7A27E'}"/>${[0,1,2].map(r=>`<rect x="1140" y="${280+r*60}" width="40" height="34" fill="#FFD978" opacity="${cold?1:.6}"/><rect x="1210" y="${280+r*60}" width="40" height="34" fill="#FFD978" opacity="${cold?.9:.4}"/>`).join('')}`;
 s+=`<circle cx="1440" cy="380" r="70" fill="${cold?'#3E6B5E':'#7DB36A'}"/><rect x="1432" y="400" width="16" height="120" fill="#6B4A33"/>`;
 s+=`<g transform="translate(1340 555) scale(.62)"><path d="M-160 20 q0 -40 30 -46 l60 -10 l56 -50 h120 l46 50 l36 8 q26 6 26 48Z" fill="#B03A2E"/><circle cx="-90" cy="24" r="30" fill="#222"/><circle cx="130" cy="24" r="30" fill="#222"/><path d="M-60 -76 h70 v46 h-98Z M24 -76 h78 l38 46 h-116Z" fill="#CFE3F2"/></g>`;
 if(cold){for(let i=0;i<26;i++){const x=1095+((i*67)%430),y=155+((t*40+i*53)%420);s+=`<circle cx="${x}" cy="${y}" r="${2+(i%3)}" fill="#fff" opacity=".9"/>`}
  s+=`<g opacity="${cold}"><circle cx="1095" cy="155" r="70" fill="#fff" opacity=".6" filter="url(#soft)"/><circle cx="1525" cy="155" r="70" fill="#fff" opacity=".6" filter="url(#soft)"/><circle cx="1095" cy="575" r="70" fill="#fff" opacity=".6" filter="url(#soft)"/><circle cx="1525" cy="575" r="70" fill="#fff" opacity=".6" filter="url(#soft)"/></g>`}
 s+=`<rect x="1090" y="150" width="440" height="430" fill="none" stroke="${PAPER}" stroke-width="16"/><line x1="1310" y1="150" x2="1310" y2="580" stroke="${PAPER}" stroke-width="12"/><line x1="1090" y1="360" x2="1530" y2="360" stroke="${PAPER}" stroke-width="12"/><rect x="1070" y="576" width="480" height="20" fill="${PAPER}"/></g>`;
 // perdeler
 s+=`<rect x="1040" y="120" width="540" height="20" rx="10" fill="#6B4A33"/>`;
 s+=`<g ${cut}><path d="M1040 136 h90 q-20 230 10 470 h-100Z" fill="${TEAL}"/><path d="M1580 136 h-90 q20 230 -10 470 h100Z" fill="${TEAL}"/></g><path d="M1060 140 v460 M1090 140 v460 M1560 140 v460 M1530 140 v460" stroke="${sh(TEAL,-.2)}" stroke-width="5"/>`;
 // radyator
 s+=`<rect x="1150" y="640" width="320" height="110" rx="10" fill="#EDE6DA" ${cut}/>${[...Array(9)].map((_,i)=>`<rect x="${1166+i*34}" y="650" width="22" height="90" rx="8" fill="#F8F4EC"/>`).join('')}`;
 // kitaplik (sol)
 s+=`<g ${cut}><rect x="60" y="160" width="330" height="620" fill="#7A4B2E"/></g><rect x="78" y="176" width="294" height="588" fill="#5C3620"/>`;
 for(let r=0;r<4;r++){s+=`<rect x="78" y="${306+r*150}" width="294" height="14" fill="#8C5A38"/>`;let bx=90;let i=0;while(bx<350){const w=18+((r*7+i*5)%16),h=90+((r*3+i*11)%34);const c=['#D2603F','#E9A93A','#2F8C88','#F08A6C','#8B5A86','#8DB27A','#3F6FA8','#F2E0C0'][(r+i)%8];
   if(!(r==1&&i==3))s+=`<rect x="${bx}" y="${306+r*150-h}" width="${w}" height="${h}" fill="${c}"/><rect x="${bx+3}" y="${306+r*150-h+12}" width="${w-6}" height="5" fill="#fff" opacity=".4"/>`;else s+=`<g transform="translate(${bx+30} ${306+r*150})">${'<rect x="-30" y="-60" width="60" height="60" rx="6" fill="#B5886A"/><circle cx="0" cy="-30" r="16" fill="#3B2A22"/>'}</g>`,bx+=40;bx+=w+3;i++}}
 s+=`<g transform="translate(225 160)"><rect x="-26" y="-50" width="52" height="50" fill="${TERRA}"/><g transform="rotate(${3*sn(t,1.2)})"><ellipse cx="-22" cy="-80" rx="16" ry="38" fill="${SAGE}" transform="rotate(-24)"/><ellipse cx="22" cy="-84" rx="16" ry="40" fill="${sh(SAGE,-.2)}" transform="rotate(20)"/><ellipse cx="0" cy="-96" rx="14" ry="44" fill="${sh(SAGE,.12)}"/></g></g>`;
 // takvim 2019 (plaj fotografli)
 s+=`<g transform="translate(470 200) rotate(-2)"><g ${cut}><rect width="170" height="220" fill="${PAPER}"/></g><rect x="10" y="10" width="150" height="100" fill="#7EC3E6"/><rect x="10" y="80" width="150" height="30" fill="#F2D19A"/><circle cx="130" cy="34" r="14" fill="#FFE29A"/><path d="M40 80 q6 -40 0 -50 M40 32 q-16 -6 -26 4 M40 32 q16 -8 26 2" stroke="#3F8C5A" stroke-width="5" fill="none"/>
  <text x="85" y="165" text-anchor="middle" font-family="Fraunces" font-weight="900" font-size="46" fill="${NAVY}">2019</text><text x="85" y="200" text-anchor="middle" font-family="JetBrains Mono" font-size="14" fill="#777">TEMMUZ</text><circle cx="85" cy="-4" r="7" fill="${RED}"/>${o.strike!=null?(()=>{const k=eio(lin(t,o.strike,o.strike+.4));return k>0?`<path d="M20 180 L150 130" stroke="${RED}" stroke-width="8" stroke-linecap="round" stroke-dasharray="150" stroke-dashoffset="${150*(1-k)}"/>`:''})():''}</g>`;
 // duvar saati
 s+=`<g transform="translate(900 170)"><circle r="56" fill="${PAPER}" ${cut}/><circle r="56" fill="none" stroke="#6B4A33" stroke-width="8"/><line x1="0" y1="0" x2="${30*Math.cos(t*.4-1.6)}" y2="${30*Math.sin(t*.4-1.6)}" stroke="${NAVY}" stroke-width="5" stroke-linecap="round"/><line x1="0" y1="0" x2="${42*Math.cos(t*6-1.6)}" y2="${42*Math.sin(t*6-1.6)}" stroke="${RED}" stroke-width="2"/><circle r="5" fill="${NAVY}"/></g>`;
 // cerceveler (kanepe ustu)
 s+=`<g transform="translate(620 290) rotate(1.5)"><g ${cut}><rect width="170" height="130" fill="#6B4A33"/></g><rect x="12" y="12" width="146" height="106" fill="#F7D9A8"/><path d="M12 118 L60 60 L90 90 L120 50 L158 118Z" fill="${TEAL}"/><circle cx="130" cy="36" r="12" fill="${CORAL}"/></g>`;
 s+=`<g transform="translate(820 300) rotate(-2)"><g ${cut}><rect width="120" height="150" fill="${MUST}"/></g><rect x="10" y="10" width="100" height="130" fill="#FFF2DA"/><circle cx="45" cy="70" r="18" fill="#E9B48E"/><circle cx="75" cy="66" r="16" fill="#E9B48E"/><rect x="28" y="88" width="34" height="40" rx="10" fill="${TEAL}"/><rect x="60" y="84" width="30" height="44" rx="10" fill="${CORAL}"/></g>`;
 // kombi (sag duvar)
 s+=`<g transform="translate(1640 230)"><g ${cut}><rect width="190" height="250" rx="16" fill="#FBF8F2"/></g>${tex(0,0,190,250,.6)}<rect x="30" y="40" width="130" height="80" rx="10" fill="#26244a"/>
  <text x="95" y="100" text-anchor="middle" font-family="JetBrains Mono" font-weight="500" font-size="52" fill="${v>19.5?'#FFB27A':'#7FD4FF'}">${Math.round(v)}°</text>
  <g transform="translate(95 180) rotate(${mix(40,-60,lin(v,22,17))})"><circle r="30" fill="#EDE6DA"/><rect x="-4" y="-26" width="8" height="18" rx="4" fill="${RED}"/></g>
  <rect x="40" y="250" width="14" height="300" fill="#B9B0A6"/><rect x="88" y="250" width="14" height="300" fill="#B9B0A6"/><rect x="136" y="250" width="14" height="300" fill="#B9B0A6"/></g>`;
 // buyuk bitki (sag kose)
 s+=`<g transform="translate(1800 800)"><path d="M-60 0 l12 -110 h96 l12 110Z" fill="${TERRA}" ${cut}/><g transform="rotate(${2*sn(t,1)} 0 -110)">${[[-60,-230,-30],[40,-260,25],[-10,-300,0],[70,-190,45],[-80,-170,-50]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="44" ry="80" fill="${[SAGE,sh(SAGE,-.2),sh(SAGE,.1)][Math.abs(r)%3]}" transform="rotate(${r} ${x} ${y})"/>`).join('')}</g></g>`;
 // ayakli lamba
 s+=`<g transform="translate(1070 790)"><ellipse cx="0" cy="4" rx="50" ry="10" fill="#3b2418" opacity=".25"/><rect x="-6" y="-420" width="12" height="420" fill="#3B3858"/><path d="M-70 -420 h140 l-34 -100 h-72Z" fill="${MUST}" ${cut}/>${o.lamp!==false?`<circle cx="0" cy="-380" r="${cold?60:160}" fill="#FFD98A" opacity="${cold?.2:.35}" filter="url(#soft)"/>`:''}</g>`;
 // kanepe
 s+=`<g ${cut}><rect x="440" y="560" width="620" height="200" rx="40" fill="${TEAL}"/><rect x="400" y="620" width="110" height="200" rx="40" fill="${sh(TEAL,-.12)}"/><rect x="990" y="620" width="110" height="200" rx="40" fill="${sh(TEAL,-.12)}"/><rect x="470" y="700" width="560" height="110" rx="26" fill="${sh(TEAL,.08)}"/></g>`;
 s+=`<rect x="500" y="770" width="20" height="40" fill="#5C3620"/><rect x="980" y="770" width="20" height="40" fill="#5C3620"/>`;
 s+=`<g transform="rotate(-8 560 640)"><rect x="500" y="590" width="120" height="100" rx="24" fill="${MUST}" ${cut}/><rect x="540" y="620" width="40" height="30" fill="${CORAL}"/><path d="M540 620 l40 30 M580 620 l-40 30" stroke="#fff" stroke-width="3"/></g>`;
 s+=`<g transform="rotate(6 950 640)"><rect x="890" y="590" width="120" height="100" rx="24" fill="${PINK}" ${cut}/></g>`;
 s+=`<path d="M880 700 q60 -20 120 0 l-10 110 h-110Z" fill="${PLUM}" opacity=".9"/><path d="M880 700 q60 -20 120 0 l-10 110 h-110Z" fill="url(#eKnit)"/>`;
 // kedi kanepe kolunda
 s+=`<g transform="translate(1040 640) scale(.62)">${P.cat(t,{curl:1,shiver:cold>0.5})}</g>`;
 // Kemal
 if(o.kemal!==false)s+=`<g transform="translate(740 715) scale(1.05)">${P.kemal(t,{sit:1,expr:o.expr||'calm',arm:o.arm||'down',hat:cold>.5,shiver:cold>.5,breath:cold>.5})}</g>`;
 if(cold>.5)s+=`<g transform="translate(740 700)"><g ${cut}><path d="M-150 20 Q-170 -60 -80 -70 Q0 -50 80 -70 Q170 -60 150 20 L170 110 L-170 110Z" fill="#7A9CC6"/></g><path d="M-150 20 Q-170 -60 -80 -70 Q0 -50 80 -70 Q170 -60 150 20 L170 110 L-170 110Z" fill="url(#eKnit)"/><circle cx="-34" cy="-50" r="14" fill="#E9B48E"/><circle cx="34" cy="-50" r="14" fill="#E9B48E"/></g>`;
 // sehpa: cay, catlak telefon, kumanda, dergiler
 s+=`<g ${cut}><rect x="600" y="850" width="420" height="26" rx="8" fill="${WOOD}"/></g><rect x="630" y="876" width="16" height="80" fill="#7A4B2E"/><rect x="974" y="876" width="16" height="80" fill="#7A4B2E"/>`;
 s+=`<rect x="640" y="836" width="110" height="16" fill="${CORAL}" transform="rotate(-3 690 844)"/><rect x="646" y="824" width="100" height="14" fill="${TEAL}" transform="rotate(2 690 830)"/>`;
 s+=`<g transform="translate(830 846) rotate(-10)"><rect x="-38" y="-14" width="76" height="22" rx="6" fill="#1e1c30"/><path d="M-30 -10 l20 8 l-8 6 l22 6 M-10 -2 l14 -8" stroke="#E6ECFF" stroke-width="1.6" fill="none"/></g>`;
 s+=`<g transform="translate(960 830)"><path d="M-14 -30 h28 l-4 40 h-20Z" fill="#fff" opacity=".85"/><path d="M-12 -20 h24 l-3 28 h-18Z" fill="#B5462A"/><ellipse cx="0" cy="14" rx="20" ry="5" fill="#E7DCC9"/>${(()=>{let g='';for(let i=0;i<2;i++){const p=((t*.7+i*.5)%1);g+=`<path d="M${i*8-4} -34 q-8 -12 0 -24 q8 -12 0 -24" transform="translate(0 ${-p*20})" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity="${Math.sin(p*Math.PI)*.7}"/>`}return g})()}</g>`;
 s+=`<rect x="900" y="840" width="50" height="12" rx="5" fill="#333" transform="rotate(8 925 846)"/>`;
 // terlikler
 s+=`<ellipse cx="560" cy="1000" rx="40" ry="14" fill="${RED}"/><ellipse cx="620" cy="1010" rx="40" ry="14" fill="${RED}" transform="rotate(10 620 1010)"/>`;
 // soguk ton
 if(cold)s+=`<rect width="1920" height="1080" fill="#5E7FC0" opacity="${.22*cold}" style="mix-blend-mode:multiply"/>`;
 else s+=`<rect width="1920" height="1080" fill="#FFB36B" opacity=".08"/>`;
 return s}

// ================= PARK =================
function park(t){let s='';
 s+=`<defs><linearGradient id="hSky2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8CC9E8"/><stop offset="1" stop-color="#FDE3B8"/></linearGradient></defs><rect width="1920" height="1080" fill="url(#hSky2)"/>`;
 s+=`<path d="M0 520 Q300 440 640 500 T1280 480 T1920 500 V1080 H0Z" fill="#9CC46E"/><path d="M0 640 Q480 560 960 620 T1920 600 V1080 H0Z" fill="#7FB35A"/>`;
 // agaclar (sonbahar)
 [[160,600,1.1,'#E9963A'],[420,560,.8,'#D9714E'],[1500,570,1,'#F2B33D'],[1780,610,1.2,'#D9714E'],[1180,540,.7,'#E9963A']].forEach(([x,y,sc,c],i)=>{s+=`<g transform="translate(${x} ${y}) scale(${sc})"><rect x="-14" y="-10" width="28" height="200" fill="#7A4E35"/><g transform="rotate(${2*sn(t,1,i)} 0 -10)"><circle cx="0" cy="-90" r="120" fill="${c}" ${cut}/><circle cx="-80" cy="-40" r="70" fill="${sh(c,-.1)}"/><circle cx="80" cy="-50" r="76" fill="${sh(c,.1)}"/></g></g>`});
 // patika
 s+=`<path d="M760 1080 Q860 820 960 700 Q1060 820 1160 1080Z" fill="#E8CFA2"/>`;
 // bank + simitci arabasi
 s+=`<g transform="translate(330 820)" ${cut}><rect x="-130" y="-70" width="260" height="22" rx="6" fill="${WOOD}"/><rect x="-130" y="-30" width="260" height="22" rx="6" fill="${WOOD}"/><rect x="-110" y="-8" width="14" height="70" fill="#3B3858"/><rect x="96" y="-8" width="14" height="70" fill="#3B3858"/></g>`;
 s+=`<g transform="translate(1560 860)" ${cut}><rect x="-110" y="-120" width="220" height="120" rx="10" fill="#E35D5D"/><rect x="-100" y="-200" width="200" height="80" fill="#FFF3D6" opacity=".9"/>${[0,1,2,3].map(i=>`<circle cx="${-60+i*40}" cy="-160" r="18" fill="none" stroke="#C9822E" stroke-width="10"/>`).join('')}<path d="M-120 -200 h240 l-20 -40 h-200Z" fill="${MUST}"/><circle cx="-70" cy="10" r="22" fill="#333"/><circle cx="70" cy="10" r="22" fill="#333"/></g>`;
 s+=`<g transform="translate(1700 900) scale(1.2)">${tinyH(GREEN,t,4)}</g>`;
 // cocuk balon, guvercinler, dusen yapraklar
 s+=`<g transform="translate(560 880) scale(.9)">${tinyH(CORAL,t,5)}<path d="M18 -60 Q30 -150 ${40+8*sn(t,1.5)} -200" stroke="#555" stroke-width="2" fill="none"/><ellipse cx="${40+8*sn(t,1.5)}" cy="-226" rx="30" ry="36" fill="${RED}"/></g>`;
 for(let i=0;i<4;i++){const px=1160+i*60,hop=Math.abs(sn(t,5,i))*6;s+=`<g transform="translate(${px} ${960-hop}) scale(${i%2?-1:1} 1)"><ellipse rx="18" ry="12" fill="#8E95A8"/><circle cx="14" cy="-12" r="9" fill="#8E95A8"/><path d="M22 -12 l8 2 l-8 2" fill="${MUST}"/></g>`}
 for(let i=0;i<14;i++){const x=(i*163+t*40)%1920,y=((t*60+i*90)%1100)-20;s+=`<ellipse cx="${x+30*sn(t,1,i)}" cy="${y}" rx="10" ry="6" fill="${['#E9963A','#D9714E','#F2B33D'][i%3]}" transform="rotate(${t*80+i*30} ${x} ${y})"/>`}
 return s}
// tabela
function sign(t){let s=`<g transform="translate(960 900)"><rect x="-12" y="-420" width="24" height="420" fill="#6B4A33" ${cut}/>`;
 const a=pop(t,K.s4_r,.7),b=pop(t,K.s4_f,.7);
 if(a>0)s+=`<g transform="translate(0 -360) rotate(${-4+(1-a)*-20}) scale(${a})"><g ${cut}><path d="M-20 -50 h-280 l-50 50 l50 50 h280Z" fill="${GREEN}"/></g><text x="-180" y="16" text-anchor="middle" font-family="Fraunces" font-weight="900" font-size="48" fill="#fff">ZENGİN</text></g>`;
 if(b>0)s+=`<g transform="translate(0 -240) rotate(${4+(1-b)*20}) scale(${b})"><g ${cut}><path d="M20 -50 h280 l50 50 l-50 50 h-280Z" fill="${RED}"/></g><text x="180" y="16" text-anchor="middle" font-family="Fraunces" font-weight="900" font-size="48" fill="#fff">FAKİR</text></g>`;
 return s+'</g>'}
// kasa ici
function vault(t){let s=`<defs><radialGradient id="hGold" cx="50%" cy="45%" r="70%"><stop offset="0" stop-color="#FFE8A8"/><stop offset="1" stop-color="#E5A43A"/></radialGradient></defs><rect width="1920" height="1080" fill="url(#hGold)"/>`;
 s+=`<rect y="780" width="1920" height="300" fill="#B9822E"/>`;for(let i=0;i<8;i++)s+=`<rect x="${i*250+20}" y="140" width="40" height="640" fill="#D99A3A" opacity=".5"/>`;
 s+=`<g transform="translate(520 470)"><circle r="230" fill="#8A97A8" ${cut}/><circle r="190" fill="#A9B4C2"/><g transform="rotate(${t*15})">${[...Array(6)].map((_,i)=>`<rect x="-10" y="-170" width="20" height="60" rx="8" fill="#6E7C8C" transform="rotate(${i*60})"/>`).join('')}<circle r="50" fill="#6E7C8C"/></g></g>`;
 for(let i=0;i<5;i++)for(let j=0;j<4-i%2;j++)s+=`<ellipse cx="${300+i*70}" cy="${800-j*16}" rx="34" ry="13" fill="#F2C14E" stroke="#B9822E" stroke-width="3"/>`;
 for(let i=0;i<3;i++)for(let j=0;j<3-i;j++)s+=`<path d="M${620+j*90+i*45} ${810-i*40} l20 -36 h60 l20 36Z" fill="#F7D26A" stroke="#B9822E" stroke-width="3"/>`;
 for(let i=0;i<7;i++){const p=((t*.5+i/7)%1);s+=`<path d="M0 -10L3 -3L10 0L3 3L0 10L-3 3L-10 0L-3 -3Z" transform="translate(${260+i*90} ${700-p*300}) scale(${1.6*Math.sin(p*Math.PI)})" fill="#fff"/>`}
 return s}

// ================= SAHNELER =================
const L=(inner,tr)=>`<g transform="${tr}">${inner}</g>`;
function h1(lt,t){let s='';
 const tr=cam(t,[[0,960,540,1.12],[2.6,820,560,1.22],[5.7,860,560,1.18]]);
 let w=street(t);const kx=mix(-120,760,eo(lin(t,.4,2.3))),walk=t<2.3;
 w+=`<g transform="translate(${kx} 790)"><g transform="scale(1.15) translate(0 -160)">${P.kemal(t,{expr:t>3.2?'smile':'calm',walk,bag:1,arm:t>2.3&&t<3?'wave':'down'})}</g></g>`;
 s+=L(w,tr);
 // ekran ustu: telefon bildirimi (tek oge)
 s+=(()=>{const k=pop(t,K.s1_bar1-.2,.7);if(k<=0)return'';const f=eo(lin(t,K.s1_bar2,K.s1_bar2+1));
  return `<g transform="translate(1340 ${300+(1-k)*-60}) scale(${.9+.1*k})" opacity="${cl(k*2)}"><g ${cut}><rect x="-280" y="-90" width="560" height="200" rx="34" fill="${PAPER}"/></g>
   <rect x="-250" y="-62" width="56" height="56" rx="14" fill="${GREEN}"/><text x="-222" y="-22" text-anchor="middle" font-family="Fraunces" font-weight="900" font-size="34" fill="#fff">₺</text>
   <text x="-176" y="-40" font-family="Space Grotesk" font-weight="700" font-size="28" fill="${NAVY}">Maaş yattı</text><text x="-176" y="-8" font-family="Space Grotesk" font-size="22" fill="#6a6a7a">Kemal · örnek karakter</text>
   <text x="-250" y="46" font-family="Space Grotesk" font-size="20" fill="#6a6a7a">ortalama</text><rect x="-150" y="30" width="${150}" height="20" rx="10" fill="#C9D3E0"/>
   <text x="-250" y="86" font-family="Space Grotesk" font-weight="700" font-size="20" fill="${NAVY}">Kemal</text><rect x="-150" y="70" width="${390*f}" height="20" rx="10" fill="${GREEN}"/></g>`})();
 s+=M.mascot(t,{who:'bull',ex:'happy',hR:'thumb',fx:'spark',t0:4.2,t1:5.35,x:1720,y:880,s:.6,from:'r'});
 return sv(s)}
function h2(lt,t){let s='';
 const tr=cam(t,[[5.7,960,560,1.0],[6.2,820,600,1.08],[7.4,820,600,1.08],[7.9,1300,420,1.45],[8.6,1300,420,1.45],[9.0,840,800,1.55],[9.7,840,800,1.55],[10.1,560,330,1.6],[11.4,560,330,1.6]]);
 let w=living(t,{strike:K.s2_strike,expr:'calm',arm:'down'});
 w+=focus(t,K.s2_car,K.s2_phone-.2,1340,540,110,'2011 model',1340,430);
 w+=focus(t,K.s2_phone,K.s2_trip-.2,830,846,80,'ekran çatlak',830,960);
 w+=focus(t,K.s2_trip,99,555,310,140,'son tatil',555,500);
 s+=L(w,tr);
 // hesap karti (ekran ustu, sadece basta)
 const k=pop(t,K.s2_card,.7),out=eio(lin(t,7.45,7.85));
 if(k>0&&out<1){const cnt=4850000*eio(lin(t,K.s2_c0,K.s2_c1));s+=`<g transform="translate(560 ${300-(1-k)*40}) scale(${(.9+.1*k)*(1-.2*out)})" opacity="${cl(k*2)*(1-out)}"><g ${cut}><rect x="-300" y="-110" width="600" height="220" rx="30" fill="${PAPER}"/></g>
  <text x="-260" y="-56" font-family="JetBrains Mono" font-size="20" letter-spacing="4" fill="#8a7a66">HESAPTA DURUYOR · ÖRNEK</text>
  <text x="-260" y="40" font-family="Fraunces" font-weight="900" font-size="88" fill="${GREEN}">${TL(cnt)}</text></g>`}

 return sv(s)}
function h3(lt,t){let s='';const v=mix(22,17,eio(lin(t,K.s3_c0,K.s3_c1)));const cold=eio(lin(t,11.4,12.4));
 const tr=cam(t,[[11.4,960,540,1.0],[11.9,1735,390,1.8],[14.3,1735,390,1.8],[14.9,860,620,1.05],[15.25,860,620,1.05]]);
 s+=L(living(t,{cold,temp:v,expr:t>14.4?'shiver':'worry'}),tr);
 s+=M.mascot(t,{who:'bear',ex:'worry',hL:'face',fx:'sweat',t0:13.4,t1:14.9,x:260,y:860,s:.66,from:'l'});
 return sv(s)}
function h4(lt,t){let s='';const tr=cam(t,[[15.25,960,540,1.0],[19.6,960,560,1.06]]);
 let w=park(t)+sign(t);
 w+=`<g transform="translate(1480 1000) scale(1.25) translate(0 -160)">${P.kemal(t,{expr:'think',arm:'scratch',look:-1,bag:1})}</g>`;
 s+=L(w,tr);
 return sv(s)}
function h5(lt,t){let s=`<rect width="1920" height="1080" fill="#F1E3CC"/><rect width="1920" height="1080" fill="url(#eFib)"/>`;
 const a=eio(lin(t,K.s5_l,K.s5_l+.6)),b=eio(lin(t,K.s5_r,K.s5_r+.6));
 const half=(inner,x0,k,head)=>`<clipPath id="hc${x0}"><rect x="${x0}" y="0" width="960" height="1080"/></clipPath><g clip-path="url(#hc${x0})" opacity="${k}"><g transform="translate(0 ${(1-k)*40})">${inner}</g>
  <g transform="translate(${x0+480} 130) rotate(-2)"><g ${cut}><rect x="-280" y="-46" width="560" height="84" rx="10" fill="${PAPER}"/></g><text y="14" text-anchor="middle" font-family="Fraunces" font-style="italic" font-weight="700" font-size="44" fill="${NAVY}">${head}</text></g></g>`;
 if(a>0)s+=half(`<g transform="translate(-60 40) scale(.95)">${vault(t)}</g><g transform="translate(300 860) rotate(-3)"><g ${cut}><rect x="-210" y="-44" width="420" height="88" rx="10" fill="${PAPER}"/></g><text y="18" text-anchor="middle" font-family="Fraunces" font-weight="900" font-size="54" fill="${GREEN}">₺4.850.000</text></g>`,0,a,'Hesabına bakarsan… zengin');
 if(b>0)s+=half(`<g transform="translate(960 0)"><g transform="translate(480 540) scale(.95) translate(-760 -660)">${living(t,{cold:1,temp:17,expr:'worry'})}</g></g>`,960,b,'Hayatına bakarsan…');
 if(b>0)s+=`<rect x="954" y="0" width="12" height="1080" fill="${PAPER}" opacity="${b}"/>`;
 return sv(s)}
function h6(lt,t){let s='';const tr=cam(t,[[23.2,960,540,1.08],[29.4,960,520,1.16]]);
 s+=L(street(t,{dusk:1}),tr)+`<rect width="1920" height="1080" fill="#2A1E3A" opacity=".35"/>`;
 const bk=pop(t,K.s6_title-.1,.9);
 s+=`<g transform="translate(960 440) rotate(-1.5) scale(${.85+.15*bk})" opacity="${cl(bk*2)}"><g ${cut}><rect x="-680" y="-140" width="1360" height="280" rx="16" fill="${PAPER}"/></g><rect x="-680" y="-140" width="1360" height="280" rx="16" fill="url(#ePap)"/>
  <rect x="-80" y="-158" width="160" height="34" fill="${MUST}" opacity=".85" transform="rotate(-3)"/>
  <text y="50" text-anchor="middle" font-family="Fraunces" font-weight="900" font-size="120" fill="${NAVY}">Varlık içinde <tspan fill="${TERRA}">yokluk</tspan></text></g>`;
 const sk=fd(t,K.s6_sub,.7);s+=`<g opacity="${sk}" transform="translate(960 ${660+(1-sk)*20}) rotate(-1)"><rect x="-560" y="-52" width="1120" height="76" rx="8" fill="${NAVY}" opacity=".92"/><text text-anchor="middle" font-family="Caveat" font-weight="700" font-size="54" fill="${PAPER}">parası olduğu hâlde yokluk içindeymiş gibi yaşamak</text></g>`;
 const pk=pop(t,K.s6_psy,.6);if(pk>0)s+=`<g transform="translate(960 800) scale(${pk})"><g ${cut}><rect x="-280" y="-42" width="560" height="78" rx="39" fill="${MUST}"/></g><text y="12" text-anchor="middle" font-family="Space Grotesk" font-weight="700" font-size="34" fill="${NAVY}">Buna psikoloji ne diyor?</text></g>`;
 return sv(s)}
STYLES.H={scenes:[h1,h2,h3,h4,h5,h6],cap:P.cap,overlay:()=>'<div class="grainA"></div><div class="vigE"></div>',drift:[0,0,0,0,0,0]};
})();
