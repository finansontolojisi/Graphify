// Maskotlar: Boga (dogru/iyi durumlar) ve Ayi (yanlis karar/uzucu durumlar)
(function(){
const INK='#1B2A41';
const MOUTH={smile:['M-34 44Q0 72 34 44','none'],grin:['M-42 36Q0 104 42 36Z','#8B2E2E'],worry:['M-30 66Q0 38 30 66','none'],shock:['M-17 46Q0 92 17 46Q0 34 -17 46Z','#8B2E2E'],flat:['M-24 54L24 54','none'],sad:['M-30 68Q0 42 30 68','none'],think:['M-22 56Q8 46 32 60','none'],calm:['M-38 44Q0 84 38 44','none']};
const BROW={n:['M-58 -28L-20 -28','M20 -28L58 -28'],worry:['M-58 -16L-20 -36','M20 -36L58 -16'],shock:['M-58 -48L-20 -54','M20 -54L58 -48'],think:['M-58 -22L-20 -32','M20 -44L58 -48'],happy:['M-58 -34Q-38 -46 -20 -34','M20 -34Q38 -46 58 -34']};
const EX={happy:['grin','happy','c'],calm:['calm','happy','c'],smile:['smile','n','o'],proud:['grin','happy','o'],worry:['worry','worry','o'],sad:['sad','worry','o'],shock:['shock','shock','w'],think:['think','think','o'],curious:['think','think','o'],flat:['flat','n','o']};
function eyes(kind,bl,lash){if(kind=='c'||bl<.3)return `<path d="M-62 -2Q-42 -26 -22 -2M22 -2Q42 -26 62 -2" stroke="${INK}" stroke-width="8" fill="none" stroke-linecap="round"/>`;
 if(kind=='w')return `<ellipse cx="-42" cy="-4" rx="22" ry="27" fill="#fff" stroke="${INK}" stroke-width="5"/><ellipse cx="42" cy="-4" rx="22" ry="27" fill="#fff" stroke="${INK}" stroke-width="5"/><circle cx="-42" cy="-2" r="8" fill="${INK}"/><circle cx="42" cy="-2" r="8" fill="${INK}"/>`;
 return `<ellipse cx="-42" cy="-2" rx="13" ry="17" fill="${INK}"/><ellipse cx="42" cy="-2" rx="13" ry="17" fill="${INK}"/><circle cx="-38" cy="-8" r="4.5" fill="#fff"/><circle cx="46" cy="-8" r="4.5" fill="#fff"/>${lash?`<path d="M-56 -14l-12 -8M-52 -18l-8 -12M56 -14l12 -8M52 -18l8 -12" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`:''}`}
function face(ex,t,o){const e=EX[ex]||EX.smile;const bl=((t+(o.ph||0))%3.7)<.12?.1:1;const M=MOUTH[e[0]],B=BROW[e[1]];
 return `${eyes(e[2],bl,o.lash)}<path d="${B[0]}" stroke="${o.brow||'#4A2E1C'}" stroke-width="9" stroke-linecap="round" fill="none" transform="translate(0,-8)"/><path d="${B[1]}" stroke="${o.brow||'#4A2E1C'}" stroke-width="9" stroke-linecap="round" fill="none" transform="translate(0,-8)"/>
 <path d="${M[0]}" stroke="${INK}" stroke-width="6" fill="${M[1]}" stroke-linecap="round" transform="translate(0,34) scale(.7)"/>`}
// eller (yuzen toynak/pati)
function hand(kind,col,dk,side,t){const s=side;
 if(kind=='thumb')return `<g transform="translate(${s*175} ${40+6*sn(t,5)}) rotate(${s*12})"><rect x="-10" y="-62" width="26" height="56" rx="13" fill="${col}" stroke="${dk}" stroke-width="3"/><rect x="-32" y="-14" width="64" height="56" rx="24" fill="${col}" stroke="${dk}" stroke-width="3"/><path d="M-30 6h44M-30 22h44" stroke="${dk}" stroke-width="3" opacity=".6"/></g>`;
 if(kind=='wave')return `<g transform="translate(${s*160} ${-10}) rotate(${s*18*sn(t,8)})"><circle r="30" fill="${col}"/><path d="M-12 -26v-20M2 -28v-22M16 -24v-18" stroke="${col}" stroke-width="14" stroke-linecap="round"/></g>`;
 if(kind=='cheer')return `<g transform="translate(${s*200} ${-90+10*sn(t,9)})"><circle r="30" fill="${col}"/></g>`;
 if(kind=='face')return `<g transform="translate(${s*30} ${-40})"><ellipse rx="52" ry="40" fill="${col}"/><path d="M-30 -20v-16M-8 -26v-18M14 -24v-16" stroke="${col}" stroke-width="16" stroke-linecap="round"/></g>`;
 if(kind=='cheek')return `<g transform="translate(${s*96} ${50})"><ellipse rx="30" ry="36" fill="${col}"/></g>`;
 if(kind=='chin')return `<g transform="translate(${s*40} ${118})"><circle r="30" fill="${col}"/></g>`;
 if(kind=='point')return `<g transform="translate(${s*160} ${40})"><circle r="28" fill="${col}"/><rect x="${s>0?10:-50}" y="-9" width="40" height="18" rx="9" fill="${col}"/></g>`;
 return `<g transform="translate(${s*150} ${110+4*sn(t,3,s)})"><circle r="28" fill="${col}"/></g>`}
function bull(t,ex,o={}){const hL=o.hL||'rest',hR=o.hR||'rest';const col='#8A5A3C',dk='#5F3B24';
 return `<g filter="url(#mSh)">${hand(hL,col,dk,-1,t)}${hand(hR,col,dk,1,t)}
 <path d="M-96 -52Q-170 -62 -150 -150Q-108 -112 -76 -92Z" fill="#F7EBCE" stroke="#D9C79B" stroke-width="4"/><path d="M96 -52Q170 -62 150 -150Q108 -112 76 -92Z" fill="#F7EBCE" stroke="#D9C79B" stroke-width="4"/>
 <ellipse cx="-118" cy="-20" rx="38" ry="24" fill="${col}" transform="rotate(-25 -118 -20)"/><ellipse cx="118" cy="-20" rx="38" ry="24" fill="${col}" transform="rotate(25 118 -20)"/>
 <path d="M-92 -70Q0 -130 92 -70Q112 20 70 92Q0 128 -70 92Q-112 20 -92 -70Z" fill="url(#mBull)"/><path d="M-26 -96Q0 -80 26 -96Q14 -56 0 -52Q-14 -56 -26 -96Z" fill="#C79468"/>
 <path d="M-86 108Q0 160 86 108L92 150Q0 205 -92 150Z" fill="${o.scarf||'#2F8F6B'}"/><path d="M40 150L70 232L104 220L82 140Z" fill="${o.scarf||'#2F8F6B'}" opacity=".9"/>
 <ellipse cx="0" cy="62" rx="66" ry="46" fill="#F2B8A8"/><circle cx="-24" cy="56" r="8" fill="#B8706A"/><circle cx="24" cy="56" r="8" fill="#B8706A"/><path d="M-14 84Q0 106 14 84" stroke="#E0B040" stroke-width="7" fill="none"/>
 ${face(ex,t,{ph:o.ph||0})}
 ${hL=='face'||hR=='face'?hand('face',col,dk,hL=='face'?-1:1,t):''}${hL=='chin'||hR=='chin'?hand('chin',col,dk,1,t):''}</g>`}
function bear(t,ex,o={}){const hL=o.hL||'rest',hR=o.hR||'rest';const col='#7A4E35',dk='#5A3725',mz='#D9B28C';
 const front=(k,s)=>(k=='face'||k=='cheek'||k=='chin')?hand(k,col,dk,s,t):'';const back=(k,s)=>(k=='face'||k=='cheek'||k=='chin')?'':hand(k,col,dk,s,t);
 return `<g filter="url(#mSh)">${back(hL,-1)}${back(hR,1)}
 <circle cx="-84" cy="-82" r="40" fill="${col}"/><circle cx="84" cy="-82" r="40" fill="${col}"/><circle cx="-84" cy="-82" r="22" fill="#E9A3A0"/><circle cx="84" cy="-82" r="22" fill="#E9A3A0"/>
 <g transform="translate(98 -112) rotate(${8*sn(t,1.5)})">${[0,72,144,216,288].map(a=>`<ellipse cx="0" cy="-14" rx="10" ry="15" fill="#FF8FA3" transform="rotate(${a})"/>`).join('')}<circle r="9" fill="#FFD36E"/></g>
 <ellipse cx="0" cy="0" rx="112" ry="104" fill="url(#mBear)"/>
 <path d="M-86 92Q0 140 86 92L90 128Q0 178 -90 128Z" fill="${o.scarf||'#C8456A'}"/>
 <ellipse cx="0" cy="54" rx="58" ry="42" fill="${mz}"/><ellipse cx="0" cy="34" rx="20" ry="14" fill="#3A2418"/><path d="M0 46v14" stroke="#3A2418" stroke-width="4"/>
 <ellipse cx="-66" cy="36" rx="17" ry="10" fill="#FF8FA3" opacity=".5"/><ellipse cx="66" cy="36" rx="17" ry="10" fill="#FF8FA3" opacity=".5"/>
 ${face(ex,t,{ph:(o.ph||0)+1.3,lash:1,brow:'#3A2418'})}
 ${front(hL,-1)}${front(hR,1)}</g>`}
// efektler
function fx(kind,t){if(kind=='spark'){let g='';for(let i=0;i<5;i++){const p=((t*.8+i/5)%1);const a=i*72*Math.PI/180+.4;g+=`<path d="M0 -14L4 -4L14 0L4 4L0 14L-4 4L-14 0L-4 -4Z" fill="#FFC93C" transform="translate(${Math.cos(a)*(150+p*50)} ${Math.sin(a)*(150+p*50)-40}) scale(${1.4*Math.sin(p*Math.PI)})"/>`}return g}
 if(kind=='rain'){let g=`<g transform="translate(0 ${-210+4*sn(t,2)})"><ellipse cx="-40" cy="0" rx="50" ry="32" fill="#9AA6B8"/><ellipse cx="20" cy="-14" rx="56" ry="40" fill="#A9B4C4"/><ellipse cx="60" cy="6" rx="40" ry="28" fill="#9AA6B8"/>`;for(let i=0;i<5;i++){const p=((t*1.6+i/5)%1);g+=`<path d="M${-50+i*26} ${30+p*70} q-4 10 0 14 q4 -4 0 -14Z" fill="#6FB6FF" opacity="${1-p}"/>`}return g+'</g>'}
 if(kind=='sweat')return `<path d="M120 -70Q104 -36 120 -22Q136 -36 120 -70Z" fill="#6FB6FF" transform="translate(0 ${6*((t*1.5)%1)})"/>`;
 if(kind=='q')return `<text x="130" y="-110" font-family="Fraunces" font-weight="900" font-size="80" fill="#FFC93C" stroke="${INK}" stroke-width="4" transform="rotate(${10*sn(t,2)} 150 -130)">?</text>`;
 return ''}
// sahneye giris/cikis: from: 'b' alttan, 'l' soldan, 'r' sagdan
function mascot(t,o){const t0=o.t0,t1=o.t1==null?99:o.t1;if(t<t0||t>t1+.6)return'';
 const k=pop(t,t0,.75),out=eio(lin(t,t1,t1+.5));const f=o.from||'b';const d=(1-k)+out;
 const dx=f=='l'?-500*d:f=='r'?500*d:0,dy=f=='b'?420*d:0;
 const sq=1+.06*Math.exp(-6*(t-t0))*sn(t-t0,22);const bob=6*sn(t,2.2,o.ph||0),tilt=(o.tilt||0)+3*sn(t,1.3,o.ph||0);
 const body=o.who=='bear'?bear(t,o.ex,o):bull(t,o.ex,o);
 const bub=o.say&&t>t0+.35?(()=>{const bk=pop(t,t0+.35,.5);const w=o.say.length*22+60;const bx=o.sayX||0;return `<g transform="translate(${bx} -300) scale(${bk*(1-out)*Math.min(1.6,.8/o.s)})"><rect x="${-w/2}" y="-46" width="${w}" height="84" rx="34" fill="#FBF6EC" stroke="#22304F" stroke-width="4"/><path d="M-14 36 L0 64 L14 36Z" fill="#FBF6EC" stroke="#22304F" stroke-width="4"/><rect x="-16" y="30" width="32" height="10" fill="#FBF6EC"/><text y="12" text-anchor="middle" font-family="Caveat" font-weight="700" font-size="46" fill="#22304F">${o.say}</text></g>`})():'';
 return `<g transform="translate(${o.x+dx} ${o.y+dy+bob}) scale(${o.s*sq} ${o.s/sq}) rotate(${tilt})">${o.fx?fx(o.fx,t):''}${body}${bub}</g>`}
window.MASCOT={bull,bear,mascot};
})();
