// Video 2 (Parasi var ama yasamiyor) - ilk 29.4 sn. Gece/kis, kesit daire, kagit-kesim hissi. Video 1'den bagimsiz.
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
 h+=`<g opacity=".9"><circle cx="${400+Math.sin(t*.2)*120}" cy="${300+Math.cos(t*.17)*80}" r="380" fill="${tone?'#2A5C9A':'#4C3C9E'}" opacity=".35" filter="url(#blur40)"/><circle cx="${1500+Math.cos(t*.15)*140}" cy="${800+Math.sin(t*.2)*90}" r="420" fill="${tone?'#1B7E8C':'#B2476B'}" opacity=".28" filter="url(#blur40)"/></g>`;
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
// ---------- sahneler ----------
const S=[];
// A 0-2.9 : gece sehri, bir pencereye yaklasma
S.push({a:0,b:3.0,f:(t,u)=>{
 const z=1+u*.09; let h=`<g transform="translate(960 600) scale(${z}) translate(-960 -600) translate(${-u*40} 0)">`;
 h+=bgBase(t,0)+stars(t)+`<circle cx="1480" cy="170" r="64" fill="#FFF4D2"/><circle cx="1500" cy="156" r="58" fill="#0B1230" opacity=".0"/>`;
 h+=city(t,980,.82,'#101A44')+city(t+3,1060,1.25,'#0B1334');
 // vurgulu pencere
 const g=.5+.5*Math.sin(t*3);
 h+=`<g transform="translate(1180 640)"><circle r="150" fill="url(#glamp)" opacity="${.7+.3*g}"/><rect x="-26" y="-34" width="52" height="68" rx="8" fill="${C.lamp}"/><path d="M0 -34V34M-26 0H26" stroke="#B87814" stroke-width="4"/></g>`;
 h+=dust(t,'#FFE3A6',.35)+`</g>`;
 h+=pop(glassPill('Çevrende mutlaka vardır',0,0,50),t,1.0,{x:960,y:240,rise:30});
 return h}});
// B 2.8-7.5 : kesit oda + maas cubugu + telefon bakiyesi
S.push({a:2.8,b:7.6,f:(t,u)=>{
 const z=1+u*.05;let h=`<g transform="translate(960 560) scale(${z}) translate(-960 -560)">`;
 h+=bgBase(t,0);
 // oda kesiti
 h+=`<g transform="translate(120 110)"><rect width="1000" height="780" rx="40" fill="url(#gwall)" filter="url(#sh)"/><rect y="610" width="1000" height="170" rx="0" fill="${C.floor}"/><path d="M0 610H1000" stroke="#3B4A92" stroke-width="4"/>`;
 // pencere
 h+=`<g transform="translate(90 90)"><rect width="260" height="330" rx="14" fill="#0C1536" stroke="#4B5CA8" stroke-width="12"/><clipPath id="wb"><rect width="260" height="330" rx="8"/></clipPath><g clip-path="url(#wb)">${city(t,310,.4,'#16224F')}</g><circle cx="190" cy="70" r="26" fill="#FFF4D2"/><path d="M130 0V330M0 165H260" stroke="#4B5CA8" stroke-width="8"/></g>`;
 // lamba
 h+=`<g transform="translate(870 360)"><circle cx="0" cy="-20" r="260" fill="url(#glamp)" opacity=".8"/><rect x="-6" y="60" width="12" height="250" fill="#6D6A86"/><path d="M-60 60L60 60L38 -26L-38 -26Z" fill="${C.lamp}"/><ellipse cx="0" cy="316" rx="60" ry="12" fill="#000" opacity=".3"/></g>`;
 // koltuk
 h+=`<g transform="translate(500 470)"><rect x="-290" y="30" width="580" height="170" rx="44" fill="#5A4FA3"/><rect x="-260" y="-70" width="520" height="130" rx="50" fill="#6B5FB8"/><rect x="-310" y="0" width="70" height="200" rx="30" fill="#4C4290"/><rect x="240" y="0" width="70" height="200" rx="30" fill="#4C4290"/></g>`;
 h+=`<g transform="translate(500 400)">${man('phone',t,0,0,.9)}</g>`;
 h+=`</g>`;
 // maas cubugu infografigi
 const gp=E(seg(t,3.6,5.0));
 h+=`<g transform="translate(1290 250)" filter="url(#sh)" opacity="${E(seg(t,3.3,3.9))*(1-E(seg(t,5.5,6.0)))}"><rect width="520" height="470" rx="36" fill="rgba(255,255,255,.1)" stroke="rgba(255,255,255,.4)" stroke-width="2.5"/>${T('Gelir',260,66,40,C.cream,{w:800,ls:2})}
  <rect x="110" y="${420-150*gp}" width="120" height="${150*gp}" rx="16" fill="#7C8FD0"/><rect x="290" y="${420-300*gp}" width="120" height="${300*gp}" rx="16" fill="url(#gteal)"/>
  ${T('Ortalama',170,448,26,C.sky,{w:700})}${T('O',350,448,26,C.teal,{w:800})}
  <path d="M70 ${420-150}H450" stroke="${C.cream}" stroke-width="3.5" stroke-dasharray="12 10" opacity="${gp}"/></g>`;
 // telefon / bakiye
 const sp=seg(t,5.7,6.3),ph=E(sp);
 if(t>5.6){const bal=2480000*EO(seg(t,5.9,7.0));
  h+=`<g transform="translate(1530 ${760+ (1-ph)*160}) rotate(${-4+(1-ph)*10})" opacity="${ph}" filter="url(#sh)"><rect x="-190" y="-290" width="380" height="580" rx="48" fill="#0A1128" stroke="#4B5CA8" stroke-width="6"/><rect x="-170" y="-262" width="340" height="524" rx="30" fill="#17224F"/>${T('Vadesiz hesap',-140,-196,28,C.sky,{a:'start',w:700})}${T('₺ '+fmt(bal),-140,-120,54,C.gold,{a:'start',w:900})}
  <rect x="-140" y="-70" width="280" height="150" rx="16" fill="rgba(255,255,255,.06)"/><path d="M-120 20L120 18" stroke="${C.teal}" stroke-width="7" stroke-linecap="round"/>${T('hareket yok',0,60,24,C.sky,{w:600})}
  <rect x="-140" y="120" width="280" height="58" rx="29" fill="rgba(255,255,255,.1)"/>${T('hesabında duruyor',0,160,26,C.cream,{w:700})}</g>`}
 h+=pop(glassPill('İyi kazanıyor',0,0,46),t,3.1,{x:620,y:960,rise:30});
 return h}});
