// Video 2 (yeni stil): sonsuz tuval, pastel duz-vektor "fasulye" karakterler, kinetik yazi, yumusak kamera gecisleri.
(function(){
const svg=document.getElementById('s');
const K={ink:'#23263B',cream:'#FFF6E8',tomato:'#FF5A4D',teal:'#1FB5A5',indigo:'#4B4DED',mustard:'#FFB400',peach:'#FFD3BD',mint:'#BFEBDD',lilac:'#D8D3FF',butter:'#FFE9A0',sky:'#CFE3F7',skin:'#F2B792',navy:'#2F3A86'};
const clamp=(x,a=0,b=1)=>Math.min(Math.max(x,a),b);
const E=x=>{x=clamp(x);return x*x*(3-2*x)};
const EIO=x=>{x=clamp(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};
const EO=x=>{x=clamp(x);return 1-Math.pow(1-x,3)};
const BK=x=>{x=clamp(x);const c1=2.2,c3=c1+1;return 1+c3*Math.pow(x-1,3)+c1*Math.pow(x-1,2)};
const seg=(t,a,b)=>clamp((t-a)/(b-a));
const R=(()=>{let s=11;return()=>{s=(s*16807)%2147483647;return s/2147483647}})();
const T=(txt,x,y,size,fill,o={})=>`<text x="${x}" y="${y}" font-family="${o.f||'Montserrat'}" font-weight="${o.w||800}" font-size="${size}" fill="${fill}" text-anchor="${o.a||'middle'}" ${o.ls?`letter-spacing="${o.ls}"`:''}>${txt}</text>`;
const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const mix=(a,b,u)=>{const A=hx(a),B=hx(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*u).toString(16).padStart(2,'0')).join('')};
const GR=(()=>{const c=document.createElement('canvas');c.width=c.height=200;const x=c.getContext('2d');const d=x.createImageData(200,200);for(let i=0;i<d.data.length;i+=4){const v=120+R()*135;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=26}x.putImageData(d,0,0);return c.toDataURL()})();
const DEFS=`<defs><filter id="sh" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="12" stdDeviation="12" flood-color="#23263B" flood-opacity=".22"/></filter>
<filter id="sh2" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="6" stdDeviation="7" flood-color="#23263B" flood-opacity=".2"/></filter>
<linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE08A"/><stop offset="1" stop-color="#FFAE1A"/></linearGradient>
<pattern id="grain" width="200" height="200" patternUnits="userSpaceOnUse"><image href="${GR}" width="200" height="200"/></pattern></defs>`;
// ---- sahne zamanlari ve tuval konumlari ----
const SC=[{a:0,b:3.0},{a:2.8,b:7.6},{a:7.4,b:11.7},{a:11.4,b:15.5},{a:15.1,b:19.5},{a:19.4,b:25.0},{a:24.8,b:29.4}];
const XS=i=>i*2500;
const BGS=[['#FDEBD9','#F8D4BC'],['#FFF2D9','#F9DDB6'],['#ECE8FF','#D9D3FB'],['#E1EEF9','#BFD6EE'],['#FFF0D6','#FBD9C8'],['#FFF3DE','#F6D8B8'],['#2A2E66','#1B1E49']];
const INK=['#23263B','#23263B','#23263B','#23263B','#23263B','#23263B','#FFF6E8'];
function camAt(t){ // kamera: tutma + yumusak gecis (yakinlas-uzaklas)
 let i=0;for(let k=0;k<SC.length-1;k++){if(t>=SC[k+1].a-.35)i=k+1}
 let u=0,from=i,to=i;
 if(i>0){u=seg(t,SC[i].a-.35,SC[i].a+.75);if(u<1){from=i-1;to=i}}
 const e=EIO(u);const cx=XS(from)+(XS(to)-XS(from))*e;
 const zoom=1-.22*Math.sin(Math.PI*u);
 const si=to; const idle=1+.035*seg(t,SC[si].a,SC[si].b);
 return {cx,cy:-Math.sin(Math.PI*u)*70,z:zoom*idle,u,i:to,from}}
// ---- fasulye karakter ----
function face(cx,cy,A,t,must){
 const blink=((t+1.1)%3.4)<.11, lidF=blink?.1:(1-(A.lid||0)*.7);
 const bo=-14+((A.w||0)*0)-(A.r||0)*10, bi=-16-(A.w||0)*14-(A.r||0)*10, bout=-14+(A.w||0)*7-(A.r||0)*10;
 let h=`<g transform="translate(${cx} ${cy})">`;
 h+=`<path d="M-42 ${bout-34}L-14 ${bi-30}M14 ${bi-30}L42 ${bout-34}" stroke="${K.ink}" stroke-width="7" stroke-linecap="round" fill="none"/>`;
 h+=`<g transform="translate(${(A.lx||0)*.5} ${(A.ly||0)*.4}) translate(0 -14) scale(1 ${lidF}) translate(0 14)"><ellipse cx="-27" cy="-14" rx="9" ry="11" fill="${K.ink}"/><ellipse cx="27" cy="-14" rx="9" ry="11" fill="${K.ink}"/><circle cx="${-24+(A.lx||0)*.2}" cy="${-18+(A.ly||0)*.15}" r="3" fill="#fff"/><circle cx="${30+(A.lx||0)*.2}" cy="${-18+(A.ly||0)*.15}" r="3" fill="#fff"/></g>`;
 const m=A.mouth||'flat';
 if(must) h+=`<path d="M-26 22Q-12 12 0 20Q12 12 26 22Q12 30 0 26Q-12 30 -26 22Z" fill="${K.ink}"/>`;
 if(m=='smile') h+=`<path d="M-20 34Q0 52 20 34" stroke="${K.ink}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
 else if(m=='frown') h+=`<path d="M-16 44Q0 32 16 44" stroke="${K.ink}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
 else if(m=='o') h+=`<ellipse cx="0" cy="42" rx="11" ry="${10+(A.sigh||0)*5}" fill="${K.ink}"/>`;
 else h+=`<path d="M-14 40L14 40" stroke="${K.ink}" stroke-width="7" stroke-linecap="round"/>`;
 return h+'</g>'}
function bean(o){
 const {x,y,s=1,body=K.indigo,skin=K.skin,hair=null,t=0,A={},kind='plain',alpha=1}=o;
 const bob=Math.sin(t*2.1+x*.01)*3, br=Math.sin(t*2.1+x*.01)*.012+(A.sigh||0)*.02;
 const shx=A.shiver?Math.sin(t*41)*3.5*A.shiver:0, shy=A.shiver?Math.sin(t*37+1)*1.6*A.shiver:0;
 let h=`<g opacity="${alpha}" transform="translate(${x+shx} ${y+bob+shy}) scale(${s*(1-br)} ${s*(1+br)})">`;
 h+=`<ellipse cx="0" cy="6" rx="108" ry="15" fill="${K.ink}" opacity=".14"/>`;
 if(kind!='cold') h+=`<rect x="-64" y="-30" width="48" height="38" rx="18" fill="${K.ink}"/><rect x="16" y="-30" width="48" height="38" rx="18" fill="${K.ink}"/>`;
 const sh=kind=='cold'?-10*(A.shiver||0)-9*(A.sigh||0):0;
 h+=`<g transform="translate(0 ${sh})"><path d="M-88 -16L-88 -152Q-88 -256 0 -256Q88 -256 88 -152L88 -16Q88 -6 78 -6L-78 -6Q-88 -6 -88 -16Z" fill="${body}"/>`;
 if(kind=='man'||kind=='cold'){h+=`<path d="M-44 -250L0 -170L44 -250Z" fill="${K.cream}"/><path d="M0 -170L0 -20" stroke="${mix(body,'#000000',.25)}" stroke-width="5" opacity=".6"/>`+[-130,-90,-50].map(yy=>`<circle cx="0" cy="${yy}" r="6" fill="${mix(body,'#000000',.35)}"/>`).join('')}
 h+='</g>';
 // kollar
 const sw=A.arm||0;
 if(kind=='man') h+=`<path d="M-86 -210Q-130 -150 -70 -112" stroke="${body}" stroke-width="40" stroke-linecap="round" fill="none"/><path d="M86 -210Q130 -150 70 -112" stroke="${body}" stroke-width="40" stroke-linecap="round" fill="none"/><g transform="translate(0 ${-112+sw*.3}) rotate(${-6+sw*.3})"><rect x="-30" y="-52" width="60" height="104" rx="12" fill="${K.ink}"/><rect x="-25" y="-45" width="50" height="90" rx="8" fill="${K.mustard}"/>${T('₺',0,12,36,K.ink,{w:900})}</g><circle cx="-52" cy="-108" r="19" fill="${skin}"/><circle cx="${52+sw*.2}" cy="${-108-Math.abs(sw)*.5}" r="19" fill="${skin}"/>`;
 else if(kind=='cold'){const rub=Math.sin(t*9)*(A.shiver||0)*9;h+=`<path d="M-86 -200Q-110 -120 -40 -96" stroke="${body}" stroke-width="40" stroke-linecap="round" fill="none"/><path d="M86 -200Q110 -120 40 -96" stroke="${body}" stroke-width="40" stroke-linecap="round" fill="none"/>`}
 else {h+=`<path d="M-86 -206Q-124 -150 -108 -96" stroke="${body}" stroke-width="38" stroke-linecap="round" fill="none"/><path d="M86 -206Q${124+sw} -150 ${108+sw} -96" stroke="${body}" stroke-width="38" stroke-linecap="round" fill="none"/><circle cx="-108" cy="-86" r="19" fill="${skin}"/><circle cx="${108+sw}" cy="-86" r="19" fill="${skin}"/>`}
 // kafa
 h+=`<g transform="translate(0 ${(A.hy||0)+sh*.5}) rotate(${A.tilt||0} 0 -250)">`;
 h+=`<circle cx="0" cy="-312" r="74" fill="${skin}"/>`;
 if(kind=='man'){h+=`<path d="M-74 -318Q-76 -392 0 -390Q76 -392 74 -318Q60 -352 14 -356Q-30 -346 -74 -318Z" fill="${K.ink}"/><path d="M-76 -314Q-82 -296 -74 -280L-66 -314Z" fill="#9A9AAE"/><path d="M76 -314Q82 -296 74 -280L66 -314Z" fill="#9A9AAE"/>`}
 else if(hair){h+=`<path d="M-72 -318Q-74 -388 0 -386Q74 -388 72 -318Q50 -352 0 -350Q-50 -352 -72 -318Z" fill="${hair}"/>`}
 h+=face(0,-308,A,t,kind=='man'||kind=='cold');
 if(kind=='cold'){const pm=Math.sin(t*5)*5+(A.shiver?Math.sin(t*41)*3:0);
  h+=`<path d="M-76 -332Q-80 -418 0 -420Q80 -418 76 -332Q0 -354 -76 -332Z" fill="${K.teal}"/><rect x="-80" y="-346" width="160" height="26" rx="13" fill="#168F83"/><circle cx="${pm}" cy="${-428-Math.abs(pm)*.3}" r="19" fill="#E8FFF9"/>`}
 h+='</g>';
 if(kind=='cold'){const sw2=Math.sin(t*2.4)*5+(A.shiver||0)*Math.sin(t*39)*3;
  h+=`<path d="M-90 -248Q0 -208 90 -248L96 -200Q0 -160 -96 -200Z" fill="${K.tomato}"/><path d="M50 -200L${76+sw2} -110L${112+sw2} -122L88 -208Z" fill="#E64538"/>`;
  h+=`<rect x="-120" y="-120" width="240" height="120" rx="44" fill="${K.tomato}"/><path d="M-96 -86Q0 -66 96 -86" stroke="#E64538" stroke-width="8" fill="none" stroke-linecap="round"/>`;
  const big=1+(A.sigh||0)*1.5;for(let i=0;i<4;i++){const u=(t*.8+i*.25)%1;h+=`<circle cx="${50+u*80*big}" cy="${-300-u*70*big}" r="${(8+u*22)*big}" fill="#fff" opacity="${(1-u)*.8*(.6+(A.sigh||0))}"/>`}}
 return h+'</g>'}
// ---- oyunculuk egrileri ----
const sm=(t,a,b)=>E(seg(t,a,b));
function actMan(t){const A={lx:0,ly:0,tilt:0,hy:0,w:0,r:0,lid:0,mouth:'flat',arm:0,sigh:0};
 const bob=Math.sin(t*1.7)*1.6;const up=sm(t,4.85,5.2)*(1-sm(t,6.3,6.7)),gl=sm(t,3.9,4.05)*(1-sm(t,4.35,4.5));
 A.ly=6*(1-up)-5*up-4*gl;A.lx=Math.sin(t*2.1)*3*(1-up)-9*gl;A.tilt=bob-3*up+Math.sin(t*.9);A.hy=-6*up;A.r=.55*up+.25*gl;A.mouth=up>.5?'smile':'flat';A.lid=.15*(1-up);A.arm=Math.sin(t*3.1)*5*(1-up);return A}
function actCold(t){const A={lx:0,ly:0,tilt:0,hy:0,w:.55,r:0,lid:.38,mouth:'frown',shiver:1*sm(t,11.5,11.9),sigh:0,arm:0};
 const th=sm(t,12.2,12.5)*(1-sm(t,13.1,13.4)),bl=sm(t,13.5,13.8)*(1-sm(t,14.6,14.9)),sg=sm(t,12.9,13.1)*(1-sm(t,13.5,13.8)),bob=Math.sin(t*1.7)*1.2;
 A.lx=10*th+10*bl;A.ly=-6*th+4*bl;A.tilt=5*th-4*bl+bob;A.hy=3*sg;A.w=.55+.35*bl+.2*th;A.lid=.38*(1-th);A.mouth=sg>.1?'o':'frown';A.sigh=sg;return A}
// ---- yardimcilar ----
function pop(g,t,t0,o={}){const u=BK(seg(t,t0,t0+(o.d||.6)));const f=E(seg(t,t0,t0+.22));return `<g opacity="${f}" transform="translate(${o.x||0} ${(o.y||0)+(1-EO(seg(t,t0,t0+.5)))*(o.rise||50)}) scale(${(o.s||1)*Math.max(u,.001)})">${g}</g>`}
function tag(txt,x,y,t,t0,o={}){ // yapistirma etiket (egik, dolu renk)
 const size=o.size||46,w=txt.length*size*.6+70,h=size*1.8,rot=(o.rot??-3)+Math.sin(t*1.5+x)*.8;
 return pop(`<g transform="rotate(${rot})" filter="url(#sh2)"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="${h*.3}" fill="${o.fill||K.ink}"/>${T(txt,0,size*.35,size,o.col||K.cream,{w:800,f:'Inter'})}</g>`,t,t0,{x,y,d:.5,rise:30})}
function bubble(txt,x,y,t,t0,tailX=-1,size=40,fill=K.cream,col=K.ink){const w=txt.length*size*.56+80,h=size*2;const tx=tailX*(w/2-70);
 return pop(`<g filter="url(#sh2)"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="${h/2}" fill="${fill}"/><path d="M${tx-22} ${h/2-4}L${tx+(tailX>0?40:-40)} ${h/2+42}L${tx+22} ${h/2-4}Z" fill="${fill}"/></g>${T(txt,0,size*.35,size,col,{w:800,f:'Inter'})}`,t,t0,{x,y,d:.5,rise:30})}
function blob(x,y,r,col,op=1){return `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.86}" fill="${col}" opacity="${op}"/>`}
// ---- SAHNELER (yerel koordinat 0..1920 x 0..1080) ----
const SCN=[];
// A: kalabalikta bir kisi one cikar
SCN[0]=(t)=>{let h='';
 const cols=[K.tomato,K.teal,K.mustard,K.indigo,K.lilac,K.peach,K.mint,K.tomato,K.teal];
 const words=[['Çevrende',.3],['mutlaka',.9],['vardır',1.6]];
 h+=words.map(([w,t0],i)=>pop(T(w,0,0,i==2?150:120,i==2?K.tomato:K.ink,{w:900}),t,t0,{x:[560,1300,960][i],y:[210,210,370][i],d:.55,rise:80})).join('');
 h+=`<path d="M780 420Q870 450 960 420T1140 420" stroke="${K.tomato}" stroke-width="10" fill="none" stroke-linecap="round" stroke-dasharray="500" stroke-dashoffset="${500*(1-seg(t,1.9,2.5))}"/>`;
 const hl=4, up=EO(seg(t,.9,1.9));
 for(let i=0;i<9;i++){const x0=170+i*195; const isH=i==hl;
  const x=isH?x0+(960-x0)*up:x0, y=930+(isH?30*up:0), s=isH?.85+.4*up:.82;
  if(isH){h+=`<circle cx="${x}" cy="${y-230*s}" r="${60+480*up}" fill="${K.butter}" opacity="${.55*up}"/>`}
  h+=bean({x,y,s,body:isH?K.navy:cols[i],t:t+i*.4,alpha:isH?1:1-.45*up,kind:isH?'man':'plain',A:isH?{mouth:'smile',r:.3}:{mouth:i%2?'smile':'flat'}})}
 return h};
// B: iyi kazaniyor ama hesap duruyor
SCN[1]=(t)=>{let h='';const A=actMan(t);
 h+=blob(520,760,430,K.butter,.7);
 h+=bean({x:520,y:880,s:1.18,body:K.navy,t,kind:'man',A});
 // gelir grafigi
 const g1=BK(seg(t,3.3,4.2)),g2=BK(seg(t,3.7,4.7)),fo=1-E(seg(t,5.5,6.0));
 h+=`<g opacity="${fo}" transform="translate(1180 160)" filter="url(#sh)"><rect width="560" height="520" rx="48" fill="${K.cream}"/>${T('Gelir',280,76,48,K.ink,{w:900})}<line x1="60" y1="190" x2="500" y2="190" stroke="${K.ink}" stroke-width="4" stroke-dasharray="14 12" opacity=".35"/>
  <rect x="120" y="${440-120*g1}" width="120" height="${120*g1}" rx="26" fill="${K.lilac}"/><rect x="330" y="${440-300*g2}" width="120" height="${300*g2}" rx="26" fill="${K.teal}"/>${T('Ortalama',180,486,30,K.ink,{w:700,f:'Inter'})}${T('O',390,486,34,K.ink,{w:800,f:'Inter'})}</g>`;
 // hesap duruyor karti
 const c=seg(t,5.9,6.5);
 h+=pop(`<g filter="url(#sh)"><rect x="-260" y="-130" width="520" height="260" rx="44" fill="${K.ink}"/>${T('₺ 2.478.137',0,-10,70,K.butter,{w:900})}<path d="M-190 60L-60 60L60 60L190 60" stroke="${K.teal}" stroke-width="8" stroke-linecap="round"/>${T('hareket yok',0,106,30,'#B9BDD8',{w:700,f:'Inter'})}</g>`,t,5.9,{x:1440,y:560,d:.6});
 h+=tag('İyi kazanıyor',520,190,t,4.9,{fill:K.teal,rot:-4,size:54});
 return h};
// C: uc ipucu karti
SCN[2]=(t)=>{let h='';
 const tiles=[{x:360,c:K.peach,t0:7.9,l:'Yıllardır aynı araba'},{x:960,c:K.lilac,t0:9.2,l:'Çatlak telefon'},{x:1560,c:K.mint,t0:10.1,l:'Yıllardır tatil yok'}];
 tiles.forEach((o,i)=>{let ic='';
  if(i==0)ic=`<g transform="translate(0 ${Math.sin(t*3)*3})"><path d="M-150 40L-150 -20Q-150 -50 -120 -56L-80 -62L-40 -110Q-30 -120 -10 -120L70 -120Q90 -120 100 -104L130 -60Q160 -56 160 -20L160 40Z" fill="${K.indigo}"/><path d="M-30 -102L-62 -62L36 -62L36 -102Z M52 -102L52 -62L112 -62L88 -98Z" fill="#CFE0FF"/><g transform="translate(-90 44)"><circle r="42" fill="${K.ink}"/><circle r="18" fill="#B8BEE8"/></g><g transform="translate(100 44)"><circle r="42" fill="${K.ink}"/><circle r="18" fill="#B8BEE8"/></g></g>`;
  if(i==1){const d=seg(t,9.6,10.2);ic=`<rect x="-86" y="-150" width="172" height="300" rx="30" fill="${K.ink}"/><rect x="-72" y="-134" width="144" height="268" rx="18" fill="#2E3A8C"/><path d="M-20 -134L10 -60L-30 -10L30 60L10 134 M10 -60L66 -80 M-30 -10L-72 -26" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" stroke-dasharray="500" stroke-dashoffset="${500*(1-d)}"/>`}
  if(i==2){const fl=Math.sin(t*4)*3;ic=`<g transform="translate(-60 0)"><rect x="-90" y="-110" width="180" height="190" rx="22" fill="${K.cream}"/><rect x="-90" y="-110" width="180" height="52" rx="22" fill="${K.tomato}"/><rect x="-90" y="-84" width="180" height="26" fill="${K.tomato}"/>${T('?',0,56,120,K.ink,{w:900})}</g><g transform="translate(94 ${34+fl})"><rect x="-56" y="-44" width="112" height="86" rx="16" fill="${K.indigo}"/><path d="M-22 -44L-22 -62Q-22 -72 -12 -72L12 -72Q22 -72 22 -62L22 -44" stroke="${K.navy}" stroke-width="8" fill="none"/></g>`}
  h+=pop(`<g filter="url(#sh)"><rect x="-250" y="-280" width="500" height="620" rx="64" fill="${o.c}"/><g transform="translate(0 -40)">${ic}</g>${T(o.l,0,260,o.l.length>18?36:40,K.ink,{w:800,f:'Inter'})}</g>`,t,o.t0,{x:o.x,y:520+Math.sin(t*1.8+i)*8,d:.6,rise:90})});
 return h};
// D: soguk ev
SCN[3]=(t)=>{let h='';const A=actCold(t);
 h+=blob(560,720,420,'#BFD8F0',.8);
 for(let i=0;i<14;i++){const sx=(i*163+t*(20+i*3))%1920,sy=(i*97+t*(40+i*5))%1080;h+=`<circle cx="${sx}" cy="${sy}" r="${4+i%4*2}" fill="#fff" opacity=".8"/>`}
 h+=bean({x:560,y:900,s:1.2,body:'#5B6FB5',t,kind:'cold',A});
 const th=seg(t,12.2,12.8);
 h+=pop(`<g filter="url(#sh)"><rect x="-190" y="-190" width="380" height="380" rx="70" fill="${K.cream}"/><circle r="130" fill="#E8F0FA"/><circle r="130" fill="none" stroke="${K.teal}" stroke-width="12"/><g transform="rotate(${-40+Math.sin(t*3)*2})"><rect x="-6" y="-112" width="12" height="112" rx="6" fill="${K.tomato}"/></g><circle r="14" fill="${K.ink}"/>${T('16°',0,86,44,K.ink,{w:900})}</g>`,t,12.2,{x:1300,y:420,d:.6});
 h+=tag('Kombi düşükte',1300,700,t,12.5,{fill:K.teal,rot:3,size:40});
 h+=pop(`<g transform="rotate(${-6+Math.sin(t*2)*2})" filter="url(#sh)"><rect x="-150" y="-110" width="300" height="220" rx="28" fill="#fff"/>${T('FATURA',0,-50,32,'#7B80A8',{w:800,f:'Inter'})}<path d="M-90 -14H90M-90 20H40" stroke="#D5D8EC" stroke-width="10" stroke-linecap="round"/>${T('₺ az gelsin',0,84,44,K.ink,{w:900})}</g>`,t,13.4,{x:1520,y:870,d:.6});
 return h};
// E: terazi + boga
function bullAct(t,mode){let sx=1,sy=1,dy=0,rot=0,ex='curious';
 if(mode=='E'){const a=seg(t,15.0,15.2),j=seg(t,15.2,15.95);
  if(t<15.2){sy=1-.12*E(a);sx=1+.08*E(a)}else if(t<15.95){dy=-110*Math.sin(Math.PI*j);sy=1+.14*Math.sin(Math.PI*j);sx=1/sy}else{const l=seg(t,15.95,16.4);sy=1-.08*Math.sin(Math.PI*l);sx=1/sy}
  if(t>15.9&&t<16.45)rot=Math.sin(t*55)*2.5*(1-seg(t,15.9,16.45));if(t>=16.45)rot+=Math.sin(t*1.4)*4+7*sm(t,16.45,17);
  if(t>=17.95&&t<18.3)dy-=34*Math.sin(Math.PI*seg(t,17.95,18.3));ex=t<16.4?'shock':(t<18.0?'curious':'sad')}
 else{const j=seg(t,28.0,28.6);if(t>=28.0&&t<28.6){dy=-70*Math.sin(Math.PI*j);sy=1+.1*Math.sin(Math.PI*j);sx=1/sy}rot=Math.sin(t*1.8)*3;ex=t<28.9?'curious':'calm'}
 return {ex,sx,sy,dy,rot}}
function bullAt(x,y,s,t,b){const bob=Math.sin(t*2.2)*6;return `<g transform="translate(${x} ${y+bob+b.dy}) rotate(${b.rot}) scale(${s*b.sx} ${s*b.sy})" filter="url(#sh)">${bullSVG(b.ex,K.tomato)}</g>`}
SCN[4]=(t)=>{let h='';
 // terazi
 const tipU=BK(seg(t,18.0,18.9)),wob=Math.sin(t*2.2)*4*(1-seg(t,18,18.4)),ang=wob+(t>=18?14*tipU:0)*1;
 h+=pop(T('Bu insan',0,0,70,K.ink,{w:900}),t,16.2,{x:1180,y:190,d:.5});
 h+=`<g transform="translate(1180 520)"><path d="M-14 -20L14 -20L40 340L-40 340Z" fill="${K.navy}"/><rect x="-150" y="334" width="300" height="34" rx="17" fill="${K.navy}"/>
  <g transform="rotate(${ang})"><rect x="-380" y="-34" width="760" height="28" rx="14" fill="${K.ink}"/>
   <g transform="translate(-370 0) rotate(${-ang})"><path d="M0 -6L-90 160M0 -6L90 160" stroke="${K.ink}" stroke-width="6"/><rect x="-130" y="156" width="300" height="76" rx="34" fill="url(#gold)" filter="url(#sh2)"/>${T('ZENGİN Mİ',0,208,44,K.ink,{w:900})}</g>
   <g transform="translate(370 0) rotate(${-ang})"><path d="M0 -6L-90 160M0 -6L90 160" stroke="${K.ink}" stroke-width="6"/><rect x="-150" y="156" width="300" height="76" rx="34" fill="${K.tomato}" filter="url(#sh2)"/>${T('FAKİR Mİ?',0,208,44,K.cream,{w:900})}</g></g><circle r="26" fill="${K.mustard}" stroke="${K.ink}" stroke-width="8"/></g>`;
 const bp=E(seg(t,15.2,15.45));const b=bullAct(t,'E');
 h+=`<g opacity="${bp}">${bullAt(330,770,1.3,t,b)}</g>`;
 h+=bubble('Parası var, ama…',560,330,t,16.9,-1,42);
 return h};
// F: iki bakis
SCN[5]=(t)=>{let h='';
 const wipe=EIO(seg(t,19.6,20.4));const X=1920*(.5)*wipe+ (1-wipe)*1920*0; // ayirici ortada
 h+=`<g><rect x="0" y="0" width="${960*wipe+(wipe<1?0:0)}" height="1080" fill="#FFE9B0"/><rect x="${960*wipe}" y="0" width="${1920-960*wipe}" height="1080" fill="#CFE0F5"/></g>`;
 // sol: para
 const c=pop(`<g filter="url(#sh)"><rect x="-260" y="-160" width="520" height="320" rx="46" fill="url(#gold)" transform="rotate(-6)"/><rect x="-260" y="-90" width="520" height="62" fill="#C98B00" opacity=".55" transform="rotate(-6)"/><rect x="-220" y="60" width="150" height="26" rx="13" fill="#fff" opacity=".7" transform="rotate(-6)"/></g>`,t,20.3,{x:480,y:470,d:.6});
 h+=c;
 for(let i=0;i<7;i++)h+=pop(`<ellipse rx="64" ry="22" fill="url(#gold)"/><ellipse rx="64" ry="12" cy="-8" fill="#FFE9A0"/>`,t,20.6+i*.08,{x:240+i*80,y:780-(i%2)*14,d:.5,rise:60});
 h+=pop(`<circle r="52" fill="${K.teal}"/><path d="M-22 2L-6 20L26 -16" stroke="#fff" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,t,21.2,{x:760,y:300,d:.5});
 h+=tag('Hesabına bakarsan',480,150,t,20.2,{fill:'#B9770E',rot:-3,size:46});
 // sag: soguk hayat
 const A=actCold(t+0);A.shiver=.8;A.mouth='frown';A.w=.7;
 h+=pop(`<g>${bean({x:0,y:0,s:.9,body:'#5B6FB5',t,kind:'cold',A})}</g>`,t,21.0,{x:1440,y:860,d:.6,rise:70});
 h+=pop(`<rect x="-130" y="-150" width="260" height="300" rx="26" fill="#EAF2FC"/><path d="M0 -150V150M-130 0H130" stroke="${K.sky}" stroke-width="12"/>`,t,21.4,{x:1260,y:340,d:.6});
 for(let i=0;i<10;i++){const sx=(i*173+t*(18+i*3))%960+960,sy=(i*101+t*(35+i*4))%1080;h+=`<circle cx="${sx}" cy="${sy}" r="${4+i%3*2}" fill="#fff" opacity=".85"/>`}
 h+=tag('Hayatına bakarsan',1440,150,t,21.6,{fill:K.navy,rot:3,size:46});
 const bn=BK(seg(t,23.3,23.9)),bo=1-E(seg(t,24.6,24.95));
 h+=`<g opacity="${bo}" transform="translate(960 ${990+(1-bn)*160})"><path d="M-520 -50L520 -50L560 0L520 50L-520 50L-560 0Z" fill="${K.ink}" filter="url(#sh)"/>${T('İşte videonun konusu bu',0,17,50,K.cream,{w:900,f:'Inter'})}</g>`;
 return h};
// G: baslik
SCN[6]=(t)=>{let h='';
 const l1='VARLIK İÇİNDE',l2='YOKLUK';
 const kin=(s,y,size,col,t0,gap)=>{const ws=[...s].map(ch=>MW(ch,size));const tot=ws.reduce((a,b)=>a+b,0);let x=960-tot/2;return [...s].map((ch,i)=>{const cx=x+ws[i]/2;x+=ws[i];return ch==' '?'':pop(T(ch,0,0,size,col,{w:900}),t,t0+i*gap,{x:cx,y,d:.55,rise:110})}).join('')};
 h+=kin(l1,260,112,K.cream,25.1,.045)+kin(l2,420,170,K.butter,25.9,.06);
 h+=pop(`<g filter="url(#sh)"><rect x="-130" y="-130" width="260" height="260" rx="40" fill="#4A56B8"/><circle r="70" fill="none" stroke="${K.butter}" stroke-width="12"/><path d="M-70 0H70M0 -70V70M-50 -50L50 50M50 -50L-50 50" stroke="${K.butter}" stroke-width="8" transform="rotate(${t*20})"/><circle r="14" fill="${K.butter}"/></g>`,t,26.6,{x:520,y:830,d:.6});
 h+=pop(`<g filter="url(#sh)"><ellipse rx="150" ry="40" fill="#F6E7C8"/><ellipse rx="100" ry="24" cy="-4" fill="#E9D5AE"/></g><path d="M-30 -70Q-40 -110 -20 -140M10 -70Q0 -120 24 -150" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round" opacity="${.5+.3*Math.sin(t*3)}"/>`,t,27.3,{x:900,y:900,d:.5});
 const bq=E(seg(t,28.0,28.3));const b=bullAct(t,'G');
 h+=`<g opacity="${bq}">${bullAt(1600,740,1.1,t,b)}</g>`;
 h+=bubble('Buna psikoloji ne diyor?',1160,610,t,28.2,1,42,K.cream,K.ink);
 return h};
const _cv=document.createElement('canvas').getContext('2d');const MW=(ch,size)=>{_cv.font=`900 ${size}px Montserrat`;return ch==' '?size*.34:_cv.measureText(ch).width+size*.02};
// ---- ana cizim ----
window.render=function(t){
 const c=camAt(t);
 // arka plan renk gecisi (kamera ilerlemesine bagli)
 const i0=c.from,i1=c.i,e=EIO(c.u);
 const top=mix(BGS[i0][0],BGS[i1][0],e),bot=mix(BGS[i0][1],BGS[i1][1],e);
 let body=`<defs><linearGradient id="bgg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bot}"/></linearGradient></defs><rect width="1920" height="1080" fill="url(#bgg)"/>`;
 // parallaks yumusak lekeler
 const px=-c.cx*.25;
 for(let k=0;k<6;k++){const bx=((k*700+px)%3400+3400)%3400-700,by=[180,820,420,950,260,640][k];body+=`<ellipse cx="${bx}" cy="${by+Math.sin(t*.4+k)*20}" rx="${260+k%3*60}" ry="${220+k%2*50}" fill="${[K.cream,K.peach,K.mint,K.lilac,K.butter,K.cream][k]}" opacity="${INK[c.i]==K.cream?.08:.38}"/>`}
 body+=`<g transform="translate(960 540) scale(${c.z}) translate(${-(c.cx+960)} ${-(540+c.cy)})">`;
 for(let i=0;i<7;i++){const x=XS(i);if(Math.abs(x-c.cx)>2600)continue;if(t<SC[i].a-.8||t>SC[i].b+.9&&i<6)continue;body+=`<g transform="translate(${x} 0)">${SCN[i](t)}</g>`}
 body+='</g>';
 const endf=1-E(seg(t,29.1,29.4)),st=E(seg(t,0,.3));
 svg.innerHTML=DEFS+`<g opacity="${endf*st}">${body}</g><rect width="1920" height="1080" fill="url(#grain)" opacity=".6"/>`;
};
})();
