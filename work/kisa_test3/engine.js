const NS='http://www.w3.org/2000/svg';
const INK='#1B2A41',OR='#F28C28',BL='#2F6FDE',GR='#2FAE66',RD='#E04B3F',YL='#FFC93C',PU='#7B5CF0',PK='#FF7AA2',TL='#1FB5AD',GY='#6B7688';
const clamp=x=>Math.min(Math.max(x,0),1);
const ease=x=>{x=clamp(x);return x*x*(3-2*x)};
const back=x=>{x=clamp(x);const c1=1.70158,c3=c1+1;return 1+c3*Math.pow(x-1,3)+c1*Math.pow(x-1,2)};
const bounce=x=>{x=clamp(x);const n=7.5625,d=2.75;if(x<1/d)return n*x*x;if(x<2/d)return n*(x-=1.5/d)*x+.75;if(x<2.5/d)return n*(x-=2.25/d)*x+.9375;return n*(x-=2.625/d)*x+.984375};
const tm=s=>{const a=s.split(':');return a.length==2?(+a[0])*60+(+a[1]):+a[0]};
const svg=document.getElementById('s');
function mk(n,a){const e=document.createElementNS(NS,n);for(const k in a||{})e.setAttribute(k,a[k]);return e}
const layers={};['bg','prop','act','front','ui','bull','top'].forEach(n=>{const g=mk('g');svg.appendChild(g);layers[n]=g});
const items=[];
function add(layer,html,x,y,t0,t1,o={}){
 const g=mk('g');g.innerHTML=html;g.style.display='none';layers[layer].appendChild(g);
 const it={g,x,y,t0,t1,anim:o.anim||'pop',s:o.s||1,idle:o.idle||0,rot:o.rot||0,f:o.f||null,vis:false,d:o.d||0.45,off:o.off||140};
 items.push(it);return it}
function cap(txt,t0,t1,o={}){const y=o.y||120,size=(o.size||76)*.86,col=o.col||INK;const w=String(txt).length*size*.5+110,h=size*1.55;
 return add('ui',`<g filter="url(#pillsh)"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="${h/2}" fill="rgba(255,255,255,.7)" stroke="rgba(255,255,255,.95)" stroke-width="3"/><rect x="${-w/2+6}" y="${-h/2+4}" width="${w-12}" height="${h/2-4}" rx="${h/4}" fill="rgba(255,255,255,.35)"/></g><text text-anchor="middle" font-size="${size}" font-weight="800" fill="${col}" dominant-baseline="central" letter-spacing="-.5">${txt}</text>`,o.x||960,y,t0,t1,{anim:o.anim||'pop'})}const txt=(t,size,fill,o={})=>`<text text-anchor="${o.a||'middle'}" font-size="${size}" font-weight="${o.w||800}" fill="${fill}" ${o.stroke?`stroke="${o.stroke}" stroke-width="${size/4.5}" stroke-linejoin="round" paint-order="stroke"`:''} dominant-baseline="central" ${o.x?`x="${o.x}"`:''} ${o.y?`y="${o.y}"`:''}>${t}</text>`;
const box=(w,h,fill='#fff',stroke='#E4DAC6',r=34)=>`<rect x="${-w/2}" y="${-h/2+9}" width="${w}" height="${h}" rx="${r}" fill="rgba(0,0,0,.14)"/><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="4"/>`;
// backgrounds
const bgs=[];
function bg(name,t0,t1,o={}){const g=mk('g');const inner=BG[name](o);g.innerHTML=o.clip?`<svg x="${o.clip[0]}" y="0" width="${o.clip[1]-o.clip[0]}" height="1080" viewBox="${o.clip[0]} 0 ${o.clip[1]-o.clip[0]} 1080">${inner}</svg>`:inner;g.style.display='none';layers.bg.appendChild(g);bgs.push({g,t0,t1,x:o.x||0,w:o.w||1920,clip:o.clip});return g}
// actors
const actors={};
function actor(id,kind){const g=mk('g');g.innerHTML=CHAR[kind]();g.style.display='none';layers.act.appendChild(g);
 const a={id,g,kind,kf:[],q:s=>g.querySelector(s),last:null};a.eo=a.q('.eo');a.ec=a.q('.ec');a.ew=a.q('.ew');a.mo=a.q('.mo');a.bl=a.q('.bl');a.br=a.q('.br');a.sw=a.q('.sw');a.bs=a.q('.bs');a.al=a.q('.arL');a.ar=a.q('.arR');a.fl=a.q('.flip');
 actors[id]=a;a.k=(t,p)=>{const prev=a.kf.length?a.kf[a.kf.length-1]:{};const base=Object.assign({},prev);delete base.hop;delete base.glide;a.kf.push(Object.assign(base,{t},p));return a};return a}
const MOUTH={smile:['M-34 44Q0 72 34 44',INK,'none'],grin:['M-42 36Q0 104 42 36Z','#8B2E2E','#8B2E2E'],worry:['M-30 66Q0 38 30 66',INK,'none'],shock:['M-17 46Q0 92 17 46Q0 34 -17 46Z','#8B2E2E','#8B2E2E'],flat:['M-24 54L24 54',INK,'none'],sad:['M-30 68Q0 42 30 68',INK,'none'],think:['M-22 56Q8 46 32 60',INK,'none'],calm:['M-38 44Q0 84 38 44',INK,'none'],smirk:['M-30 52Q10 66 34 42',INK,'none']};
const BROW={
 n:['M-58 -28L-20 -28','M20 -28L58 -28'],worry:['M-58 -16L-20 -36','M20 -36L58 -16'],shock:['M-58 -48L-20 -54','M20 -54L58 -48'],
 think:['M-58 -22L-20 -32','M20 -44L58 -48'],happy:['M-58 -34Q-38 -46 -20 -34','M20 -34Q38 -46 58 -34'],angry:['M-58 -38L-20 -22','M20 -22L58 -38']};
