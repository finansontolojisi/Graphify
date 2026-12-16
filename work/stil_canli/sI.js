// TARZ I: Video 1 sesi (Halil & Murat) - yeni mekanlar, yeni karakterler, ayni mantik
(function(){const M=window.MASCOT,P=window.E_PARTS;const sh=P.sh;
const NAVY='#22304F',PAPER='#FBF6EC',RED='#C8452F',GREEN='#2F7A4A',MUST='#E9A93A',WOOD='#B07A4F',CORAL='#F08A6C',MINT='#BFE0CF',PLUM='#6B4C8C',BURG='#8E3B4A',BUTTER='#F6D77A',SAGE='#8DB27A',TEAL='#2F8C88';
const cut='filter="url(#aCut)"';
const sv=x=>`<svg width="1920" height="1080" viewBox="0 0 1920 1080">${x}</svg>`;
const tex=(x,y,w,h,op=.5)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#ePap)" opacity="${op}"/>`;
function cam(t,keys){let a=keys[0],b=keys[keys.length-1];for(let i=0;i<keys.length-1;i++){if(t>=keys[i][0]&&t<=keys[i+1][0]){a=keys[i];b=keys[i+1];break}}if(t<keys[0][0])b=a=keys[0];if(t>keys[keys.length-1][0])a=b=keys[keys.length-1];
 const k=a===b?0:eio((t-a[0])/(b[0]-a[0]));const z=Math.max(1,mix(a[3],b[3],k));const cx=Math.min(1920-960/z,Math.max(960/z,mix(a[1],b[1],k))),cy=Math.min(1080-540/z,Math.max(540/z,mix(a[2],b[2],k)));return `translate(960 540) scale(${z}) translate(${-cx} ${-cy})`}
const tag=(t,t0,x,y,txt,o={})=>{const k=pop(t,t0,.6);if(k<=0)return'';const out=o.t1?eio(lin(t,o.t1,o.t1+.35)):0;const w=txt.length*(o.fs||40)*.5+60;
 return `<g transform="translate(${x} ${y-(1-k)*30}) rotate(${o.r||-3}) scale(${.8+.2*k})" opacity="${cl(k*2)*(1-out)}"><g ${cut}><rect x="${-w/2}" y="-36" width="${w}" height="68" rx="8" fill="${o.bg||PAPER}"/></g><rect x="-34" y="-48" width="68" height="22" fill="${o.tape||MUST}" opacity=".8" transform="rotate(-4)"/><text y="14" text-anchor="middle" font-family="Caveat" font-weight="700" font-size="${o.fs||40}" fill="${o.c||NAVY}">${txt}</text></g>`};
function tiny(c,t,ph,act=''){const b=2*sn(t,3,ph);return `<g transform="translate(0 ${b})" ${cut}><rect x="-18" y="-50" width="36" height="52" rx="14" fill="${c}"/><circle cx="0" cy="-70" r="19" fill="#E9B993"/><path d="M-19 -74 q19 -22 38 0 q-6 -14 -19 -14 q-13 0 -19 14Z" fill="#3B2A22"/>${act}</g>`}
const steam=(t,x,y,s=1)=>{let g='';for(let i=0;i<2;i++){const p=((t*.7+i*.5)%1);g+=`<path d="M${x+i*8-4} ${y} q-8 -12 0 -24 q8 -12 0 -24" transform="translate(0 ${-p*20*s})" stroke="#fff" stroke-width="${3*s}" fill="none" stroke-linecap="round" opacity="${Math.sin(p*Math.PI)*.75}"/>`}return g};
// karakterler (genc: sakal yok)
const HALIL=(t,o={})=>P.kemal(t,Object.assign({age:'young',hairStyle:'curly',hair:'#3A2318',top:'#E0603F',pattern:'none',jacket:'#4C76B8',scarf:false,skin:'#E9B48C'},o));
const MURAT=(t,o={})=>P.kemal(t,Object.assign({age:'young',hair:'#1E1A1A',top:'#2E4A6E',collar:'#F6F3EC',pattern:'knit',scarf:false,glasses:1,skin:'#EFC29C'},o));

// ======= OFIS =======
function office(t){let s='';
 s+=`<rect width="1920" height="1080" fill="${MINT}"/>`;for(let i=0;i<40;i++)s+=`<rect x="${i*48}" y="0" width="24" height="760" fill="#AFD4C0" opacity=".6"/>`;s+=tex(0,0,1920,760);
 // pencereler + sehir
 [[120,90],[720,90],[1320,90]].forEach(([x,y],i)=>{s+=`<rect x="${x}" y="${y}" width="480" height="380" fill="#FCD9A8"/><rect x="${x}" y="${y+200}" width="480" height="180" fill="#F4B98A"/>`;
  for(let k=0;k<6;k++){const bx=x+10+k*78,bh=120+((i*3+k*7)%5)*30;s+=`<rect x="${bx}" y="${y+380-bh}" width="64" height="${bh}" fill="${['#E59A7A','#D97E6A','#C9A0B8','#E7B27A'][(k+i)%4]}"/>`;for(let r=0;r<Math.floor(bh/40);r++)s+=`<rect x="${bx+12}" y="${y+380-bh+14+r*40}" width="14" height="16" fill="#FFF1C9"/><rect x="${bx+38}" y="${y+380-bh+14+r*40}" width="14" height="16" fill="#FFF1C9" opacity=".7"/>`}
  for(let c=0;c<2;c++){const cx=x+((t*14+c*240+i*90)%560)-40;s+=`<ellipse cx="${cx}" cy="${y+60+c*40}" rx="50" ry="16" fill="#fff" opacity=".8"/>`}
  s+=`<rect x="${x}" y="${y}" width="480" height="380" fill="none" stroke="#F7F3EA" stroke-width="14"/><line x1="${x+240}" y1="${y}" x2="${x+240}" y2="${y+380}" stroke="#F7F3EA" stroke-width="10"/>`});
 // tavan lambalari
 [300,960,1620].forEach((x,i)=>{s+=`<line x1="${x}" y1="0" x2="${x}" y2="70" stroke="#333" stroke-width="3"/><path d="M${x-50} 110 L${x-30} 70 h60 L${x+50} 110Z" fill="${['#E9A93A','#2F8C88','#E0603F'][i]}" ${cut}/><ellipse cx="${x}" cy="150" rx="120" ry="50" fill="#FFE2A0" opacity=".25" filter="url(#soft)"/>`});
 // beyaz tahta + yapiskan notlar
 s+=`<g transform="translate(860 500)"><rect width="200" height="150" fill="#fff" ${cut}/>${[0,1,2,3,4,5].map(i=>`<rect x="${14+(i%3)*62}" y="${14+Math.floor(i/3)*62}" width="50" height="50" fill="${[BUTTER,'#F7A8B8','#A8D8F0'][i%3]}" transform="rotate(${(i%2?3:-3)} ${39+(i%3)*62} ${39+Math.floor(i/3)*62})"/>`).join('')}</g>`;
 // arka plan meslektaslar + masalari
 [[420,640,PLUM,1],[1520,640,SAGE,2]].forEach(([x,y,c,ph])=>{s+=`<g transform="translate(${x} ${y}) scale(.9)">${tiny(c,t,ph)}</g><rect x="${x-80}" y="${y}" width="160" height="16" fill="${WOOD}"/><rect x="${x-60}" y="${y-60}" width="70" height="46" rx="4" fill="#2B2F3A"/>`});
 // kahve makinesi tezgahi
 s+=`<rect x="1700" y="560" width="220" height="200" fill="#8A5A3C" ${cut}/><rect x="1730" y="470" width="80" height="90" rx="10" fill="#3B3858"/><rect x="1745" y="500" width="50" height="20" fill="#7FD4FF"/>${steam(t,1770,470,1)}`;
 // bitkiler
 s+=`<g transform="translate(70 760)"><path d="M-40 0 l10 -90 h60 l10 90Z" fill="${CORAL}" ${cut}/><g transform="rotate(${3*sn(t,1)} 0 -90)">${[[-30,-170,-20],[25,-190,20],[0,-220,0]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="30" ry="64" fill="${SAGE}" transform="rotate(${r} ${x} ${y})"/>`).join('')}</g></g>`;
 // zemin
 s+=`<rect y="760" width="1920" height="320" fill="#C8A27A"/>`;for(let i=0;i<20;i++)s+=`<line x1="${i*110}" y1="760" x2="${i*110-160}" y2="1080" stroke="#B38D66" stroke-width="3"/>`;
 // iki ana masa + sandalyeler + karakterler
 const desk=(x,who,o)=>`<g transform="translate(${x} 0)">
  <rect x="-120" y="560" width="240" height="190" rx="30" fill="${who=='h'?'#E9A93A':'#2F8C88'}" ${cut}/>
  <g transform="translate(0 735) scale(1.05)">${who=='h'?HALIL(t,o):MURAT(t,o)}</g>
  <rect x="-260" y="760" width="520" height="26" rx="6" fill="${WOOD}" ${cut}/><rect x="-240" y="786" width="20" height="230" fill="#7A4E35"/><rect x="220" y="786" width="20" height="230" fill="#7A4E35"/>
  <g transform="translate(${who=='h'?-150:150} 0)"><path d="M-80 758 L-66 694 L66 694 L80 758Z" fill="#C9CED8" ${cut}/><path d="M-60 750 L-50 702 L50 702 L60 750Z" fill="${who=='h'?'#FFCB8A':'#BFE3F2'}"/><rect x="-96" y="752" width="192" height="10" rx="4" fill="#AEB4C0"/></g>
  <g transform="translate(${who=='h'?160:-160} 756)"><path d="M-18 -30 h36 l-4 34 h-28Z" fill="${who=='h'?CORAL:PAPER}"/>${steam(t,0,-34,.8)}</g>
  <g transform="translate(${who=='h'?230:-230} 760)"><rect x="-30" y="-40" width="60" height="40" rx="6" fill="${who=='h'?'#F7A8B8':SAGE}"/><g transform="rotate(${4*sn(t,1.3)})"><ellipse cx="-8" cy="-56" rx="10" ry="20" fill="${SAGE}"/><ellipse cx="10" cy="-58" rx="10" ry="22" fill="${sh(SAGE,-.2)}"/></g></g></g>`;
 return {s,desk}}
// ======= HALIL GECE MUTFAK =======
function kitchen(t){let s=`<rect width="1920" height="1080" fill="#5B4A86"/>`;for(let j=0;j<12;j++)for(let i=0;i<22;i++)s+=`<rect x="${i*90+(j%2)*45}" y="${380+j*30}" width="86" height="26" rx="3" fill="#6E5C9C" opacity="${j<6?.9:0}"/>`;
 s+=`<rect x="1100" y="120" width="420" height="300" fill="#1E2552"/>${[...Array(5)].map((_,i)=>`<rect x="${1120+i*80}" y="${260-(i%3)*40}" width="60" height="${160+(i%3)*40}" fill="#2D3570"/><rect x="${1135+i*80}" y="${290-(i%3)*40}" width="12" height="14" fill="#FFD978"/>`).join('')}<circle cx="1460" cy="170" r="26" fill="#FFF3C4"/><rect x="1100" y="120" width="420" height="300" fill="none" stroke="#EDE6DA" stroke-width="14"/><line x1="1310" y1="120" x2="1310" y2="420" stroke="#EDE6DA" stroke-width="10"/>`;
 s+=`<line x1="760" y1="0" x2="760" y2="130" stroke="#222" stroke-width="3"/><path d="M700 180 L730 130 h60 L820 180Z" fill="${BUTTER}"/><ellipse cx="760" cy="300" rx="320" ry="220" fill="#FFD98A" opacity=".28" filter="url(#soft)"/>`;
 // tezgah, lavabo + bulasik, buzdolabi
 s+=`<rect x="0" y="600" width="700" height="480" fill="#8A5A3C" ${cut}/><rect x="0" y="580" width="700" height="30" fill="#E8DCC8"/><rect x="60" y="540" width="200" height="50" rx="8" fill="#C9D2DC"/>${[0,1,2,3].map(i=>`<ellipse cx="${100+i*40}" cy="${540-i*10}" rx="40" ry="10" fill="#F4F1EA" stroke="#C9C2B4" stroke-width="2"/>`).join('')}`;
 s+=`<rect x="1640" y="220" width="260" height="660" rx="20" fill="#E9E3D8" ${cut}/><line x1="1640" y1="460" x2="1900" y2="460" stroke="#C9C2B4" stroke-width="4"/>${[[1680,280,'#F08A6C'],[1760,320,'#8DB27A'],[1700,520,'#F6D77A'],[1820,560,'#7FB8E6']].map(([x,y,c])=>`<rect x="${x}" y="${y}" width="40" height="40" rx="8" fill="${c}"/>`).join('')}`;
 // pizza kutusu, kurye poşetleri, indirim poşetleri
 s+=`<g transform="translate(380 560) rotate(-6)"><rect x="-90" y="-20" width="180" height="20" fill="#E0B07A" ${cut}/><rect x="-90" y="-40" width="180" height="20" fill="#E9C08A"/></g>`;
 s+=`<g transform="translate(560 560)"><path d="M-40 0 l6 -80 h68 l6 80Z" fill="#E0603F" ${cut}/><path d="M-20 -80 q20 -30 40 0" stroke="#E0603F" stroke-width="6" fill="none"/><text y="-30" text-anchor="middle" font-family="Space Grotesk" font-weight="700" font-size="16" fill="#fff">%50</text></g>`;
 s+=`<g transform="translate(1520 1000)"><path d="M-60 0 l10 -110 h100 l10 110Z" fill="${BUTTER}" ${cut}/><text y="-50" text-anchor="middle" font-family="Space Grotesk" font-weight="700" font-size="22" fill="${RED}">İNDİRİM</text></g>`;
 // masa + Halil
 s+=`<g transform="translate(960 900) scale(1.2)">${HALIL(t,{sit:1,expr:t>10?'worry':'calm'})}</g>`;
 s+=`<rect x="700" y="880" width="560" height="26" rx="6" fill="${WOOD}" ${cut}/><rect x="730" y="906" width="18" height="180" fill="#7A4E35"/><rect x="1212" y="906" width="18" height="180" fill="#7A4E35"/>`;
 s+=`<g transform="translate(1100 870)"><path d="M-14 -26 h28 l-4 30 h-20Z" fill="#fff" opacity=".85"/><path d="M-12 -18 h24 l-3 20 h-18Z" fill="#4A2C20"/></g>`;
 return s}
// ======= MURAT GUN BATIMI BALKON =======
function balcony(t){let s=`<defs><linearGradient id="iSun" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F7A072"/><stop offset=".55" stop-color="#FBD38A"/><stop offset="1" stop-color="#F9E6C4"/></linearGradient></defs><rect width="1920" height="1080" fill="url(#iSun)"/>`;
 s+=`<circle cx="1300" cy="430" r="110" fill="#FFE9A8"/><circle cx="1300" cy="430" r="190" fill="#FFE9A8" opacity=".3"/>`;
 s+=`<path d="M0 560 V420 h140 v-60 h120 v100 h160 v-140 h110 v120 h180 v-80 h140 v130 h160 v-110 h140 v70 h190 v-150 h120 v120 h160 v-60 h100 V560Z" fill="#C97A7A" opacity=".55"/>`;
 for(let i=0;i<3;i++){const x=((t*25+i*300)%2100)-100;s+=`<path d="M${x} ${200+i*40} q10 -10 20 0 q10 -10 20 0" stroke="#5A3A3A" stroke-width="3" fill="none"/>`}
 // balkon zemin, korkuluk
 s+=`<rect y="760" width="1920" height="320" fill="#D9A98A"/>${[...Array(12)].map((_,i)=>`<rect x="${i*170}" y="760" width="166" height="320" fill="#E2B696" opacity="${i%2?.6:0}"/>`).join('')}`;
 s+=`<rect y="560" width="1920" height="14" fill="#4A3A3A"/>${[...Array(40)].map((_,i)=>`<rect x="${i*50+20}" y="574" width="8" height="190" fill="#4A3A3A"/>`).join('')}`;
 // isik zinciri
 s+=`<path d="M0 120 Q480 220 960 140 T1920 160" stroke="#3B2A22" stroke-width="2" fill="none"/>`;for(let i=0;i<20;i++){const x=i*100+20,y=120+60*Math.sin(i/19*Math.PI)*(i<10?1:.7);s+=`<circle cx="${x}" cy="${y+18}" r="9" fill="#FFE29A" opacity="${.7+.3*sn(t,3,i)}"/>`}
 // saksi bitkiler
 [[140,'#E0603F'],[300,'#E9A93A'],[1700,'#2F8C88'],[1830,'#E0603F']].forEach(([x,c],i)=>{s+=`<g transform="translate(${x} 860)"><path d="M-50 0 l10 -100 h80 l10 100Z" fill="${c}" ${cut}/><g transform="rotate(${3*sn(t,1,i)} 0 -100)">${[[-30,-170,-20],[25,-190,20],[0,-220,0]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="${26+i*3}" ry="60" fill="${i%2?SAGE:'#6FA05A'}" transform="rotate(${r} ${x} ${y})"/>`).join('')}${i==1?'<circle cx="-20" cy="-200" r="14" fill="#F7A8B8"/><circle cx="20" cy="-230" r="12" fill="#F7A8B8"/>':''}</g></g>`});
 // sandalye + Murat + cay masasi
 s+=`<rect x="760" y="640" width="400" height="260" rx="40" fill="#2F8C88" ${cut}/>`;
 s+=`<g transform="translate(960 840) scale(1.15)">${MURAT(t,{sit:1,expr:'smile',arm:'tea'})}</g>`;
 s+=`<g transform="translate(1320 880)"><ellipse cx="0" cy="0" rx="110" ry="24" fill="${WOOD}" ${cut}/><rect x="-8" y="0" width="16" height="140" fill="#7A4E35"/><g transform="translate(-30 -6)"><path d="M-12 -30 h24 l-3 30 h-18Z" fill="#fff" opacity=".85"/><path d="M-10 -22 h20 l-3 22 h-14Z" fill="#B5462A"/>${steam(t,0,-34,.8)}</g><g transform="translate(40 -10)"><rect x="-26" y="-14" width="52" height="14" rx="4" fill="#F4E0B8"/><rect x="-22" y="-28" width="44" height="14" rx="4" fill="#E9A93A"/></g></g>`;
 return s}
// ======= PLAZA =======
function plaza(t){let s=`<defs><linearGradient id="iSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8CC9E8"/><stop offset="1" stop-color="#FCE2B6"/></linearGradient></defs><rect width="1920" height="1080" fill="url(#iSky)"/>`;
 s+=`<rect x="360" y="60" width="1200" height="760" fill="#E7C9A6" ${cut}/>${tex(360,60,1200,760)}`;
 for(let r=0;r<4;r++)for(let c=0;c<8;c++)s+=`<rect x="${400+c*145}" y="${100+r*130}" width="120" height="100" fill="${(r+c)%3?'#9CCBE3':'#FFE2A0'}" stroke="#F7F3EA" stroke-width="6"/>`;
 s+=`<rect x="760" y="600" width="400" height="220" fill="#6FA5C9"/><rect x="760" y="600" width="400" height="220" fill="none" stroke="#3B4A6A" stroke-width="10"/><g transform="translate(960 710) scale(${Math.cos(t*1.2)} 1)"><rect x="-6" y="-110" width="12" height="220" fill="#3B4A6A"/><rect x="-100" y="-110" width="200" height="220" fill="#9CCBE3" opacity=".4"/></g>`;
 s+=`<rect x="830" y="560" width="260" height="44" rx="6" fill="${NAVY}"/><text x="960" y="592" text-anchor="middle" font-family="Space Grotesk" font-weight="700" font-size="26" fill="${BUTTER}" letter-spacing="6">OFİS</text>`;
 s+=`<rect y="820" width="1920" height="260" fill="#D9C2A2"/>${[...Array(16)].map((_,i)=>`<rect x="${i*130}" y="820" width="126" height="260" fill="#E3CFB0" opacity="${i%2?.7:0}"/>`).join('')}`;
 [[250,'#E9963A'],[1670,'#D9714E']].forEach(([x,c],i)=>{s+=`<g transform="translate(${x} 900)"><rect x="-80" y="-60" width="160" height="70" rx="10" fill="#8A5A3C" ${cut}/><rect x="-10" y="-260" width="20" height="200" fill="#7A4E35"/><g transform="rotate(${2*sn(t,1,i)} 0 -260)"><circle cx="0" cy="-330" r="110" fill="${c}" ${cut}/><circle cx="-70" cy="-290" r="66" fill="${sh(c,-.1)}"/><circle cx="70" cy="-300" r="70" fill="${sh(c,.1)}"/></g></g>`});
 s+=`<g transform="translate(1340 900)"><rect x="-90" y="-40" width="180" height="18" rx="5" fill="${WOOD}"/><rect x="-90" y="-10" width="180" height="18" rx="5" fill="${WOOD}"/><rect x="-80" y="8" width="12" height="50" fill="#3B3858"/><rect x="68" y="8" width="12" height="50" fill="#3B3858"/></g>`;
 s+=`<g transform="translate(560 960) scale(1.1)">${tiny(PLUM,t,1,'<rect x="14" y="-40" width="22" height="30" rx="4" fill="#2B2F3A"/>')}</g><g transform="translate(1500 960) scale(1.05)">${tiny(SAGE,t,2)}</g>`;
 for(let i=0;i<3;i++){const px=420+i*50,hop=Math.abs(sn(t,5,i))*6;s+=`<g transform="translate(${px} ${1010-hop})"><ellipse rx="16" ry="11" fill="#8E95A8"/><circle cx="12" cy="-10" r="8" fill="#8E95A8"/><path d="M19 -10 l7 2 l-7 2" fill="${MUST}"/></g>`}
 s+=`<g transform="translate(760 1000) scale(1.3) translate(0 -160)">${HALIL(t,{expr:t>15.2?'think':'calm',arm:t>15.2?'scratch':'down',bag:1})}</g>`;
 s+=`<g transform="translate(1160 1000) scale(1.3) translate(0 -160)">${MURAT(t,{expr:t>15.2?'think':'calm'})}</g>`;
 return s}
// ======= KAFE =======
function cafe(t){let s=`<rect width="1920" height="1080" fill="#2F6B5A"/>`;
 for(let j=0;j<10;j++)for(let i=0;i<24;i++)s+=`<rect x="${i*82+(j%2)*41}" y="${j*82}" width="78" height="78" rx="6" fill="${(i*3+j*5)%4?'#3E8A73':'#357C66'}"/>`;
 s+=`<rect y="560" width="1920" height="20" fill="#C9A27F"/>`;
 // raflar + fincanlar, kara tahta menu
 s+=`<rect x="80" y="140" width="520" height="16" fill="${WOOD}" ${cut}/><rect x="80" y="300" width="520" height="16" fill="${WOOD}" ${cut}/>${[0,1,2,3,4,5].map(i=>`<path d="M${110+i*80} 140 h50 l-6 -46 h-38Z" fill="${[CORAL,BUTTER,'#F4F1EA','#F7A8B8',SAGE,'#7FB8E6'][i]}"/>`).join('')}${[0,1,2,3].map(i=>`<rect x="${120+i*120}" y="230" width="60" height="70" rx="8" fill="${['#E9A93A','#F4F1EA','#E0603F','#F6D77A'][i]}"/>`).join('')}`;
 s+=`<g transform="translate(1340 130) rotate(1.5)"><rect width="440" height="340" rx="10" fill="#2B2B2B" ${cut}/><rect x="10" y="10" width="420" height="320" fill="none" stroke="${WOOD}" stroke-width="10"/><text x="220" y="76" text-anchor="middle" font-family="Caveat" font-weight="700" font-size="54" fill="#F4F1EA">Menü</text>${['Türk kahvesi','Latte','Çay','Kurabiye'].map((m,i)=>`<text x="60" y="${140+i*48}" font-family="Caveat" font-weight="700" font-size="38" fill="#F4F1EA">${m}</text><text x="380" y="${140+i*48}" text-anchor="end" font-family="Caveat" font-weight="700" font-size="38" fill="${BUTTER}">•</text>`).join('')}</g>`;
 // asili bitkiler + lambalar
 [700,1180].forEach((x,i)=>{s+=`<line x1="${x}" y1="0" x2="${x}" y2="120" stroke="#222" stroke-width="2"/><g transform="translate(${x} 130) rotate(${4*sn(t,1.2,i)})"><path d="M-40 0 h80 l-10 40 h-60Z" fill="${CORAL}"/>${[-30,-10,10,30].map((dx,k)=>`<path d="M${dx} 30 q${k%2?10:-10} 60 ${k%2?-6:6} ${110+k*20}" stroke="${SAGE}" stroke-width="10" fill="none" stroke-linecap="round"/>`).join('')}</g>`});
 s+=`<line x1="960" y1="0" x2="960" y2="180" stroke="#222" stroke-width="3"/><circle cx="960" cy="196" r="22" fill="#FFE29A"/><ellipse cx="960" cy="320" rx="360" ry="200" fill="#FFE29A" opacity=".22" filter="url(#soft)"/>`;
 // pencere (sokak)
 s+=`<rect x="640" y="230" width="640" height="300" fill="#F9D9A8"/><rect x="660" y="380" width="160" height="150" fill="#E59A7A"/><rect x="860" y="350" width="200" height="180" fill="#C9A0B8"/><rect x="1100" y="400" width="160" height="130" fill="#E7B27A"/>`;
 { const px=640+((t*60)%760);if(px<1260)s+=`<g transform="translate(${px} 530) scale(.8)">${tiny(TEAL,t,4)}</g>`;}
 s+=`<rect x="640" y="230" width="640" height="300" fill="none" stroke="#F4F1EA" stroke-width="14"/><text x="960" y="290" text-anchor="middle" font-family="Fraunces" font-weight="900" font-size="34" fill="${BURG}" opacity=".8">KAHVE</text>`;
 // karakterler + masa
 s+=`<g transform="translate(700 860) scale(1.25)">${HALIL(t,{sit:1,expr:t>24.6?'smile':'calm',arm:t>24.6?'wave':'down'})}</g>`;
 s+=`<g transform="translate(1220 860) scale(1.25)">${MURAT(t,{sit:1,expr:'smile',arm:'tea'})}</g>`;
 s+=`<rect x="380" y="860" width="1160" height="34" rx="10" fill="${BURG}" ${cut}/><rect x="420" y="894" width="24" height="200" fill="#5C2A32"/><rect x="1476" y="894" width="24" height="200" fill="#5C2A32"/>`;
 s+=`<g transform="translate(560 850)"><ellipse rx="56" ry="12" fill="#F4F1EA"/><path d="M-36 -44 h72 l-8 44 h-56Z" fill="#F4F1EA" ${cut}/><ellipse cx="0" cy="-44" rx="36" ry="8" fill="#B5793F"/><path d="M-10 -46 q10 -8 20 0 q-10 6 -20 0" fill="#F4E0C8"/>${steam(t,0,-54,1)}</g>`;
 s+=`<g transform="translate(1380 850)"><ellipse rx="56" ry="12" fill="#F4F1EA"/><path d="M-36 -44 h72 l-8 44 h-56Z" fill="${BUTTER}" ${cut}/><ellipse cx="0" cy="-44" rx="36" ry="8" fill="#B5793F"/></g>`;
 s+=`<g transform="translate(1180 852)"><path d="M-50 0 q50 -40 100 0Z" fill="#E9A93A"/><path d="M-30 -10 q30 -16 60 0" stroke="#C9822E" stroke-width="3" fill="none"/></g>`;
 return s}

// ---------- SAHNELER ----------
const L=(inner,tr)=>`<g transform="${tr}">${inner}</g>`;
const KK={tagH:1.55,tagM:2.2,salH:3.6,salM:3.8,eq:4.05,rentH:5.25,rentM:5.4,
 calm:6.7,bull:7.9,hal:9.75,notif:10.45,bear:10.9,
 a1:12.75,a2:13.5,a3:14.2,q:15.15,
 book:17.2,cross:17.9,phone:19.6,flat:20.4,pay:24.4,bulb:25.0,title:25.75};
function i1(lt,t){const O=office(t);let w=O.s+O.desk(620,'h',{sit:1,expr:t>3.7?'smile':'calm',look:1})+O.desk(1300,'m',{sit:1,expr:t>3.7?'smile':'calm',look:-1});
 w+=tag(t,KK.tagH,620,470,'Halil',{r:-4,bg:'#FFE2D6',tape:CORAL});w+=tag(t,KK.tagM,1300,470,'Murat',{r:3,bg:'#D6EDF2',tape:TEAL});
 const env=(x,t0,lab,c)=>{const k=pop(t,t0,.6);if(k<=0)return'';return `<g transform="translate(${x} ${360-(1-k)*30}) scale(${.8+.2*k})" opacity="${cl(k*2)}"><g ${cut}><rect x="-80" y="-50" width="160" height="100" rx="8" fill="${c}"/></g><path d="M-80 -46 L0 10 L80 -46" stroke="#fff" stroke-width="5" fill="none" opacity=".8"/><text y="38" text-anchor="middle" font-family="Space Grotesk" font-weight="700" font-size="24" fill="#fff">${lab}</text></g>`};
 const fadeOut=x=>`<g opacity="${1-eio(lin(t,5.05,5.3))}">${x}</g>`;
 w+=fadeOut(env(620,KK.salH,'MAAŞ',GREEN)+env(1300,KK.salM,'MAAŞ',GREEN)+(pop(t,KK.eq,.5)>0?`<text x="960" y="390" text-anchor="middle" font-family="Fraunces" font-weight="900" font-size="${110*pop(t,KK.eq,.5)}" fill="${NAVY}">=</text>`:''));
 const key=(x,t0)=>{const k=pop(t,t0,.6);if(k<=0)return'';return `<g transform="translate(${x} 360) scale(${k})"><g ${cut}><path d="M-70 10 L0 -50 L70 10 V60 H-70Z" fill="${CORAL}"/></g><rect x="-16" y="20" width="32" height="40" fill="#fff"/><text y="-2" text-anchor="middle" font-family="Space Grotesk" font-weight="700" font-size="20" fill="#fff">KİRA</text></g>`};
 w+=key(620,KK.rentH)+key(1300,KK.rentM)+(t>KK.rentM+.2?`<text x="960" y="400" text-anchor="middle" font-family="Fraunces" font-weight="900" font-size="110" fill="${NAVY}" opacity="${fd(t,KK.rentM+.2)}">=</text>`:'');
 const tr=cam(t,[[0,960,560,1.18],[1.3,700,600,1.3],[2.0,1240,600,1.3],[2.7,960,520,1.05],[6.55,960,520,1.05]]);
 return sv(L(w,tr))}
function i2(lt,t){let s='';
 const a=eio(lin(t,6.6,7.2)),b=eio(lin(t,KK.hal,KK.hal+.6));
 // sol: Murat balkon (rahat), sag: Halil mutfak (asgari odeme)
 const W=b>0?mix(1920,960,b):1920;
 s+=`<clipPath id="iL"><rect x="0" y="0" width="${W}" height="1080"/></clipPath><g clip-path="url(#iL)" opacity="${a}"><g transform="${b>0?`translate(${-240*b} 0)`:''}">${balcony(t)}</g>
  ${tag(t,7.0,W/2+(b>0?-0:0),150,'biri rahat bir nefes alıyor',{fs:44,r:-2,bg:'#FFF1D6'})}</g>`;
 if(b>0){s+=`<clipPath id="iR"><rect x="${W}" y="0" width="${1920-W}" height="1080"/></clipPath><g clip-path="url(#iR)"><g transform="translate(${W-720} 0)">${kitchen(t)}</g>
  ${tag(t,KK.hal+.2,W+480,150,'diğeri asgari ödemeye bakıyor',{fs:40,r:2,bg:'#F1E3F6',tape:'#B79AD6'})}
  ${(()=>{const k=pop(t,KK.notif,.6);if(k<=0)return'';return `<g transform="translate(${W+520} ${520-(1-k)*30}) scale(${.85+.15*k})" opacity="${cl(k*2)}"><g ${cut}><rect x="-230" y="-80" width="460" height="160" rx="26" fill="${PAPER}"/></g><rect x="-200" y="-52" width="52" height="52" rx="12" fill="${RED}"/><text x="-174" y="-16" text-anchor="middle" font-family="Fraunces" font-weight="900" font-size="30" fill="#fff">!</text>
   <text x="-130" y="-30" font-family="Space Grotesk" font-weight="700" font-size="26" fill="${NAVY}">Kredi kartı ekstresi</text><text x="-130" y="2" font-family="Space Grotesk" font-size="20" fill="#6a6a7a">son ödeme yarın</text>
   <rect x="-200" y="26" width="400" height="34" rx="8" fill="#FBE3DD"/><text x="0" y="51" text-anchor="middle" font-family="Space Grotesk" font-weight="700" font-size="22" fill="${RED}">Asgari ödeme tutarı</text></g>`})()}</g>
  <rect x="${W-6}" y="0" width="12" height="1080" fill="${PAPER}"/>`}
 s+=M.mascot(t,{who:'bull',ex:'happy',hR:'thumb',fx:'spark',t0:KK.bull,t1:9.4,x:230,y:880,s:.6,from:'l'});
 s+=M.mascot(t,{who:'bear',ex:'worry',hL:'face',fx:'sweat',t0:KK.bear,t1:12.2,x:1720,y:880,s:.6,from:'r'});
 return sv(s)}
function i3(lt,t){let w=plaza(t);
 w+=tag(t,KK.a1,520,300,'aynı maaş',{fs:46,r:-4,bg:'#DFF0E2',tape:SAGE,c:GREEN});
 w+=tag(t,KK.a2,960,230,'aynı iş yeri',{fs:46,r:2,bg:'#FFF1D6'});
 w+=tag(t,KK.a3,1400,300,'aynı fatura',{fs:46,r:4,bg:'#FFE2D6',tape:CORAL,c:RED});
 const q=pop(t,KK.q,.7);if(q>0)w+=`<g transform="translate(960 ${640+6*sn(t,2)}) rotate(${6*sn(t,2)}) scale(${q})"><circle r="90" fill="${PAPER}" ${cut}/><text y="44" text-anchor="middle" font-family="Fraunces" font-weight="900" font-size="140" fill="${MUST}" stroke="${NAVY}" stroke-width="4">?</text></g>`;
 const tr=cam(t,[[12.5,960,560,1.0],[14.9,960,560,1.0],[15.6,960,700,1.35],[16.65,960,700,1.38]]);
 return sv(L(w,tr))}
function i4(lt,t){let w=cafe(t);
 // kitap: "Hizli Zengin Ol" -> carpi
 const bk=pop(t,KK.book,.6);
 if(bk>0)w+=`<g transform="translate(960 ${846-(1-bk)*20}) rotate(-4) scale(1.3)" opacity="${cl(bk*2)*(1-eio(lin(t,19.3,19.6)))}"><rect x="-110" y="-26" width="220" height="30" fill="${PLUM}" ${cut}/><text y="-4" text-anchor="middle" font-family="Fraunces" font-weight="900" font-size="20" fill="${BUTTER}">HIZLI ZENGİN OL</text>${(()=>{const k=eio(lin(t,KK.cross,KK.cross+.4));return k>0?`<path d="M-90 -40 L90 18 M90 -40 L-90 18" stroke="${RED}" stroke-width="10" stroke-linecap="round" stroke-dasharray="190" stroke-dashoffset="${190*(1-k)}"/>`:''})()}</g>`;
 // telefon: banka uygulamasi, duz cizgi
 const pk=pop(t,KK.phone,.6);
 if(pk>0)w+=`<g transform="translate(960 ${560-(1-pk)*30}) scale(${.85+.15*pk})" opacity="${cl(pk*2)*(1-eio(lin(t,23.9,24.25)))}"><g ${cut}><rect x="-150" y="-250" width="300" height="500" rx="40" fill="#1e1c30"/></g><rect x="-134" y="-232" width="268" height="464" rx="28" fill="${PAPER}"/>
  <text x="-104" y="-170" font-family="Space Grotesk" font-weight="700" font-size="24" fill="${NAVY}">Bankam</text><text x="-104" y="-130" font-family="Space Grotesk" font-size="18" fill="#6a6a7a">hesap bakiyesi</text>
  <text x="0" y="-60" text-anchor="middle" font-family="Fraunces" font-weight="900" font-size="56" fill="${NAVY}">aynı</text>
  ${(()=>{const k=eio(lin(t,KK.flat,KK.flat+.8));return `<path d="M-104 60 H${-104+208*k}" stroke="${TEAL}" stroke-width="6" stroke-linecap="round"/><text x="0" y="120" text-anchor="middle" font-family="Caveat" font-weight="700" font-size="34" fill="${RED}" opacity="${fd(t,KK.flat+.6)}">artmayacak</text>`})()}</g>`;
 // maas bordrosu + ampul (bakis acisi)
 const pay=pop(t,KK.pay,.6);if(pay>0)w+=`<g transform="translate(860 ${840-(1-pay)*20}) rotate(-3)" opacity="${cl(pay*2)}"><rect x="-90" y="-30" width="180" height="36" fill="${PAPER}" ${cut}/><text y="-5" text-anchor="middle" font-family="Space Grotesk" font-weight="700" font-size="18" fill="${NAVY}">MAAŞ BORDROSU</text></g>`;
 const bu=pop(t,KK.bulb,.7);if(bu>0)w+=`<g transform="translate(700 ${520+6*sn(t,2)}) scale(${bu})"><circle r="${70+8*sn(t,5)}" fill="#FFE29A" opacity=".45" filter="url(#soft)"/><path d="M-26 -10 q0 -44 26 -44 q26 0 26 44 q0 16 -12 28 v14 h-28 v-14 q-12 -12 -12 -28Z" fill="${BUTTER}" stroke="${NAVY}" stroke-width="4"/><rect x="-12" y="32" width="24" height="10" fill="#9AA3B2"/></g>`;
 const tr=cam(t,[[16.65,960,560,1.0],[17.0,960,720,1.45],[19.3,960,720,1.45],[19.8,960,560,1.25],[23.9,960,560,1.25],[24.4,780,600,1.3],[25.6,780,600,1.3],[26.2,960,540,1.0],[27.7,960,540,1.0]]);
 let s=L(w,tr);
 // final baslik karti
 const tk=pop(t,KK.title,.9);if(tk>0)s+=`<rect width="1920" height="1080" fill="#1E2A2A" opacity="${.35*cl(tk)}"/><g transform="translate(960 470) rotate(-1.5) scale(${.85+.15*tk})" opacity="${cl(tk*2)}"><g ${cut}><rect x="-640" y="-120" width="1280" height="240" rx="16" fill="${PAPER}"/></g><rect x="-640" y="-120" width="1280" height="240" rx="16" fill="url(#ePap)"/><rect x="-80" y="-138" width="160" height="34" fill="${MUST}" opacity=".85" transform="rotate(-3)"/>
  <text y="-6" text-anchor="middle" font-family="Fraunces" font-weight="900" font-size="78" fill="${NAVY}">Aynı maaş, <tspan fill="${CORAL}">farklı hayat</tspan></text><text y="62" text-anchor="middle" font-family="Caveat" font-weight="700" font-size="44" fill="#5a5a6a">fark nereden geliyor?</text></g>`;
 return sv(s)}
const CUESI=[[0.05,2.45,"Sana iki kişiyi tanıtacağım: Halil ve Murat."],[2.72,6.35,"İkisi de aynı işte çalışıyor, aynı maaşı alıyor ve aynı kirayı ödüyor."],
 [6.62,12.05,"Ama ay sonu geldiğinde biri rahat bir nefes alırken, diğeri kredi kartının asgari ödeme tutarına bakıyor."],
 [12.38,14.7,"Aynı maaş, aynı iş yeri, aynı fatura."],[14.95,16.4,"Peki bu fark sence nereden geliyor?"],
 [16.8,20.3,"Başta söyleyeyim, bu videoda sana nasıl zengin olacağını anlatmayacağım."],[20.62,24.1,"Bu videodan sonra bankandaki para artmayacak ya da daha yüksek bir konumda olmayacaksın."],
 [24.28,27.6,"Ama video bittiğinde kendi maaşına bakışın biraz değişmiş olmasını umuyorum."]];
STYLES.I={scenes:[i1,i2,i3,i4],SC:[[0,6.55],[6.55,12.5],[12.5,16.65],[16.65,99]],dur:27.64,cues:CUESI,cap:P.cap,overlay:()=>'<div class="grainA"></div><div class="vigE"></div>',drift:[0,0,0,0]};
window.I_KK=KK;
})();
