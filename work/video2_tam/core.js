(function(){
const C={bg0:'#0B1230',bg1:'#18265A',wall:'#27346E',wall2:'#1E2958',floor:'#141B40',lamp:'#FFB547',cream:'#FFF1D6',teal:'#35D0BA',coral:'#FF6F61',gold:'#FFD166',ink:'#0A1128',sky:'#8FA5D6',skin:'#E6AE85',card:'#3A4A8C'};
const clamp=(x,a=0,b=1)=>Math.min(Math.max(x,a),b);
const E=x=>{x=clamp(x);return x*x*(3-2*x)};
const EO=x=>{x=clamp(x);return 1-Math.pow(1-x,3)};
const BK=x=>{x=clamp(x);const c1=1.9,c3=c1+1;return 1+c3*Math.pow(x-1,3)+c1*Math.pow(x-1,2)};
const seg=(t,a,b)=>clamp((t-a)/(b-a));
const R=(()=>{let s=7;return()=>{s=(s*16807)%2147483647;return s/2147483647}})();
const fmt=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,'.');
const T=(txt,x,y,size,fill,o={})=>`<text x="${x}" y="${y}" font-family="${o.f||'Montserrat'}" font-weight="${o.w||800}" font-size="${size}" fill="${fill}" text-anchor="${o.a||'middle'}" ${o.ls?`letter-spacing="${o.ls}"`:''} ${o.st?`stroke="${o.st}" stroke-width="${o.sw||8}" paint-order="stroke" stroke-linejoin="round"`:''} ${o.op!=null?`opacity="${o.op}"`:''}>${txt}</text>`;
// sabit parcacik/yildiz/kar verisi
const STARS=[...Array(70)].map(()=>({x:R()*1920,y:R()*520,r:.8+R()*2,p:R()*6}));
const SNOW=[...Array(90)].map(()=>({x:R()*1920,y:R()*1080,r:2+R()*5,sp:40+R()*90,sw:10+R()*40,p:R()*6}));
const DUST=[...Array(40)].map(()=>({x:R()*1920,y:R()*1080,r:2+R()*6,sp:8+R()*22,p:R()*6}));
const BLD=[...Array(26)].map((_,i)=>({x:i*78-40,w:70+R()*30,h:160+R()*330,win:R()}));
// grenli doku bir kez uretilir
const GR=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');const d=x.createImageData(256,256);for(let i=0;i<d.data.length;i+=4){const v=R()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=26}x.putImageData(d,0,0);return c.toDataURL()})();
const DEFS=`<defs>
<linearGradient id="gsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.bg0}"/><stop offset="1" stop-color="${C.bg1}"/></linearGradient>
<linearGradient id="gwall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.wall}"/><stop offset="1" stop-color="${C.wall2}"/></linearGradient>
<linearGradient id="ggold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE29A"/><stop offset=".5" stop-color="#FFC247"/><stop offset="1" stop-color="#E19A1B"/></linearGradient>
<linearGradient id="gteal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5FE6D0"/><stop offset="1" stop-color="#1D9E94"/></linearGradient>
<linearGradient id="gcoral" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FF9A7A"/><stop offset="1" stop-color="#F0505A"/></linearGradient>
<radialGradient id="glamp" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFC866" stop-opacity=".85"/><stop offset="1" stop-color="#FFB547" stop-opacity="0"/></radialGradient>
<radialGradient id="gvig" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient>
<filter id="sh" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="14" stdDeviation="16" flood-color="#050A1E" flood-opacity=".5"/></filter>
<filter id="sh2" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="6" stdDeviation="8" flood-color="#050A1E" flood-opacity=".45"/></filter>
<filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter>
<filter id="blur40" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="60"/></filter>
<pattern id="grain" width="256" height="256" patternUnits="userSpaceOnUse"><image href="${GR}" width="256" height="256"/></pattern>
</defs>`;
// ---------- ortak parcalar ----------
function bgBase(t,tone){ // tone: 0 gece-sicak, 1 soguk
 const a=tone?'#0D1A33':C.bg0,b=tone?'#22406B':C.bg1;
 let h=`<rect width="1920" height="1080" fill="url(#gsky)"/>`;
 h+=`<g opacity=".9"><circle cx="${400+Math.sin(t*.2)*120}" cy="${300+Math.cos(t*.17)*80}" r="380" fill="${['#4C3C9E','#2A5C9A','#9A4A6E'][tone||0]}" opacity=".35" filter="url(#blur40)"/><circle cx="${1500+Math.cos(t*.15)*140}" cy="${800+Math.sin(t*.2)*90}" r="420" fill="${['#B2476B','#1B7E8C','#E08A4B'][tone||0]}" opacity=".28" filter="url(#blur40)"/></g>`;
 return h}
function stars(t,op=1){return STARS.map(s=>`<circle cx="${s.x}" cy="${s.y}" r="${s.r}" fill="#fff" opacity="${(.35+.55*Math.abs(Math.sin(t*1.3+s.p)))*op}"/>`).join('')}
function dust(t,col='#FFE3A6',op=.5){return DUST.map(d=>{const y=(d.y-t*d.sp+2000)%1080;const x=d.x+Math.sin(t*.5+d.p)*30;return `<circle cx="${x}" cy="${y}" r="${d.r}" fill="${col}" opacity="${op*(.4+.6*Math.abs(Math.sin(t+d.p)))}"/>`}).join('')}
function snow(t,x0=0,x1=1920,op=.9){return SNOW.filter(s=>s.x>=x0&&s.x<x1).map(s=>{const y=(s.y+t*s.sp)%1100-10;const x=s.x+Math.sin(t*.8+s.p)*s.sw;return `<circle cx="${x}" cy="${y}" r="${s.r}" fill="#fff" opacity="${op*(.5+.5*Math.sin(s.p))}"/>`}).join('')}
function city(t,y0,scale=1,tint='#0F1840',winCol='#FFC866',lit=null){
 let h='';for(const b of BLD){const hh=b.h*scale;h+=`<rect x="${b.x}" y="${y0-hh}" width="${b.w}" height="${hh+400}" fill="${tint}"/>`;
  const cols=Math.floor(b.w/22),rows=Math.floor(hh/30);for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const k=(r*7+c*13+Math.round(b.x))%11;if(k<4){const on=.35+.35*Math.sin(t*.5+k+r);h+=`<rect x="${b.x+8+c*22}" y="${y0-hh+14+r*30}" width="12" height="16" rx="2" fill="${winCol}" opacity="${on}"/>`}}}
 return h}