const EXPR={smile:{m:'smile',b:'n',e:'o'},happy:{m:'grin',b:'happy',e:'c',bs:1},calm:{m:'calm',b:'happy',e:'c',bs:1},worry:{m:'worry',b:'worry',e:'o',sw:1},shock:{m:'shock',b:'shock',e:'w',sw:1},sad:{m:'sad',b:'worry',e:'o'},think:{m:'think',b:'think',e:'o'},flat:{m:'flat',b:'n',e:'o'},smirk:{m:'smirk',b:'think',e:'o'},grinw:{m:'grin',b:'happy',e:'o',bs:1}};
const ARM={down:[0,0],wave:[0,-155],point:[0,-80],shrug:[28,-28],both:[62,-62],think:[0,150],cross:[-40,40],lowpoint:[0,-40],cheer:[155,-155]};
function updActor(a,t){
 const k=a.kf;let i=-1;for(let j=0;j<k.length;j++){if(k[j].t<=t)i=j;else break}
 if(i<0){a.g.style.display='none';return}
 const c=k[i],n=k[i+1];let x=c.x,y=c.y,s=c.s;
 if(n&&n.t>c.t&&n.glide){const u=ease((t-c.t)/(n.t-c.t));x=c.x+(n.x-c.x)*u;y=c.y+(n.y-c.y)*u;s=c.s+(n.s-c.s)*u}
 let vis=c.v===0?0:1;
 // fade between v states
 const prevVis=i>0?(k[i-1].v===0?0:1):0;let op=vis;const f=clamp((t-c.t)/0.3);if(vis!=prevVis)op=vis?f:1-f;
 if(op<=0.001){a.g.style.display='none';return}
 a.g.style.display='';a.g.style.opacity=op;
 const idle=Math.sin(t*(a.id=='H'?3.1:1.8))*(a.id=='H'?5:4);
 let bounceY=0;if(c.hop){const u=(t-c.t);if(u<0.6)bounceY=-Math.abs(Math.sin(u*Math.PI/0.3))*45*(1-u/0.6)}
 const ph=a.id=='H'?0:1.9,sway=Math.sin(t*1.5+ph)*1.6+(c.arm=='wave'?Math.sin(t*6)*1.2:0),br=Math.sin(t*2.6+ph)*.012;a.g.setAttribute('transform',`translate(${x},${y+idle+bounceY}) rotate(${sway}) scale(${s*(1-br)},${s*(1+br)})`);
 a.fl.setAttribute('transform',`scale(${c.flip?-1:1},1)`);
 const e=EXPR[c.e||'smile'],M=MOUTH[e.m];
 a.mo.setAttribute('d',M[0]);a.mo.setAttribute('fill',M[2]);
 const bl=((t+(a.id=='H'?.4:1.7))%3.4)<0.12;
 a.eo.style.display=e.e=='o'?'':'none';a.ec.style.display=e.e=='c'?'':'none';a.ew.style.display=e.e=='w'?'':'none';
 a.eo.setAttribute('transform',bl?'translate(0,6) scale(1,.1)':'');
 const B=BROW[e.b];a.bl.setAttribute('d',B[0]);a.br.setAttribute('d',B[1]);
 a.sw.style.display=e.sw?'':'none';a.sw.setAttribute('transform',`translate(0,${Math.sin(t*6)*5})`);
 a.bs.style.display=e.bs?'':'none';
 const ar=ARM[c.arm||'down'];const wob=Math.sin(t*4)*(c.arm=='wave'?10:0);
 a.al.setAttribute('transform',`rotate(${ar[0]} -112 160)`);a.ar.setAttribute('transform',`rotate(${ar[1]+wob} 112 160)`);
}
function render(t){
 for(const b of bgs){const a=clamp((t-b.t0)/0.5),o=1-clamp((t-b.t1)/0.5);const op=Math.min(a,o);
  if(op<=0){if(b.on){b.g.style.display='none';b.on=0}continue}
  b.on=1;b.g.style.display='';b.g.style.opacity=op}
 for(const it of items){
  if(t<it.t0-0.01||t>it.t1+0.25){if(it.vis){it.g.style.display='none';it.vis=false}continue}
  if(!it.vis){it.g.style.display='';it.vis=true}
  const u=(t-it.t0)/it.d;let a=clamp((t-it.t0)/0.25);const o=1-clamp((t-it.t1)/0.18);
  let s=it.s,x=it.x,y=it.y,r=it.rot;
  switch(it.anim){case'pop':s*=0.55+0.45*back(u);break;case'drop':y=it.y-it.off*(1-bounce(u));break;case'slideL':x=it.x-it.off*(1-ease(u));break;case'slideR':x=it.x+it.off*(1-ease(u));break;case'slideU':y=it.y+it.off*(1-ease(u));break;case'slideD':y=it.y-it.off*(1-ease(u));break;case'grow':s*=ease(u);break;case'shake':s*=0.55+0.45*back(u);break;}
  if(it.idle)y+=Math.sin(t*2.2+it.idle*2)*7;
  if(it.anim=='shake'&&t>it.t0+0.4)x+=Math.sin(t*38)*4;
  it.g.style.opacity=Math.min(a,o);
  it.g.setAttribute('transform',`translate(${x},${y}) rotate(${r}) scale(${s})`);
  if(it.f)it.f(t,it);
 }
 for(const k in actors)updActor(actors[k],t);
 const tot=window.TOTAL||1e9;svg.style.opacity=clamp((tot-t)/0.4)*clamp(t/0.2+0.0001);
}
window.render=render;