// C 7.4-11.6 : uc nesne kartı
S.push({a:7.4,b:11.7,f:(t,u)=>{
 let h=`<g transform="translate(960 540) scale(${1+u*.04}) translate(-960 -540)">`+bgBase(t,0)+dust(t,'#FFE3A6',.4);
 // raf
 h+=`<rect x="0" y="780" width="1920" height="300" fill="${C.floor}"/><rect x="0" y="772" width="1920" height="12" fill="#3B4A92"/>`;
 const cards=[
  {x:420,t0:7.9,lab:'Yıllardır aynı araba',g:()=>`<g transform="translate(0 40)"><path d="M-180 60L-180 0Q-176 -30 -120 -36L-84 -96Q-72 -112 -48 -112L64 -112Q86 -112 98 -94L134 -36Q184 -30 186 0L186 60Z" fill="#5C7FB8"/><path d="M-70 -90L-104 -40L0 -40L0 -90Z" fill="#CFE3FF"/><path d="M12 -90L12 -40L110 -40L74 -90Z" fill="#CFE3FF"/><circle cx="-100" cy="62" r="42" fill="#1B2347"/><circle cx="-100" cy="62" r="18" fill="#7C8FD0"/><circle cx="104" cy="62" r="42" fill="#1B2347"/><circle cx="104" cy="62" r="18" fill="#7C8FD0"/><ellipse cx="-20" cy="-8" rx="60" ry="10" fill="#fff" opacity=".12"/><path d="M-150 20L-110 8M60 10L110 30" stroke="#8A5A3C" stroke-width="5" opacity=".7"/></g>`},
  {x:960,t0:9.2,lab:'Çatlak telefon',g:()=>`<g transform="rotate(-6)"><rect x="-84" y="-150" width="168" height="300" rx="28" fill="#10173A"/><rect x="-72" y="-132" width="144" height="264" rx="14" fill="#2A3A7A"/><path d="M-30 -132L-6 -58L-42 -10L8 40L-20 132M-6 -58L42 -80M8 40L60 70M-42 -10L-72 -40" stroke="#E8F0FF" stroke-width="4" fill="none" stroke-linecap="round" opacity=".9"/></g>`},
  {x:1500,t0:10.1,lab:'Yıllardır tatil yok',g:(tt)=>`<g><rect x="-92" y="-92" width="184" height="164" rx="22" fill="#FFF1D6"/><rect x="-92" y="-92" width="184" height="46" rx="22" fill="${C.coral}"/>${[-50,50].map(xx=>`<rect x="${xx-6}" y="-112" width="12" height="36" rx="6" fill="#B8D2FF"/>`).join('')}${T('?',0,40,88,C.ink,{w:900})}</g><g transform="translate(120 70) rotate(8)"><rect x="-54" y="-40" width="108" height="76" rx="14" fill="#7B5CF0"/><rect x="-18" y="-58" width="36" height="22" rx="8" fill="none" stroke="#7B5CF0" stroke-width="7"/><path d="M-54 -2H54" stroke="#fff" stroke-width="5" opacity=".4"/><path d="M-40 -34Q-10 -10 40 -30M-30 20Q20 0 46 24" stroke="#fff" stroke-width="2.5" opacity=".5" fill="none"/></g>`}];
 for(const c of cards){h+=pop(`<g filter="url(#sh)"><rect x="-260" y="-290" width="520" height="590" rx="52" fill="rgba(255,255,255,.1)" stroke="rgba(255,255,255,.4)" stroke-width="2.5"/><g transform="translate(0 -40) scale(1.2)">${c.g(t)}</g>${T(c.lab,0,236,38,C.cream,{w:800})}</g>`,t,c.t0,{x:c.x,y:470,s:1,rise:60})}
 h+='</g>';return h}});