function glassPill(txt,x,y,size=44,o={}){const w=txt.length*size*.58+80,h=size*1.9;return `<g transform="translate(${x} ${y})" filter="url(#sh2)"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="${h/2}" fill="rgba(255,255,255,.14)" stroke="rgba(255,255,255,.55)" stroke-width="2.5"/><rect x="${-w/2+4}" y="${-h/2+3}" width="${w-8}" height="${h*.45}" rx="${h/4}" fill="rgba(255,255,255,.12)"/>${T(txt,0,size*.35,size,o.col||C.cream,{w:800})}</g>`}
function pop(g,t,t0,o={}){const u=BK(seg(t,t0,t0+(o.d||.55)));const f=E(seg(t,t0,t0+.25));return `<g opacity="${f}" transform="translate(${o.x||0} ${(o.y||0)+(1-EO(seg(t,t0,t0+.5)))*(o.rise||40)}) scale(${(o.s||1)*Math.max(u,.001)})">${g}</g>`}
// ---------- oyunculuk: zamana bagli duygu egrileri ----------
const smoothstep=(t,a,b)=>E(seg(t,a,b));
function acting(mode,t){
 const A={lx:0,ly:0,tilt:0,hy:0,w:0,r:0,lid:0,mouth:'flat',shiver:0,sigh:0,arm:0};
 const bob=Math.sin(t*1.7)*1.6;
 if(mode=='phone'){
  // 2.8-5.0 telefona bakiyor, 5.0-6.4 kameraya bakip hafif gururlu, sonra yine telefona
  const up=smoothstep(t,4.85,5.2)*(1-smoothstep(t,6.3,6.7));
  const glance=smoothstep(t,3.9,4.05)*(1-smoothstep(t,4.35,4.5)); // kisa goz ucuyla bakis
  A.ly=6*(1-up)-5*up-4*glance; A.lx=Math.sin(t*2.1)*3*(1-up)+ (t>3.9&&t<4.5?-9*glance:0);
  A.tilt=bob+ -3*up + Math.sin(t*.9)*1.2; A.hy=-6*up+bob*.6;
  A.r=.55*up+.25*glance; A.w=0; A.mouth=up>.5?'smile':'flat'; A.lid=.15*(1-up);
  A.arm=Math.sin(t*3.1)*5*(1-up); // basparmak kaydirma
  A.sigh=0;
 } else if(mode=='think'){
  A.lx=-8+Math.sin(t*.7)*5; A.ly=-6+Math.sin(t*.5)*2; A.tilt=Math.sin(t*.6)*3+bob*.5; A.hy=bob*.5; A.w=.7+.2*Math.sin(t*.9); A.lid=.2; A.mouth='frown';
 } else if(mode=='calm'){
  A.lx=Math.sin(t*.8)*3; A.ly=2; A.tilt=bob*.5; A.hy=bob*.4; A.r=.35; A.mouth='smile'; A.lid=.1;
 } else {
  const t0=Math.max(0,t-11.4);
  const therm=smoothstep(t,12.2,12.5)*(1-smoothstep(t,13.1,13.4));
  const bill=smoothstep(t,13.5,13.8)*(1-smoothstep(t,14.6,14.9));
  const sighp=smoothstep(t,12.9,13.1)*(1-smoothstep(t,13.5,13.8));
  const fin=smoothstep(t,14.9,15.2);
  A.shiver=1.0*smoothstep(t,11.5,11.9);
  A.lx=10*therm+10*bill-4*fin; A.ly=-6*therm+4*bill+0*fin;
  A.tilt=5*therm-4*bill+bob*.6; A.hy=3*sighp+bob*.5;
  A.w=.55+.35*bill+.2*therm; A.r=.1*therm; A.lid=.38*(1-therm)*(1-bill*.5); A.mouth=sighp>.1?'sigh':'frown'; A.sigh=sighp;
 }
 return A}
