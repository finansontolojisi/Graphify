// TARZ E: kagit maket (kagit kolaj + izometrik minyatur), yeni sahneler, canli karakterler
(function(){
const C=Math.cos(Math.PI/6),S=.5;
const NAVY='#22304F',CREAM='#F3EAD9',PAPER='#FBF6EC',TERRA='#D9694A',MUST='#EDB548',SAGE='#9DB58A',TEAL='#3F8C86',PLUM='#7A4E6E',GREEN='#2F7A4A',RED='#C8452F';
function hx(h){h=h.replace('#','');return[parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)]}
function sh(h,f){const c=hx(h).map(v=>Math.round(f>0?v+(255-v)*f:v*(1+f)));return '#'+c.map(v=>Math.max(0,Math.min(255,v)).toString(16).padStart(2,'0')).join('')}
const sv=(inner,bgc)=>`<svg width="1920" height="1080" viewBox="0 0 1920 1080"><rect width="1920" height="1080" fill="${bgc||CREAM}"/><rect width="1920" height="1080" fill="url(#eFib)"/>${inner}</svg>`;
// kagit izometrik cizici
function Iso(ox,oy,s){let o='';const P=(x,y,z)=>[ox+(x-y)*C*s,oy+((x+y)*S-z)*s];const pts=a=>a.map(p=>P(...p).map(v=>v.toFixed(1)).join(',')).join(' ');
 const poly=(a,f,ex='')=>{o+=`<polygon points="${pts(a)}" fill="${f}" ${ex}/>`};
 const tex=(a,op=1)=>{o+=`<polygon points="${pts(a)}" fill="url(#ePap)" opacity="${op}"/>`};
 const box=(x,y,z,w,d,h,c,opt={})=>{const L=[[x,y+d,z],[x+w,y+d,z],[x+w,y+d,z+h],[x,y+d,z+h]],R=[[x+w,y,z],[x+w,y+d,z],[x+w,y+d,z+h],[x+w,y,z+h]],T=[[x,y,z+h],[x+w,y,z+h],[x+w,y+d,z+h],[x,y+d,z+h]];
  poly(L,opt.l||sh(c,-.12));poly(R,opt.r||sh(c,-.25));poly(T,opt.t||sh(c,.12));if(opt.tex!==false){tex(L,.6);tex(R,.6);tex(T,.6)}
  if(opt.edge!==false)o+=`<polyline points="${pts([[x,y+d,z+h],[x+w,y+d,z+h],[x+w,y,z+h]])}" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="${1.6}"/>`};
 const shadow=(x,y,w,d,op=.25,bl='soft')=>{const [cx,cy]=P(x+w/2,y+d/2,0);o+=`<ellipse cx="${cx}" cy="${cy+4*s}" rx="${(w+d)*C*.6*s}" ry="${(w+d)*S*.48*s}" fill="#3b2418" opacity="${op}" filter="url(#${bl})"/>`};
 const at=(x,y,z,inner,sc=1)=>{const [a,b]=P(x,y,z);o+=`<g transform="translate(${a.toFixed(1)} ${b.toFixed(1)}) scale(${(s*sc).toFixed(3)})">${inner}</g>`};
 const onL=(y,z,inner,sc=1)=>{const [a,b]=P(0,y,z);o+=`<g transform="translate(${a} ${b}) scale(${s*sc}) skewY(30)">${inner}</g>`}; // sol duvar (x=0) duz yuzey
 const onR=(x,z,inner,sc=1)=>{const [a,b]=P(x,0,z);o+=`<g transform="translate(${a} ${b}) scale(${s*sc}) skewY(-30)">${inner}</g>`}; // arka duvar (y=0)
 return {P,poly,tex,box,shadow,at,onL,onR,add:x=>{o+=x},get:()=>o}}
// --- karakter: Kemal (yeni) ---
function kemal(t,o={}){const TOP=o.top||MUST,SK=o.skin||'#EDB993',HSK=o.skin?sh(o.skin,-.03):'#E9B48E';const e=o.expr||'calm';const bl=((t+(o.ph||0))%3.3)<.11?.12:1;const br=1+.014*sn(t,2.4);const shv=o.shiver?1.8*sn(t,43):0;
 const lk=o.look||0;let brow,mouth,eyeY=0;
 if(e=='worry'){brow='M-40 -112 q14 -10 28 -2 M12 -114 q14 -8 28 2';mouth='M-14 -48 q14 -10 28 0'}
 else if(e=='smile'){brow='M-40 -116 q14 -8 28 0 M12 -116 q14 -8 28 0';mouth='M-18 -54 q18 18 36 0'}
 else if(e=='think'){brow='M-40 -120 q14 -12 28 -6 M12 -112 q14 -2 28 0';mouth='M-12 -50 q12 -3 26 2';eyeY=-3}
 else if(e=='shiver'){brow='M-40 -110 q14 -10 28 -2 M12 -112 q14 -8 28 2';mouth='M-16 -50 l6 -4 l6 4 l6 -4 l6 4 l6 -4'}
 else {brow='M-42 -116 q16 -5 30 -1 M12 -117 q16 -4 30 1';mouth='M-14 -52 q14 8 28 0'}
 const sit=o.sit;const arm=o.arm||'down';
 const wk=o.walk?sn(t,9):0;const legs=sit?'':`<g transform="rotate(${18*wk} -20 76)"><path d="M-34 70 L-38 150 L-8 150 L-4 76Z" fill="#3A4A6B"/><path d="M-46 146 h40 q4 14 -8 16 h-34 q-8 -6 2 -16Z" fill="${o.shoe||'#7A4A32'}"/></g><g transform="rotate(${-18*wk} 20 76)"><path d="M8 76 L10 150 L40 150 L36 70Z" fill="#334262"/><path d="M8 146 h40 q10 10 2 16 h-34 q-12 -2 -8 -16Z" fill="${o.shoe||'#7A4A32'}"/></g>`;
 const armL=`${o.bag?`<path d="M-58 -30 Q-100 -20 -96 60 L-70 70 Z" fill="#C8452F"/><path d="M-50 -32 Q-40 20 -56 70" stroke="#8E2E1E" stroke-width="6" fill="none"/>`:''}<path d="M-62 -10 Q-92 40 -78 92 L-56 94 Q-64 46 -44 8Z" fill="${sh(TOP,-.1)}"/><rect x="-82" y="76" width="22" height="10" rx="3" fill="#2a2a35"/><circle cx="-71" cy="81" r="6" fill="#E8E3D8" stroke="#2a2a35" stroke-width="2"/><circle cx="-67" cy="98" r="13" fill="${HSK}"/>`;
 let armR;
 if(arm=='scratch')armR=`<path d="M58 -6 Q110 -60 74 -150 L54 -142 Q80 -70 40 -10Z" fill="${sh(TOP,-.1)}"/><circle cx="64" cy="-152" r="14" fill="${HSK}"/>`;
 else if(arm=='wave')armR=`<g transform="rotate(${12*sn(t,7)} 50 -6)"><path d="M58 -6 Q120 -40 110 -120 L88 -120 Q92 -56 40 -10Z" fill="${sh(TOP,-.1)}"/><circle cx="99" cy="-130" r="14" fill="${HSK}"/></g>`;
 else if(arm=='tea')armR=`<path d="M58 -6 Q92 40 40 70 L30 52 Q66 30 40 8Z" fill="${sh(TOP,-.1)}"/><g transform="translate(14 40)"><path d="M0 0 h26 l-3 34 h-20Z" fill="#fff" opacity=".85"/><path d="M2 8 h22 l-2 24 h-18Z" fill="#B5462A"/>${steam(t,13,-6,.8)}</g><circle cx="36" cy="58" r="12" fill="${HSK}"/>`;
 else armR=`<path d="M58 -10 Q92 40 78 92 L56 94 Q64 46 44 8Z" fill="${sh(TOP,-.1)}"/><circle cx="67" cy="98" r="13" fill="${HSK}"/>`;
 const hat=o.hat?`<path d="M-66 -128 Q-64 -200 0 -204 Q64 -200 66 -128Z" fill="${TEAL}"/><path d="M-66 -128 Q-64 -200 0 -204 Q64 -200 66 -128Z" fill="url(#eKnit)"/><rect x="-70" y="-140" width="140" height="24" rx="10" fill="${sh(TEAL,-.15)}"/><circle cx="0" cy="-208" r="16" fill="${CREAM}"/>`:
  (()=>{const hc=o.hair||(o.age=='old'?'#CFCAC2':o.age=='mid'?'#3A2A22':'#2A1C15');if(o.hairStyle=='curly'&&o.age!='old')return `<path d="M-70 -100 Q-74 -150 -56 -172 Q-20 -200 30 -194 Q66 -186 72 -150 Q74 -126 70 -100 Q64 -126 58 -138 Q30 -146 0 -146 Q-34 -146 -60 -134 Q-66 -120 -70 -100Z" fill="${hc}"/>${[[-50,-170,22],[-22,-188,24],[10,-192,24],[40,-182,22],[62,-160,18],[-64,-146,16]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${hc}"/>`).join('')}<path d="M-30 -192 q10 -10 22 -4 M14 -196 q12 -8 24 0" stroke="${sh(hc,.3)}" stroke-width="3" fill="none" opacity=".6"/>`;
   if(o.age=='old')return `<path d="M-70 -108 Q-74 -150 -52 -164 Q-30 -150 -20 -150 L20 -150 Q30 -150 52 -164 Q74 -150 70 -108 Q62 -128 46 -136 Q0 -126 -46 -136 Q-62 -128 -70 -108Z" fill="${hc}"/>`;
   return `<path d="M-70 -100 Q-74 -150 -56 -172 Q-20 -200 30 -194 Q66 -186 72 -150 Q74 -126 70 -100 Q64 -126 58 -138 Q30 -146 0 -146 Q-34 -146 -60 -134 Q-66 -120 -70 -100Z" fill="${sh(hc,.06)}"/>
   <path d="M-62 -150 Q-60 -206 4 -214 Q60 -218 80 -176 Q86 -156 68 -140 Q70 -172 40 -182 Q60 -166 46 -150 Q30 -176 -6 -176 Q-30 -170 -44 -150 Q-54 -160 -62 -150Z" fill="${hc}"/>
   <path d="M-30 -196 Q20 -214 62 -186 M-8 -186 Q30 -200 54 -172" stroke="${sh(hc,.35)}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/>`})()
 return `<g transform="translate(${shv} 0)"><g filter="url(#aCut)">${legs}
 <g transform="translate(0 76) scale(1 ${br}) translate(0 -76)">
 <path d="M-64 -6 Q-66 -30 -30 -34 L30 -34 Q66 -30 64 -6 L68 80 Q68 92 54 92 L-54 92 Q-68 92 -68 80Z" fill="${TOP}"/>${o.pattern=='none'?'':`<path d="M-64 -6 Q-66 -30 -30 -34 L30 -34 Q66 -30 64 -6 L68 80 Q68 92 54 92 L-54 92 Q-68 92 -68 80Z" fill="url(#eKnit)"/>`}${o.jacket?`<path d="M-66 -8 Q-66 -32 -30 -34 L-12 -34 L-8 92 L-54 92 Q-68 92 -68 80Z" fill="${o.jacket}"/><path d="M66 -8 Q66 -32 30 -34 L12 -34 L8 92 L54 92 Q68 92 68 80Z" fill="${o.jacket}"/><path d="M-12 -34 L-24 10 L-8 30 M12 -34 L24 10 L8 30" stroke="${sh(o.jacket,-.25)}" stroke-width="4" fill="none"/><circle cx="-36" cy="40" r="3" fill="${sh(o.jacket,.3)}"/><circle cx="36" cy="40" r="3" fill="${sh(o.jacket,.3)}"/>`:''}${o.collar?`<path d="M-24 -34 L0 -6 L24 -34 L12 -38 L0 -22 L-12 -38Z" fill="${o.collar}"/>`:''}
 <path d="M-66 70 H66" stroke="${sh(TOP,-.2)}" opacity="${o.pattern=='none'?0:1}" stroke-width="6" stroke-dasharray="3 5"/>
 ${armL}${armR}
 ${o.scarf===false?'':`<path d="M-40 -38 Q0 -14 40 -38 L44 -18 Q0 6 -44 -18Z" fill="${o.scarf||TERRA}"/><path d="M14 -20 L22 40 L4 42 L2 -14Z" fill="${sh(o.scarf||TERRA,-.15)}"/>`}
 </g>
 <g transform="rotate(${(o.tilt||0)+1.6*sn(t,1.2)} 0 -40)">
 <rect x="-16" y="-58" width="32" height="26" fill="${sh(SK,-.1)}"/>
 <ellipse cx="-70" cy="-92" rx="12" ry="16" fill="${sh(SK,-.05)}"/><ellipse cx="70" cy="-92" rx="12" ry="16" fill="${sh(SK,-.05)}"/>
 <path d="M-68 -110 Q-70 -170 0 -176 Q70 -170 68 -110 Q66 -56 30 -34 Q0 -22 -30 -34 Q-66 -56 -68 -110Z" fill="#EDB993"/><path d="M-60 -70 Q-40 -36 0 -30 Q40 -36 60 -70 Q50 -40 30 -34 Q0 -22 -30 -34 Q-50 -40 -60 -70Z" fill="#D9A07C" opacity=".35"/>
 <ellipse cx="-40" cy="-70" rx="12" ry="7" fill="#E88B74" opacity=".22"/><ellipse cx="40" cy="-70" rx="12" ry="7" fill="#E88B74" opacity=".22"/>
 ${hat}
 <path d="${brow}" stroke="#2E2019" stroke-width="7.5" fill="none" stroke-linecap="round"/>
 <g transform="translate(${lk*5} ${eyeY})"><ellipse cx="-26" cy="-92" rx="13" ry="${9*bl}" fill="#fff"/><ellipse cx="26" cy="-92" rx="13" ry="${9*bl}" fill="#fff"/><ellipse cx="-24" cy="-92" rx="7" ry="${8*bl}" fill="#3B2416"/><ellipse cx="28" cy="-92" rx="7" ry="${8*bl}" fill="#3B2416"/><path d="M-40 -96 Q-26 -106 -12 -97 M12 -97 Q26 -106 40 -96" stroke="#2a1d16" stroke-width="3.5" fill="none" stroke-linecap="round" opacity="${bl}"/><circle cx="-24" cy="-95" r="2.2" fill="#fff" opacity="${bl}"/><circle cx="28" cy="-95" r="2.2" fill="#fff" opacity="${bl}"/></g>
 ${o.glasses?`<rect x="-46" y="-108" width="38" height="30" rx="10" fill="none" stroke="#2E2019" stroke-width="3.5"/><rect x="8" y="-108" width="38" height="30" rx="10" fill="none" stroke="#2E2019" stroke-width="3.5"/><path d="M-8 -96 q8 -4 16 0" stroke="#2E2019" stroke-width="3.5" fill="none"/>`:''}
 <path d="M2 -88 q-6 14 0 18 q4 2 8 0" stroke="#C78C68" stroke-width="3.5" fill="none" stroke-linecap="round"/>
 ${o.age=='old'?`<path d="M-62 -78 Q-64 -20 0 -10 Q64 -20 62 -78 Q50 -50 26 -56 Q0 -50 -26 -56 Q-50 -50 -62 -78Z" fill="#E6E1DA"/><path d="M-24 -62 Q0 -72 24 -62 Q12 -56 0 -58 Q-12 -56 -24 -62Z" fill="#E6E1DA"/><path d="M-50 -126 q10 -4 18 0 M32 -126 q10 -4 18 0" stroke="#C78C68" stroke-width="2" fill="none"/>`:
  o.age=='mid'?`<path d="M-64 -90 Q-62 -40 -30 -30 Q0 -20 30 -30 Q62 -40 64 -90 Q54 -54 28 -52 Q0 -46 -28 -52 Q-54 -54 -64 -90Z" fill="url(#eStub)"/><path d="M-22 -63 Q0 -70 22 -63" stroke="#3A2A22" stroke-width="5" opacity=".25" fill="none" stroke-linecap="round"/>`:''}
 <path d="${mouth}" stroke="#8A3B2E" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round" transform="translate(0 6)"/>
 </g></g>${o.breath?breathE(t):''}</g>`}
function breathE(t){const p=(t%1.9)/1.9;const a=Math.sin(p*Math.PI)*.85;return `<g opacity="${a}" transform="translate(${50+p*55} ${-56-p*36})"><circle r="${9+p*12}" fill="#fff"/><circle cx="${16+p*8}" cy="-8" r="${7+p*9}" fill="#fff"/></g>`}
function steam(t,x,y,s=1){let g='';for(let i=0;i<2;i++){const p=((t*.7+i*.5)%1);g+=`<path d="M${x+i*8-4} ${y} q-8 -12 0 -24 q8 -12 0 -24" transform="translate(0 ${-p*20*s})" stroke="#fff" stroke-width="${3*s}" fill="none" stroke-linecap="round" opacity="${Math.sin(p*Math.PI)*.7}"/>`}return g}
// kedi (Pamuk)
function cat(t,o={}){const tail=18*sn(t,1.7);const bl=((t+1.3)%4.1)<.12?.1:1;const shv=o.shiver?1.4*sn(t,50):0;const ear=((t+.4)%2.7)<.15?-12:0;
 const col='#9A9490',dk='#6F6A66';
 if(o.curl)return `<g transform="translate(${shv} 0)" filter="url(#aCut)"><path d="M40 10 Q86 -6 70 -40" stroke="${col}" stroke-width="14" fill="none" stroke-linecap="round" transform="rotate(${tail*.4} 40 10)"/><ellipse cx="0" cy="0" rx="62" ry="34" fill="${col}"/><path d="M-30 -24 q6 20 0 40 M-6 -32 q6 24 0 54 M18 -30 q6 22 0 50" stroke="${dk}" stroke-width="5" fill="none" opacity=".6"/>
  <circle cx="-48" cy="-8" r="26" fill="${col}"/><path d="M-70 -20 L-66 -46 L-52 -28Z M-40 -30 L-30 -52 L-26 -28Z" fill="${col}"/><path d="M-62 -6 q5 4 10 0 M-44 -6 q5 4 10 0" stroke="#2a2420" stroke-width="3" fill="none"/><circle cx="-50" cy="2" r="3" fill="#E88B9A"/></g>`;
 return `<g transform="translate(${shv} 0)" filter="url(#aCut)"><path d="M26 40 Q70 30 64 -10" stroke="${col}" stroke-width="13" fill="none" stroke-linecap="round" transform="rotate(${tail} 26 40)"/>
 <path d="M-36 46 Q-44 -10 0 -16 Q44 -10 36 46Z" fill="${col}"/><path d="M-20 0 q4 20 0 40 M0 -8 q4 24 0 50 M20 0 q4 20 0 40" stroke="${dk}" stroke-width="4" fill="none" opacity=".55"/>
 <circle cx="0" cy="-34" r="30" fill="${col}"/><g transform="rotate(${ear} -16 -56)"><path d="M-28 -50 L-24 -80 L-6 -58Z" fill="${col}"/><path d="M-24 -54 L-22 -72 L-12 -58Z" fill="#E8A9A2"/></g><path d="M28 -50 L24 -80 L6 -58Z" fill="${col}"/><path d="M24 -54 L22 -72 L12 -58Z" fill="#E8A9A2"/>
 <ellipse cx="-11" cy="-36" rx="5" ry="${7*bl}" fill="#2a2420"/><ellipse cx="11" cy="-36" rx="5" ry="${7*bl}" fill="#2a2420"/><path d="M-4 -24 l4 3 l4 -3" stroke="#2a2420" stroke-width="2.5" fill="none"/><circle cx="0" cy="-26" r="3" fill="#E88B9A"/>
 <path d="M-14 -24 h-22 M-14 -20 l-20 6 M14 -24 h22 M14 -20 l20 6" stroke="#fff" stroke-width="1.6" opacity=".8"/></g>${o.breath?`<g transform="translate(-10 -20) scale(.6)">${breathE(t)}</g>`:''}`}
// kagit etiket (bantli)
function note(t,t0,x,y,txt,o={}){const k=pop(t,t0,.6);if(k<=0)return'';const w=o.w||(txt.length*(o.fs||34)*.46+48),h=(o.fs||34)*1.9;const r=(o.r||-3)+(1-k)*10;
 return `<g transform="translate(${x} ${y-(1-k)*40}) rotate(${r})" opacity="${cl(k*2)}"><g filter="url(#aCut)"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" fill="${o.bg||PAPER}"/></g><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" fill="url(#ePap)" opacity=".7"/>
 <rect x="-34" y="${-h/2-14}" width="68" height="26" fill="${o.tape||MUST}" opacity=".75" transform="rotate(-4)"/>
 <text x="0" y="${(o.fs||34)*.36}" text-anchor="middle" font-family="${o.font||'Caveat'}" font-weight="700" font-size="${o.fs||34}" fill="${o.c||NAVY}">${txt}</text></g>`}
const reveal=(t,t0,d,x,y,txt,size,o={})=>{const k=eio(lin(t,t0,t0+d));if(k<=0)return'';const id='rv'+Math.round(x)+'_'+Math.round(y);
 return `<clipPath id="${id}"><rect x="${x-20}" y="${y-size*1.1}" width="${(o.w||1000)*k}" height="${size*1.6}"/></clipPath><text clip-path="url(#${id})" x="${x}" y="${y}" font-family="${o.font||'Caveat'}" font-weight="${o.fw||700}" font-size="${size}" fill="${o.c||NAVY}" transform="rotate(${o.r||-2} ${x} ${y})">${txt}</text>`};
const drawL=(t,t0,d,path,len,c,w)=>{const k=eio(lin(t,t0,t0+d));if(k<=0)return'';return `<path d="${path}" fill="none" stroke="${c||RED}" stroke-width="${w||6}" stroke-linecap="round" stroke-dasharray="${len}" stroke-dashoffset="${len*(1-k)}"/>`};
const rise=(t,t0,inner,dy=60,d=.7)=>{const k=pop(t,t0,d);if(k<=0)return'';return `<g transform="translate(0 ${(1-k)*dy})" opacity="${cl(k*1.8)}">${inner}</g>`};
const popAt=(t,t0,x,y,inner,d=.6)=>{const k=pop(t,t0,d);if(k<=0)return'';return `<g transform="translate(${x} ${y}) scale(${k})" opacity="${cl(k*2)}">${inner}</g>`};
const tiny=(c,act,t,ph)=>{// komsu silueti (kucuk ve sevimli)
 const b=3*sn(t,3,ph);return `<g transform="translate(0 ${b})"><rect x="-14" y="-38" width="28" height="40" rx="12" fill="${c}"/><circle cx="0" cy="-52" r="15" fill="#EDB993"/><path d="M-15 -56 q15 -16 30 0 q-6 -10 -15 -10 q-9 0 -15 10Z" fill="${sh(c,-.5)}"/>${act||''}</g>`};

// ============ SAHNE 1: apartman (onden bebek evi kesiti), komsular ============
function e1(lt,t,_d,O={}){let s='';const k=pop(t,.05,1.1);
 const BX=O.bx||1010,BY=O.lite?450:250,FW=270,FH=200,NF=O.lite?2:3,NC=3;
 let b='';
 // sokak + agac
 b+=`<rect x="${BX-200}" y="${BY+FH*NF+20}" width="1300" height="40" fill="#B9A58C"/><rect x="${BX-200}" y="${BY+FH*NF+20}" width="1300" height="40" fill="url(#ePap)"/>`;
 b+=`<g transform="translate(${BX-110} ${BY+FH*NF+20})"><rect x="-10" y="-150" width="20" height="150" fill="#8A5A3C"/><g transform="rotate(${2*sn(t,1.1)} 0 -150)"><circle cx="0" cy="-200" r="70" fill="${SAGE}" filter="url(#aCut)"/><circle cx="-40" cy="-170" r="46" fill="${sh(SAGE,-.12)}"/><circle cx="40" cy="-176" r="44" fill="${sh(SAGE,.08)}"/></g></g>`;
 // bina govdesi
 b+=`<g filter="url(#aCut)"><rect x="${BX-24}" y="${BY-24}" width="${FW*NC+48}" height="${FH*NF+44}" fill="#C7775A"/><path d="M${BX-60} ${BY-20} L${BX+FW*NC/2} ${BY-150} L${BX+FW*NC+60} ${BY-20}Z" fill="#8E4535"/></g>`;
 b+=`<rect x="${BX-24}" y="${BY-24}" width="${FW*NC+48}" height="${FH*NF+44}" fill="url(#ePap)"/>`;
 // baca dumani
 b+=`<rect x="${BX+FW*2+40}" y="${BY-170}" width="40" height="90" fill="#7A3A2C"/>`;for(let i=0;i<3;i++){const p=((t*.35+i/3)%1);b+=`<circle cx="${BX+FW*2+60+p*40+10*sn(t,2,i)}" cy="${BY-180-p*120}" r="${14+p*22}" fill="#fff" opacity="${.5*Math.sin(p*Math.PI)}"/>`}
 const flats=O.lite?[['#F1D3C9','fam'],['#D7E2C4','cook'],['#F4E2B8','read'],['#E3D7C3','cat'],['#B9C3D6','him'],['#E6D6EE','plant']]:[['#F1D3C9','fam'],['#D7E2C4','cook'],['#E6D6EE','plant'],['#E9C9A8','tv'],['#F4E2B8','read'],['#CFE0E6','music'],['#E3D7C3','cat'],['#B9C3D6','him'],['#F0D9B0','kids']];
 flats.forEach(([wc,kind],i)=>{const c=i%NC,r=Math.floor(i/NC);const x=BX+c*FW,y=BY+r*FH;const him=kind=='him';
  b+=`<rect x="${x+8}" y="${y+8}" width="${FW-16}" height="${FH-20}" fill="${him?'#9FA9C0':wc}"/><rect x="${x+8}" y="${y+8}" width="${FW-16}" height="${FH-20}" fill="url(#ePap)"/>`;
  // pencere
  b+=`<rect x="${x+FW/2-40}" y="${y+30}" width="80" height="70" rx="4" fill="${him?'#4E5C82':'#8FB3D9'}" stroke="#FBF6EC" stroke-width="5"/><line x1="${x+FW/2}" y1="${y+30}" x2="${x+FW/2}" y2="${y+100}" stroke="#FBF6EC" stroke-width="4"/>`;
  b+=`<rect x="${x+8}" y="${y+FH-28}" width="${FW-16}" height="16" fill="#A8704C"/>`;
  if(!him)b+=`<circle cx="${x+FW/2}" cy="${y+70}" r="${90+5*sn(t,1.5,i)}" fill="#FFD98A" opacity=".25" filter="url(#soft)"/><path d="M${x+60} ${y+8} v22 M${x+48} ${y+30} h24 l-6 -10 h-12Z" stroke="#555" stroke-width="2" fill="#FFE7A8"/>`;
  const fl=y+FH-28;
  const P=(px,col,act,ph,sc=1)=>`<g transform="translate(${x+px} ${fl}) scale(${1.25*sc})">${tiny(col,act||'',t,ph)}</g>`;
  if(kind=='fam')b+=`<rect x="${x+90}" y="${fl-34}" width="90" height="34" fill="#C98B62"/>`+P(60,TEAL,'',1)+P(210,TERRA,'',2)+P(140,MUST,'',3,.7);
  if(kind=='cook')b+=`<rect x="${x+20}" y="${fl-60}" width="120" height="60" fill="#FBF8F2"/><g transform="translate(${x+60} ${fl-64})">${steam(t,0,0,1.3)}</g>`+P(180,TERRA,'',4);
  if(kind=='plant')b+=[50,90].map((px,j)=>`<rect x="${x+px-12}" y="${fl-26}" width="24" height="26" fill="${TERRA}"/><g transform="translate(${x+px} ${fl-26}) rotate(${5*sn(t,1.4,j)})"><ellipse cx="-8" cy="-22" rx="9" ry="24" fill="${SAGE}"/><ellipse cx="8" cy="-26" rx="9" ry="26" fill="${sh(SAGE,-.2)}"/></g>`).join('')+P(190,SAGE,`<path d="M10 -30 l20 -10" stroke="#5A8ED0" stroke-width="5"/>`,5);
  if(kind=='tv')b+=`<rect x="${x+30}" y="${fl-70}" width="80" height="54" rx="4" fill="#2B2B3A"/><rect x="${x+36}" y="${fl-64}" width="68" height="42" fill="#8FC7FF" opacity="${.6+.3*sn(t,9)}"/>`+P(180,PLUM,'',6);
  if(kind=='read')b+=`<rect x="${x+150}" y="${fl-44}" width="90" height="44" rx="10" fill="#B5675B"/>`+P(190,PLUM,`<rect x="-16" y="-34" width="30" height="20" fill="#fff" transform="rotate(-8)"/>`,7);
  if(kind=='music')b+=P(130,'#5E8C8A',`<path d="M14 -36 l26 -14 v20" stroke="#3B2A22" stroke-width="4" fill="none"/>`,8)+`<text x="${x+190}" y="${fl-110-8*((t*1.2)%1)}" font-size="28" fill="${NAVY}" opacity="${.8*Math.sin(((t*1.2)%1)*Math.PI)}">♪</text>`;
  if(kind=='cat')b+=`<rect x="${x+40}" y="${fl-40}" width="110" height="40" rx="10" fill="#7C78B8"/><g transform="translate(${x+200} ${fl}) scale(.55)">${cat(t,{})}</g>`+P(90,MUST,'',9,.9);
  if(kind=='kids')b+=P(80,RED,'',10,.7)+P(150,TEAL,'',11,.7)+`<circle cx="${x+200}" cy="${fl-14-30*Math.abs(sn(t,3))}" r="12" fill="${MUST}"/>`;
  if(kind=='him')b+=`<rect x="${x+30}" y="${fl-44}" width="120" height="44" rx="10" fill="#7E879F"/>`;
 });
 // kat ayiriciler
 for(let r=1;r<NF;r++)b+=`<rect x="${BX-24}" y="${BY+r*FH-12}" width="${FW*NC+48}" height="12" fill="#B0634A"/>`;
 for(let c=1;c<NC;c++)b+=`<rect x="${BX+c*FW-8}" y="${BY}" width="16" height="${FH*NF}" fill="#B0634A"/>`;
 // eski araba (sokakta)
 b+=`<g transform="translate(${BX+FW*NC-40} ${BY+FH*NF+30})" filter="url(#aCut)"><path d="M-110 0 q0 -24 18 -28 l36 -6 l34 -30 h70 l28 30 l20 4 q14 4 14 30Z" fill="#9C3F33"/><circle cx="-70" cy="2" r="18" fill="#222"/><circle cx="60" cy="2" r="18" fill="#222"/><path d="M-50 -38 h44 v28 h-60Z M4 -38 h46 l24 28 h-70Z" fill="#B7C6E6"/></g>`;
 s+=`<g opacity="${cl(k*1.6)}" transform="translate(0 ${(1-k)*50})">${b}</g>`;
 // Kemal: alt orta daire
 const hk=pop(t,K.s1_char,.8);const hx=BX+FW*1+150,hy=BY+FH*(NF-1)+FH-28;
 if(hk>0)s+=`<g transform="translate(${hx} ${hy-160*.42+(1-hk)*30}) scale(${.42*hk})">${kemal(t,{expr:t>K.s1_bar2+.2?'smile':'calm',arm:t>K.s1_bar2+.2&&t<5.2?'wave':'down'})}</g>`;
 {const n=note(t,1.3,hx-250,hy+80,'işte o ↗',{r:-3,fs:40,tape:SAGE});s+=O.lite?`<g opacity="${1-lin(t,2.5,2.9)}">${n}</g>`:n;}
 s+=reveal(t,.5,1.2,110,150,'Hepinizin çevresinde vardır…',72,{w:950});
 s+=rise(t,K.s1_bar1-.3,`<g transform="translate(110 260) rotate(-3)"><g filter="url(#aPaper)"><rect width="540" height="400" fill="${PAPER}"/></g><rect width="540" height="400" fill="url(#ePap)"/>
  <rect width="540" height="62" fill="${NAVY}"/><text x="28" y="42" font-family="JetBrains Mono" font-size="22" letter-spacing="5" fill="${CREAM}">MAAŞ BORDROSU</text>
  ${(()=>{const w1=160*eo(lin(t,K.s1_bar1,K.s1_bar1+.7)),w2=430*eo(lin(t,K.s1_bar2,K.s1_bar2+1));
   return `<text x="28" y="130" font-family="Space Grotesk" font-weight="500" font-size="24" fill="#555">Ortalama</text><rect x="28" y="146" width="${w1}" height="46" rx="6" fill="#B9C6D6" filter="url(#aCut)"/>
   <text x="28" y="252" font-family="Space Grotesk" font-weight="700" font-size="24" fill="${NAVY}">Kemal</text><rect x="28" y="268" width="${w2}" height="46" rx="6" fill="${SAGE}" filter="url(#aCut)"/><rect x="28" y="268" width="${w2}" height="46" rx="6" fill="url(#aDots)" opacity=".6"/>`})()}
  <text x="28" y="372" font-family="JetBrains Mono" font-size="16" letter-spacing="3" fill="#999">ÖRNEK KARAKTER</text></g>`,80);
 if(!O.lite)s+=note(t,K.s1_note,520,680,'çok üstünde!',{r:-6,fs:44,c:RED,tape:'#F4A28C'});
 return sv(s,'#F1E3CC')}

// ============ ODA (sahne 2,3,5'te) ============
function room(t,I,o={}){const R=560;
 I.shadow(0,0,R,R,.22);
 I.box(0,0,-30,R,R,30,'#D8B48E');
 // tahta zemin cizgileri
 for(let i=1;i<8;i++)I.poly([[i*70,0,0.5],[i*70+2,0,0.5],[i*70+2,R,0.5],[i*70,R,0.5]],'#C39A72');
 // hali
 I.poly([[150,180,1],[440,180,1],[440,450,1],[150,450,1]],TERRA);I.tex([[150,180,1],[440,180,1],[440,450,1],[150,450,1]],.8);
 I.poly([[175,205,2],[415,205,2],[415,425,2],[175,425,2]],'none','stroke="'+CREAM+'" stroke-width="4" stroke-dasharray="14 10"');
 // duvarlar
 const wl=o.cold?'#B7C2D8':'#E9D2B4',wr=o.cold?'#C9D2E4':'#F1DEC4';
 I.poly([[0,0,0],[0,R,0],[0,R,440],[0,0,440]],wl);I.tex([[0,0,0],[0,R,0],[0,R,440],[0,0,440]],.7);
 I.poly([[0,0,0],[R,0,0],[R,0,440],[0,0,440]],wr);I.tex([[0,0,0],[R,0,0],[R,0,440],[0,0,440]],.7);
 // duvar kagidi deseni (sol)
 for(let j=0;j<5;j++)for(let i=0;i<6;i++){const [a,b]=I.P(0,40+i*90+(j%2)*45,60+j*80);I.add(`<circle cx="${a}" cy="${b}" r="${3}" fill="#fff" opacity=".35"/>`)}
 I.box(-18,0,0,18,R,456,'#C9A27F',{tex:false});I.box(-18,-18,0,R+18,18,456,'#D4B08C',{tex:false});
 // pencere + sokak
 I.poly([[290,0,150],[510,0,150],[510,0,370],[290,0,370]],o.cold?'#41507A':'#6A86B8');
 {const sky=I.P(400,0,330);I.add(`<circle cx="${sky[0]+30}" cy="${sky[1]-10}" r="14" fill="#F7EFD0" opacity=".9"/>`);
  for(let i=0;i<14;i++){const sx=295+((i*41)%210),sz=365-((t*28+i*37)%200);const [a,b]=I.P(sx,0,sz);I.add(`<circle cx="${a}" cy="${b}" r="${1.4+(i%3)}" fill="#fff" opacity=".85"/>`)}
  // karsi bina
  I.poly([[300,0,150],[360,0,150],[360,0,270],[300,0,270]],'#2F3A5C');I.poly([[440,0,150],[505,0,150],[505,0,240],[440,0,240]],'#2A3454');
  for(const [wx,wz] of [[312,230],[336,200],[452,200],[480,220]]){I.poly([[wx,0,wz],[wx+12,0,wz],[wx+12,0,wz+14],[wx,0,wz+14]],'#FFD98A')}
  // eski araba
  const cx=330;I.poly([[cx,0,160],[cx+8,0,184],[cx+40,0,190],[cx+58,0,212],[cx+112,0,212],[cx+132,0,192],[cx+158,0,186],[cx+160,0,160]],'#9C3F33');
  const [w1x,w1y]=I.P(cx+30,0,162),[w2x,w2y]=I.P(cx+128,0,162);I.add(`<circle cx="${w1x}" cy="${w1y}" r="${9}" fill="#1d1b2a"/><circle cx="${w2x}" cy="${w2y}" r="9" fill="#1d1b2a"/>`);
  I.poly([[cx+62,0,196],[cx+86,0,196],[cx+86,0,208],[cx+64,0,208]],'#B7C6E6');I.poly([[cx+90,0,196],[cx+116,0,196],[cx+108,0,208],[cx+90,0,208]],'#B7C6E6');
  // yayalar
  const px=290+((t*35)%240);if(px<505){I.at(px,0,152,`<g transform="scale(.55)">${tiny(TERRA,'',t,9)}</g>`)}}
 I.poly([[286,0,146],[514,0,146],[514,0,374],[286,0,374]],'none','stroke="#FBF6EC" stroke-width="10"');
 I.poly([[400,0,150],[400,0,370]],'none','stroke="#FBF6EC" stroke-width="7"');I.poly([[290,0,260],[510,0,260]],'none','stroke="#FBF6EC" stroke-width="7"');
 if(o.cold){for(const [fx,fz] of [[292,152],[508,152],[292,368],[508,368]]){const [a,b]=I.P(fx,0,fz);I.add(`<circle cx="${a}" cy="${b}" r="22" fill="#fff" opacity=".55" filter="url(#soft6)"/>`)}}
 // perde
 I.poly([[250,0,120],[290,0,120],[290,0,390],[250,0,390]],TERRA);I.poly([[256,0,120],[262,0,120],[262,0,390],[256,0,390]],sh(TERRA,-.15));
 // arka duvar: cerceveler
 I.poly([[60,0,250],[140,0,250],[140,0,340],[60,0,340]],PAPER);I.poly([[68,0,258],[132,0,258],[132,0,332],[68,0,332]],SAGE);
 I.poly([[160,0,280],[220,0,280],[220,0,330],[160,0,330]],PAPER);I.poly([[166,0,286],[214,0,286],[214,0,324],[166,0,324]],MUST);
 // sol duvar: takvim (kartpostal) + kombi
 I.poly([[0,380,250],[0,470,250],[0,470,350],[0,380,350]],PAPER);I.poly([[0,380,330],[0,470,330],[0,470,350],[0,380,350]],RED);
 I.onL(425,300,`<text x="0" y="8" text-anchor="middle" font-family="Fraunces" font-weight="900" font-size="30" fill="${NAVY}">2019</text><text x="0" y="-26" text-anchor="middle" font-family="JetBrains Mono" font-size="11" fill="#777">SON TATİL</text>`);
 if(o.strike!=null){const k=eio(lin(t,o.strike,o.strike+.4));if(k>0){const p1=I.P(0,388,282),p2=I.P(0,462,312);I.add(`<line x1="${p1[0]}" y1="${p1[1]}" x2="${mix(p1[0],p2[0],k)}" y2="${mix(p1[1],p2[1],k)}" stroke="${RED}" stroke-width="5" stroke-linecap="round"/>`)}}
 I.box(0,130,200,40,100,140,'#FBF8F2');
 I.onL(180,300,`<rect x="-26" y="-16" width="52" height="28" rx="6" fill="#26244a"/><text x="0" y="6" text-anchor="middle" font-family="JetBrains Mono" font-size="17" fill="${(o.temp||17)>19.5?'#FFB27A':'#7FD4FF'}">${Math.round(o.temp||17)}°</text>`);
 I.poly([[8,150,130],[8,158,130],[8,158,200],[8,150,200]],'#B9B0A6');I.poly([[8,200,130],[8,208,130],[8,208,200],[8,200,200]],'#B9B0A6');
 // raf + bitkiler + kumbara
 I.box(0,250,240,46,110,10,'#B98D6E');I.box(10,262,250,26,26,30,TERRA);I.at(23,275,280,`<g transform="rotate(${5*sn(t,1.3)})"><ellipse cx="-8" cy="-18" rx="9" ry="22" fill="${SAGE}"/><ellipse cx="9" cy="-22" rx="9" ry="24" fill="${sh(SAGE,-.2)}"/></g>`);
 I.box(10,312,250,28,36,24,'#E9A0A8');
 // buyuk bitki
 I.box(470,40,0,50,50,50,TERRA);I.at(495,65,50,`<g transform="rotate(${3*sn(t,1.1)})"><ellipse cx="-24" cy="-50" rx="18" ry="50" fill="${SAGE}" transform="rotate(-20)"/><ellipse cx="22" cy="-56" rx="18" ry="54" fill="${sh(SAGE,-.18)}" transform="rotate(18)"/><ellipse cx="0" cy="-70" rx="16" ry="56" fill="${sh(SAGE,.1)}"/></g>`);
 // lamba
 I.shadow(470,300,40,40,.25);I.box(480,310,0,20,20,8,'#3B3858');I.box(487,317,8,6,6,250,'#3B3858');
 {const [a,b]=I.P(490,320,280);I.add(`<path d="M${a-36},${b} L${a+36},${b} L${a+22},${b-46} L${a-22},${b-46}Z" fill="${MUST}"/>`);if(o.lamp){I.add(`<circle cx="${a}" cy="${b+20}" r="110" fill="#FFD98A" opacity=".3" filter="url(#soft)"/>`)}}
 // koltuk
 I.shadow(60,190,150,300,.3);I.box(60,190,0,150,300,70,'#5E8C8A');I.box(60,190,70,42,300,90,'#6E9C99');I.box(60,180,0,150,26,112,'#6E9C99');I.box(60,476,0,150,26,112,'#6E9C99');
 // sehpa + catlak telefon + cay
 I.shadow(260,260,120,170,.25);I.box(260,260,52,120,170,12,'#C98B62');for(const [lx,ly] of [[268,268],[364,268],[268,414],[364,414]])I.box(lx,ly,0,8,8,52,'#A8704C');
 I.box(296,320,64,34,64,4,'#1e1c30',{tex:false,edge:false});
 {const pp=[I.P(302,326,68),I.P(322,348,68),I.P(312,366,68),I.P(334,380,68)];I.add(`<polyline points="${pp.map(p=>p.join(',')).join(' ')}" fill="none" stroke="#dfe6ff" stroke-width="1.6"/>`)}
 I.box(336,420,64,16,16,22,'#F4EEE6');{const [a,b]=I.P(344,428,90);I.add(`<g transform="translate(${a} ${b}) scale(.6)">${steam(t,0,0,1)}</g>`)}
}
function e2(lt,t,_d,O={}){let s='';const I=Iso(1290,420,.74);I.s=.74;room(t,I,{strike:K.s2_strike,lamp:0});
 // Kemal koltukta + kedi
 const [a,b]=I.P(130,330,70);I.add(`<g transform="translate(${a} ${b}) scale(.33)">${kemal(t,{sit:1,expr:'calm',arm:'tea'})}</g>`);
 const [c1,c2]=I.P(140,450,70);I.add(`<g transform="translate(${c1} ${c2}) scale(.36)">${cat(t,{curl:1})}</g>`);
 s+=I.get();
 // hesap cuzdani (vadesiz)
 const cnt=4850000*eio(lin(t,K.s2_c0,K.s2_c1));
 s+=rise(t,K.s2_card,`<g transform="translate(110 250) rotate(-4)"><g filter="url(#aPaper)"><rect width="300" height="420" fill="${GREEN}"/><rect x="300" width="300" height="420" fill="${PAPER}"/></g>
  <rect width="300" height="420" fill="url(#eKnit)" opacity=".35"/><text x="150" y="170" text-anchor="middle" font-family="Fraunces" font-weight="900" font-size="38" fill="${CREAM}">HESAP</text><text x="150" y="214" text-anchor="middle" font-family="Fraunces" font-weight="900" font-size="38" fill="${CREAM}">CÜZDANI</text><circle cx="150" cy="290" r="34" fill="none" stroke="${MUST}" stroke-width="4"/><text x="150" y="302" text-anchor="middle" font-family="Fraunces" font-weight="900" font-size="34" fill="${MUST}">₺</text>
  <rect x="300" width="300" height="420" fill="url(#ePap)"/>${[...Array(8)].map((_,i)=>`<line x1="320" y1="${70+i*44}" x2="580" y2="${70+i*44}" stroke="#c9b9a0" stroke-width="1.5"/>`).join('')}
  <text x="322" y="52" font-family="JetBrains Mono" font-size="15" letter-spacing="3" fill="#8a7a66">BAKİYE · örnek</text>
  <text x="322" y="132" font-family="Fraunces" font-weight="900" font-size="50" fill="${GREEN}" letter-spacing="-1">${TL(cnt)}</text>
  <text x="322" y="220" font-family="JetBrains Mono" font-size="17" fill="#6a5a46">harcama: −₺38.400</text><text x="322" y="264" font-family="JetBrains Mono" font-size="17" fill="#6a5a46">gelen:  +₺1.290.000</text><text x="322" y="308" font-family="JetBrains Mono" font-size="17" fill="#6a5a46">tatil:   ₺0</text>
  <path d="M300 0 V420" stroke="#00000022" stroke-width="6"/></g>`,90);
 const sk=pop(t,K.s2_stamp,.35);if(sk>0)s+=`<g transform="translate(600 640) rotate(-12) scale(${2-sk})" opacity="${cl(sk*1.5)*.85}"><circle r="56" fill="none" stroke="${RED}" stroke-width="5"/><text y="10" text-anchor="middle" font-family="Space Grotesk" font-weight="700" font-size="26" fill="${RED}" letter-spacing="2">HEP</text><text y="34" text-anchor="middle" font-family="Space Grotesk" font-weight="700" font-size="16" fill="${RED}" letter-spacing="2">BURADA</text></g>`;
 // etiketler (ip + not)
 const tagTo=(t0,p,x,y,txt,r)=>{const k=pop(t,t0,.6);if(k<=0)return'';return `<line x1="${p[0]}" y1="${p[1]}" x2="${mix(p[0],x,k)}" y2="${mix(p[1],y,k)}" stroke="${NAVY}" stroke-width="2.5" stroke-dasharray="6 5"/><circle cx="${p[0]}" cy="${p[1]}" r="7" fill="${RED}"/>`+note(t,t0+.1,x,y,txt,{r,fs:36})};
 const W=(a,b,x)=>O.lite?`<g opacity="${1-lin(t,b,b+.35)}">${x}</g>`:x;
 s+=W(0,K.s2_phone-.05,tagTo(K.s2_car,I.P(400,0,190),1720,300,'2011 model',4));
 s+=W(0,K.s2_trip-.05,tagTo(K.s2_phone,I.P(312,352,68),1560,860,'ekran çatlak',-3));
 s+=tagTo(K.s2_trip,I.P(0,425,300),860,190,'son tatil: 2019',-4);
 return sv(s,'#EFE0C8')}
function e3(lt,t,_d,O={}){let s='';const v=mix(22,17,eio(lin(t,K.s3_c0,K.s3_c1)));
 // fayans duvar
 for(let j=0;j<10;j++)for(let i=0;i<18;i++)s+=`<rect x="${i*110+(j%2)*55-40}" y="${j*110}" width="106" height="106" rx="6" fill="${(i+j)%3?'#DCE6EC':'#D3DEE6'}"/>`;
 s+=`<rect width="1920" height="1080" fill="url(#ePap)" opacity=".6"/>`;
 // kombi (kagit 3B kutu, onden)
 const k=pop(t,K.s3_dial,.8);
 s+=`<g transform="translate(560 ${130+(1-k)*80})" opacity="${cl(k*2)}"><g filter="url(#aCut)"><rect x="0" y="0" width="520" height="680" rx="26" fill="#FBF8F2"/><path d="M520 26 l40 -26 v680 l-40 0Z" fill="#E4DDD2"/></g><rect width="520" height="680" rx="26" fill="url(#ePap)"/>
  <rect x="70" y="90" width="380" height="200" rx="22" fill="#26244a"/>
  <text x="260" y="236" text-anchor="middle" font-family="JetBrains Mono" font-weight="500" font-size="150" fill="${v>19.5?'#FFB27A':'#7FD4FF'}" filter="url(#glow)">${Math.round(v)}°</text>
  ${(()=>{const fs=mix(1,.3,eio(lin(t,K.s3_c0,K.s3_c1)));return `<g transform="translate(130 400) scale(${fs})"><path d="M0 -50 C26 -16 34 10 0 36 C-34 10 -26 -16 0 -50Z" fill="#FF9466"/><path d="M0 -14 C12 2 14 14 0 26 C-14 14 -12 2 0 -14Z" fill="#FFD36E"/></g>`})()}
  <g transform="translate(330 400) rotate(${mix(40,-60,eio(lin(t,K.s3_c0,K.s3_c1)))})"><circle r="70" fill="#EDE6DA" filter="url(#aCut)"/><circle r="56" fill="#F7F2EA"/><rect x="-6" y="-60" width="12" height="40" rx="6" fill="${RED}"/></g>
  <text x="330" y="510" text-anchor="middle" font-family="JetBrains Mono" font-size="18" letter-spacing="4" fill="#999">ISI</text>
  <rect x="80" y="680" width="24" height="120" fill="#B9B0A6"/><rect x="200" y="680" width="24" height="120" fill="#B9B0A6"/><rect x="380" y="680" width="24" height="120" fill="#B9B0A6"/></g>`;
 // Kemal battaniyede + kedi
 const ck=pop(t,11.8,.8);
 s+=`<g transform="translate(1440 ${800+(1-ck)*200})"><g transform="scale(1.45)">${kemal(t,{expr:t>K.s3_c0+.6?'shiver':'worry',hat:1,shiver:1,breath:1,arm:'down'})}</g>
  <g filter="url(#aCut)"><path d="M-140 60 Q-160 -40 -60 -52 Q0 -30 60 -52 Q160 -40 150 60 L160 200 L-150 200Z" fill="${PLUM}"/></g><path d="M-140 60 Q-160 -40 -60 -52 Q0 -30 60 -52 Q160 -40 150 60 L160 200 L-150 200Z" fill="url(#eKnit)"/><path d="M-60 -52 Q0 -30 60 -52" stroke="${sh(PLUM,-.25)}" stroke-width="6" fill="none"/><circle cx="-30" cy="-34" r="16" fill="#E9B48E"/><circle cx="30" cy="-34" r="16" fill="#E9B48E"/>
  <g transform="translate(160 120) scale(.9)">${cat(t,{shiver:1,breath:1})}</g></g>`;
 // kar
 for(let i=0;i<24;i++){const x=(i*157)%1920,y=((t*(40+i%5*10)+i*77)%1160)-40;s+=`<circle cx="${x+12*sn(t,.7,i)}" cy="${y}" r="${3+i%3}" fill="#fff" opacity=".8"/>`}
 s+=reveal(t,K.s3_note,.9,110,170,'fatura az gelsin diye…',74,{w:900});
 if(!O.lite)s+=note(t,K.s3_c0+.4,300,880,'22° → 17°',{r:-5,fs:44,bg:'#DDEBF5',tape:'#9CC3DD',c:'#2E5D8A'});
 return sv(s,'#DCE6EC')}
function e4(lt,t,_d,O={}){let s='';
 s+=reveal(t,K.s4_note,.9,110,170,'parası olduğu hâlde…',72,{w:900});
 // terazi
 const tilt=eio(lin(t,15.6,16.6))*(-14)+3*sn(t,1.3)*eo(lin(t,16.6,17.2));
 s+=`<g transform="translate(${O.lite?960:860} 300)"><g filter="url(#aCut)"><rect x="-14" y="0" width="28" height="520" fill="#B98D6E"/><path d="M-120 520 h240 l-30 -40 h-180Z" fill="#9C7356"/><circle cx="0" cy="0" r="22" fill="${MUST}"/></g>
  <g transform="rotate(${tilt})"><rect x="-380" y="-10" width="760" height="20" rx="10" fill="#9C7356" filter="url(#aCut)"/>
   <g transform="translate(-360 0) rotate(${-tilt})"><path d="M0 0 L-90 200 M0 0 L90 200" stroke="${NAVY}" stroke-width="3"/><path d="M-120 200 h240 q-20 50 -120 50 q-100 0 -120 -50Z" fill="#C9A27F" filter="url(#aCut)"/>
    ${[...Array(6)].map((_,i)=>`<ellipse cx="${-50+(i%3)*50}" cy="${190-Math.floor(i/3)*22}" rx="30" ry="11" fill="${MUST}" stroke="${sh(MUST,-.3)}" stroke-width="2"/>`).join('')}
    <g transform="translate(0 80) rotate(-6)" filter="url(#aCut)"><rect x="-70" y="0" width="140" height="70" fill="${PAPER}"/><text x="0" y="46" text-anchor="middle" font-family="Fraunces" font-weight="900" font-size="34" fill="${GREEN}">HESAP</text></g></g>
   <g transform="translate(360 0) rotate(${-tilt})"><path d="M0 0 L-90 200 M0 0 L90 200" stroke="${NAVY}" stroke-width="3"/><path d="M-120 200 h240 q-20 50 -120 50 q-100 0 -120 -50Z" fill="#C9A27F" filter="url(#aCut)"/>
    <g transform="translate(-50 186) rotate(-8)"><rect x="-18" y="-34" width="36" height="62" rx="7" fill="#1e1c30"/><path d="M-10 -22 l12 16 l-6 12 l10 14" stroke="#dfe6ff" stroke-width="1.6" fill="none"/></g>
    <g transform="translate(40 190)"><path d="M-40 10 q0 -10 10 -12 l12 -2 l14 -14 h24 l12 14 l8 2 q8 2 8 12Z" fill="#9C3F33"/><circle cx="-24" cy="12" r="7" fill="#222"/><circle cx="26" cy="12" r="7" fill="#222"/></g>
    <g transform="translate(0 80) rotate(5)" filter="url(#aCut)"><rect x="-70" y="0" width="140" height="70" fill="${PAPER}"/><text x="0" y="46" text-anchor="middle" font-family="Fraunces" font-weight="900" font-size="34" fill="${RED}">HAYAT</text></g></g>
  </g></g>`;
 if(!O.lite){s+=`<g transform="translate(1530 860) scale(1.15)">${kemal(t,{expr:'think',arm:'scratch',look:-1})}</g>`;
 s+=`<g transform="translate(1730 990) scale(1.15)">${cat(t,{})}</g>`;
 const qk=pop(t,K.s4_q,.7);if(qk>0)s+=`<g transform="translate(1600 470) rotate(${8*sn(t,2)}) scale(${qk})"><text text-anchor="middle" y="50" font-family="Fraunces" font-weight="900" font-size="170" fill="${MUST}" stroke="${NAVY}" stroke-width="5" filter="url(#aCut)">?</text></g>`;
 s+=note(t,K.s4_r,440,820,'zengin mi?',{r:-5,fs:56,bg:'#DCEBD2',tape:SAGE,c:GREEN});
 s+=note(t,K.s4_f,1250,820,'fakir mi?',{r:4,fs:56,bg:'#F7D9CF',tape:'#F4A28C',c:RED});}
 return sv(s,'#F1E3CC')}
function e5(lt,t,_d,O={}){let s='';
 // iki maket: sol hesap (sicak, altin), sag hayat (soguk oda)
 const lk=pop(t,K.s5_l,.9),rk=pop(t,K.s5_r,.9);
 if(lk>0){const I=Iso(470,500+(1-lk)*60,.62);
  I.shadow(0,0,400,400,.3);I.box(0,0,-30,400,400,30,'#E6C27A');
  I.poly([[0,0,0],[0,400,0],[0,400,320],[0,0,320]],'#F6DFA6');I.tex([[0,0,0],[0,400,0],[0,400,320],[0,0,320]]);I.poly([[0,0,0],[400,0,0],[400,0,320],[0,0,320]],'#FBE9BC');I.tex([[0,0,0],[400,0,0],[400,0,320],[0,0,320]]);
  // kasa
  I.box(60,40,0,150,120,190,'#6E7C8C');{const [a,b]=I.P(135,160,95);I.add(`<g transform="translate(${a} ${b}) scale(.62)"><circle r="34" fill="#C9D2DC" stroke="#4A5562" stroke-width="5"/><g transform="rotate(${t*40})"><rect x="-4" y="-30" width="8" height="24" fill="#4A5562"/></g></g>`)}
  // altin yiginlari
  for(let i=0;i<5;i++)for(let j=0;j<(5-i%3);j++){const [a,b]=I.P(250+(i%2)*60,200+Math.floor(i/2)*60,j*12);I.add(`<ellipse cx="${a}" cy="${b}" rx="${22}" ry="${11}" fill="${MUST}" stroke="${sh(MUST,-.3)}" stroke-width="2"/>`)}
  {const [a,b]=I.P(200,200,240);I.add(`<circle cx="${a}" cy="${b}" r="${150+6*sn(t,2)}" fill="#FFE08A" opacity=".35" filter="url(#soft)"/>`);
   for(let i=0;i<6;i++){const p=((t*.5+i/6)%1);I.add(`<path d="M0 -8 L2 -2 L8 0 L2 2 L0 8 L-2 2 L-8 0 L-2 -2Z" transform="translate(${a-120+i*45} ${b+60-p*120}) scale(${1.4*Math.sin(p*Math.PI)})" fill="#fff"/>`)}}
  s+=`<g opacity="${cl(lk*2)}">${I.get()}</g>`;
  s+=`<g opacity="${cl(lk*2)}"><text x="200" y="150" font-family="Fraunces" font-style="italic" font-size="52" fill="${NAVY}">Hesabına bakarsan…</text></g>`;
  s+=note(t,K.s5_lw,330,900,'₺4.850.000 · örnek',{r:-3,fs:46,c:GREEN,font:'Fraunces',w:480});
  if(!O.lite)s+=note(t,K.s5_lw+.35,640,250,'zengin.',{r:-6,fs:64,bg:'#DCEBD2',tape:SAGE,c:GREEN})}
 if(rk>0){const I=Iso(1400,500+(1-rk)*60,.5);I.s=.5;room(t,I,{cold:1,strike:-1,temp:17});
  const [a,b]=I.P(130,330,70);I.add(`<g transform="translate(${a} ${b}) scale(.25)">${kemal(t,{sit:1,expr:'worry',hat:1,breath:1})}</g>`);
  const [c1,c2]=I.P(140,450,70);I.add(`<g transform="translate(${c1} ${c2}) scale(.28)">${cat(t,{curl:1,shiver:1})}</g>`);
  s+=`<g opacity="${cl(rk*2)}">${I.get()}</g>`;
  s+=`<g opacity="${cl(rk*2)}"><text x="1150" y="150" font-family="Fraunces" font-style="italic" font-size="52" fill="${NAVY}">Hayatına bakarsan…</text></g>`;
  if(!O.lite)s+=note(t,K.s5_h,1640,880,'hmm…?',{r:4,fs:58,bg:'#DDEBF5',tape:'#9CC3DD',c:'#2E5D8A'})}
 // orta ayrim cizgisi (kagit yirtigi)
 s+=`<path d="M960 120 l-10 80 l14 90 l-12 100 l10 110 l-14 120 l12 110 l-8 120" stroke="${NAVY}" stroke-width="3" stroke-dasharray="10 8" fill="none" opacity="${.5*fd(t,K.s5_r)}"/>`;
 return sv(s,'#F1E3CC')}
function e6(lt,t,_d,O={}){let s='';
 // mantar pano
 s+=`<rect x="80" y="70" width="1760" height="860" rx="18" fill="#B9875C" filter="url(#aCut)"/><rect x="80" y="70" width="1760" height="860" rx="18" fill="url(#eCork)"/><rect x="80" y="70" width="1760" height="860" rx="18" fill="none" stroke="#7A5233" stroke-width="18"/>`;
 // fotograflar + ipler
 const pins=[[330,250,'2011',-6,K.s6_band+.2],[1600,240,'çatlak',5,K.s6_band+.35],[330,700,'17°',4,K.s6_band+.5],[1600,700,'2019',-5,K.s6_band+.65]];
 const cen=[960,470];
 for(const [x,y,txt,r,t0] of (O.lite?[]:pins)){const k=pop(t,t0,.6);if(k<=0)continue;const lk=eio(lin(t,t0+.3,t0+.8));
  s+=`<line x1="${x}" y1="${y-60}" x2="${mix(x,cen[0],lk)}" y2="${mix(y-60,cen[1],lk)}" stroke="${RED}" stroke-width="3"/>`;
  s+=`<g transform="translate(${x} ${y+(1-k)*-50}) rotate(${r})" opacity="${cl(k*2)}"><g filter="url(#aCut)"><rect x="-110" y="-120" width="220" height="230" fill="${PAPER}"/></g><rect x="-94" y="-104" width="188" height="150" fill="${['#D9C7A8','#5d7a92','#DCE6EC','#F6D86B'][pins.findIndex(p=>p[2]==txt)]}"/>
   <text x="0" y="90" text-anchor="middle" font-family="Caveat" font-weight="700" font-size="44" fill="${NAVY}">${txt}</text><circle cx="0" cy="-120" r="11" fill="${RED}"/></g>`}
 // baslik seridi
 const bk=eo(lin(t,K.s6_title-.1,K.s6_title+.6));
 s+=`<g transform="translate(960 470) rotate(-2) scale(${.6+.4*bk})" opacity="${cl(bk*1.5)}"><g filter="url(#aPaper)"><rect x="-720" y="-100" width="1440" height="200" fill="${NAVY}"/></g>
  ${(()=>{const T='VARLIK İÇİNDE YOKLUK';const ctx=document.createElement('canvas').getContext('2d');ctx.font='900 96px Fraunces';const ws=[...T].map(c=>ctx.measureText(c).width+3);const tw=ws.reduce((a,b)=>a+b,0);let cx=-tw/2,o='';
   [...T].forEach((ch,i)=>{const k=pop(t,K.s6_title+.15+i*.03,.55);if(ch!=' '&&k>0)o+=`<text x="${cx+ws[i]/2}" y="${40-(1-k)*60}" text-anchor="middle" font-family="Fraunces" font-weight="900" font-size="96" fill="${CREAM}" opacity="${cl(k*2)}" transform="rotate(${(1-k)*(i%2?10:-10)} ${cx+ws[i]/2} 20)">${ch}</text>`;cx+=ws[i]});return o})()}</g>`;
 s+=note(t,K.s6_band+.1,960,300,'bugünün konusu',{r:3,fs:40,bg:MUST,tape:CREAM});
 s+=note(t,K.s6_sub,900,660,'parası olduğu hâlde yokluk içindeymiş gibi yaşamak',{r:-1.5,fs:44,w:1000});
 // psikoloji notu + beyin cizimi
 const pk=O.lite?0:pop(t,K.s6_psy,.6);if(pk>0)s+=`<g transform="translate(1300 820) rotate(${6-(1-pk)*20}) scale(${.78*pk})"><g filter="url(#aCut)"><rect x="-150" y="-130" width="300" height="260" fill="#F6D86B"/></g><rect x="-150" y="-130" width="300" height="260" fill="url(#aDotsW)"/><circle cx="0" cy="-130" r="11" fill="${RED}"/>
  <path d="M-46 -30 q-14 -40 20 -50 q16 -24 44 -6 q34 -6 36 26 q24 20 0 44 q-4 30 -40 26 q-24 18 -44 -4 q-34 0 -16 -36Z" fill="#F4A8B4" stroke="${NAVY}" stroke-width="4"/><path d="M-20 -40 q14 10 0 26 M14 -50 q-6 20 10 30 M-6 6 q16 -6 24 8" stroke="${NAVY}" stroke-width="3" fill="none"/>
  <text x="0" y="76" text-anchor="middle" font-family="Caveat" font-weight="700" font-size="44" fill="${NAVY}">psikoloji</text><text x="0" y="114" text-anchor="middle" font-family="Caveat" font-weight="700" font-size="44" fill="${NAVY}">ne diyor?</text></g>`;
 return sv(s,'#EDDCC2')}
function cap(txt,a){return `<div class="capE" style="opacity:${a};transform:translate(-50%,${(1-a)*12}px) rotate(-.5deg)"><span class="tp l"></span>${txt}<span class="tp r"></span></div>`}
window.E_PARTS={e1,e2,e3,e4,e5,e6,cap,sv,kemal,cat,note,reveal,rise,Iso,room,sh};
STYLES.E={scenes:[e1,e2,e3,e4,e5,e6],cap,overlay:()=>'<div class="grainA"></div><div class="vigE"></div>',drift:[-10,-12,8,0,0,6]};
})();