// D 11.4-15.4 : soguk ev, termostat, fatura
S.push({a:11.4,b:15.5,f:(t,u)=>{
 let h=`<g transform="translate(960 540) scale(${1+u*.05}) translate(-960 -540)">`+bgBase(t,1);
 h+=`<g transform="translate(120 110)"><rect width="1000" height="780" rx="40" fill="#1F3A66" filter="url(#sh)"/><rect y="610" width="1000" height="170" fill="#12264A"/><path d="M0 610H1000" stroke="#3E6AA8" stroke-width="4"/>`;
 h+=`<g transform="translate(90 90)"><rect width="300" height="360" rx="14" fill="#0B1B3A" stroke="#7FA6D8" stroke-width="12"/><clipPath id="wc"><rect width="300" height="360"/></clipPath><g clip-path="url(#wc)">${snow(t*1.2,0,1920,.95).replace(/cx="([\d.\-]+)"/g,(m,x)=>`cx="${(parseFloat(x)%300+300)%300}"`)}</g><path d="M150 0V360M0 180H300" stroke="#7FA6D8" stroke-width="8"/></g>`;
 // battaniye + koltuk
 h+=`<g transform="translate(560 480)"><rect x="-290" y="30" width="580" height="170" rx="44" fill="#40508F"/><rect x="-260" y="-70" width="520" height="130" rx="50" fill="#4C5CA0"/></g>`;
 h+=`<g transform="translate(560 410)">${man('cold',t,0,0,.9)}</g>`;
 h+=`<g transform="translate(560 640)"><path d="M-250 0Q-240 -90 -110 -100L110 -100Q240 -90 250 0Z" fill="#C9585E"/><path d="M-200 -20L200 -20M-170 -55L170 -55" stroke="#E98085" stroke-width="5" opacity=".6"/></g>`;
 h+=`</g>`;
 // termostat
 const th=E(seg(t,11.8,12.4)),ang=-120+ (1-E(seg(t,12.0,13.0)))*70;
 h+=`<g transform="translate(1440 400)" opacity="${th}" filter="url(#sh)"><g transform="scale(${.7+.3*BK(seg(t,11.8,12.5))})"><rect x="-190" y="-190" width="380" height="380" rx="70" fill="#1B2347" stroke="#4B5CA8" stroke-width="6"/><circle r="130" fill="#0E1636" stroke="#35D0BA" stroke-width="9"/>
  ${[...Array(9)].map((_,i)=>{const a=(-135+i*33.75)*Math.PI/180;return `<line x1="${Math.cos(a)*108}" y1="${Math.sin(a)*108}" x2="${Math.cos(a)*124}" y2="${Math.sin(a)*124}" stroke="#7C8FD0" stroke-width="5"/>`}).join('')}
  <g transform="rotate(${ang})"><path d="M0 0L102 0" stroke="${C.coral}" stroke-width="10" stroke-linecap="round"/></g><circle r="14" fill="${C.cream}"/>${T('16°',0,76,46,'#7FD4FF',{w:900})}</g>${T('Kombi düşükte',0,250,40,C.cream,{w:800})}</g>`;
 // fatura
 const fb=E(seg(t,13.6,14.3));
 h+=`<g transform="translate(1440 810) rotate(${-4+(1-fb)*8})" opacity="${fb}" filter="url(#sh)"><rect x="-190" y="-80" width="380" height="160" rx="22" fill="${C.cream}"/>${T('FATURA',-150,-32,28,'#5A5F7A',{a:'start',w:800,ls:3})}${T('₺ az gelsin',-150,30,50,C.ink,{a:'start',w:900})}<path d="M130 -12L160 -12L146 20Z" fill="${C.teal}"/></g>`;
 return h+'</g>'}});