// ---------- karakter: yasli degil, 50 civari, lacivert hirka ----------
function man(mode,t,x,y,s=1){
 const A=acting(mode,t);
 const br=Math.sin(t*2)*.012+A.sigh*.02;
 const cold=mode=='cold',phone=mode=='phone';
 const shx=A.shiver?Math.sin(t*41)*2.6*A.shiver:0, shy=A.shiver?Math.sin(t*37+1)*1.4*A.shiver:0;
 let h=`<g transform="translate(${x+shx} ${y+shy}) scale(${s*(1-br)},${s*(1+br)})">`;
 h+=`<ellipse cx="0" cy="330" rx="210" ry="22" fill="#000" opacity=".25"/>`;
 // govde (omuzlar nefesle kalkar, ruzgarda buzusme)
 const shr=cold?-10*A.shiver+ -10*A.sigh:0;
 h+=`<g transform="translate(0 ${shr})"><path d="M-150 330L-160 140Q-165 40 -80 30L80 30Q165 40 160 140L150 330Z" fill="${cold?'#4B5A93':'#33417F'}"/>`;
 h+=`<path d="M-62 30L0 120L62 30Z" fill="${C.cream}"/><path d="M-12 96L0 312M12 96L0 312" stroke="#2A356A" stroke-width="5" opacity=".6"/>`;
 h+=[170,215,260].map(yy=>`<circle cx="0" cy="${yy}" r="7" fill="#1E2858"/>`).join('')+'</g>';
 h+=`<rect x="-30" y="-10" width="60" height="60" rx="26" fill="#C98F68"/>`;
 // ---- kafa grubu: egim + ziplama ----
 h+=`<g transform="translate(0 ${A.hy+shr*.6}) rotate(${A.tilt} 0 24)">`;
 h+=`<circle cx="-84" cy="-70" r="18" fill="#D69C75"/><circle cx="84" cy="-70" r="18" fill="#D69C75"/>`;
 h+=`<ellipse cx="0" cy="-80" rx="84" ry="96" fill="${C.skin}"/><ellipse cx="0" cy="-30" rx="60" ry="50" fill="#C98F68" opacity=".18"/>`;
 h+=`<path d="M-86 -92Q-92 -190 0 -186Q92 -190 86 -92Q78 -134 30 -146Q-10 -128 -56 -130Q-82 -122 -86 -92Z" fill="#2A2233"/><path d="M-88 -86Q-96 -60 -84 -34L-76 -80Z" fill="#8B8A99"/><path d="M88 -86Q96 -60 84 -34L76 -80Z" fill="#8B8A99"/>`;
 // kaslar: endise (w) ve kalkma (r)
 const by=-A.r*13, bl=-104+by, bo=-104+by+A.w*7, bi=-108+by-A.w*15;
 h+=`<path d="M-52 ${bo}L-18 ${bi}M18 ${bi}L52 ${bo}" stroke="#2A2233" stroke-width="9" stroke-linecap="round"/>`;
 // goz: bakis yonu + kapak (lid) + gozkirpma
 const blink=((t+1.3)%3.6)<.12, lidF=blink?.08:(1-A.lid*.75);
 const eyes=`<ellipse cx="-34" cy="-84" rx="${9+ (A.r*2)}" ry="12" fill="#2A2233"/><ellipse cx="34" cy="-84" rx="${9+(A.r*2)}" ry="12" fill="#2A2233"/>`;
 h+=`<g transform="translate(${A.lx*.5} ${A.ly*.4}) translate(0 -84) scale(1 ${lidF}) translate(0 84)">${eyes}<circle cx="${-31+A.lx*.28}" cy="${-88+A.ly*.2}" r="3.2" fill="#fff"/><circle cx="${37+A.lx*.28}" cy="${-88+A.ly*.2}" r="3.2" fill="#fff"/></g>`;
 if(A.lid>.3&&!blink){ // yari kapali ust kapak cizgisi
  h+=`<path d="M-48 ${-90+A.lid*10}Q-34 ${-98+A.lid*10} -20 ${-90+A.lid*10}M20 ${-90+A.lid*10}Q34 ${-98+A.lid*10} 48 ${-90+A.lid*10}" stroke="#B88660" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/>`}
 h+=`<path d="M-8 -78Q0 -56 10 -62" stroke="#C98F68" stroke-width="6" fill="none" stroke-linecap="round"/>`;
 const mo=A.mouth;
 if(mo=='smile') h+=`<path d="M-30 -40Q0 -14 30 -40" stroke="#7A3F3A" stroke-width="7" fill="none" stroke-linecap="round"/>`;
 else if(mo=='frown') h+=`<path d="M-24 -30Q0 -46 24 -30" stroke="#7A3F3A" stroke-width="7" fill="none" stroke-linecap="round"/>`;
 else if(mo=='sigh') h+=`<ellipse cx="0" cy="-34" rx="14" ry="${10+A.sigh*6}" fill="#6A2F2F"/>`;
 else h+=`<path d="M-24 -36Q0 -32 24 -36" stroke="#7A3F3A" stroke-width="7" fill="none" stroke-linecap="round"/>`;
 h+=`<path d="M-30 -46Q0 -58 30 -46" stroke="#2A2233" stroke-width="10" fill="none" stroke-linecap="round" opacity=".55"/>`;
 if(cold){ // bere + pom pom (ikincil hareket)
  const pm=Math.sin(t*5+1)*5+(A.shiver?Math.sin(t*41)*4:0);
  h+=`<path d="M-90 -118Q-96 -214 0 -216Q96 -214 90 -118Q0 -140 -90 -118Z" fill="url(#gteal)"/><rect x="-96" y="-132" width="192" height="30" rx="15" fill="#25A99B"/><circle cx="${pm}" cy="${-222-Math.abs(pm)*.3}" r="20" fill="#7CF0DD"/>`}
 h+='</g>';
 if(cold){ // atki (kafadan bagimsiz, kuyruk sallanir) + nefes
  const sw=Math.sin(t*2.4)*5+A.shiver*Math.sin(t*39)*3;
  h+=`<path d="M-110 20Q0 70 110 20L120 74Q0 128 -120 74Z" fill="url(#gcoral)"/><path d="M60 80L${92+sw} 190L${128+sw} 178L104 70Z" fill="#F0505A"/>`;
  const big=1+A.sigh*1.6;
  for(let i=0;i<4;i++){const u=(t*.8+i*.25)%1;h+=`<circle cx="${40+u*70*big}" cy="${-30-u*70*big}" r="${(8+u*22)*big}" fill="#fff" opacity="${(1-u)*.45*(.7+A.sigh)}"/>`}}
 // kollar
 const am=A.arm;
 if(phone) h+=`<path d="M-140 150Q-170 250 -60 270" stroke="#33417F" stroke-width="64" stroke-linecap="round" fill="none"/><path d="M140 150Q170 250 60 270" stroke="#33417F" stroke-width="64" stroke-linecap="round" fill="none"/><g transform="translate(0 ${258+am*.4}) rotate(${-6+am*.3})"><rect x="-44" y="-76" width="88" height="152" rx="14" fill="#10173A"/><rect x="-37" y="-66" width="74" height="130" rx="8" fill="#FFD166" opacity=".9"/>${T('₺',0,12,48,'#0A1128',{w:900})}</g><circle cx="-60" cy="268" r="26" fill="${C.skin}"/><circle cx="${60+am*.2}" cy="${268-Math.abs(am)*.8}" r="26" fill="${C.skin}"/>`;
 else if(cold){const rub=Math.sin(t*9)*(A.shiver*10);h+=`<path d="M-140 150Q-150 250 -30 262" stroke="#4B5A93" stroke-width="64" stroke-linecap="round" fill="none"/><path d="M140 150Q150 250 30 262" stroke="#4B5A93" stroke-width="64" stroke-linecap="round" fill="none"/><circle cx="${-28+rub}" cy="262" r="28" fill="${C.skin}"/><circle cx="${28-rub}" cy="262" r="28" fill="${C.skin}"/>`}
 else h+=`<path d="M-140 150Q-165 240 -150 300" stroke="#33417F" stroke-width="62" stroke-linecap="round" fill="none"/><path d="M140 150Q165 240 150 300" stroke="#33417F" stroke-width="62" stroke-linecap="round" fill="none"/><circle cx="-150" cy="312" r="28" fill="${C.skin}"/><circle cx="150" cy="312" r="28" fill="${C.skin}"/>`;
 return h+'</g>'}
