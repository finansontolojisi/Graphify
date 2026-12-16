// TARZ B: izometrik minyatur
(function(){
const C=Math.cos(Math.PI/6),S=.5;
const BG=`<defs><linearGradient id="bBg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F6D9C4"/><stop offset=".45" stop-color="#E9C9D6"/><stop offset="1" stop-color="#B9B6E3"/></linearGradient>
 <linearGradient id="bBgC" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#D6E2F2"/><stop offset=".5" stop-color="#C9CBEB"/><stop offset="1" stop-color="#A9B2DE"/></linearGradient></defs>`;
const sv=(inner,cold)=>`<svg width="1920" height="1080" viewBox="0 0 1920 1080">${BG}<rect width="1920" height="1080" fill="url(#${cold?'bBgC':'bBg'})"/>${blobs()}${inner}</svg>`;
let TT=0;
function blobs(){const t=TT;return `<g opacity=".55"><circle cx="${300+60*sn(t,.3)}" cy="${850+40*sn(t,.25,1)}" r="260" fill="#FFD3B8" filter="url(#soft)"/><circle cx="${1650+50*sn(t,.27,2)}" cy="${200+40*sn(t,.31)}" r="240" fill="#C8C2FF" filter="url(#soft)"/></g>`}
function room(t,o={}){
 const OX=0,OY=0;const P=(x,y,z)=>[OX+(x-y)*C,OY+(x+y)*S-z];const pts=a=>a.map(p=>P(...p).join(',')).join(' ');let out='';
 const poly=(a,f,ex='')=>out+=`<polygon points="${pts(a)}" fill="${f}" ${ex}/>`;
 const box=(x,y,z,w,d,h,top,left,right)=>{poly([[x,y+d,z],[x+w,y+d,z],[x+w,y+d,z+h],[x,y+d,z+h]],left);poly([[x+w,y,z],[x+w,y+d,z],[x+w,y+d,z+h],[x+w,y,z+h]],right);poly([[x,y,z+h],[x+w,y,z+h],[x+w,y+d,z+h],[x,y+d,z+h]],top)};
 const shadow=(x,y,w,d,op=.28)=>{const [cx,cy]=P(x+w/2,y+d/2,0);out+=`<ellipse cx="${cx}" cy="${cy+6}" rx="${(w+d)*C*.62}" ry="${(w+d)*S*.5}" fill="#4a2f55" opacity="${op}" filter="url(#soft)"/>`};
 const R=560;
 {const [cx,cy]=P(R/2,R/2,0);out+=`<ellipse cx="${cx}" cy="${cy+150}" rx="620" ry="170" fill="#5a3f6e" opacity=".22" filter="url(#soft)"/>`}
 box(0,0,-30,R,R,30,'url(#bFloor)','#B89A9C','#A98B92');
 poly([[150,170,1],[430,170,1],[430,440,1],[150,440,1]],'#E9A8A0');
 poly([[175,195,2],[405,195,2],[405,415,2],[175,415,2]],'none','stroke="#fff" stroke-opacity=".5" stroke-width="3" stroke-dasharray="10 10"');
 poly([[0,0,0],[0,R,0],[0,R,420],[0,0,420]],'url(#bWallL)');poly([[0,0,0],[R,0,0],[R,0,420],[0,0,420]],'url(#bWallR)');
 box(-16,0,0,16,R,436,'#EEEAF8','#9C97C6','#9C97C6');box(-16,-16,0,R+16,16,436,'#EEEAF8','#B2ADDA','#B2ADDA');
 poly([[300,0,150],[500,0,150],[500,0,350],[300,0,350]],'url(#bNight)');
 {const [mx,my]=P(450,0,320);out+=`<circle cx="${mx}" cy="${my}" r="16" fill="#F7F1D9" opacity=".9"/>`;
  for(let i=0;i<22;i++){const sx=305+((i*37)%190),sz=350-((t*30+i*53)%190);const [a,b]=P(sx,0,sz);out+=`<circle cx="${a}" cy="${b}" r="${1.5+(i%3)}" fill="#fff" opacity=".8"/>`}}
 {poly([[320,0,165],[330,0,190],[360,0,198],[380,0,222],[440,0,222],[462,0,200],[488,0,192],[490,0,165]],'#8E3B36');
  const [w1x,w1y]=P(355,0,168),[w2x,w2y]=P(460,0,168);out+=`<circle cx="${w1x}" cy="${w1y}" r="13" fill="#1d1b33"/><circle cx="${w2x}" cy="${w2y}" r="13" fill="#1d1b33"/>`;
  poly([[385,0,206],[415,0,206],[415,0,218],[388,0,218]],'#B7C6E6');poly([[420,0,206],[452,0,206],[440,0,218],[420,0,218]],'#B7C6E6')}
 poly([[296,0,146],[504,0,146],[504,0,354],[296,0,354]],'none','stroke="#F4F1FB" stroke-width="10"');
 poly([[400,0,150],[400,0,350]],'none','stroke="#F4F1FB" stroke-width="7"');poly([[300,0,250],[500,0,250]],'none','stroke="#F4F1FB" stroke-width="7"');
 poly([[262,0,120],[300,0,120],[300,0,370],[262,0,370]],'#E59A8F');
 // takvim (sol duvar)
 poly([[1,360,300],[1,450,300],[1,450,390],[1,360,390]],'#FFFFFF');poly([[1,360,370],[1,450,370],[1,450,390],[1,360,390]],'#E26D5A');
 {const [a,b]=P(1,405,330);out+=`<g transform="translate(${a},${b}) skewY(30)"><text x="0" y="8" text-anchor="middle" font-family="Bricolage Grotesque" font-weight="800" font-size="24" fill="#2a1f3a">2019</text></g>`;
  if(o.strike!=null){const k=eio(lin(t,o.strike,o.strike+.4));const p1=P(1,368,315),p2=P(1,442,345);const x2=mix(p1[0],p2[0],k),y2=mix(p1[1],p2[1],k);if(k>0)out+=`<line x1="${p1[0]}" y1="${p1[1]}" x2="${x2}" y2="${y2}" stroke="#E26D5A" stroke-width="6" stroke-linecap="round"/>`}}
 // kombi
 box(0,120,200,34,90,130,'#FFFFFF','#F1EFF8','#E3E0F0');
 {const [a,b]=P(34,165,268);out+=`<g transform="translate(${a},${b}) skewY(30)"><rect x="-22" y="-18" width="44" height="26" rx="5" fill="#26244a"/><text x="0" y="1" text-anchor="middle" font-family="JetBrains Mono" font-size="15" fill="#7FD4FF">${o.temp||17}°</text></g>`}
 poly([[6,140,120],[6,148,120],[6,148,200],[6,140,200]],'#B9B6CF');poly([[6,190,120],[6,198,120],[6,198,200],[6,190,200]],'#B9B6CF');
 box(0,190,250,50,120,12,'#F6EFE8','#D9C6BA','#CDB8AC');box(14,210,262,24,24,40,'#E59A8F','#C97C72','#BA6D65');box(10,260,262,30,40,26,'#7C78B8','#625EA0','#57538F');
 shadow(470,300,40,40,.3);box(480,310,0,20,20,8,'#3B3858','#2B2847','#24213D');box(487,317,8,6,6,250,'#3B3858','#2B2847','#24213D');
 {const [a,b]=P(490,320,280);out+=`<path d="M${a-40},${b} L${a+40},${b} L${a+24},${b-50} L${a-24},${b-50}Z" fill="#E9E4F2"/><ellipse cx="${a}" cy="${b}" rx="40" ry="10" fill="#cfc8e2"/>`}
 shadow(60,180,140,300,.35);box(60,180,0,140,300,70,'#9A9BD4','#7778B8','#6A6BAA');box(60,180,70,40,300,90,'#A7A8DE','#7F80BF','#7273B2');
 box(60,170,0,140,24,110,'#A7A8DE','#7F80BF','#7273B2');box(60,470,0,140,24,110,'#A7A8DE','#7F80BF','#7273B2');
 shadow(250,260,120,170,.3);box(250,260,52,120,170,12,'#F3E7DA','#D8C3B0','#CBB4A1');
 for(const [lx,ly] of [[258,268],[354,268],[258,414],[354,414]])box(lx,ly,0,8,8,52,'#C7B09C','#B39C88','#A68F7B');
 box(290,320,64,34,64,4,'#1e1c30','#111','#111');
 {const pp=[P(296,326,68),P(318,348,68),P(308,366,68),P(330,380,68)];out+=`<polyline points="${pp.map(p=>p.join(',')).join(' ')}" fill="none" stroke="#cfd6ff" stroke-width="1.6"/><polyline points="${[P(318,348,68),P(326,330,68)].map(p=>p.join(',')).join(' ')}" fill="none" stroke="#cfd6ff" stroke-width="1.6"/>`}
 box(330,420,64,14,14,22,'#F6C27A','#E0A25A','#D3954F');
 // kisi
 const pk=o.person==null?1:o.person;
 if(pk>0){const [hx,hy0]=P(120,330,190);const hy=hy0+(1-pk)*40+2*sn(t,2.4);
  const b1=P(80,270,70),b2=P(80,400,70),b3=P(190,400,70),b4=P(200,270,70),tp=P(110,335,175);
  out+=`<g opacity="${cl(pk*2)}"><path d="M${b1} Q${P(70,330,160)} ${tp} Q${P(90,420,150)} ${b2} L${b3} Q${P(215,335,90)} ${b4}Z" fill="#E59A8F"/>
  <path d="M${b1} Q${P(70,330,160)} ${tp} Q${P(90,420,150)} ${b2} L${b3} Q${P(215,335,90)} ${b4}Z" fill="none" stroke="#C97C72" stroke-width="3" stroke-dasharray="2 12" opacity=".8"/>
  <ellipse cx="${hx}" cy="${hy+8}" rx="34" ry="38" fill="#E8B694"/>
  <path d="M${hx-36},${hy+2} Q${hx-34},${hy-50} ${hx},${hy-52} Q${hx+34},${hy-50} ${hx+36},${hy+2}Z" fill="#3E9A66"/><rect x="${hx-38}" y="${hy-6}" width="76" height="16" rx="7" fill="#2F7E52"/><circle cx="${hx}" cy="${hy-54}" r="9" fill="#F6C27A"/>`;
  const bl=(t%3.6)<.12?.2:1;const e=o.expr||'worry';
  const mouth=e=='smile'?`M${hx-10},${hy+31} q10,10 20,0`:e=='think'?`M${hx-8},${hy+34} q8,-1 16,1`:`M${hx-9},${hy+36} q9,-6 18,0`;
  const brow=e=='smile'?`M${hx-19},${hy+10} q6,-4 12,0 M${hx+7},${hy+10} q6,-4 12,0`:e=='think'?`M${hx-19},${hy+8} q6,-6 12,-2 M${hx+7},${hy+12} q6,0 12,1`:`M${hx-19},${hy+12} q6,-4 12,0 M${hx+7},${hy+12} q6,-4 12,0`;
  out+=`<ellipse cx="${hx-11}" cy="${hy+20}" rx="3.4" ry="${3.4*bl}" fill="#2a1f2e"/><ellipse cx="${hx+11}" cy="${hy+20}" rx="3.4" ry="${3.4*bl}" fill="#2a1f2e"/><path d="${mouth}" stroke="#7a3b3a" stroke-width="3" fill="none" stroke-linecap="round"/><path d="${brow}" stroke="#3a2a2a" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
  if(o.breath){const p=(t%1.8)/1.8,a=Math.sin(p*Math.PI)*.8;out+=`<g opacity="${a}"><circle cx="${hx+48+p*30}" cy="${hy+30-p*20}" r="${7+p*8}" fill="#fff"/><circle cx="${hx+64+p*34}" cy="${hy+20-p*24}" r="${6+p*7}" fill="#fff"/></g>`}
  out+='</g>'}
 return {svg:out,P}}
// sahne yerlestirme: ekranda room(0,0) noktasi
function place(t,x,y,s,o){const r=room(t,o);const fy=6*sn(t,.9);return {svg:`<g transform="translate(${x} ${y+fy}) scale(${s})">${r.svg}</g>`,at:(p)=>{const q=r.P(...p);return[x+q[0]*s,y+fy+q[1]*s]}}}
const glass=(x,y,w,h,inner,op=1,r=36)=>`<g transform="translate(${x} ${y})" opacity="${op}"><rect x="6" y="26" width="${w-12}" height="${h}" rx="${r}" fill="#46285a" opacity=".22" filter="url(#soft)"/><rect width="${w}" height="${h}" rx="${r}" fill="rgba(255,255,255,.62)" stroke="rgba(255,255,255,.85)" stroke-width="2"/>${inner}</g>`;
const tag=(t,t0,x,y,txt,dir=1)=>{const k=pop(t,t0,.55);if(k<=0)return'';const w=txt.length*13.5+44;const tx=dir>0?x+26:x-26-w;
 return `<g opacity="${cl(k*2)}"><circle cx="${x}" cy="${y}" r="${8+10*(1-k)+3*sn(t,4)}" fill="#FFB4A2" opacity=".45"/><circle cx="${x}" cy="${y}" r="7" fill="#FF8F78"/>
 <g transform="translate(${tx} ${y-24}) scale(${.6+.4*k})"><rect width="${w}" height="48" rx="16" fill="rgba(36,24,52,.8)"/><text x="${w/2}" y="32" text-anchor="middle" font-family="Bricolage Grotesque" font-weight="600" font-size="23" fill="#fff">${txt}</text></g></g>`};
function bank(t,cnt,x,y,op=1){return glass(x,y,560,440,`<text x="40" y="66" font-family="Bricolage Grotesque" font-weight="600" font-size="24" fill="#5b4a6b">● Bankam</text>
 <rect x="440" y="38" width="84" height="36" rx="18" fill="#fff"/><text x="482" y="63" text-anchor="middle" font-family="Bricolage Grotesque" font-weight="600" font-size="18" fill="#a2516b">örnek</text>
 <text x="40" y="128" font-family="Bricolage Grotesque" font-size="24" fill="#7a6a88">Toplam varlık</text>
 <text x="36" y="218" font-family="Bricolage Grotesque" font-weight="800" font-size="88" letter-spacing="-3" fill="#2a1f3a"><tspan fill="#3E9A66">₺</tspan>${fmt(cnt)}</text>
 ${(()=>{const k=cl(cnt/4850000);const len=520;return `<path d="M40 330 C100 326 130 320 180 312 S280 298 330 290 S440 270 520 258" fill="none" stroke="#3E9A66" stroke-width="5" stroke-linecap="round" stroke-dasharray="${len}" stroke-dashoffset="${len*(1-k)}"/>`})()}
 <text x="40" y="384" font-family="Bricolage Grotesque" font-size="22" fill="#5b4a6b">Bu yıl harcanan</text><text x="520" y="384" text-anchor="end" font-family="Bricolage Grotesque" font-weight="600" font-size="22" fill="#5b4a6b">₺38.400</text>
 <text x="40" y="420" font-family="Bricolage Grotesque" font-size="22" fill="#5b4a6b">Tatil</text><text x="520" y="420" text-anchor="end" font-family="Bricolage Grotesque" font-weight="600" font-size="22" fill="#5b4a6b">₺0</text>`,op)}
const rise=(t,t0,inner,dy=60)=>{const k=pop(t,t0,.7);if(k<=0)return'';return `<g transform="translate(0 ${(1-k)*dy})" opacity="${cl(k*1.8)}">${inner}</g>`};
const label=(x,y,txt,size,c,w)=>`<text x="${x}" y="${y}" font-family="Bricolage Grotesque" font-weight="${w||800}" font-size="${size}" fill="${c||'#2a1f3a'}">${txt}</text>`;

function s1(lt,t){TT=t;const k=pop(t,.15,.9);const R=place(t,1290,400+(1-k)*80,.76*(.85+.15*k),{person:pop(t,K.s1_char,.6),expr:t>K.s1_bar2+.3?'smile':'think'});
 let s=`<g opacity="${cl(k*1.5)}">${R.svg}</g>`;
 s+=rise(t,.5,label(120,200,'Çevrende mutlaka vardır.',64,'#4a2f55',800));
 s+=rise(t,K.s1_bar1-.25,glass(120,300,620,330,`<text x="40" y="66" font-family="Bricolage Grotesque" font-weight="600" font-size="26" fill="#5b4a6b">Aylık gelir</text>
  ${(()=>{const w1=200*eo(lin(t,K.s1_bar1,K.s1_bar1+.7)),w2=470*eo(lin(t,K.s1_bar2,K.s1_bar2+.9));
   return `<text x="40" y="130" font-family="Bricolage Grotesque" font-size="22" fill="#7a6a88">Ortalama</text><rect x="40" y="146" width="540" height="34" rx="17" fill="rgba(90,60,120,.08)"/><rect x="40" y="146" width="${w1}" height="34" rx="17" fill="#B9B6E3"/>
   <text x="40" y="232" font-family="Bricolage Grotesque" font-weight="600" font-size="22" fill="#2a1f3a">Onun geliri</text><rect x="40" y="248" width="540" height="34" rx="17" fill="rgba(90,60,120,.08)"/><rect x="40" y="248" width="${w2}" height="34" rx="17" fill="#3E9A66"/>`})()}`));
 const nk=pop(t,K.s1_note,.5);if(nk>0)s+=`<g transform="translate(560 680) scale(${nk})"><rect x="-10" y="-34" width="220" height="56" rx="28" fill="#3E9A66"/><text x="100" y="2" text-anchor="middle" font-family="Bricolage Grotesque" font-weight="800" font-size="26" fill="#fff">çok üstünde ↑</text></g>`;
 return sv(s)}
function s2(lt,t){TT=t;const R=place(t,1320,383,.74,{strike:K.s2_strike});let s=R.svg;
 const cnt=4850000*eio(lin(t,K.s2_c0,K.s2_c1));
 s+=rise(t,K.s2_card,bank(t,cnt,120,250),90);
 s+=rise(t,K.s2_card+.1,label(124,200,'Hesabında duruyor',30,'#6b4a66',600),30);
 const [cx,cy]=R.at([400,0,180]);s+=tag(t,K.s2_car,cx,cy,'Araba 2011 model',1);
 const [px,py]=R.at([310,350,68]);s+=tag(t,K.s2_phone,px,py,'Telefon ekranı çatlak',1);
 const [kx,ky]=R.at([1,405,350]);s+=tag(t,K.s2_trip,kx,ky,'Son tatil: 2019',-1);
 return sv(s)}
function s3(lt,t){TT=t;const v=mix(22,17,eio(lin(t,K.s3_c0,K.s3_c1)));let s='';
 // buyuk kombi (izometrik kutu)
 const k=pop(t,K.s3_dial,.8);const P=(x,y,z)=>[960+(x-y)*C,690+(x+y)*S-z];const pts=a=>a.map(p=>P(...p).join(',')).join(' ');
 s+=`<g transform="translate(960 540) scale(${.8+.2*k}) translate(-960 -540)" opacity="${cl(k*2)}">`;
 s+=`<ellipse cx="960" cy="${690+150}" rx="380" ry="90" fill="#3a3070" opacity=".22" filter="url(#soft)"/>`;
 s+=`<polygon points="${pts([[-150,150,0],[150,150,0],[150,150,440],[-150,150,440]])}" fill="#F1EFF8"/><polygon points="${pts([[150,-150,0],[150,150,0],[150,150,440],[150,-150,440]])}" fill="#E0DCF0"/><polygon points="${pts([[-150,-150,440],[150,-150,440],[150,150,440],[-150,150,440]])}" fill="#FFFFFF"/>`;
 // ekran (on-sag yuz)
 const sc=P(150,0,300);
 s+=`<g transform="translate(${sc[0]} ${sc[1]}) skewY(-30)"><rect x="-100" y="-66" width="200" height="124" rx="20" fill="#26244a"/>
 <text x="0" y="24" text-anchor="middle" font-family="JetBrains Mono" font-weight="500" font-size="76" fill="${v>19.5?'#FFB27A':'#7FD4FF'}" filter="url(#glow)">${Math.round(v)}°</text></g>`;
 // alev ikonu kuculur
 const fl=P(150,0,150);const fs=mix(1,.35,eio(lin(t,K.s3_c0,K.s3_c1)));
 s+=`<g transform="translate(${fl[0]} ${fl[1]}) skewY(-30) scale(${fs})"><path d="M0 -60 C30 -20 40 10 0 40 C-40 10 -30 -20 0 -60Z" fill="#FF9466"/><path d="M0 -20 C14 0 16 14 0 28 C-16 14 -14 0 0 -20Z" fill="#FFD36E"/></g>`;
 s+=`<polygon points="${pts([[-140,150,40],[-60,150,40],[-60,150,-120],[-140,150,-120]])}" fill="#B9B6CF"/></g>`;
 // dusen kar
 for(let i=0;i<30;i++){const x=(i*131)%1920,y=((t*(50+i%7*10)+i*80)%1160)-40;s+=`<circle cx="${x+15*sn(t,.7,i)}" cy="${y}" r="${3+i%4}" fill="#fff" opacity=".75"/>`}
 s+=rise(t,K.s3_note,glass(120,170,560,110,`<text x="40" y="70" font-family="Bricolage Grotesque" font-weight="800" font-size="40" fill="#2a1f3a">Fatura az gelsin diye…</text>`));
 s+=rise(t,K.s3_c0+.2,glass(1350,760,420,110,`<text x="40" y="70" font-family="Bricolage Grotesque" font-weight="600" font-size="34" fill="#4D5FA8">Kombi: 22° → 17°</text>`));
 return sv(s,true)}
function s4(lt,t){TT=t;const R=place(t,1000,400,.74,{expr:'think',person:1});let s=R.svg;
 s+=rise(t,K.s4_note,label(120,170,'Parası olduğu hâlde…',56,'#4a2f55'));
 const [hx,hy]=R.at([120,330,300]);
 const qk=pop(t,K.s4_q,.7);if(qk>0)s+=`<g transform="translate(${hx} ${hy-40+8*sn(t,2)}) scale(${qk})"><circle r="56" fill="#fff" opacity=".85"/><text y="30" text-anchor="middle" font-family="Bricolage Grotesque" font-weight="800" font-size="86" fill="#a2516b">?</text></g>`;
 const zk=pop(t,K.s4_r,.7);if(zk>0)s+=`<g transform="translate(${hx-420} ${hy+60+6*sn(t,1.6)}) scale(${zk})">${glass(-150,-60,300,120,`<text x="150" y="80" text-anchor="middle" font-family="Bricolage Grotesque" font-weight="800" font-size="54" fill="#3E9A66">Zengin?</text>`)}</g>`;
 const fk=pop(t,K.s4_f,.7);if(fk>0)s+=`<g transform="translate(${hx+560} ${hy+150+6*sn(t,1.6,2)}) scale(${fk})">${glass(-150,-60,300,120,`<text x="150" y="80" text-anchor="middle" font-family="Bricolage Grotesque" font-weight="800" font-size="54" fill="#D0604E">Fakir?</text>`)}</g>`;
 return sv(s)}
function s5(lt,t){TT=t;const rk=pop(t,K.s5_r-.3,.9);const R=place(t,1320,383,.74,{person:1,strike:-1});let s=`<g opacity="${cl(rk*1.5)}" transform="translate(0 ${(1-rk)*60})">${R.svg}</g>`;
 s+=rise(t,K.s5_l,bank(t,4850000,120,250));
 s+=rise(t,K.s5_l,`<text x="124" y="200" font-family="Bricolage Grotesque" font-weight="600" font-size="30" fill="#6b4a66">Hesabına bakarsan <tspan font-weight="800" fill="#a2516b">zengin</tspan></text>`);
 const [cx,cy]=R.at([400,0,180]);s+=tag(t,K.s5_r+.2,cx,cy,'Araba 2011 model',1);
 const [px,py]=R.at([310,350,68]);s+=tag(t,K.s5_r+.4,px,py,'Telefon ekranı çatlak',1);
 const [kx,ky]=R.at([34,165,268]);s+=tag(t,K.s5_r+.6,kx,ky,'Kombi 17°',-1);
 s+=rise(t,K.s5_h,label(1480,130,'Hayatına bakarsan…?',36,'#4a2f55',800));
 return sv(s)}
function s6(lt,t){TT=t;const k=eio(lin(t,K.s6_band,K.s6_band+1.2));const R=place(t,mix(1320,1520,k),mix(383,600,k),mix(.74,.42,k),{person:1});let s=R.svg;
 s+=rise(t,K.s6_band+.2,glass(120,250,1000,330,`<text x="56" y="80" font-family="Bricolage Grotesque" font-weight="600" font-size="26" fill="#a2516b" letter-spacing="3">BUGÜNÜN KONUSU</text>
  <text x="50" y="200" font-family="Bricolage Grotesque" font-weight="800" font-size="104" letter-spacing="-3" fill="#2a1f3a">Varlık içinde</text>
  <text x="50" y="300" font-family="Bricolage Grotesque" font-weight="800" font-size="104" letter-spacing="-3" fill="#a2516b">yokluk.</text>`,1,44),80);
 s+=rise(t,K.s6_sub,label(130,680,'Parası olduğu hâlde yokluk içindeymiş gibi yaşamak',40,'#4a2f55',600));
 const pk=pop(t,K.s6_psy,.6);if(pk>0)s+=`<g transform="translate(560 780) scale(${pk})"><rect x="-10" y="-40" width="430" height="70" rx="35" fill="#2a1f3a"/><text x="205" y="6" text-anchor="middle" font-family="Bricolage Grotesque" font-weight="800" font-size="32" fill="#FFB4A2">Psikoloji ne diyor? →</text></g>`;
 return sv(s)}
function cap(txt,a){return `<div class="capB" style="opacity:${a};transform:translate(-50%,${(1-a)*14}px)">${txt}</div>`}
STYLES.B={scenes:[s1,s2,s3,s4,s5,s6],cap,overlay:()=>'<div class="vigB"></div>',drift:[-10,0,0,8,0,0]};
window.B_PARTS={s1,s2,s3,s4,s5,s6,cap};
})();