// E 15.1-19.4 : boga + soru
S.push({a:15.1,b:19.5,f:(t,u)=>{
 let h=bgBase(t,0)+stars(t,.6)+dust(t,'#FFE3A6',.35);
 const q=E(seg(t,16.5,17.2));
 h+=`<g transform="translate(1040 470)" opacity="${q}"><g transform="scale(${.85+.15*BK(seg(t,16.5,17.2))})" filter="url(#sh)"><rect x="-640" y="-250" width="1280" height="500" rx="80" fill="rgba(255,255,255,.1)" stroke="rgba(255,255,255,.4)" stroke-width="3"/>
  ${T('Bu insan',0,-120,64,C.sky,{w:700})}
  <g transform="translate(-300 40)"><rect x="-230" y="-86" width="460" height="172" rx="46" fill="${t>18.0?'rgba(255,255,255,.1)':'url(#ggold)'}"/>${T('ZENGİN Mİ',0,26,66,t>18.0?C.cream:C.ink,{w:900})}</g>
  <g transform="translate(300 40)"><rect x="-230" y="-86" width="460" height="172" rx="46" fill="${t>18.0?'url(#gcoral)':'rgba(255,255,255,.1)'}"/>${T('FAKİR Mİ?',0,26,66,t>18.0?'#fff':C.cream,{w:900})}</g></g></g>`;
 const bp=E(seg(t,15.2,15.45));
 h+=`<g opacity="${bp}">${(()=>{const b=bullActE(t);return bullAt(b.ex,300,740,1.3,t,'#FF6F61',b.o)})()}</g>`;
 h+=pop(glassPill('Parası var, ama…',0,0,46),t,15.6,{x:760,y:960,rise:30});
 return h}});
// F 19.4-24.9 : iki yuz
S.push({a:19.4,b:25.0,f:(t,u)=>{
 let h=bgBase(t,0);
 const sp=E(seg(t,19.6,20.2));
 // sol: altin
 h+=`<g opacity="${sp}"><clipPath id="L"><rect width="940" height="1080"/></clipPath><g clip-path="url(#L)"><rect width="940" height="1080" fill="#1E2A60"/><circle cx="470" cy="520" r="360" fill="url(#glamp)"/>
  <g transform="translate(470 540) rotate(${-6+Math.sin(t)*2})" filter="url(#sh)"><rect x="-300" y="-190" width="600" height="380" rx="44" fill="url(#ggold)"/><rect x="-300" y="-100" width="600" height="70" fill="#B8791A" opacity=".55"/><rect x="-250" y="70" width="210" height="34" rx="12" fill="#fff" opacity=".6"/><circle cx="210" cy="86" r="42" fill="#fff" opacity=".35"/><circle cx="170" cy="86" r="42" fill="#fff" opacity=".35"/></g>
  ${[...Array(8)].map((_,i)=>`<circle cx="${150+i*95}" cy="${880+Math.sin(t*2+i)*8}" r="30" fill="url(#ggold)"/>`).join('')}
  ${dust(t,'#FFE9B0',.6)}</g></g>`;
 h+=`<g opacity="${sp}"><clipPath id="Rr"><rect x="980" width="940" height="1080"/></clipPath><g clip-path="url(#Rr)"><rect x="980" width="940" height="1080" fill="#12264A"/>
  <g transform="translate(1450 560) scale(1.45)"><rect x="-300" y="-250" width="600" height="500" rx="30" fill="#1C3A6A"/><rect x="-300" y="150" width="600" height="100" fill="#0F2040"/>
   <g transform="translate(-130 -120)"><rect width="170" height="200" rx="10" fill="#0B1B3A" stroke="#6F96C8" stroke-width="9"/>${snow(t,0,1920,.9).replace(/cx="([\d.\-]+)"/g,(m,x)=>`cx="${(parseFloat(x)%170+170)%170}"`)}</g>
   <g transform="translate(100 120)"><rect x="-80" y="-10" width="160" height="30" rx="12" fill="#3B4B88"/><rect x="-60" y="-84" width="120" height="76" rx="18" fill="#4C5CA0"/></g>
   <path d="M60 -250Q60 -150 60 -120" stroke="#3B4B88" stroke-width="5"/><path d="M30 -118H90L76 -60H44Z" fill="#2A3A70"/></g>
  <rect x="980" width="940" height="1080" fill="#0B1B3A" opacity="${.15+.1*Math.sin(t)}"/>${snow(t,980,1920,.6)}</g></g>`;
 h+=`<rect x="938" width="4" height="1080" fill="rgba(255,255,255,.6)" opacity="${sp}"/>`;
 h+=pop(glassPill('Hesabına bakarsan',0,0,50,{col:C.gold}),t,19.9,{x:470,y:160,rise:30});
 h+=pop(glassPill('Hayatına bakarsan',0,0,50,{col:'#9FD6FF'}),t,21.1,{x:1450,y:160,rise:30});
 h+=pop(`<rect x="-380" y="-60" width="760" height="120" rx="60" fill="url(#gteal)" filter="url(#sh)"/>${T('İşte videonun konusu bu',0,18,46,C.ink,{w:900})}`,t,23.3,{x:960,y:940,rise:40});
 return h}});