// ---------- bogaci (engine.js/art.js'ten) ----------
function bullAt(ex,x,y,s,t,scarf='#FF6F61',o={}){const bob=Math.sin(t*2.2)*6;const rot=o.rot||0,sx=o.sx||1,sy=o.sy||1,dy=o.dy||0;return `<g transform="translate(${x} ${y+bob+dy}) rotate(${rot}) scale(${s*sx} ${s*sy})" filter="url(#sh)">${bullSVG(ex,scarf)}</g>`}
// boga oyunculugu: giris ziplamasi (anticipation-squash-stretch), sasirma titremesi, merakli bas egimi
function bullActE(t){
 const a=seg(t,15.0,15.2), j=seg(t,15.2,15.95);
 let sy=1,sx=1,dy=0,rot=0;
 if(t<15.2){sy=1-.12*E(a);sx=1+.08*E(a)}
 else if(t<15.95){const u=j; dy=-110*Math.sin(Math.PI*u); sy=1+.14*Math.sin(Math.PI*u)-(u>.85?.16*Math.sin((u-.85)/.15*Math.PI):0); sx=1/sy}
 else {const l=seg(t,15.95,16.4); sy=1-.08*Math.sin(Math.PI*l); sx=1/sy}
 if(t>15.9&&t<16.45) rot=Math.sin(t*55)*2.5*(1-seg(t,15.9,16.45));
 const cur=smoothstep(t,16.45,17.0); rot+= (Math.sin(t*1.4)*4+ 7*cur)*(t>=16.45?1:0);
 const hop=seg(t,17.95,18.3); if(t>=17.95&&t<18.3){dy-=34*Math.sin(Math.PI*hop)}
 const ex=t<16.4?'shock':(t<18.0?'curious':'sad');
 return {ex,o:{rot,sx,sy,dy}}}
