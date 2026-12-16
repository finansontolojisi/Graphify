// ESYA KUTUPHANESI (sH.js / sI.js cizimlerinden parametreli parcalar)
// Her parca: PR.ciz(ad, t, {x, y, s, p:palet, durum, flip, rot, gir, cik, ...}) -> SVG metni
// Konum kurali: aksi yazmadikca (x,y) parcanin YERE BASAN alt-orta noktasidir.
//   Ust-sol capali: pencere, tablo, takvim, kombi, radyator, dukkan, duvar. Merkez capali: saat, hali, telefon, bulut.
// Parcalar hafif hareketlidir (sallanma, bugu, saat, bulut, kar). Degerler fonksiyon olabilir: {sic:t=>...}
(function(){
const P=window.E_PARTS,sh=P.sh;const cut='filter="url(#aCut)"';
const tex=(x,y,w,h,op=.55)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#ePap)" opacity="${op}"/>`;
const R=(a,b,i)=>a[Math.abs(i)%a.length];
let UID=0;const uid=()=>'pr'+(++UID%100000);
const bugu=(t,x,y,s=1,op=.75)=>{let g='';for(let i=0;i<2;i++){const q=((t*.7+i*.5)%1);g+=`<path d="M${x+i*8-4} ${y} q-8 -12 0 -24 q8 -12 0 -24" transform="translate(0 ${-q*20*s})" stroke="#fff" stroke-width="${3*s}" fill="none" stroke-linecap="round" opacity="${Math.sin(q*Math.PI)*op}"/>`}return g};
const L={};

// ---------------- ARKA PLAN PARCALARI ----------------
// duvar: ust-sol (x,y), w,h; desen: cizgi|nokta|cizgi_nokta|karo|tugla|duz|dalga; supurgelik:true
L.duvar=(t,o,p)=>{const w=o.w||1920,h=o.h||800,c=o.renk||p.wall,c2=o.renk2||p.wall2,d=o.desen||'cizgi_nokta';let s=`<rect width="${w}" height="${h}" fill="${c}"/>`;
 if(d=='cizgi'||d=='cizgi_nokta')for(let i=0;i<w/76;i++)s+=`<rect x="${i*76}" width="38" height="${h}" fill="${c2}" opacity=".55"/>`;
 if(d=='nokta'||d=='cizgi_nokta')for(let j=0;j<h/100;j++)for(let i=0;i<w/76;i++)s+=`<circle cx="${i*76+57}" cy="${50+j*100+(i%2)*50}" r="4" fill="#fff" opacity=".35"/>`;
 if(d=='karo')for(let j=0;j<h/82;j++)for(let i=0;i<w/82+1;i++)s+=`<rect x="${i*82+(j%2)*41}" y="${j*82}" width="78" height="78" rx="6" fill="${(i*3+j*5)%4?c2:sh(c2,-.08)}"/>`;
 if(d=='tugla')for(let j=0;j<h/30;j++)for(let i=0;i<w/90+1;i++)s+=`<rect x="${i*90+(j%2)*45}" y="${j*30}" width="86" height="26" rx="3" fill="${c2}" opacity=".85"/>`;
 if(d=='dalga')for(let j=0;j<h/60;j++)s+=`<path d="M0 ${j*60+30} ${[...Array(Math.ceil(w/80))].map(()=>'q20 -14 40 0 t40 0').join(' ')}" stroke="${c2}" stroke-width="6" fill="none" opacity=".7"/>`;
 s+=tex(0,0,w,h,.6);if(o.supurgelik!==false)s+=`<rect y="${h-40}" width="${w}" height="40" fill="${o.supurgelikRenk||sh(p.woodDark,.1)}"/>`;return s};
// zemin: ust-sol (x,y); tur: parke|karo|beton|cim|kum|tahta
L.zemin=(t,o,p)=>{const w=o.w||1920,h=o.h||280,tur=o.tur||'parke',c=o.renk||p.floor,c2=o.renk2||p.floor2;let s=`<rect width="${w}" height="${h}" fill="${c}"/>`;
 if(tur=='parke'){for(let i=0;i<w/150+3;i++)s+=`<line x1="${i*150-200}" y1="0" x2="${i*170-420}" y2="${h}" stroke="${c2}" stroke-width="3"/>`;for(let j=0;j<h/70;j++)s+=`<line x1="0" y1="${40+j*70}" x2="${w}" y2="${40+j*70}" stroke="${sh(c2,.1)}" stroke-width="2"/>`}
 if(tur=='tahta'){for(let i=0;i<w/110+3;i++)s+=`<line x1="${i*110}" y1="0" x2="${i*110-160}" y2="${h}" stroke="${c2}" stroke-width="3"/>`}
 if(tur=='karo'){for(let j=0;j<h/70;j++)for(let i=0;i<w/140+1;i++)if((i+j)%2)s+=`<rect x="${i*140}" y="${j*70}" width="140" height="70" fill="${c2}" opacity=".5"/>`}
 if(tur=='beton'){for(let i=0;i<w/130;i++)s+=`<rect x="${i*130}" width="126" height="${h}" fill="${c2}" opacity="${i%2?.6:0}"/>`}
 if(tur=='cim'){for(let i=0;i<60;i++){const x=(i*97)%w,y=20+(i*53)%(h-30);s+=`<path d="M${x} ${y} l4 -14 l4 14 l4 -10 l3 10" stroke="${sh(c,-.15)}" stroke-width="3" fill="none"/>`}}
 if(tur=='kum'){for(let i=0;i<70;i++)s+=`<circle cx="${(i*131)%w}" cy="${10+(i*47)%(h-10)}" r="2" fill="${c2}" opacity=".6"/>`}
 return s};
// gokyuzu: tam ekran; mod: gunduz|gunbatimi|gece; bulut: sayi
L.gokyuzu=(t,o,p)=>{const m=o.mod||'gunduz',w=o.w||1920,h=o.h||1080,g=m=='gece'?p.night:m=='gunbatimi'?p.dusk:p.sky,id=uid();
 let s=`<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${g[0]}"/><stop offset=".6" stop-color="${g[1]}"/><stop offset="1" stop-color="${g[2]}"/></linearGradient></defs><rect width="${w}" height="${h}" fill="url(#${id})"/>`;
 const gx=o.gunesX||1650,gy=o.gunesY||170;
 const gs=o.gunes!==false;
 if(gs&&m=='gunduz')s+=`<circle cx="${gx}" cy="${gy}" r="70" fill="#FFE29A" opacity=".9"/><circle cx="${gx}" cy="${gy}" r="120" fill="#FFE29A" opacity=".25"/>`;
 if(gs&&m=='gunbatimi')s+=`<circle cx="${gx}" cy="${o.gunesY||430}" r="110" fill="#FFE9A8"/><circle cx="${gx}" cy="${o.gunesY||430}" r="190" fill="#FFE9A8" opacity=".3"/>`;
 if(m=='gece'){if(gs)s+=`<circle cx="${gx}" cy="${gy}" r="40" fill="#FFF3C4"/><circle cx="${gx+16}" cy="${gy-10}" r="36" fill="${g[0]}"/>`;for(let i=0;i<40;i++)s+=`<circle cx="${(i*211)%w}" cy="${(i*97)%(h*.55)}" r="${1.5+(i%3)*.7}" fill="#fff" opacity="${.4+.5*Math.abs(Math.sin(t*1.3+i))}"/>`}
 for(let i=0;i<(o.bulut==null?(m=='gece'?0:4):o.bulut);i++)s+=L.bulut(t,{x:0,y:110+i*28,faz:i*520,hiz:12,alan:w+480},p,1);
 return s};
// siluet: uzak sehir, alt kenar y'de (ust-sol 0,0 alani)
L.siluet=(t,o,p)=>{const c=o.renk||(o.gece?sh(p.night[2],.15):p.far);return `<path d="M0 ${o.h||560} V380 h120 v-60 h90 v80 h140 v-120 h110 v90 h160 v-70 h120 v110 h150 v-90 h140 v60 h170 v-130 h120 v100 h150 v-50 h150 v80 h100 V${o.h||560}Z" fill="${c}" opacity="${o.op||.7}"/>`};
// kaldirim + yol: ust-sol, kaldirim yuksekligi 60, yol 230
L.kaldirim=(t,o,p)=>{const w=o.w||1920;return `<rect width="${w}" height="60" fill="${o.renk||'#D9C2A2'}"/>${[...Array(Math.ceil(w/80))].map((_,i)=>`<line x1="${i*80}" y1="0" x2="${i*80}" y2="60" stroke="#C4AA86" stroke-width="3"/>`).join('')}${o.yol===false?'':`<rect y="60" width="${w}" height="${o.yolH||230}" fill="${o.yolRenk||'#6F6A73'}"/>${[...Array(Math.ceil(w/200))].map((_,i)=>`<rect x="${i*200+40}" y="160" width="110" height="12" rx="6" fill="#EEE7D6"/>`).join('')}`}`};
// tepe: park cimi, iki katman
L.tepe=(t,o,p)=>{const c=o.renk||p.plant;return `<path d="M0 520 Q300 440 640 500 T1280 480 T1920 500 V1080 H0Z" fill="${sh(c,.15)}"/><path d="M0 640 Q480 560 960 620 T1920 600 V1080 H0Z" fill="${c}"/>`};
// isik zinciri (balkon/kafe): ust-sol, w
L.isik_zinciri=(t,o,p)=>{const w=o.w||1920,n=Math.round(w/100);let s=`<path d="M0 0 Q${w/4} 100 ${w/2} 20 T${w} 40" stroke="#3B2A22" stroke-width="2" fill="none"/>`;for(let i=0;i<n;i++){const x=i*100+20,y=60*Math.sin(i/(n-1)*Math.PI)*(i<n/2?1:.7);s+=`<circle cx="${x}" cy="${y+18}" r="9" fill="#FFE29A" opacity="${.7+.3*sn(t,3,i)}"/>`}return s};

// ---------------- MOBILYA ----------------
L.kanepe=(t,o,p)=>{const c=o.renk||p.sofa,cu=o.yastik||p.cushion;let s=`<g transform="translate(-750 -810)"><g ${cut}><rect x="440" y="560" width="620" height="200" rx="40" fill="${c}"/><rect x="400" y="620" width="110" height="200" rx="40" fill="${sh(c,-.12)}"/><rect x="990" y="620" width="110" height="200" rx="40" fill="${sh(c,-.12)}"/><rect x="470" y="700" width="560" height="110" rx="26" fill="${sh(c,.08)}"/></g>
 <rect x="500" y="770" width="20" height="40" fill="${p.woodDark}"/><rect x="980" y="770" width="20" height="40" fill="${p.woodDark}"/>`;
 if(o.yastiklar!==false){s+=`<g transform="rotate(-8 560 640)"><rect x="500" y="590" width="120" height="100" rx="24" fill="${cu[0]}" ${cut}/><rect x="540" y="620" width="40" height="30" fill="${p.coral}"/><path d="M540 620 l40 30 M580 620 l-40 30" stroke="#fff" stroke-width="3"/></g><g transform="rotate(6 950 640)"><rect x="890" y="590" width="120" height="100" rx="24" fill="${cu[1]}" ${cut}/></g>`}
 if(o.battaniye!==false)s+=`<path d="M880 700 q60 -20 120 0 l-10 110 h-110Z" fill="${cu[2]||p.acc[4]}" opacity=".9"/><path d="M880 700 q60 -20 120 0 l-10 110 h-110Z" fill="url(#eKnit)"/>`;
 if(o.durum=='eski')s+=`<rect x="650" y="730" width="60" height="40" rx="6" fill="${sh(c,.25)}" transform="rotate(-6 680 750)"/><path d="M655 735 h50 M655 760 h50" stroke="${sh(c,-.3)}" stroke-width="3" stroke-dasharray="6 5"/>`;
 return s+'</g>'};
// masa: tur sehpa|yemek|yuvarlak|calisma; w genislik; ust yuzey y=-h
L.masa=(t,o,p)=>{const tur=o.tur||'sehpa',c=o.renk||p.wood,d=sh(c,-.25);
 if(tur=='sehpa'){const w=o.w||420,h=o.h||106;return `<g ${cut}><rect x="${-w/2}" y="${-h}" width="${w}" height="26" rx="8" fill="${c}"/></g><rect x="${-w/2+30}" y="${-h+26}" width="16" height="${h-26}" fill="${d}"/><rect x="${w/2-46}" y="${-h+26}" width="16" height="${h-26}" fill="${d}"/>`}
 if(tur=='yuvarlak'){const w=o.w||220,h=o.h||160;return `<ellipse cx="0" cy="${-h}" rx="${w/2}" ry="${w*.11}" fill="${c}" ${cut}/><rect x="-8" y="${-h}" width="16" height="${h-8}" fill="${d}"/><ellipse cx="0" cy="-4" rx="${w*.22}" ry="8" fill="${d}"/>`}
 const w=o.w||(tur=='calisma'?520:560),h=o.h||(tur=='calisma'?256:206);
 return `<rect x="${-w/2}" y="${-h}" width="${w}" height="26" rx="6" fill="${c}" ${cut}/><rect x="${-w/2+20}" y="${-h+26}" width="20" height="${h-26}" fill="${d}"/><rect x="${w/2-40}" y="${-h+26}" width="20" height="${h-26}" fill="${d}"/>${tur=='calisma'?`<rect x="${w/2-170}" y="${-h+26}" width="130" height="110" fill="${sh(c,-.1)}"/><rect x="${w/2-120}" y="${-h+70}" width="30" height="8" rx="4" fill="${d}"/>`:''}`};
// sandalye: tur ahsap|bistro|ofis|koltuk; yon: oturan yuzu saga (flip ile ters)
L.sandalye=(t,o,p)=>{const tur=o.tur||'ahsap',c=o.renk||p.wood,d=sh(c,-.25);
 if(tur=='koltuk')return `<g ${cut}><rect x="-200" y="-260" width="400" height="260" rx="40" fill="${o.renk||p.teal}"/></g><rect x="-230" y="-170" width="80" height="170" rx="30" fill="${sh(o.renk||p.teal,-.12)}"/><rect x="150" y="-170" width="80" height="170" rx="30" fill="${sh(o.renk||p.teal,-.12)}"/>`;
 if(tur=='ofis')return `<rect x="-60" y="-250" width="120" height="130" rx="30" fill="${o.renk||'#3B3858'}" ${cut}/><rect x="-70" y="-120" width="140" height="30" rx="12" fill="${o.renk||'#3B3858'}"/><rect x="-6" y="-90" width="12" height="60" fill="#777"/><path d="M-50 -10 L0 -30 L50 -10" stroke="#555" stroke-width="8" fill="none"/><circle cx="-50" cy="-6" r="7" fill="#222"/><circle cx="50" cy="-6" r="7" fill="#222"/>`;
 if(tur=='bistro')return `<path d="M-40 -230 q40 -30 80 0 v20 h-80Z" fill="${c}" stroke="${d}" stroke-width="4"/><rect x="-44" y="-120" width="88" height="14" rx="6" fill="${c}"/><path d="M-36 -106 L-44 0 M36 -106 L44 0 M-38 -230 L-36 -120 M38 -230 L36 -120" stroke="${d}" stroke-width="7"/>`;
 return `<rect x="-50" y="-240" width="14" height="240" fill="${d}"/><rect x="-50" y="-240" width="70" height="16" rx="4" fill="${c}"/><rect x="-50" y="-200" width="70" height="12" rx="4" fill="${c}"/><rect x="-56" y="-120" width="120" height="18" rx="5" fill="${c}" ${cut}/><rect x="50" y="-102" width="12" height="102" fill="${d}"/><rect x="-46" y="-102" width="12" height="102" fill="${d}"/>`};
// pencere: ust-sol; w,h; manzara gunduz|gece|kar|gunbatimi; icerik sehir|gokdelen|deniz|agac; perde; araba
L.pencere=(t,o,p)=>{const w=o.w||440,h=o.h||430,m=o.manzara||'gunduz',PA=p.paper,soguk=m=='kar'||m=='gece',id=uid();
 const gg=m=='gunbatimi'?p.dusk:soguk?p.night:p.sky;
 let s=`<defs><clipPath id="${id}"><rect width="${w}" height="${h}"/></clipPath><linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${gg[0]}"/><stop offset="1" stop-color="${gg[2]}"/></linearGradient></defs><g clip-path="url(#${id})"><rect width="${w}" height="${h}" fill="url(#${id}g)"/>`;
 const ic=o.icerik||'sehir',kx=w/440,ky=h/430;
 if(ic=='sehir'){s+=`<g transform="scale(${kx} ${ky})"><rect y="270" width="440" height="160" fill="${soguk?'#4F5E8A':sh(gg[2],-.08)}"/><rect x="30" y="100" width="150" height="250" fill="${soguk?'#5A4F7A':p.bldg[3]}"/>${[0,1,2].map(r=>`<rect x="50" y="${130+r*60}" width="40" height="34" fill="${p.winLit}" opacity="${soguk?1:.6}"/><rect x="120" y="${130+r*60}" width="40" height="34" fill="${p.winLit}" opacity="${soguk?.9:.4}"/>`).join('')}
  <circle cx="350" cy="230" r="70" fill="${soguk?'#3E6B5E':p.plant}"/><rect x="342" y="250" width="16" height="120" fill="#6B4A33"/>${o.araba!==false?`<g transform="translate(250 405) scale(.62)">${L.araba(t,{renk:o.arabaRenk||p.car,yalin:1},p)}</g>`:''}</g>`}
 if(ic=='gokdelen'){for(let k=0;k<6;k++){const bx=10+k*(w/6),bh=h*.35+((k*7)%5)*h*.08;s+=`<rect x="${bx}" y="${h-bh}" width="${w/6-12}" height="${bh}" fill="${R(p.bldg,0,k)}" opacity=".85"/>`;for(let r=0;r<Math.floor(bh/40);r++)s+=`<rect x="${bx+10}" y="${h-bh+14+r*40}" width="14" height="16" fill="#FFF1C9" opacity="${soguk?.95:.6}"/>`}}
 if(ic=='deniz')s+=`<rect y="${h*.6}" width="${w}" height="${h*.4}" fill="${soguk?'#2D3B6E':'#5FA9C9'}"/>${[0,1,2].map(i=>`<path d="M${(t*20+i*150)%w-40} ${h*.7+i*30} q20 -10 40 0" stroke="#fff" stroke-width="3" fill="none" opacity=".6"/>`).join('')}<path d="M${w*.6} ${h*.6} l30 -40 l10 40Z" fill="#fff"/>`;
 if(ic=='agac')s+=`<circle cx="${w*.3}" cy="${h*.6}" r="${w*.22}" fill="${soguk?'#3E6B5E':p.plant}"/><circle cx="${w*.75}" cy="${h*.7}" r="${w*.18}" fill="${soguk?'#355E52':sh(p.plant,-.15)}"/>`;
 if(m=='kar'){for(let i=0;i<26;i++){const x=5+((i*67)%(w-10)),y=5+((t*40+i*53)%(h-10));s+=`<circle cx="${x}" cy="${y}" r="${2+(i%3)}" fill="#fff" opacity=".9"/>`}
  s+=[[0,0],[w,0],[0,h],[w,h]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="70" fill="#fff" opacity=".6" filter="url(#soft)"/>`).join('')}
 s+=`</g><rect width="${w}" height="${h}" fill="none" stroke="${PA}" stroke-width="16"/><line x1="${w/2}" y1="0" x2="${w/2}" y2="${h}" stroke="${PA}" stroke-width="12"/>${o.yatay===false?'':`<line x1="0" y1="${h*.49}" x2="${w}" y2="${h*.49}" stroke="${PA}" stroke-width="12"/>`}<rect x="-20" y="${h-4}" width="${w+40}" height="20" fill="${PA}"/>`;
 if(o.perde!==false){const pc=o.perdeRenk||p.curtain;s+=`<rect x="-50" y="-30" width="${w+100}" height="20" rx="10" fill="${p.frame}"/><g ${cut}><path d="M-50 -14 h90 q-20 ${h*.53} 10 ${h*1.09} h-100Z" fill="${pc}"/><path d="M${w+50} -14 h-90 q20 ${h*.53} -10 ${h*1.09} h100Z" fill="${pc}"/></g><path d="M-30 -10 v${h+20} M0 -10 v${h+20} M${w+20} -10 v${h+20} M${w-10} -10 v${h+20}" stroke="${sh(pc,-.2)}" stroke-width="5"/>`}
 return s};
// bitki: tur buyuk|kucuk|cicekli|asili(ust capali)|kaktus
L.bitki=(t,o,p)=>{const tur=o.tur||'buyuk',c=o.renk||p.plant,pot=o.saksi||p.pot,f=o.faz||0;
 if(tur=='asili')return `<line x1="0" y1="0" x2="0" y2="${o.ip||120}" stroke="#222" stroke-width="2"/><g transform="translate(0 ${(o.ip||120)+10}) rotate(${4*sn(t,1.2,f)})"><path d="M-40 0 h80 l-10 40 h-60Z" fill="${pot}"/>${[-30,-10,10,30].map((dx,k)=>`<path d="M${dx} 30 q${k%2?10:-10} 60 ${k%2?-6:6} ${110+k*20}" stroke="${c}" stroke-width="10" fill="none" stroke-linecap="round"/>`).join('')}</g>`;
 if(tur=='kaktus')return `<path d="M-30 0 l6 -50 h48 l6 50Z" fill="${pot}" ${cut}/><rect x="-14" y="-140" width="28" height="96" rx="14" fill="${c}"/><path d="M-14 -90 h-14 v-30" stroke="${c}" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M14 -100 h14 v-24" stroke="${c}" stroke-width="16" fill="none" stroke-linecap="round"/>${o.cicek?`<circle cx="0" cy="-144" r="8" fill="${p.coral}"/>`:''}`;
 if(tur=='kucuk')return `<rect x="-30" y="-40" width="60" height="40" rx="6" fill="${pot}"/><g transform="rotate(${4*sn(t,1.3,f)} 0 -40)"><ellipse cx="-8" cy="-56" rx="10" ry="20" fill="${c}"/><ellipse cx="10" cy="-58" rx="10" ry="22" fill="${sh(c,-.2)}"/>${o.cicek?`<circle cx="0" cy="-80" r="7" fill="${p.coral}"/>`:''}</g>`;
 if(tur=='cicekli')return `<path d="M-50 0 l10 -100 h80 l10 100Z" fill="${pot}" ${cut}/><g transform="rotate(${3*sn(t,1,f)} 0 -100)">${[[-30,-170,-20],[25,-190,20],[0,-220,0]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="28" ry="60" fill="${c}" transform="rotate(${r} ${x} ${y})"/>`).join('')}<circle cx="-20" cy="-200" r="14" fill="${o.cicekRenk||p.cushion[1]}"/><circle cx="20" cy="-230" r="12" fill="${o.cicekRenk||p.cushion[1]}"/><circle cx="4" cy="-170" r="10" fill="${p.must}"/></g>`;
 return `<path d="M-60 0 l12 -110 h96 l12 110Z" fill="${pot}" ${cut}/><g transform="rotate(${2*sn(t,1,f)} 0 -110)">${[[-60,-230,-30],[40,-260,25],[-10,-300,0],[70,-190,45],[-80,-170,-50]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="44" ry="80" fill="${[c,sh(c,-.2),sh(c,.1)][Math.abs(r)%3]}" transform="rotate(${r} ${x} ${y})"/>`).join('')}</g>`};
// raf: tur kitaplik (alt-orta, w330 h620) | duvar (raf tahtasinin orta noktasi; esyalar ustunde)
L.raf=(t,o,p)=>{const tur=o.tur||'kitaplik';
 if(tur=='duvar'){const w=o.w||520;const it=o.esyalar||['fincan','kavanoz','kitap','fincan','bitki','kavanoz'];let s=`<rect x="${-w/2}" y="0" width="${w}" height="16" fill="${p.wood}" ${cut}/>`;
  it.forEach((e,i)=>{const x=-w/2+40+i*(w-80)/Math.max(1,it.length-1),c=R(p.acc,0,i+(o.faz||0));
   if(e=='fincan')s+=`<path d="M${x-25} 0 h50 l-6 -46 h-38Z" fill="${c}"/>`;
   if(e=='kavanoz')s+=`<rect x="${x-26}" y="-70" width="52" height="70" rx="8" fill="${c}" opacity=".9"/><rect x="${x-20}" y="-80" width="40" height="12" rx="3" fill="${sh(c,-.3)}"/>`;
   if(e=='kitap')s+=[0,1,2].map(k=>`<rect x="${x-30+k*20}" y="${-80+k*6}" width="16" height="${80-k*6}" fill="${R(p.acc,0,i+k+2)}"/>`).join('');
   if(e=='bitki')s+=`<g transform="translate(${x} 0)">${L.bitki(t,{tur:'kucuk',faz:i},p)}</g>`});return s}
 const w=o.w||330,h=o.h||620,rows=o.kat||4;let s=`<g transform="translate(${-w/2} ${-h})"><g ${cut}><rect width="${w}" height="${h}" fill="${o.renk||sh(p.wood,-.15)}"/></g><rect x="18" y="16" width="${w-36}" height="${h-32}" fill="${sh(p.woodDark,-.2)}"/>`;
 const rh=(h-32)/rows;for(let r=0;r<rows;r++){const yb=16+rh*(r+1)-4;s+=`<rect x="18" y="${yb}" width="${w-36}" height="14" fill="${sh(p.wood,-.05)}"/>`;let bx=30,i=0;
  while(bx<w-50){const bw=18+((r*7+i*5)%16),bh=Math.min(rh-30,90+((r*3+i*11)%34));const c=R(p.acc,0,r+i);
   if(r==1&&i==3){s+=`<rect x="${bx}" y="${yb-60}" width="60" height="60" rx="6" fill="#B5886A"/><circle cx="${bx+30}" cy="${yb-30}" r="16" fill="#3B2A22"/>`;bx+=63}
   else if(r==2&&i==2){s+=`<path d="M${bx} ${yb} l20 -50 l20 50Z" fill="${p.coral}"/>`;bx+=44}
   else{s+=`<rect x="${bx}" y="${yb-bh}" width="${bw}" height="${bh}" fill="${c}"/><rect x="${bx+3}" y="${yb-bh+12}" width="${bw-6}" height="5" fill="#fff" opacity=".4"/>`;bx+=bw+3}i++}}
 if(o.bitki!==false)s+=`<g transform="translate(${w/2} 0)"><rect x="-26" y="-50" width="52" height="50" fill="${p.pot}"/><g transform="rotate(${3*sn(t,1.2)})"><ellipse cx="-22" cy="-80" rx="16" ry="38" fill="${p.plant}" transform="rotate(-24)"/><ellipse cx="22" cy="-84" rx="16" ry="40" fill="${sh(p.plant,-.2)}" transform="rotate(20)"/><ellipse cx="0" cy="-96" rx="14" ry="44" fill="${sh(p.plant,.12)}"/></g></g>`;
 return s+'</g>'};
// lamba: tur ayakli (alt-orta) | sarkit (tavan noktasi, uzunluk ip) | masa (alt-orta); yanik: true/false/0..1
L.lamba=(t,o,p)=>{const tur=o.tur||'ayakli',c=o.renk||p.lamp,y=o.yanik===false?0:(o.yanik==null?1:o.yanik),gl=o.isik||p.lampLight;
 if(tur=='sarkit'){const ip=o.ip||110;return `<line x1="0" y1="0" x2="0" y2="${ip}" stroke="#222" stroke-width="3"/><path d="M-50 ${ip+40} L-30 ${ip} h60 L50 ${ip+40}Z" fill="${c}" ${cut}/>${y?`<ellipse cx="0" cy="${ip+90}" rx="${o.yay||140}" ry="${(o.yay||140)*.45}" fill="${gl}" opacity="${.28*y}" filter="url(#soft)"/>`:''}`}
 if(tur=='masa')return `<ellipse cx="0" cy="0" rx="40" ry="8" fill="${p.metal}"/><path d="M0 0 L-10 -80 L30 -130" stroke="${p.metal}" stroke-width="8" fill="none"/><path d="M10 -150 l50 20 l-20 40 l-50 -20Z" fill="${c}"/>${y?`<circle cx="30" cy="-100" r="70" fill="${gl}" opacity="${.3*y}" filter="url(#soft)"/>`:''}`;
 return `<ellipse cx="0" cy="4" rx="50" ry="10" fill="#3b2418" opacity=".25"/><rect x="-6" y="-420" width="12" height="420" fill="${p.metal}"/><path d="M-70 -420 h140 l-34 -100 h-72Z" fill="${c}" ${cut}/>${y?`<circle cx="0" cy="-380" r="${o.yay||160}" fill="${gl}" opacity="${.35*y}" filter="url(#soft)"/>`:''}`};
// saat: merkez; r; hiz
L.saat=(t,o,p)=>{const r=o.r||56,h=o.hiz||1;return `<circle r="${r}" fill="${p.paper}" ${cut}/><circle r="${r}" fill="none" stroke="${o.renk||p.frame}" stroke-width="8"/>${[...Array(12)].map((_,i)=>`<rect x="-2" y="${-r+10}" width="4" height="${i%3?6:12}" fill="${p.navy}" opacity=".6" transform="rotate(${i*30})"/>`).join('')}<line x1="0" y1="0" x2="${r*.54*Math.cos(t*.4*h-1.6)}" y2="${r*.54*Math.sin(t*.4*h-1.6)}" stroke="${p.navy}" stroke-width="5" stroke-linecap="round"/><line x1="0" y1="0" x2="${r*.75*Math.cos(t*6*h-1.6)}" y2="${r*.75*Math.sin(t*6*h-1.6)}" stroke="${p.red}" stroke-width="2"/><circle r="5" fill="${p.navy}"/>`};
// tablo: ust-sol; w,h; konu dag|aile|soyut|deniz
L.tablo=(t,o,p)=>{const w=o.w||170,h=o.h||130,k=o.konu||'dag',fr=o.cerceve||p.frame;let s=`<g ${cut}><rect width="${w}" height="${h}" fill="${fr}"/></g><rect x="12" y="12" width="${w-24}" height="${h-24}" fill="${o.zemin||'#F7D9A8'}"/>`;
 if(k=='dag')s+=`<path d="M12 ${h-12} L${w*.35} ${h*.46} L${w*.53} ${h*.69} L${w*.7} ${h*.38} L${w-12} ${h-12}Z" fill="${p.teal}"/><circle cx="${w*.76}" cy="${h*.28}" r="12" fill="${p.coral}"/>`;
 if(k=='aile')s+=`<circle cx="${w*.38}" cy="${h*.47}" r="${w*.15}" fill="#E9B48E"/><circle cx="${w*.62}" cy="${h*.44}" r="${w*.13}" fill="#E9B48E"/><rect x="${w*.23}" y="${h*.59}" width="${w*.28}" height="${h*.27}" rx="10" fill="${p.teal}"/><rect x="${w*.5}" y="${h*.56}" width="${w*.25}" height="${h*.3}" rx="10" fill="${p.coral}"/>`;
 if(k=='soyut')s+=`<circle cx="${w*.35}" cy="${h*.5}" r="${h*.22}" fill="${p.must}"/><rect x="${w*.5}" y="${h*.25}" width="${w*.3}" height="${h*.5}" fill="${p.teal}" opacity=".85"/><path d="M12 ${h*.8} q${w*.3} -30 ${w-24} 0" stroke="${p.coral}" stroke-width="8" fill="none"/>`;
 if(k=='deniz')s+=`<rect x="12" y="${h*.55}" width="${w-24}" height="${h*.45-12}" fill="#5FA9C9"/><circle cx="${w*.7}" cy="${h*.35}" r="14" fill="#FFE29A"/><path d="M${w*.3} ${h*.55} l20 -30 l6 30Z" fill="#fff"/>`;
 return s};
// takvim: ust-sol; yil, ay, cizik (ustu cizilme zamani)
L.takvim=(t,o,p)=>{let s=`<g ${cut}><rect width="170" height="220" fill="${p.paper}"/></g><rect x="10" y="10" width="150" height="100" fill="#7EC3E6"/><rect x="10" y="80" width="150" height="30" fill="#F2D19A"/><circle cx="130" cy="34" r="14" fill="#FFE29A"/><path d="M40 80 q6 -40 0 -50 M40 32 q-16 -6 -26 4 M40 32 q16 -8 26 2" stroke="#3F8C5A" stroke-width="5" fill="none"/>
 <text x="85" y="165" text-anchor="middle" font-family="Fraunces" font-weight="900" font-size="46" fill="${p.navy}">${o.yil||'2019'}</text><text x="85" y="200" text-anchor="middle" font-family="JetBrains Mono" font-size="16" fill="#777" data-qa-ignore="1">${o.ay||'TEMMUZ'}</text><circle cx="85" cy="-4" r="7" fill="${p.red}"/>`;
 if(o.cizik!=null){const k=eio(lin(t,o.cizik,o.cizik+.4));if(k>0)s+=`<path d="M20 180 L150 130" stroke="${p.red}" stroke-width="8" stroke-linecap="round" stroke-dasharray="150" stroke-dashoffset="${150*(1-k)}"/>`}return s};
// kombi: ust-sol; sic (derece, fonksiyon olabilir); boru
L.kombi=(t,o,p)=>{const v=o.sic==null?22:o.sic;return `<g ${cut}><rect width="190" height="250" rx="16" fill="#FBF8F2"/></g>${tex(0,0,190,250,.6)}<rect x="30" y="40" width="130" height="80" rx="10" fill="#26244a"/>
 <text x="95" y="100" text-anchor="middle" font-family="JetBrains Mono" font-weight="500" font-size="52" fill="${v>19.5?'#FFB27A':'#7FD4FF'}">${Math.round(v)}°</text>
 <g transform="translate(95 180) rotate(${mix(40,-60,lin(v,22,17))})"><circle r="30" fill="#EDE6DA"/><rect x="-4" y="-26" width="8" height="18" rx="4" fill="${p.red}"/></g>${o.boru!==false?`<rect x="40" y="250" width="14" height="${o.boru||300}" fill="#B9B0A6"/><rect x="88" y="250" width="14" height="${o.boru||300}" fill="#B9B0A6"/><rect x="136" y="250" width="14" height="${o.boru||300}" fill="#B9B0A6"/>`:''}`};
// radyator: ust-sol; n dilim
L.radyator=(t,o,p)=>{const n=o.n||9,w=n*34+14;return `<rect width="${w}" height="110" rx="10" fill="#EDE6DA" ${cut}/>${[...Array(n)].map((_,i)=>`<rect x="${16+i*34}" y="10" width="22" height="90" rx="8" fill="#F8F4EC"/>`).join('')}`};
// hali: merkez; rx, ry
L.hali=(t,o,p)=>{const rx=o.rx||620,ry=o.ry||110,c=o.renk||p.rug;if(o.tur=='dikdortgen')return `<rect x="${-rx}" y="${-ry}" width="${rx*2}" height="${ry*2}" rx="14" fill="${c}" ${cut}/><rect x="${-rx+24}" y="${-ry+16}" width="${rx*2-48}" height="${ry*2-32}" rx="8" fill="none" stroke="${p.rugTrim}" stroke-width="7" stroke-dasharray="20 14"/>`;
 return `<ellipse rx="${rx}" ry="${ry}" fill="${c}" ${cut}/><ellipse rx="${rx*.9}" ry="${ry*.82}" fill="none" stroke="${p.rugTrim}" stroke-width="8" stroke-dasharray="20 14"/><ellipse rx="${rx*.74}" ry="${ry*.58}" fill="none" stroke="${p.cream}" stroke-width="5"/>`};
// tezgah (mutfak/kafe): alt-sol capali! w,h; lavabo, bulasik
L.tezgah=(t,o,p)=>{const w=o.w||700,h=o.h||480;let s=`<rect y="${-h}" width="${w}" height="${h}" fill="${o.renk||p.wood}" ${cut}/><rect y="${-h-20}" width="${w}" height="30" fill="#E8DCC8"/>`;
 for(let i=0;i<Math.floor(w/180);i++)s+=`<rect x="${20+i*180}" y="${-h+50}" width="160" height="${h-80}" rx="8" fill="none" stroke="${sh(o.renk||p.wood,-.2)}" stroke-width="4"/><circle cx="${150+i*180}" cy="${-h+90}" r="6" fill="${sh(o.renk||p.wood,-.35)}"/>`;
 if(o.lavabo!==false)s+=`<rect x="60" y="${-h-60}" width="200" height="50" rx="8" fill="#C9D2DC"/><path d="M160 ${-h-60} v-40 h30" stroke="#9AA3B2" stroke-width="8" fill="none"/>`;
 if(o.bulasik)s+=[0,1,2,3].map(i=>`<ellipse cx="${100+i*40}" cy="${-h-60-i*10}" rx="40" ry="10" fill="#F4F1EA" stroke="#C9C2B4" stroke-width="2"/>`).join('');
 return s};
// buzdolabi: alt-orta
L.buzdolabi=(t,o,p)=>{const c=o.renk||'#E9E3D8';return `<rect x="-130" y="-660" width="260" height="660" rx="20" fill="${c}" ${cut}/><line x1="-130" y1="-420" x2="130" y2="-420" stroke="#C9C2B4" stroke-width="4"/><rect x="100" y="-600" width="10" height="120" rx="5" fill="#B9B0A6"/><rect x="100" y="-380" width="10" height="160" rx="5" fill="#B9B0A6"/>${[[-90,-600,p.coral],[-10,-560,p.plant],[-70,-360,p.must],[20,-320,p.acc[6]]].map(([x,y,c])=>`<rect x="${x}" y="${y}" width="40" height="40" rx="8" fill="${c}" transform="rotate(${x%7} ${x} ${y})"/>`).join('')}`};
// menu tahtasi (kafe): ust-sol; satirlar
L.menu=(t,o,p)=>{const m=o.satirlar||['Türk kahvesi','Latte','Çay','Kurabiye'];return `<g transform="rotate(${o.rot2||1.5})"><rect width="440" height="${100+m.length*48}" rx="10" fill="#2B2B2B" ${cut}/><rect x="10" y="10" width="420" height="${80+m.length*48}" fill="none" stroke="${p.wood}" stroke-width="10"/><text x="220" y="76" text-anchor="middle" font-family="Caveat" font-weight="700" font-size="54" fill="#F4F1EA">${o.baslik||'Menü'}</text>${m.map((x,i)=>`<text x="60" y="${140+i*48}" font-family="Caveat" font-weight="700" font-size="38" fill="#F4F1EA">${x}</text>`).join('')}</g>`};

// ---------------- KUCUK ESYALAR ----------------
// fincan: alt-orta; tur cay|kahve|kupa; bug
L.fincan=(t,o,p)=>{const tur=o.tur||'cay',b=o.bug!==false;
 if(tur=='cay')return `<path d="M-14 -40 h28 l-4 40 h-20Z" fill="#fff" opacity=".85"/><path d="M-12 -30 h24 l-3 28 h-18Z" fill="#B5462A"/><ellipse cx="0" cy="2" rx="20" ry="5" fill="#E7DCC9"/>${b?bugu(t,0,-44,1,.7):''}`;
 if(tur=='kahve')return `<ellipse cx="0" cy="0" rx="56" ry="12" fill="#F4F1EA"/><path d="M-36 -44 h72 l-8 44 h-56Z" fill="${o.renk||'#F4F1EA'}" ${cut}/><ellipse cx="0" cy="-44" rx="36" ry="8" fill="#B5793F"/><path d="M-10 -46 q10 -8 20 0 q-10 6 -20 0" fill="#F4E0C8"/>${b?bugu(t,0,-54,1):''}`;
 return `<path d="M-18 -40 h36 l-4 40 h-28Z" fill="${o.renk||p.coral}"/><path d="M18 -32 q14 0 14 12 q0 12 -14 12" stroke="${o.renk||p.coral}" stroke-width="6" fill="none"/>${b?bugu(t,0,-44,.8):''}`};
// telefon: merkez; durum normal|catlak; konum yatay|dik; ekran metni (dik)
L.telefon=(t,o,p)=>{const cat=o.durum=='catlak';
 if(o.konum=='dik'){const w=o.w||120,h=w*2;return `<rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="${w*.16}" fill="#1e1c30" ${cut}/><rect x="${-w/2+7}" y="${-h/2+7}" width="${w-14}" height="${h-14}" rx="${w*.1}" fill="${o.ekranRenk||p.paper}"/>${o.ekran?`<text y="6" text-anchor="middle" font-family="Space Grotesk" font-weight="700" font-size="${w*.16}" fill="${p.navy}">${o.ekran}</text>`:''}${cat?`<path d="M${-w*.35} ${-h*.3} l${w*.3} ${h*.12} l${-w*.1} ${h*.08} l${w*.4} ${h*.1} M${-w*.05} ${-h*.18} l${w*.25} ${-h*.1}" stroke="#9aa" stroke-width="2.5" fill="none"/>`:''}`}
 return `<g transform="rotate(${o.aci==null?-10:o.aci})"><rect x="-38" y="-14" width="76" height="22" rx="6" fill="#1e1c30"/>${cat?`<path d="M-30 -10 l20 8 l-8 6 l22 6 M-10 -2 l14 -8" stroke="#E6ECFF" stroke-width="1.6" fill="none"/>`:`<rect x="-32" y="-10" width="64" height="14" rx="4" fill="#2E3A5A"/>`}</g>`};
// laptop: alt-orta (masa yuzeyi); ekranRenk; isik
L.laptop=(t,o,p)=>{const c=o.ekranRenk||'#BFE3F2';return `<path d="M-80 -2 L-66 -66 L66 -66 L80 -2Z" fill="#C9CED8" ${cut}/><path d="M-60 -10 L-50 -58 L50 -58 L60 -10Z" fill="${c}"/>${o.grafik?`<path d="M-44 -20 L-20 -34 L0 -28 L24 -46 L44 -40" stroke="${o.grafik=='dus'?p.red:p.green}" stroke-width="4" fill="none" transform="${o.grafik=='dus'?'scale(1 -1) translate(0 72)':''}"/>`:''}<rect x="-96" y="-8" width="192" height="10" rx="4" fill="#AEB4C0"/>`};
// kumanda + dergiler (sehpa ustu suslemesi): alt-orta
L.dergi=(t,o,p)=>`<rect x="-55" y="-14" width="110" height="16" fill="${p.coral}" transform="rotate(-3)"/><rect x="-50" y="-26" width="100" height="14" fill="${p.teal}" transform="rotate(2)"/>`;
L.kumanda=(t,o,p)=>`<rect x="-25" y="-12" width="50" height="12" rx="5" fill="#333" transform="rotate(8)"/>`;
L.terlik=(t,o,p)=>`<ellipse cx="-30" cy="0" rx="40" ry="14" fill="${o.renk||p.red}"/><ellipse cx="30" cy="10" rx="40" ry="14" fill="${o.renk||p.red}" transform="rotate(10 30 10)"/>`;
// kumbara / para destesi / altin: alt-orta
L.para=(t,o,p)=>{const n=o.n||5;let s='';for(let i=0;i<n;i++)s+=`<rect x="${-50+(i%2)*6}" y="${-16-i*12}" width="100" height="14" rx="3" fill="#7DBA7A" stroke="#4E8A4C" stroke-width="2"/>`;return s};
L.altin=(t,o,p)=>{let s='';for(let i=0;i<5;i++)for(let j=0;j<4-i%2;j++)s+=`<ellipse cx="${-140+i*70}" cy="${-j*16}" rx="34" ry="13" fill="#F2C14E" stroke="#B9822E" stroke-width="3"/>`;
 for(let i=0;i<3;i++)for(let j=0;j<3-i;j++)s+=`<path d="M${200+j*90+i*45} ${10-i*40} l20 -36 h60 l20 36Z" fill="#F7D26A" stroke="#B9822E" stroke-width="3"/>`;
 for(let i=0;i<7;i++){const q=((t*.5+i/7)%1);s+=`<path d="M0 -10L3 -3L10 0L3 3L0 10L-3 3L-10 0L-3 -3Z" transform="translate(${-200+i*90} ${-100-q*300}) scale(${1.6*Math.sin(q*Math.PI)})" fill="#fff"/>`}return s};
L.kasa_kapagi=(t,o,p)=>`<circle r="230" fill="#8A97A8" ${cut}/><circle r="190" fill="#A9B4C2"/><g transform="rotate(${t*15})">${[...Array(6)].map((_,i)=>`<rect x="-10" y="-170" width="20" height="60" rx="8" fill="#6E7C8C" transform="rotate(${i*60})"/>`).join('')}<circle r="50" fill="#6E7C8C"/></g>`;

// ---------------- DIS MEKAN ----------------
// araba: alt-orta (tekerler yerde); renk; durum eski|yeni
L.araba=(t,o,p)=>{const c=o.renk||p.car;const yal=o.yalin;
 if(o.durum=='yeni')return `<g transform="translate(0 -54)" ${yal?'':cut}><path d="M-170 26 q-6 -44 40 -52 l70 -8 q40 -42 90 -46 h70 q40 4 70 46 l40 10 q30 8 26 50Z" fill="${c}"/><path d="M-50 -76 q30 -30 60 -32 v50 h-96Z M24 -108 h40 q30 4 56 50 h-96Z" fill="${p.glass}"/><circle cx="-100" cy="24" r="30" fill="#222"/><circle cx="-100" cy="24" r="13" fill="#bbb"/><circle cx="120" cy="24" r="30" fill="#222"/><circle cx="120" cy="24" r="13" fill="#bbb"/><rect x="160" y="-12" width="22" height="10" rx="4" fill="#FFF3C4"/></g>`;
 return `<g transform="translate(0 -54)" ${yal?'':cut}><path d="M-160 20 q0 -40 30 -46 l60 -10 l56 -50 h120 l46 50 l36 8 q26 6 26 48Z" fill="${c}"/><circle cx="-90" cy="24" r="30" fill="#222"/><circle cx="-90" cy="24" r="12" fill="#999"/><circle cx="130" cy="24" r="30" fill="#222"/><circle cx="130" cy="24" r="12" fill="#999"/><path d="M-60 -76 h70 v46 h-98Z M24 -76 h78 l38 46 h-116Z" fill="${p.glass}"/><rect x="170" y="-8" width="24" height="12" fill="${p.must}"/>${o.durum=='eski'?`<path d="M-120 0 l20 -6 l10 8" stroke="${sh(c,-.4)}" stroke-width="3" fill="none"/><circle cx="60" cy="-6" r="10" fill="${sh(c,-.3)}" opacity=".6"/>`:''}</g>`};
// dukkan: ust-sol (cephe 320x190, tente ustte); tabela, tente renk, vitrin meyve|firin|kahve|kitap
L.dukkan=(t,o,p)=>{const tc=o.tente||p.red,v=o.vitrin||'meyve';let s=`<rect width="320" height="190" fill="${o.renk||'#F3E3C4'}"/>${[...Array(8)].map((_,i)=>`<rect x="${i*40}" y="-30" width="40" height="44" fill="${i%2?tc:'#FFF6E6'}"/>`).join('')}<path d="M0 14 ${[...Array(8)].map(()=>`q20 18 40 0`).join(' ')}" fill="${tc}"/>
 <text x="160" y="-42" text-anchor="middle" font-family="Fraunces" font-weight="900" font-size="34" fill="${p.navy}">${o.tabela||'BAKKAL'}</text>
 <rect x="180" y="60" width="120" height="130" fill="#6E4B3A"/><rect x="190" y="70" width="100" height="70" fill="#FFE7A8" opacity=".8"/>`;
 if(v=='meyve')s+=`<rect x="20" y="120" width="120" height="60" fill="${p.wood}"/>${[...Array(6)].map((_,i)=>`<circle cx="${36+i*18}" cy="116" r="10" fill="${['#F28C28','#E35D5D','#F2C14E'][i%3]}"/>`).join('')}`;
 if(v=='firin')s+=`<rect x="20" y="80" width="140" height="90" fill="#FFF1D6"/>${[0,1,2].map(i=>`<ellipse cx="${50+i*40}" cy="150" rx="18" ry="10" fill="#D9963A"/><circle cx="${50+i*40}" cy="110" r="14" fill="none" stroke="#C9822E" stroke-width="7"/>`).join('')}`;
 if(v=='kahve')s+=`<rect x="20" y="80" width="140" height="90" fill="#F9E0C2"/>${[0,1,2].map(i=>`<path d="M${40+i*40} 160 h26 l-4 -30 h-18Z" fill="${R(p.acc,0,i)}"/>`).join('')}`;
 if(v=='kitap')s+=`<rect x="20" y="80" width="140" height="90" fill="#FFF6E6"/>${[0,1,2,3,4,5].map(i=>`<rect x="${30+i*20}" y="${110+(i%3)*4}" width="16" height="${56-(i%3)*4}" fill="${R(p.acc,0,i)}"/>`).join('')}`;
 return s};
// apartman: alt-sol capali (zemin y); w,h,renk; isik 0..1 (gece yanan pencere orani); cicek, perde
L.apartman=(t,o,p)=>{const w=o.w||320,h=o.h||620,c=o.renk||R(p.bldg,0,o.i||0),i0=o.i||0,win=o.camRenk||sh(c,.6),gece=o.isik||0,kat=o.kat||Math.max(2,Math.floor((h-80)/150));
 let s=`<g transform="translate(0 ${-h})"><g ${cut}><rect width="${w}" height="${h}" fill="${c}"/></g>${tex(0,0,w,h,.5)}<rect x="-6" y="-18" width="${w+12}" height="22" fill="${sh(c,-.25)}"/>`;
 for(let r=0;r<kat;r++)for(let k=0;k<2;k++){const wx=40+k*(w/2),wy=50+r*150,ww=w/2-80,wh=90;const lit=gece?((i0+r+k)%3!=0):((i0+r+k)%4==0);
  s+=`<rect x="${wx}" y="${wy}" width="${ww}" height="${wh}" rx="6" fill="${lit?p.winLit:sh(win,-.05)}"/><rect x="${wx}" y="${wy}" width="${ww}" height="${wh}" rx="6" fill="none" stroke="${p.paper}" stroke-width="5"/><line x1="${wx+ww/2}" y1="${wy}" x2="${wx+ww/2}" y2="${wy+wh}" stroke="${p.paper}" stroke-width="4"/>`;
  if(o.perde!==false&&(i0*7+r*3+k)%3==0)s+=`<path d="M${wx} ${wy} h${ww*.35} q-10 ${wh*.6} -${ww*.35} ${wh*.9}Z" fill="${R(['#E35D5D','#F2C14E','#6FB3A8'],0,i0+r)}" opacity=".9"/>`;
  if(o.cicek!==false&&r<kat-1&&(i0+k)%2==0){s+=`<rect x="${wx-8}" y="${wy+wh}" width="${ww+16}" height="14" fill="${sh(c,-.3)}"/>`;for(let q=0;q<3;q++)s+=`<g transform="translate(${wx+12+q*(ww/3)} ${wy+wh}) rotate(${4*sn(t,1.2,q+i0)})"><circle cx="0" cy="-10" r="12" fill="${['#5FA65A','#E26D8A','#F2B33D'][q]}"/></g>`}}
 return s+'</g>'};
// camasir ipi: iki uc (x2 = genislik), egim
L.camasir=(t,o,p)=>{const w=o.w||300;let s=`<path d="M0 0 Q${w/2} 30 ${w} 0" stroke="#555" stroke-width="2" fill="none"/>`;[.13,.36,.63,.83].forEach((f,i)=>{s+=`<g transform="translate(${w*f} ${10+20*Math.sin(f*Math.PI)}) rotate(${5*sn(t,2,i)})"><rect x="-18" y="0" width="36" height="${40+i%2*16}" fill="${R(['#E35D5D','#F2C14E','#6FB3A8','#fff'],0,i+(o.faz||0))}"/></g>`});return s};
// agac: alt-orta; mevsim sonbahar|yaz|kis; renk
L.agac=(t,o,p)=>{const m=o.mevsim||'sonbahar',c=o.renk||(m=='yaz'?p.plant:m=='kis'?'#DDE6EE':R(p.tree,0,o.i||0)),f=o.faz||0,g=o.govde||260;
 if(m=='kis')return `<rect x="-14" y="${-g}" width="28" height="${g}" fill="${p.bark}"/><path d="M0 ${-g} l-60 -80 M0 ${-g+40} l70 -90 M0 ${-g-20} l10 -110" stroke="${p.bark}" stroke-width="12" stroke-linecap="round"/><ellipse cx="-50" cy="${-g-84}" rx="30" ry="10" fill="#fff"/><ellipse cx="60" cy="${-g-90}" rx="34" ry="10" fill="#fff"/>`;
 return `<rect x="-14" y="${-g}" width="28" height="${g}" fill="${p.bark}"/><g transform="rotate(${2*sn(t,1,f)} 0 ${-g})"><circle cx="0" cy="${-g-60}" r="110" fill="${c}" ${cut}/><circle cx="-70" cy="${-g-20}" r="70" fill="${sh(c,-.1)}"/><circle cx="70" cy="${-g-30}" r="76" fill="${sh(c,.1)}"/>${o.meyve?[0,1,2,3].map(i=>`<circle cx="${-50+i*34}" cy="${-g-40+(i%2)*40}" r="9" fill="${p.red}"/>`).join(''):''}</g>`};
L.bank=(t,o,p)=>`<g ${cut}><rect x="-130" y="-132" width="260" height="22" rx="6" fill="${o.renk||p.wood}"/><rect x="-130" y="-92" width="260" height="22" rx="6" fill="${o.renk||p.wood}"/></g><rect x="-110" y="-70" width="14" height="70" fill="${p.metal}"/><rect x="96" y="-70" width="14" height="70" fill="${p.metal}"/>`;
L.fener=(t,o,p)=>`<rect x="-8" y="-330" width="16" height="330" fill="#2F3A4A"/><path d="M-36 -330 h72 l-14 -44 h-44Z" fill="#2F3A4A"/>${o.yanik?`<circle cx="0" cy="-310" r="60" fill="#FFD978" opacity=".45"/><circle cx="0" cy="-340" r="14" fill="#FFF3C4"/>`:''}`;
// simitci / seyyar araba: alt-orta
L.seyyar=(t,o,p)=>`<g transform="translate(0 -32)" ${cut}><rect x="-110" y="-120" width="220" height="120" rx="10" fill="${o.renk||p.red}"/><rect x="-100" y="-200" width="200" height="80" fill="#FFF3D6" opacity=".9"/>${[0,1,2,3].map(i=>`<circle cx="${-60+i*40}" cy="-160" r="18" fill="none" stroke="#C9822E" stroke-width="10"/>`).join('')}<path d="M-120 -200 h240 l-20 -40 h-200Z" fill="${p.must}"/><circle cx="-70" cy="10" r="22" fill="#333"/><circle cx="70" cy="10" r="22" fill="#333"/></g>`;
L.tabela=(t,o,p)=>`<rect x="-12" y="-420" width="24" height="420" fill="#6B4A33" ${cut}/>`;
L.kedi=(t,o,p)=>P.cat(t,{curl:o.kivrik,shiver:o.titre});
L.guvercin=(t,o,p)=>{let s='';for(let i=0;i<(o.n||3);i++){const hop=Math.abs(sn(t,5,i+(o.faz||0)))*6;s+=`<g transform="translate(${i*(o.ara||50)} ${-11-hop}) scale(${o.karisik&&i%2?-1:1} 1)"><ellipse rx="16" ry="11" fill="${p.pigeon}"/><circle cx="12" cy="-10" r="8" fill="${p.pigeon}"/><path d="M19 -10 l7 2 l-7 2" fill="${p.must}"/></g>`}return s};
// insan: kucuk arka plan figuru, alt-orta; renk, eylem telefon|canta|balon|sulama|tepsi
L.insan=(t,o,p)=>{const c=o.renk||R(p.acc,0,o.i||0),b=2*sn(t,3,o.faz||0);const e=o.eylem;let act='';
 if(e=='telefon')act='<rect x="14" y="-40" width="22" height="30" rx="4" fill="#2B2F3A"/>';
 if(e=='canta')act=`<rect x="-16" y="-10" width="32" height="22" fill="#fff"/>`;
 if(e=='sulama')act=`<path d="M16 -36 l30 10 l-4 8 l-30 -8Z" fill="${p.teal}"/><path d="M48 -24 q6 10 2 22" stroke="#7FC2FF" stroke-width="3" fill="none" opacity="${.6+.4*sn(t,6)}"/>`;
 if(e=='tepsi')act=`<rect x="10" y="-58" width="50" height="6" rx="3" fill="#C9C2B4"/><path d="M24 -58 h10 l-2 -14 h-6Z M40 -58 h10 l-2 -14 h-6Z" fill="#B5462A"/>`;
 let s=`<g transform="translate(0 ${b-2})" ${cut}><rect x="-18" y="-50" width="36" height="52" rx="14" fill="${c}"/><circle cx="0" cy="-70" r="19" fill="${o.ten||'#EDB993'}"/><path d="M-19 -74 q19 -22 38 0 q-6 -14 -19 -14 q-13 0 -19 14Z" fill="${o.sac||'#3B2A22'}"/><circle cx="-6" cy="-70" r="2.4" fill="#2a1d16"/><circle cx="6" cy="-70" r="2.4" fill="#2a1d16"/><path d="M-5 -62 q5 4 10 0" stroke="#8A3B2E" stroke-width="2" fill="none"/>${act}</g>`;
 if(e=='balon')s+=`<path d="M18 -60 Q30 -150 ${40+8*sn(t,1.5)} -200" stroke="#555" stroke-width="2" fill="none"/><ellipse cx="${40+8*sn(t,1.5)}" cy="-226" rx="30" ry="36" fill="${o.balonRenk||p.red}"/>`;
 if(e=='top')s+=`<circle cx="-40" cy="${-30-40*Math.abs(sn(t,3.2))}" r="16" fill="${p.coral}"/>`;
 return s};
// bulut: (x,y) referans; hiz px/sn, alan (dongu genisligi), faz
L.bulut=(t,o,p,ham)=>{const x=((t*(o.hiz||12)+(o.faz||0))%(o.alan||2400))-240;return `<g transform="translate(${x} ${o.y||0})" opacity="${o.op||.85}"><ellipse cx="0" cy="0" rx="70" ry="24" fill="#fff"/><ellipse cx="40" cy="-14" rx="50" ry="26" fill="#fff"/><ellipse cx="-40" cy="-8" rx="40" ry="20" fill="#fff"/></g>`};
L.kus=(t,o,p)=>{let s='';for(let i=0;i<(o.n||3);i++){const x=((t*(o.hiz||25)+i*300+(o.faz||0))%2100)-100,y=i*40+6*sn(t,2,i);s+=`<path d="M${x} ${y} q10 ${-10+4*sn(t,9,i)} 20 0 q10 ${-10+4*sn(t,9,i+1)} 20 0" stroke="${o.renk||'#5A3A3A'}" stroke-width="3" fill="none"/>`}return s};
// dusen yapraklar / kar (tam ekran)
L.yaprak=(t,o,p)=>{let s='';for(let i=0;i<(o.n||14);i++){const x=(i*163+t*40)%1920,y=((t*60+i*90)%1100)-20;s+=`<ellipse cx="${x+30*sn(t,1,i)}" cy="${y}" rx="10" ry="6" fill="${R(p.tree,0,i)}" transform="rotate(${t*80+i*30} ${x} ${y})"/>`}return s};
L.kar=(t,o,p)=>{let s='';for(let i=0;i<(o.n||60);i++){const x=(i*137+20*sn(t,.7,i))%1920,y=((t*(50+i%3*20)+i*71)%1120)-20;s+=`<circle cx="${x}" cy="${y}" r="${2+i%3}" fill="#fff" opacity=".85"/>`}return s};


// durak (otobus duragi): alt-orta; renk, tabela metni
L.durak=(t,o,p)=>{const c=o.renk||p.teal,w=o.w||520;return `<rect x="${-w/2}" y="-330" width="${w}" height="24" rx="6" fill="${c}" ${cut}/><rect x="${-w/2+10}" y="-306" width="8" height="306" fill="${p.metal}"/><rect x="${w/2-18}" y="-306" width="8" height="306" fill="${p.metal}"/>
 <rect x="${-w/2+18}" y="-300" width="${w-36}" height="200" fill="${p.glass}" opacity=".35"/><rect x="${w/2-150}" y="-290" width="120" height="170" rx="6" fill="${p.paper}"/><rect x="${w/2-140}" y="-280" width="100" height="70" fill="${p.coral}"/><text x="${w/2-90}" y="-180" text-anchor="middle" font-family="Space Grotesk" font-weight="700" font-size="18" fill="${p.navy}" data-qa-ignore="1">${o.ilan||'KAMPANYA'}</text>
 <rect x="${-w/2+30}" y="-110" width="${w*.5}" height="16" rx="6" fill="${p.wood}"/><rect x="${-w/2+40}" y="-94" width="8" height="94" fill="${p.metal}"/><rect x="${-w/2+w*.5+10}" y="-94" width="8" height="94" fill="${p.metal}"/>
 <g transform="translate(${-w/2-60} 0)"><rect x="-5" y="-380" width="10" height="380" fill="${p.metal}"/><circle cx="0" cy="-390" r="34" fill="${p.must}" ${cut}/><text x="0" y="-380" text-anchor="middle" font-family="Fraunces" font-weight="900" font-size="30" fill="${p.navy}">${o.hat||'34'}</text></g>`};
// deniz: ust-sol (ufuk cizgisi y), w, h; gun batimi yansimasi, dalga, gemi
L.deniz=(t,o,p)=>{const w=o.w||1920,h=o.h||300,m=o.mod||'gunduz',c=m=='gece'?'#24306A':m=='gunbatimi'?'#6E5C9C':'#4FA3C4';let s=`<rect width="${w}" height="${h}" fill="${c}"/>`;
 if(m=='gunbatimi')s+=`<rect x="${(o.gunesX||1250)-90}" y="0" width="180" height="${h}" fill="#FFD9A0" opacity=".35"/>`;
 for(let i=0;i<14;i++){const x=((t*18+i*157)%(w+80))-40,y=20+(i*37)%(h-30);s+=`<path d="M${x} ${y} q16 -8 32 0" stroke="#fff" stroke-width="3" fill="none" opacity=".45"/>`}
 if(o.gemi!==false){const gx=((t*10+(o.faz||300))%(w+400))-200;s+=`<g transform="translate(${gx} 10)"><path d="M-70 0 h140 l-20 26 h-100Z" fill="${p.paper}"/><rect x="-30" y="-26" width="60" height="26" fill="${p.red}"/><rect x="-8" y="-46" width="14" height="22" fill="${p.navy}"/></g>`}
 return s};
// otobus: alt-orta; renk
L.otobus=(t,o,p)=>{const c=o.renk||p.coral;return `<g transform="translate(0 -40)" ${cut}><rect x="-330" y="-230" width="660" height="210" rx="34" fill="${c}"/>${[0,1,2,3,4].map(i=>`<rect x="${-300+i*120}" y="-205" width="100" height="80" rx="10" fill="${p.glass}"/>`).join('')}<rect x="-330" y="-80" width="660" height="18" fill="${sh(c,-.2)}"/><rect x="250" y="-200" width="60" height="22" rx="6" fill="#222"/><text x="280" y="-183" text-anchor="middle" font-family="JetBrains Mono" font-size="16" fill="#FFB27A" data-qa-ignore="1">${o.hat||'34'}</text><circle cx="-220" cy="-20" r="38" fill="#222"/><circle cx="-220" cy="-20" r="15" fill="#aaa"/><circle cx="220" cy="-20" r="38" fill="#222"/><circle cx="220" cy="-20" r="15" fill="#aaa"/></g>`};

// ---------------- CIZIM ----------------
const v=(x,t)=>typeof x=='function'?x(t):x;
function coz(o,t){const r={};for(const k in o)r[k]=(k=='gir'||k=='cik')?o[k]:v(o[k],t);return r}
// ciz: ad + secenekler -> konumlu SVG; o.p palet (ad/nesne), o.gir (pop giris zamani), o.cik (yumusak cikis)
function ciz(ad,t,o={},pal){const f=L[ad];if(!f){console.warn('esya yok: '+ad);return ''}
 const O=coz(o,t);const p=PAL.al(O.p||pal||'nar',O.renkler);
 let k=1,op=1;if(O.gir!=null){k=pop(t,O.gir,.6);if(k<=0)return'';op=cl(k*2)}if(O.cik!=null){const q=eio(lin(t,O.cik,O.cik+.4));if(q>=1)return'';op*=1-q}
 const s=(O.s||1)*(O.gir!=null?(.85+.15*k):1),fx=O.flip?-1:1;
 const tr=`translate(${O.x||0} ${O.y||0})${O.rot?` rotate(${O.rot})`:''} scale(${s*fx} ${s})`;
 return `<g transform="${tr}"${op<1?` opacity="${op}"`:''} data-qa="esya:${ad}">${f(t,O,p)}</g>`}
window.PR={L,ciz,bugu,uid,adlar:()=>Object.keys(L)};
})();
