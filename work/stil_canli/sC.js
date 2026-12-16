// TARZ C: sinematik veri
(function(){
const G='#6FD6A2',O='#E8785A',IV='#EDEAE3',MU='#8C8A84',BL='#7FB8FF';
function bg(t,c1,c2,cold){return `<div style="position:absolute;inset:0;background:#0A0C12"></div>
 <div style="position:absolute;inset:0;background:radial-gradient(900px 600px at ${18+3*sn(t,.2)}% ${30+4*sn(t,.17)}%,${c1||'rgba(46,160,110,.20)'},transparent 60%),radial-gradient(800px 620px at ${85+3*sn(t,.15,1)}% ${75+3*sn(t,.22)}%,${c2||'rgba(232,120,90,.16)'},transparent 60%),radial-gradient(1200px 800px at 50% 120%,${cold?'rgba(70,120,220,.45)':'rgba(60,70,140,.35)'},transparent 60%)"></div>
 <div style="position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.035) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.035) 1px,transparent 1px);background-size:80px 80px;background-position:${-t*6}px 0;-webkit-mask-image:radial-gradient(ellipse at 50% 50%,#000 30%,transparent 75%)"></div>`}
const ab=(x,y,inner,st='')=>`<div style="position:absolute;left:${x}px;top:${y}px;${st}">${inner}</div>`;
const up=(t,t0,inner,x,y,d=.7,dy=40,st='')=>{const k=eo(lin(t,t0,t0+d));if(k<=0)return'';return ab(x,y+(1-k)*dy,inner,`opacity:${k};filter:blur(${(1-k)*8}px);${st}`)};
const words=(t,t0,txt,step=.12)=>txt.split(' ').map((w,i)=>{const k=eo(lin(t,t0+i*step,t0+i*step+.6));return `<span style="display:inline-block;opacity:${k};transform:translateY(${(1-k)*30}px);filter:blur(${(1-k)*6}px)">${w}</span>`}).join(' ');
const eyebrow=(t,t0,txt,x,y,c)=>up(t,t0,`<div style="font-family:'JetBrains Mono';font-size:20px;letter-spacing:.3em;color:${MU};text-transform:uppercase">${txt}</div>`,x,y,.6,14);
const serif=(sz,c,it)=>`font-family:'Instrument Serif';font-size:${sz}px;line-height:1;color:${c||IV};${it?'font-style:italic;':''}letter-spacing:-1px`;
function phone(t,cnt,x,y,rot,o={}){const fl=4*sn(t,.8);return ab(x,y+fl,`<div style="width:400px;height:820px;border-radius:64px;background:linear-gradient(160deg,#2a2d38,#0d0f15);padding:16px;transform-origin:50% 0;transform:perspective(1600px) rotateY(${rot}deg) rotateX(6deg) rotateZ(2deg) scale(.82);box-shadow:-60px 80px 120px -30px rgba(0,0,0,.8),0 0 0 2px rgba(255,255,255,.08),inset 0 0 0 1px rgba(255,255,255,.12)">
 <div style="width:100%;height:100%;border-radius:50px;background:linear-gradient(180deg,#12151d,#0b0d13);overflow:hidden;position:relative;padding:70px 34px;font-family:'Space Grotesk';color:${IV}">
 <div style="position:absolute;right:48px;top:40px;font-family:'JetBrains Mono';font-size:14px;letter-spacing:.2em;color:${MU};border:1px solid #3a3d48;padding:4px 10px;border-radius:8px">ÖRNEK</div>
 <div style="font-size:20px;color:${MU}">Toplam bakiye</div>
 <div style="${serif(76)};margin-top:8px"><span style="color:${G}">₺</span>${fmt(cnt)}</div>
 <div style="display:inline-block;margin-top:16px;font-size:18px;padding:6px 14px;border-radius:99px;background:rgba(111,214,162,.14);color:${G};opacity:${o.chip==null?1:o.chip}">▲ bu yıl +₺1.251.600</div>
 <div style="margin-top:40px">${[['⌂','Doğalgaz','kombi: 17°','−₺612'],['₺','Market','indirim günü','−₺940'],['✈','Tatil','son: 2019','₺0'],['⚙','Araç bakım','2011 model','−₺2.150']].map((r,i)=>{const k=o.rows==null?1:eo(lin(t,o.rows+i*.15,o.rows+i*.15+.5));
  return `<div style="display:flex;justify-content:space-between;align-items:center;padding:18px 0;border-bottom:1px solid rgba(255,255,255,.07);font-size:20px;opacity:${k};transform:translateX(${(1-k)*30}px)"><div style="display:flex;align-items:center"><div style="width:46px;height:46px;border-radius:14px;background:#1d212c;margin-right:16px;display:flex;align-items:center;justify-content:center;color:#9aa">${r[0]}</div><div>${r[1]}<div style="color:#77756f;font-size:16px;margin-top:4px">${r[2]}</div></div></div><div>${r[3]}</div></div>`}).join('')}</div>
 ${o.crack!=null?(()=>{const k=eio(lin(t,o.crack,o.crack+.35));return `<svg style="position:absolute;inset:0" viewBox="0 0 368 788"><g fill="none" stroke="rgba(255,255,255,.6)" stroke-width="1.4" stroke-linecap="round" stroke-dasharray="400" stroke-dashoffset="${400*(1-k)}"><path d="M368 560 L300 590 L262 640 L210 655 L170 720 L150 788"/><path d="M300 590 L320 650 L310 700"/><path d="M262 640 L230 610 L190 612"/><path d="M210 655 L232 700"/></g></svg>`})():''}
 <div style="position:absolute;inset:0;border-radius:50px;background:linear-gradient(115deg,rgba(255,255,255,.10) 0%,rgba(255,255,255,0) 35%)"></div></div></div>`)}
function chart(t,t0,w=980){const k=eio(lin(t,t0,t0+1.6));const L=1100;
 return `<svg width="${w}" height="360"><g stroke="rgba(255,255,255,.07)"><line x1="20" y1="60" x2="960" y2="60"/><line x1="20" y1="150" x2="960" y2="150"/><line x1="20" y1="240" x2="960" y2="240"/><line x1="20" y1="300" x2="960" y2="300" stroke="rgba(255,255,255,.18)"/></g>
 <clipPath id="cClip"><rect x="0" y="0" width="${20+940*k}" height="360"/></clipPath>
 <g clip-path="url(#cClip)"><path d="M20 270 C150 262 260 240 380 210 S600 140 720 104 S880 52 940 40 V300 H20Z" fill="url(#cG)"/>
 <path d="M20 270 C150 262 260 240 380 210 S600 140 720 104 S880 52 940 40" fill="none" stroke="${G}" stroke-width="5" filter="url(#glow)" stroke-linecap="round"/>
 <path d="M20 262 C200 258 380 262 560 260 S820 264 940 262" fill="none" stroke="${O}" stroke-width="5" filter="url(#glow)" stroke-linecap="round"/></g>
 ${k>.98?`<circle cx="940" cy="40" r="9" fill="${G}"/><circle cx="940" cy="40" r="${20+4*sn(t,4)}" fill="${G}" opacity=".2"/><circle cx="940" cy="262" r="9" fill="${O}"/><circle cx="940" cy="262" r="${20+4*sn(t,4,1)}" fill="${O}" opacity=".2"/>`:''}
 ${(()=>{const k2=eo(lin(t,t0+1.5,t0+2.1));return `<g opacity="${k2}"><line x1="940" y1="60" x2="940" y2="242" stroke="${IV}" stroke-width="2" stroke-dasharray="4 7" opacity=".6"/><text x="912" y="160" text-anchor="end" font-family="Instrument Serif" font-style="italic" font-size="40" fill="${IV}">aradaki fark</text></g>`})()}
 <g font-family="JetBrains Mono" font-size="16" fill="#6c6a65" letter-spacing="2"><text x="20" y="335">2016</text><text x="480" y="335" text-anchor="middle">2021</text><text x="940" y="335" text-anchor="end">2026</text></g></svg>`}
const grainC='<div class="grainC"></div><div class="vigC"></div>';

function s1(lt,t){let s=bg(t);
 s+=eyebrow(t,.4,'Bir tanıdık',140,150);
 s+=ab(132,200,`<div style="${serif(140)}">${words(t,.6,'Çevrende mutlaka')}<br><i style="color:${G}">${words(t,1.1,'vardır.')}</i></div>`);
 const b1=eo(lin(t,K.s1_bar1,K.s1_bar1+.8)),b2=eo(lin(t,K.s1_bar2,K.s1_bar2+1.1));
 s+=up(t,K.s1_bar1-.3,`<div style="font-family:'Space Grotesk';color:#BDB9B0;font-size:24px">
  <div style="font-family:'JetBrains Mono';font-size:18px;letter-spacing:.25em;color:${MU};margin-bottom:26px">AYLIK GELİR</div>
  <div>Ortalama</div><div style="margin:12px 0 34px;height:16px;width:${260*b1}px;border-radius:8px;background:#5a6378;box-shadow:0 0 20px rgba(120,140,180,.3)"></div>
  <div style="color:${IV}">Onun geliri</div><div style="margin-top:12px;height:16px;width:${820*b2}px;border-radius:8px;background:${G};box-shadow:0 0 30px rgba(111,214,162,.55)"></div></div>`,140,560,.6,30);
 s+=up(t,K.s1_note,`<div style="${serif(64,G,1)}">çok üstünde.</div>`,1000,770,.6,20);
 return s}
function s2(lt,t){let s=bg(t);
 const cnt=4850000*eio(lin(t,K.s2_c0,K.s2_c1));
 const pk=eo(lin(t,K.s2_card,K.s2_card+.9));
 s+=ab(0,0,phone(t,cnt,240,120+(1-pk)*80,18,{chip:fd(t,K.s2_c1),rows:K.s2_c1+.1,crack:K.s2_phone}),`opacity:${pk}`);
 s+=eyebrow(t,K.s2_card+.2,'Hesabında duruyor',820,190);
 const row=(t0,a,b,i,strike)=>{const k=eo(lin(t,t0,t0+.7));if(k<=0)return'';const sk=strike!=null?eio(lin(t,strike,strike+.4)):0;
  return ab(820,280+i*190,`<div style="opacity:${k};transform:translateY(${(1-k)*30}px);filter:blur(${(1-k)*6}px)"><div style="font-family:'JetBrains Mono';font-size:18px;letter-spacing:.25em;color:${MU}">${a}</div><div style="position:relative;display:inline-block;${serif(104)}">${b}<div style="position:absolute;left:-6px;top:60%;height:6px;border-radius:3px;background:${O};width:${sk*100}%;box-shadow:0 0 18px ${O}"></div></div></div>`)};
 s+=row(K.s2_car,'ARABA','2011 model',0);
 s+=row(K.s2_phone,'TELEFON','ekranı çatlak',1);
 s+=row(K.s2_trip,'SON TATİL','2019',2,K.s2_strike);
 return s}
function s3(lt,t){let s=bg(t,'rgba(80,140,255,.18)','rgba(120,180,255,.14)',true);
 const v=mix(22,17,eio(lin(t,K.s3_c0,K.s3_c1)));const k=eo(lin(t,K.s3_dial,K.s3_dial+1));
 const fr=cl((v-10)/20),r=300,circ=2*Math.PI*r*.75;
 const col=v>19.5?'#FFB27A':BL;
 s+=ab(960-360,540-380,`<svg width="720" height="720" style="opacity:${k};transform:scale(${.9+.1*k})"><g transform="translate(360 380) rotate(135)">
  <circle r="${r}" fill="none" stroke="rgba(255,255,255,.08)" stroke-width="14" stroke-dasharray="${circ} 9999" stroke-linecap="round"/>
  <circle r="${r}" fill="none" stroke="${col}" stroke-width="14" stroke-dasharray="${circ*fr} 9999" stroke-linecap="round" filter="url(#glow)"/></g>
  ${[...Array(28)].map((_,i)=>{const a=(135+i*270/27)*Math.PI/180;return `<line x1="${360+340*Math.cos(a)}" y1="${380+340*Math.sin(a)}" x2="${360+(i%3?352:362)*Math.cos(a)}" y2="${380+(i%3?352:362)*Math.sin(a)}" stroke="rgba(255,255,255,.25)" stroke-width="2"/>`}).join('')}
  <text x="360" y="440" text-anchor="middle" font-family="Instrument Serif" font-size="260" fill="${IV}">${Math.round(v)}°</text>
  <text x="360" y="520" text-anchor="middle" font-family="JetBrains Mono" font-size="20" letter-spacing="6" fill="${MU}">KOMBİ</text></svg>`);
 for(let i=0;i<40;i++){const x=(i*97)%1920,y=((t*(30+i%5*8)+i*60)%1140)-30;s+=ab(x+10*sn(t,.6,i),y,'',`width:${2+i%3}px;height:${2+i%3}px;border-radius:50%;background:#cfe3ff;opacity:${.25+.15*(i%3)}`)}
 s+=up(t,K.s3_note,`<div style="${serif(72,IV,1)}">fatura az<br>gelsin diye…</div>`,140,300,.8);
 s+=up(t,K.s3_c0+.3,`<div style="font-family:'JetBrains Mono';font-size:20px;letter-spacing:.25em;color:${BL}">22° → 17°</div>`,1450,520,.6);
 return s}
function s4(lt,t){let s=bg(t);
 s+=eyebrow(t,K.s4_note,'Parası olduğu hâlde',140,150);
 s+=up(t,K.s4_r,`<div style="${serif(170,G)}">Zengin</div><div style="${serif(90,IV,1)}">mi?</div>`,140,330,.8,50);
 s+=up(t,K.s4_f,`<div style="text-align:right"><div style="${serif(170,O)}">Fakir</div><div style="${serif(90,IV,1)}">mi?</div></div>`,1180,330,.8,50,'width:600px');
 // ibre
 const ak=eo(lin(t,K.s4_q,K.s4_q+.8));const ang=-38*sn(t,1.6)*ak;
 s+=ab(810,300,`<svg width="300" height="460" style="opacity:${ak}"><circle cx="150" cy="400" r="12" fill="${IV}"/><line x1="150" y1="400" x2="${150+260*Math.sin(ang*Math.PI/180)}" y2="${400-260*Math.cos(ang*Math.PI/180)}" stroke="${IV}" stroke-width="4" stroke-linecap="round" filter="url(#glow)"/>
  <path d="M30 380 A 130 130 0 0 1 270 380" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="2"/><text x="150" y="450" text-anchor="middle" font-family="JetBrains Mono" font-size="16" letter-spacing="4" fill="${MU}">?</text></svg>`);
 return s}
function s5(lt,t){let s=bg(t);
 s+=eyebrow(t,K.s5_l-.1,'Varlık içinde yokluk · Bölüm 1',140,120);
 s+=ab(132,170,`<div style="${serif(150)};line-height:.95">${words(t,K.s5_l,'Hesapta')} <i style="color:${G}">${words(t,K.s5_l+.3,'zengin.')}</i><br><span style="color:${O}">${words(t,K.s5_r,'Hayatta')}</span> ${words(t,K.s5_r+.25,'değil.')}</div>`);
 s+=up(t,K.s5_l+.4,`<div style="display:flex;gap:40px;font-family:'Space Grotesk';font-size:22px;color:#BDB9B0"><span><i style="display:inline-block;width:26px;height:4px;border-radius:2px;margin-right:12px;vertical-align:middle;background:${G}"></i>Hesaptaki bakiye</span><span><i style="display:inline-block;width:26px;height:4px;border-radius:2px;margin-right:12px;vertical-align:middle;background:${O}"></i>Yaşam standardı</span></div>`,140,470,.5,10);
 s+=ab(120,520,chart(t,K.s5_l+.5));
 const pk=eo(lin(t,K.s5_l+.2,K.s5_l+1.1));
 s+=ab(0,0,phone(t,4850000,1330,130+(1-pk)*60,-18,{crack:-5}),`opacity:${pk}`);
 return s}
function s6(lt,t){let s=bg(t,'rgba(232,120,90,.16)','rgba(46,160,110,.14)');
 const k=eo(lin(t,K.s6_title,K.s6_title+1.2));
 s+=eyebrow(t,K.s6_band,'Bugünün konusu',0,300,'').replace('left:0px;','left:0px;width:1920px;text-align:center;');
 const sweep=lin(t,K.s6_title+.6,K.s6_title+2.2);
 s+=ab(0,360,`<div style="text-align:center;${serif(190)};opacity:${k};letter-spacing:${mix(30,-2,k)}px;filter:blur(${(1-k)*10}px);
  background:linear-gradient(100deg,${IV} ${sweep*140-30}%,#fff ${sweep*140-15}%,${IV} ${sweep*140}%);-webkit-background-clip:text;color:transparent">Varlık içinde <i style="color:${O};-webkit-text-fill-color:${O}">yokluk.</i></div>`,'width:1920px');
 s+=up(t,K.s6_sub,`<div style="text-align:center;font-family:'Space Grotesk';font-size:34px;color:#BDB9B0">Parası olduğu hâlde yokluk içindeymiş gibi yaşamak</div>`,0,640,.8,20,'width:1920px');
 const lk=eio(lin(t,K.s6_sub+.3,K.s6_sub+1.3));s+=ab(960-200*lk,720,'',`width:${400*lk}px;height:2px;background:linear-gradient(90deg,transparent,${O},transparent)`);
 s+=up(t,K.s6_psy,`<div style="text-align:center;${serif(70,G,1)}">Buna psikoloji ne diyor?</div>`,0,780,.6,20,'width:1920px');
 return s}
function cap(txt,a){return `<div class="capC" style="opacity:${a};transform:translate(-50%,${(1-a)*10}px)">${txt}</div>`}
STYLES.C={scenes:[s1,s2,s3,s4,s5,s6],cap,overlay:()=>grainC,drift:[-12,0,0,10,-10,0]};
window.C_PARTS={s1,s2,s3,s4,s5,s6,cap,grainC};
})();