function bullActG(t){
 const j=seg(t,28.0,28.6); let dy=0,sy=1,sx=1;
 if(t>=28.0&&t<28.6){dy=-70*Math.sin(Math.PI*j);sy=1+.1*Math.sin(Math.PI*j);sx=1/sy}
 const nod=smoothstep(t,28.9,29.0)*Math.sin((t-28.9)*9)*3*(t<29.3?1:0);
 return {ex:t<28.9?'curious':'calm',o:{rot:Math.sin(t*1.8)*3+nod,sx,sy,dy}}}

const win=(t,a,b,d=.4)=>E(seg(t,a,a+d))*(1-E(seg(t,b-d,b)));
const card=(x,y,w,h,inner,o={})=>`<g transform="translate(${x} ${y})" filter="url(#sh)"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="${o.r||44}" fill="${o.fill||'rgba(255,255,255,.1)'}" stroke="${o.stroke||'rgba(255,255,255,.4)'}" stroke-width="2.5"/>${inner}</g>`;
const badge=(txt,x,y,grad,size=36,col=C.ink)=>{const w=txt.length*size*.6+70,h=size*1.9;return `<g transform="translate(${x} ${y})" filter="url(#sh2)"><rect x="0" y="${-h/2}" width="${w}" height="${h}" rx="${h/2}" fill="url(#${grad})"/>${T(txt,w/2,size*.35,size,col,{w:900})}</g>`};
const topic=(t,a,b,txt,grad)=>`<g opacity="${win(t,a,b,.5)}">${badge(txt,70,80,grad)}</g>`;
const I={
 coin:(r=40)=>`<circle r="${r}" fill="url(#ggold)"/><circle r="${r*.78}" fill="none" stroke="#B8791A" stroke-width="3" opacity=".6"/>${T('₺',0,r*.36,r*1.0,'#8A5A10',{w:900})}`,
 shield:(s=1)=>`<g transform="scale(${s})"><path d="M0 -70L56 -48V6Q56 52 0 78Q-56 52 -56 6V-48Z" fill="url(#gteal)"/><path d="M-22 4L-6 22L26 -16" stroke="#0A1128" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`,
 sun:(s=1,t=0)=>`<g transform="scale(${s}) rotate(${t*10})"><circle r="38" fill="url(#ggold)"/>${[...Array(10)].map((_,i)=>`<rect x="-4" y="-68" width="8" height="20" rx="4" fill="#FFD166" transform="rotate(${i*36})"/>`).join('')}</g>`,
 check:(s=1,col=C.teal)=>`<g transform="scale(${s})"><circle r="34" fill="${col}"/><path d="M-14 2L-3 14L16 -10" stroke="#0A1128" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`,
 cross:(s=1,col=C.coral)=>`<g transform="scale(${s})"><circle r="34" fill="${col}"/><path d="M-13 -13L13 13M13 -13L-13 13" stroke="#fff" stroke-width="8" stroke-linecap="round"/></g>`,
 lock:(s=1)=>`<g transform="scale(${s})"><path d="M-30 -10V-36Q-30 -72 0 -72Q30 -72 30 -36V-10" stroke="#C9D3F5" stroke-width="12" fill="none"/><rect x="-48" y="-12" width="96" height="76" rx="18" fill="#7C8FD0"/><circle cy="22" r="9" fill="#0A1128"/><rect x="-4" y="22" width="8" height="24" rx="4" fill="#0A1128"/></g>`,
 house:(s=1,c='#7C8FD0')=>`<g transform="scale(${s})"><path d="M-70 8L0 -58L70 8" stroke="${c}" stroke-width="14" fill="none" stroke-linejoin="round" stroke-linecap="round"/><rect x="-50" y="2" width="100" height="70" rx="10" fill="${c}"/><rect x="-14" y="30" width="28" height="42" rx="6" fill="#0A1128" opacity=".5"/></g>`,
 plane:(s=1)=>`<g transform="scale(${s}) rotate(-20)"><path d="M-70 0L70 -10L-70 -26L-40 -10Z" fill="#CFE3FF"/><path d="M-10 -8L-46 40L-26 40L22 -6Z" fill="#9FB8F0"/><path d="M-10 -14L-40 -56L-22 -56L24 -16Z" fill="#9FB8F0"/></g>`,
 heart:(s=1,c=C.coral)=>`<g transform="scale(${s})"><path d="M0 52C-70 6 -60 -50 -26 -50Q-4 -50 0 -26Q4 -50 26 -50C60 -50 70 6 0 52Z" fill="${c}"/></g>`,
};
function kid(t,x,y,s=1){const b=Math.sin(t*2)*2;return `<g transform="translate(${x} ${y+b}) scale(${s})"><ellipse cx="0" cy="170" rx="70" ry="12" fill="#000" opacity=".25"/><path d="M-52 170L-58 70Q-58 40 -30 40L30 40Q58 40 58 70L52 170Z" fill="#E0805A"/><circle cx="0" cy="0" r="52" fill="${C.skin}"/><path d="M-54 -6Q-60 -60 0 -62Q60 -60 54 -6Q40 -36 0 -34Q-40 -36 -54 -6Z" fill="#3A2A33"/><circle cx="-18" cy="6" r="6" fill="#2A2233"/><circle cx="18" cy="6" r="6" fill="#2A2233"/><path d="M-14 30Q0 24 14 30" stroke="#7A3F3A" stroke-width="5" fill="none" stroke-linecap="round"/></g>`}
const S=[];

window.V2={C,clamp,E,EO,BK,seg,R,fmt,T,STARS,SNOW,DUST,DEFS,bgBase,stars,dust,snow,city,glassPill,pop,smoothstep,man,bullAt,bullActE,bullActG,win,card,badge,topic,I,kid,S};
})();