// G 24.8-29.4 : baslik + boga
S.push({a:24.8,b:29.4,f:(t,u)=>{
 let h=bgBase(t,0)+stars(t,.7)+dust(t,'#FFE3A6',.4);
 // kasa ve bos tabak
 const k=E(seg(t,25.1,25.9));
 h+=`<g opacity="${k}" transform="translate(0 ${(1-k)*40})">
  <g transform="translate(520 640)" filter="url(#sh)"><rect x="-210" y="-210" width="420" height="420" rx="46" fill="#3A4A8C"/><rect x="-180" y="-180" width="360" height="360" rx="30" fill="#2A3874"/><circle r="92" fill="#1B2552" stroke="url(#ggold)" stroke-width="16"/><path d="M0 -70V70M-70 0H70" stroke="url(#ggold)" stroke-width="12" stroke-linecap="round"/><circle cx="0" cy="0" r="18" fill="url(#ggold)"/><circle cx="-210" cy="-120" r="0" fill="none"/></g>
  <circle cx="520" cy="640" r="320" fill="url(#glamp)" opacity=".5"/>
  <g transform="translate(1090 800)" filter="url(#sh)"><ellipse cx="0" cy="40" rx="200" ry="40" fill="#E6D8C0"/><ellipse cx="0" cy="26" rx="160" ry="30" fill="#FFF1D6"/><path d="M-40 -60L-80 0M0 -80L0 0M40 -60L80 0" stroke="#B0B6C8" stroke-width="5" stroke-linecap="round" opacity=".6"/><path d="M-80 -90Q-110 -140 -60 -170M0 -110Q-30 -160 20 -190M80 -90Q50 -140 100 -170" stroke="#9FB1E6" stroke-width="5" fill="none" opacity="${.3+.2*Math.sin(t*3)}"/></g></g>`;
 const ti=E(seg(t,25.0,25.8)),ti2=E(seg(t,25.5,26.3));
 h+=`<g transform="translate(960 250)" filter="url(#sh)">${T('VARLIK İÇİNDE',0,0,118,C.cream,{w:900,ls:3,st:'#0A1128',sw:14}).replace('<text','<text opacity="'+ti+'"')}${T('YOKLUK',0,130,152,C.gold,{w:900,ls:6,st:'#0A1128',sw:16}).replace('<text','<text opacity="'+ti2+'"')}</g>`;
 const bq=E(seg(t,28.0,28.3));
 h+=`<g opacity="${bq}">${(()=>{const b=bullActG(t);return bullAt(b.ex,1600,690,1.15,t,'#FF6F61',b.o)})()}</g>`;
 h+=pop(`<rect x="-420" y="-64" width="840" height="128" rx="64" fill="rgba(255,255,255,.16)" stroke="rgba(255,255,255,.6)" stroke-width="3" filter="url(#sh)"/>${T('Buna psikoloji ne diyor?',0,22,56,C.cream,{w:800})}`,t,28.2,{x:960,y:960,rise:40});
 return h}});
// ---------- ana render ----------
window.render=function(t){
 let body='';
 for(const s of S){const fi=E(seg(t,s.a,s.a+.45)),fo=1-E(seg(t,s.b-.45,s.b));const op=s===S[0]?fo:Math.min(fi,fo);if(op<=0)continue;body+=`<g opacity="${op}">${s.f(t,clamp((t-s.a)/(s.b-s.a)))}</g>`}
 const endf=1-E(seg(t,29.1,29.4));
 svg.innerHTML=DEFS+`<g opacity="${endf}">${body}</g><rect width="1920" height="1080" fill="url(#gvig)"/><rect width="1920" height="1080" fill="url(#grain)" opacity=".7"/>`;
};
})();
