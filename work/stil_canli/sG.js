// TARZ G: sade kagit + izometrik, yeni karakter (Elif), maskotlar az ve konusmasiz
(function(){const M=window.MASCOT,P=window.E_PARTS;
const NAVY='#22304F',CREAM='#F3EAD9',PAPER='#FBF6EC',TERRA='#D9694A',MUST='#EDB548',SAGE='#9DB58A',TEAL='#3F8C86',GREEN='#2F7A4A',RED='#C8452F',SKY='#8FB3D9';
const sv=(inner,bg)=>`<svg width="1920" height="1080" viewBox="0 0 1920 1080"><rect width="1920" height="1080" fill="${bg||'#F1E6D3'}"/><rect width="1920" height="1080" fill="url(#eFib)"/>${inner}</svg>`;
const sh=P.sh;
const fade=(t,a,b,x,d=.4)=>{const k=fd(t,a,d)*(1-eio(lin(t,b,b+d)));return k<=0?'':`<g opacity="${k}">${x}</g>`};
const popIn=(t,t0,x,y,inner,o={})=>{const k=pop(t,t0,o.d||.7);if(k<=0)return'';const out=o.t1?eio(lin(t,o.t1,o.t1+.4)):0;return `<g transform="translate(${x} ${y+(1-k)*(o.dy||50)+out*30}) scale(${(o.s||1)*(.85+.15*k)})" opacity="${cl(k*1.8)*(1-out)}">${inner}</g>`};
const card=(w,h,fill,inner='')=>`<g filter="url(#aCut)"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="14" fill="${fill||PAPER}"/></g><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="14" fill="url(#ePap)"/>${inner}`;
const hw=(x,y,txt,size,c,r=-2)=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="Caveat" font-weight="700" font-size="${size}" fill="${c||NAVY}" transform="rotate(${r} ${x} ${y})">${txt}</text>`;
const serif=(x,y,txt,size,c,o={})=>`<text x="${x}" y="${y}" text-anchor="${o.a||'middle'}" font-family="Fraunces" font-weight="${o.w||900}" ${o.i?'font-style="italic"':''} font-size="${size}" fill="${c||NAVY}" letter-spacing="${o.ls||0}">${txt}</text>`;
// --- yeni karakter: Elif ---
function elif(t,o={}){const e=o.expr||'calm';const bl=((t+.7)%3.5)<.11?.12:1;const br=1+.014*sn(t,2.3);const shv=o.shiver?1.6*sn(t,45):0;
 let brow,mouth;
 if(e=='worry'){brow='M-40 -112 q14 -8 28 -1 M12 -113 q14 -7 28 1';mouth='M-13 -48 q13 -9 26 0'}
 else if(e=='smile'){brow='M-40 -116 q14 -7 28 0 M12 -116 q14 -7 28 0';mouth='M-17 -54 q17 16 34 0'}
 else if(e=='shiver'){brow='M-40 -110 q14 -9 28 -2 M12 -112 q14 -7 28 2';mouth='M-15 -50 l5 -4 l5 4 l5 -4 l5 4 l5 -4'}
 else {brow='M-40 -114 q14 -5 28 0 M12 -114 q14 -5 28 0';mouth='M-13 -52 q13 7 26 0'}
 const blanket=o.blanket?`<g filter="url(#aCut)"><path d="M-120 -10 Q-130 -60 -50 -58 Q0 -40 50 -58 Q130 -60 120 -10 L130 150 L-130 150Z" fill="#7A9CC6"/></g><path d="M-120 -10 Q-130 -60 -50 -58 Q0 -40 50 -58 Q130 -60 120 -10 L130 150 L-130 150Z" fill="url(#eKnit)"/><circle cx="-26" cy="-40" r="15" fill="#E7AE8A"/><circle cx="26" cy="-40" r="15" fill="#E7AE8A"/>`:'';
 return `<g transform="translate(${shv} 0)"><g filter="url(#aCut)">
 ${o.blanket?'':`<path d="M-30 74 L-34 150 L-6 150 L-4 78Z" fill="#2F3D5A"/><path d="M6 78 L8 150 L36 150 L32 74Z" fill="#2A3753"/><ellipse cx="-22" cy="154" rx="22" ry="9" fill="#E9E1D3"/><ellipse cx="24" cy="154" rx="22" ry="9" fill="#E9E1D3"/>`}
 <g transform="translate(0 76) scale(1 ${br}) translate(0 -76)">
 <path d="M-58 -8 Q-60 -30 -28 -34 L28 -34 Q60 -30 58 -8 L64 82 Q64 92 52 92 L-52 92 Q-64 92 -64 82Z" fill="${TEAL}"/><path d="M-58 -8 Q-60 -30 -28 -34 L28 -34 Q60 -30 58 -8 L64 82 Q64 92 52 92 L-52 92 Q-64 92 -64 82Z" fill="url(#eKnit)"/>
 <path d="M-14 -34 L0 -10 L14 -34Z" fill="#F4EEE4"/><circle cx="0" cy="10" r="4" fill="${MUST}"/><circle cx="0" cy="34" r="4" fill="${MUST}"/><circle cx="0" cy="58" r="4" fill="${MUST}"/>
 ${o.arm=='wave'?`<g transform="rotate(${10*sn(t,6)} 52 -10)"><path d="M54 -10 Q110 -40 104 -116 L84 -116 Q86 -56 40 -14Z" fill="${sh(TEAL,-.1)}"/><circle cx="94" cy="-126" r="13" fill="#E7AE8A"/></g>`:`<path d="M54 -12 Q86 40 74 90 L54 92 Q60 46 42 6Z" fill="${sh(TEAL,-.1)}"/><circle cx="64" cy="96" r="12" fill="#E7AE8A"/>`}
 <path d="M-54 -12 Q-86 40 -74 90 L-54 92 Q-60 46 -42 6Z" fill="${sh(TEAL,-.1)}"/><circle cx="-64" cy="96" r="12" fill="#E7AE8A"/>
 </g>${blanket}
 <g transform="rotate(${1.5*sn(t,1.1)} 0 -40)">
 <path d="M-74 -96 Q-82 -10 -46 -8 L46 -8 Q82 -10 74 -96Z" fill="#4A2C20"/>
 <rect x="-14" y="-56" width="28" height="22" fill="#DDA07E"/>
 <ellipse cx="0" cy="-100" rx="64" ry="70" fill="#F0BE98"/>
 <ellipse cx="-34" cy="-74" rx="12" ry="7" fill="#E88B74" opacity=".45"/><ellipse cx="34" cy="-74" rx="12" ry="7" fill="#E88B74" opacity=".45"/>
 <path d="M-68 -96 Q-74 -176 0 -178 Q74 -176 68 -96 Q58 -140 18 -146 Q-10 -124 -40 -132 Q-60 -124 -68 -96Z" fill="#4A2C20"/>
 <circle cx="-64" cy="-82" r="6" fill="${MUST}"/><circle cx="64" cy="-82" r="6" fill="${MUST}"/>
 <path d="${brow}" stroke="#4A2C20" stroke-width="5.5" fill="none" stroke-linecap="round"/>
 <ellipse cx="-24" cy="-92" rx="6.5" ry="${8*bl}" fill="#2a1d16"/><ellipse cx="24" cy="-92" rx="6.5" ry="${8*bl}" fill="#2a1d16"/><circle cx="-22" cy="-95" r="2.2" fill="#fff" opacity="${bl}"/><circle cx="26" cy="-95" r="2.2" fill="#fff" opacity="${bl}"/>
 <path d="M-34 -98 l-8 -5 M34 -98 l8 -5" stroke="#2a1d16" stroke-width="3" stroke-linecap="round"/>
 <path d="M0 -84 q-6 12 3 14" stroke="#C78C68" stroke-width="4" fill="none" stroke-linecap="round"/>
 <path d="${mouth}" stroke="#A8443A" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round" transform="translate(0 6)"/>
 ${o.beanie?`<path d="M-70 -120 Q-66 -196 0 -198 Q66 -196 70 -120Z" fill="${MUST}"/><path d="M-70 -120 Q-66 -196 0 -198 Q66 -196 70 -120Z" fill="url(#eKnit)"/><rect x="-74" y="-132" width="148" height="22" rx="10" fill="${sh(MUST,-.15)}"/><circle cx="0" cy="-202" r="15" fill="${PAPER}"/>`:''}
 </g></g>${o.breath?`<g opacity="${Math.sin(((t%1.9)/1.9)*Math.PI)*.8}" transform="translate(${46+((t%1.9)/1.9)*50} ${-54-((t%1.9)/1.9)*34})"><circle r="${9+((t%1.9)/1.9)*12}" fill="#fff"/></g>`:''}</g>`}

// ---------- SAHNELER ----------
function g1(lt,t){let s='';
 // cevre: yumusak kagit disk + etrafta silik insanlar
 const dk=pop(t,.1,1);s+=`<g transform="translate(700 560) scale(${dk})"><circle r="330" fill="#EAD8BC" filter="url(#aCut)"/><circle r="330" fill="url(#ePap)"/></g>`;
 const ppl=[[360,420,TERRA],[1040,400,SAGE],[330,760,'#9C7BB0'],[1060,780,MUST]];
 ppl.forEach(([x,y,c],i)=>{s+=fade(t,.6+i*.15,2.6,`<g transform="translate(${x} ${y+4*sn(t,2,i)}) scale(1.4)" opacity=".55"><rect x="-16" y="-40" width="32" height="44" rx="14" fill="${c}"/><circle cx="0" cy="-56" r="17" fill="#E9C3A5"/></g>`)});
 s+=popIn(t,.7,700,700,elif(t,{expr:t>3.3?'smile':'calm',arm:t>.9&&t<2.4?'wave':'down'}),{s:1.35,dy:80,d:.9});
 // gelir karti (sag)
 s+=popIn(t,K.s1_bar1-.25,1420,540,card(560,420,PAPER,`${serif(-240,-140,'Aylık gelir',40,NAVY,{a:'start',w:700})}
  ${(()=>{const h1=120*eo(lin(t,K.s1_bar1,K.s1_bar1+.7)),h2=280*eo(lin(t,K.s1_bar2,K.s1_bar2+1));
   return `<rect x="-170" y="${150-h1}" width="120" height="${h1}" rx="10" fill="#C9D3E0"/><rect x="40" y="${150-h2}" width="120" height="${h2}" rx="10" fill="${SAGE}"/><rect x="40" y="${150-h2}" width="120" height="${h2}" rx="10" fill="url(#aDots)" opacity=".5"/>
   <text x="-110" y="186" text-anchor="middle" font-family="Space Grotesk" font-size="24" fill="#667">Ortalama</text><text x="100" y="186" text-anchor="middle" font-family="Space Grotesk" font-weight="700" font-size="24" fill="${NAVY}">Elif</text>`})()}`),{dy:60});
 s+=M.mascot(t,{who:'bull',ex:'happy',hR:'thumb',fx:'spark',t0:4.15,t1:5.35,x:1700,y:880,s:.62,from:'r'});
 return sv(s)}
function g2(lt,t){let s='';
 // izometrik kasa: once ortada, sonra sola kayar
 const mv=eio(lin(t,7.35,8.1));const cx=mix(960,520,mv),cy=mix(560,560,mv),sc=mix(1,.78,mv);
 const k=pop(t,K.s2_card,.8);
 const I=P.Iso(0,0,1);I.shadow(-10,-10,280,240,.25);I.box(0,0,0,260,220,250,'#5E7D8C');
 I.add((()=>{const [a,b]=I.P(130,220,125);return `<g transform="translate(${a} ${b}) scale(${I.P(1,0,0)[0]-I.P(0,0,0)[0]>0?1:1}) skewY(30)"><rect x="-90" y="-90" width="180" height="170" rx="14" fill="#466272"/><circle r="40" fill="#C9D2DC" stroke="#2F4654" stroke-width="7"/><g transform="rotate(${t*30})"><rect x="-5" y="-34" width="10" height="26" fill="#2F4654"/></g></g>`})());
 s+=`<g transform="translate(${cx} ${cy+(1-k)*60}) scale(${sc*(.85+.15*k)}) translate(-40 110)" opacity="${cl(k*2)}">${I.get()}</g>`;
 const cnt=4850000*eio(lin(t,K.s2_c0,K.s2_c1));
 s+=`<g transform="translate(${cx} ${cy-260*sc})" opacity="${cl(k*2)}">${card(470,110,PAPER,serif(0,24,TL(cnt),62,GREEN))}<text y="84" text-anchor="middle" font-family="JetBrains Mono" font-size="18" letter-spacing="4" fill="#8a7a66">HESAPTA · ÖRNEK</text></g>`;
 // hayat kartlari: tek tek, sag tarafta yan yana
 const items=[[K.s2_car,'2011 model',`<path d="M-110 20 q0 -22 16 -26 l34 -6 l32 -28 h66 l26 28 l20 4 q14 4 14 28Z" fill="#9C3F33"/><circle cx="-66" cy="22" r="17" fill="#222"/><circle cx="58" cy="22" r="17" fill="#222"/><path d="M-48 -34 h40 v26 h-56Z M4 -34 h44 l22 26 h-66Z" fill="#CFE0EE"/>`],
  [K.s2_phone,'ekran çatlak',`<rect x="-46" y="-80" width="92" height="160" rx="16" fill="#1e1c30"/><rect x="-38" y="-70" width="76" height="140" rx="9" fill="#5d7a92"/><path d="M-26 -50 L4 -10 L-10 18 L26 64 M4 -10 L32 -22" stroke="#EEF2FF" stroke-width="2.6" fill="none"/>`],
  [K.s2_trip,'son tatil',`<rect x="-80" y="-70" width="160" height="140" rx="8" fill="#F6D86B"/><text y="22" text-anchor="middle" font-family="Fraunces" font-weight="900" font-size="58" fill="${NAVY}">2019</text>`]];
 items.forEach(([t0,lab,ic],i)=>{const x=1110+i*270,y=560;s+=popIn(t,t0,x,y,card(240,320,PAPER,`<g transform="translate(0 -30) scale(.95)">${ic}</g>${P.note?'':''}<text y="118" text-anchor="middle" font-family="Caveat" font-weight="700" font-size="38" fill="${NAVY}">${lab}</text>`)+(i==2?`<g transform="translate(0 -30)">${(()=>{const k2=eio(lin(t,K.s2_strike,K.s2_strike+.4));return k2>0?`<path d="M-70 40 L70 -30" stroke="${RED}" stroke-width="7" stroke-linecap="round" stroke-dasharray="160" stroke-dashoffset="${160*(1-k2)}"/>`:''})()}</g>`:''),{dy:60,s:1})});
 return sv(s)}
function g3(lt,t){let s='';const v=mix(22,17,eio(lin(t,K.s3_c0,K.s3_c1)));
 // sade izometrik oda kosesi
 const I=P.Iso(1180,330,.9);
 I.box(0,0,-24,460,400,24,'#D8B48E');
 I.poly([[0,0,0],[0,400,0],[0,400,380],[0,0,380]],'#C9D4E4');I.tex([[0,0,0],[0,400,0],[0,400,380],[0,0,380]],.6);
 I.poly([[0,0,0],[460,0,0],[460,0,380],[0,0,380]],'#D6DEEB');I.tex([[0,0,0],[460,0,0],[460,0,380],[0,0,380]],.6);
 I.poly([[230,0,150],[400,0,150],[400,0,320],[230,0,320]],'#4E5C82');
 for(let i=0;i<10;i++){const sx=235+((i*37)%160),sz=315-((t*26+i*41)%160);const [a,b]=I.P(sx,0,sz);I.add(`<circle cx="${a}" cy="${b}" r="${2+(i%3)}" fill="#fff" opacity=".85"/>`)}
 I.poly([[226,0,146],[404,0,146],[404,0,324],[226,0,324]],'none','stroke="#FBF6EC" stroke-width="9"');
 I.box(150,190,0,150,130,60,'#C46A52');
 s+=I.get();
 {const [a,b]=I.P(225,255,60);s+=`<g transform="translate(${a} ${b-150*.95}) scale(.95)">${elif(t,{expr:t>K.s3_c0+.6?'shiver':'worry',blanket:1,beanie:1,shiver:1,breath:1})}</g>`}
 // buyuk termostat (sol)
 const k=pop(t,K.s3_dial,.8),ang=mix(60,-70,eio(lin(t,K.s3_c0,K.s3_c1)));
 s+=`<g transform="translate(560 560) scale(${.85+.15*k})" opacity="${cl(k*2)}"><circle r="230" fill="${PAPER}" filter="url(#aCut)"/><circle r="230" fill="url(#ePap)"/>
  <circle r="185" fill="none" stroke="#E4DCCD" stroke-width="22"/>
  <path d="${(()=>{const a0=-225*Math.PI/180,a1=(-225+270*cl((v-10)/20))*Math.PI/180;const r=185;return `M${r*Math.cos(a0)} ${r*Math.sin(a0)} A ${r} ${r} 0 ${(a1-a0)>Math.PI?1:0} 1 ${r*Math.cos(a1)} ${r*Math.sin(a1)}`})()}" stroke="${v>19.5?'#E0894E':'#5B8FC9'}" stroke-width="22" fill="none" stroke-linecap="round"/>
  ${serif(0,40,Math.round(v)+'°',140,NAVY)}<text y="100" text-anchor="middle" font-family="JetBrains Mono" font-size="22" letter-spacing="6" fill="#8a7a66">KOMBİ</text></g>`;
 s+=M.mascot(t,{who:'bear',ex:'worry',hL:'face',fx:'sweat',t0:13.55,t1:15.0,x:240,y:870,s:.62,from:'l'});
 return sv(s,'#E6EBF0')}
function g4(lt,t){let s='';
 // donen para: bir yuzu ZENGIN, bir yuzu FAKIR
 const k=pop(t,K.s4_q-.3,.8);const ph=Math.max(0,t-16.6)*4.2;const c=Math.cos(ph);const front=c>=0;
 s+=`<g transform="translate(960 520) scale(${.8+.2*k})" opacity="${cl(k*2)}"><ellipse cx="0" cy="290" rx="${170*(.6+.4*Math.abs(c))}" ry="26" fill="#3b2418" opacity=".18" filter="url(#soft)"/>
  <g transform="translate(0 ${-14*Math.abs(sn(t,4.2))}) scale(${Math.max(.04,Math.abs(c))} 1)"><circle r="230" fill="${front?MUST:'#E9A592'}" filter="url(#aCut)"/><circle r="200" fill="none" stroke="${front?sh(MUST,-.25):sh('#E9A592',-.25)}" stroke-width="8"/><circle r="230" fill="url(#ePap)"/>
  ${front?serif(0,30,'ZENGİN',78,GREEN):serif(0,30,'FAKİR',86,RED)}</g></g>`;
 s+=fade(t,K.s4_r,99,hw(380,560,'zengin mi?',78,GREEN,-4));
 s+=fade(t,K.s4_f,99,hw(1540,560,'fakir mi?',78,RED,4));
 return sv(s)}
function g5(lt,t){let s='';
 const L=pop(t,K.s5_l,.8),R=pop(t,K.s5_r,.8);
 if(L>0){const I=P.Iso(0,0,.9);I.shadow(-10,-10,280,240,.25);I.box(0,0,0,260,220,250,'#5E7D8C');I.add((()=>{const [a,b]=I.P(130,220,125);return `<g transform="translate(${a} ${b}) scale(${I.P(1,0,0)[0]-I.P(0,0,0)[0]>0?1:1}) skewY(30)"><rect x="-90" y="-90" width="180" height="170" rx="14" fill="#466272"/><circle r="40" fill="#C9D2DC" stroke="#2F4654" stroke-width="7"/><g transform="rotate(${t*30})"><rect x="-5" y="-34" width="10" height="26" fill="#2F4654"/></g></g>`})());
  s+=`<g transform="translate(0 ${(1-L)*50})" opacity="${cl(L*2)}"><rect x="140" y="170" width="760" height="700" rx="24" fill="#F7E3B5" filter="url(#aCut)"/><rect x="140" y="170" width="760" height="700" rx="24" fill="url(#ePap)"/>
   <circle cx="520" cy="560" r="${230+8*sn(t,2)}" fill="#FFE08A" opacity=".55" filter="url(#soft)"/>
   <g transform="translate(540 520) scale(.85)">${I.get()}</g>${serif(520,270,'Hesabına bakarsan…',52,NAVY,{w:400,i:1})}${serif(520,800,'zengin',72,GREEN)}</g>`}
 if(R>0){s+=`<g transform="translate(0 ${(1-R)*50})" opacity="${cl(R*2)}"><rect x="1020" y="170" width="760" height="700" rx="24" fill="#D9E2EE" filter="url(#aCut)"/><rect x="1020" y="170" width="760" height="700" rx="24" fill="url(#ePap)"/>
   ${serif(1400,270,'Hayatına bakarsan…',52,NAVY,{w:400,i:1})}<g transform="translate(1400 640) scale(1.1)">${elif(t,{expr:'worry',blanket:1,beanie:1,breath:1})}</g>${serif(1450,855,'?',70,RED)}</g>`}
 return sv(s)}
function g6(lt,t){let s='';
 const bk=pop(t,K.s6_title-.1,.9);
 s+=`<g transform="translate(960 470) rotate(-1.5) scale(${.85+.15*bk})" opacity="${cl(bk*2)}">${card(1300,300,NAVY,'')}${serif(0,40,'Varlık içinde yokluk',118,CREAM,{w:900})}</g>`;
 s+=fade(t,K.s6_sub,99,`<g transform="translate(960 700)">${hw(0,0,'parası olduğu hâlde yokluk içindeymiş gibi yaşamak',52,NAVY,-1)}</g>`,.6);
 s+=popIn(t,K.s6_psy,960,830,`<rect x="-260" y="-40" width="520" height="70" rx="35" fill="${MUST}" filter="url(#aCut)"/><text y="10" text-anchor="middle" font-family="Space Grotesk" font-weight="700" font-size="32" fill="${NAVY}">Buna psikoloji ne diyor?</text>`,{dy:30});
 return sv(s)}
STYLES.G={scenes:[g1,g2,g3,g4,g5,g6],cap:P.cap,overlay:()=>'<div class="grainA"></div><div class="vigE"></div>',drift:[-6,0,6,0,0,0]};
})();
