(function(){
const {C,clamp,E,EO,BK,seg,R,fmt,T,bgBase,stars,dust,snow,city,glassPill,pop,smoothstep,man,bullAt,win,card,badge,topic,I,kid,S}=V2;
const bullSimple=(ex,x,y,s,t,a)=>`<g opacity="${a}">${bullAt(ex,x,y,s,t)}</g>`;
// H 29.6-39.9 : uc soru, yargi yok, cimrilik -> korku
S.push({a:29.6,b:39.9,f:(t,u)=>{
 let h=bgBase(t,1)+stars(t,.5)+dust(t,'#BFE9FF',.35);
 const qs=[['İsmi ne?',30.5,460],['Bedeli ne?',31.5,960],['Neden oluyor?',32.3,1460]];
 const up=E(seg(t,33.6,34.3));
 for(const [lab,t0,x] of qs){
  h+=pop(card(0,0,420,300,`${T('?',0,40,150,C.gold,{w:900})}${T(lab,0,118,42,C.cream,{w:800})}`),t,t0,{x:x,y:(1-up)*440+up*190,s:1-up*.45,rise:60});
 }
 h+=`<g opacity="${win(t,33.3,34.4,.3)}">`+pop(`<rect x="-380" y="-60" width="760" height="120" rx="60" fill="url(#gteal)" filter="url(#sh)"/>${T('Bugün bunu konuşacağız',0,18,46,C.ink,{w:900})}`,t,33.3,{x:960,y:860,rise:40})+`</g>`;
 // yargi yok: tokmak + capraz
 const g=win(t,34.3,37.7,.5);
 if(g>0.01){const sw=Math.sin(t*5)*8;
  h+=`<g opacity="${g}" transform="translate(960 520)"><g transform="rotate(${-25+sw})"><rect x="-90" y="-60" width="180" height="90" rx="22" fill="#C98F68"/><rect x="-14" y="20" width="28" height="200" rx="14" fill="#8A5A3C"/></g><rect x="-190" y="170" width="380" height="36" rx="18" fill="#3A4A8C"/><path d="M-230 -160L230 220" stroke="${C.coral}" stroke-width="22" stroke-linecap="round"/></g>`;
  h+=pop(glassPill('Kimseyi yargılamıyoruz',0,0,56),t,34.6,{x:960,y:900,rise:30});}
 // cimrilik -> korku
 const sw2=E(seg(t,37.7,38.3));
 if(sw2>0.01){const kk=E(seg(t,38.9,39.5));
  h+=`<g opacity="${sw2}" transform="translate(960 520)" filter="url(#sh)"><g transform="translate(-380 0)"><rect x="-260" y="-110" width="520" height="220" rx="60" fill="rgba(255,255,255,.1)" stroke="rgba(255,255,255,.4)" stroke-width="3"/>${T('CİMRİLİK',0,28,78,C.cream,{w:900,op:1-.55*E(seg(t,38.2,38.7))})}<path d="M-200 0H200" stroke="${C.coral}" stroke-width="14" stroke-linecap="round" stroke-dasharray="400" stroke-dashoffset="${400*(1-E(seg(t,38.2,38.7)))}"/></g>
  <g transform="translate(380 0) scale(${.9+.15*BK(seg(t,38.9,39.6))})" opacity="${kk}"><rect x="-260" y="-110" width="520" height="220" rx="60" fill="url(#gcoral)"/>${T('KORKU',0,28,92,'#fff',{w:900})}</g></g>`;}
 return h}});
// I 39.5-55.2 : ayni gelir, farkli yasam standardi
S.push({a:39.5,b:55.2,f:(t,u)=>{
 let h=bgBase(t,0)+stars(t,.5);
 const sl=E(seg(t,49.2,50.0));
 const g1=EO(seg(t,41.4,42.8)),g2=EO(seg(t,44.6,47.6));
 h+=`<g transform="translate(${960-sl*340} 0)">`+card(0,540,980,640,`
  ${T('Gelir',-230,-250,44,C.sky,{w:800})}${T('Yaşam standardı',230,-250,44,C.sky,{w:800})}
  <path d="M-440 250H440" stroke="rgba(255,255,255,.35)" stroke-width="3"/>
  <rect x="-330" y="${250-220*g1}" width="100" height="${220*g1}" rx="18" fill="#7C8FD0"/><rect x="-200" y="${250-220*g1}" width="100" height="${220*g1}" rx="18" fill="url(#gteal)"/>
  <rect x="130" y="${250-340*g2}" width="100" height="${340*g2}" rx="18" fill="#7C8FD0"/><rect x="260" y="${250-110*g2}" width="100" height="${110*g2}" rx="18" fill="url(#gcoral)"/>
  ${T('Çevresi',-280,290,28,C.cream,{w:700})}${T('O',-150,290,28,C.cream,{w:700})}${T('Çevresi',180,290,28,C.cream,{w:700})}${T('O',310,290,28,C.cream,{w:700})}
  <path d="M-340 ${250-220}H-90" stroke="${C.cream}" stroke-width="3" stroke-dasharray="10 9" opacity="${g1}"/>`)+`</g>`;
 const rp=E(seg(t,49.5,50.3));
 if(rp>0.01){const dim=E(seg(t,52.6,53.3));
  h+=`<g opacity="${rp}" transform="translate(1450 540)">`+card(0,0,680,640,`
   <g transform="translate(0 -150)" opacity="${1-.6*dim}">${[0,1,2].map(i=>`<g transform="translate(${(i-1)*70} ${-i*0}) "><ellipse cx="0" cy="${40-i*0}" rx="0" ry="0"/></g>`).join('')}<g transform="translate(-60 40)">${I.coin(44)}</g><g transform="translate(20 10)">${I.coin(44)}</g><g transform="translate(-10 -22)">${I.coin(44)}</g></g>
   ${T('Miktar',0,-30,40,C.cream,{w:800,op:1-.55*dim})}
   <path d="M0 -10V90" stroke="${C.cream}" stroke-width="5" stroke-dasharray="8 8" opacity="${dim}"/>
   <g transform="translate(0 190) scale(${1+.15*Math.sin(t*5)*dim})" opacity="${.35+.65*dim}">${I.heart(1.6)}</g>
   ${T('Duygusal bağ',0,290,40,C.gold,{w:800,op:dim})}`)+`</g>`;}
 return h}});
// J1 54.9-68.0 : ucuz bir urunde tereddut
S.push({a:54.9,b:68.0,f:(t,u)=>{
 let h=bgBase(t,0)+dust(t,'#FFE3A6',.35);
 h+=`<g transform="translate(120 130)"><rect width="1000" height="780" rx="40" fill="url(#gwall)" filter="url(#sh)"/><rect y="610" width="1000" height="170" fill="${C.floor}"/><path d="M0 610H1000" stroke="#3B4A92" stroke-width="4"/>`;
 // raflar
 for(let r=0;r<2;r++){h+=`<rect x="520" y="${230+r*170}" width="420" height="14" rx="7" fill="#4B5CA8"/>`;
  const cols=['#7C8FD0','#35D0BA','#FFB547','#B58CF0'];
  for(let i=0;i<4;i++)h+=`<rect x="${545+i*98}" y="${150+r*170}" width="76" height="${80}" rx="12" fill="${cols[(i+r)%4]}"/><rect x="${555+i*98}" y="${168+r*170}" width="56" height="18" rx="6" fill="#fff" opacity=".35"/>`}
 h+=`<g transform="translate(300 330)">${man('think',t,0,0,.88)}</g></g>`;
 h+=pop(card(0,0,360,200,`<g transform="rotate(-4)">${T('₺39',0,32,96,C.gold,{w:900})}</g>`),t,55.4,{x:1480,y:330,rise:50});
 const dots=seg(t,56.2,57.6);
 h+=`<g opacity="${E(seg(t,56.2,56.6))*(1-E(seg(t,59.6,60.0)))}" transform="translate(560 270)"><path d="M0 0Q-10 -60 30 -80Q90 -140 160 -90Q220 -90 220 -40Q230 20 160 24Q100 60 40 20Q8 20 0 0Z" fill="rgba(255,255,255,.18)" stroke="rgba(255,255,255,.5)" stroke-width="3"/>${T('hmm…',110,-28,44,C.cream,{w:800})}</g>`;
 h+=pop(glassPill('Eminim çevrende böyle biri var',0,0,44),t,57.9,{x:960,y:980,rise:30});
 h+=pop(`<g>${glassPill('Durumu çok iyi',0,0,48,{col:C.teal})}</g>`,t,60.4,{x:1480,y:600,rise:30});
 h+=pop(`<g>${glassPill('Ucuz şeye bile tereddüt',0,0,48,{col:C.coral})}</g>`,t,63.6,{x:1480,y:720,rise:30});
 return h}});
// J2 67.6-74.2 : bakiye artiyor, kitlik duygusu ayni
S.push({a:67.6,b:74.2,f:(t,u)=>{
 let h=bgBase(t,1)+stars(t,.4);
 h+=pop(glassPill('Cimri değil',0,0,52,{col:C.teal}),t,67.9,{x:520,y:190,rise:30});
 h+=pop(glassPill('Çok iyi bir işi var',0,0,52),t,69.2,{x:1200,y:190,rise:30});
 const g=EO(seg(t,69.8,72.6)),f=E(seg(t,71.6,72.4));
 h+=card(960,600,1300,560,`${T('Bakiye',-380,-190,40,C.teal,{w:800,a:'start'})}${T('Kıtlık duygusu',-380,-130,40,C.coral,{w:800,a:'start'})}
  <path d="M-560 220H560" stroke="rgba(255,255,255,.3)" stroke-width="3"/>
  <path d="M-540 190L${-540+1080*g} ${190-260*g}" stroke="url(#gteal)" stroke-width="14" fill="none" stroke-linecap="round"/>
  <path d="M-540 -10L${-540+1080*f} -10" stroke="${C.coral}" stroke-width="14" stroke-linecap="round" opacity="${f>0?1:0}"/>
  <circle cx="${-540+1080*g}" cy="${190-260*g}" r="16" fill="${C.teal}"/>`);
 return h}});
// K 73.8-93.9 : para sahibi / parayla barisik
S.push({a:73.8,b:93.9,f:(t,u)=>{
 let h=bgBase(t,0)+stars(t,.4);
 const hd=E(seg(t,74.6,75.4)),hd2=E(seg(t,76.0,76.8));
 h+=`<g opacity="${hd}" transform="translate(500 170)">${badge('Para sahibi olmak',-260,0,'gcoral',44,'#fff')}</g>`;
 h+=`<g opacity="${hd2}" transform="translate(1400 170)">${badge('Parayla barışık olmak',-300,0,'gteal',44)}</g>`;
 const L=[['Kaybetmekten korkar',77.8],['Harcamaktan kaçınır',82.9],['Hep daha fazla ister',88.0],['Bugünü geleceğe feda eder',91.6]];
 const Rr=[['Riskleri yönetir',80.2],['Harcamayı hayatın parçası görür',82.9],['Yeterlilik duygusu',90.8],['İkisini birlikte yaşar',93.0]];
 L.forEach(([s,t0],i)=>{h+=pop(card(0,0,720,130,`${T(s,0,16,40,C.cream,{w:800})}`,{r:40}),t,t0,{x:520,y:340+i*165,rise:40})});
 Rr.forEach(([s,t0],i)=>{h+=pop(card(0,0,780,130,`${T(s,0,16,40,C.cream,{w:800})}`,{r:40,stroke:'rgba(95,230,208,.7)'}),t,t0,{x:1390,y:340+i*165,rise:40})});
 h+=`<g opacity="${hd}" transform="translate(520 900)"><g opacity=".0"></g></g>`;
 h+=`<g transform="translate(960 560)" opacity=".18"><circle r="0"/></g>`;
 return h}});
// L 93.4-111.9 : tutumlu kotu degil; sorun korkuyla kisitlamak
S.push({a:93.4,b:111.9,f:(t,u)=>{
 let h=bgBase(t,1)+dust(t,'#BFE9FF',.3);
 const pg=E(seg(t,93.9,94.7));
 const sq=E(seg(t,107.4,110.4));
 const lx=960-(sq>0?E(seg(t,106.8,107.6))*340:0);
 h+=`<g opacity="${pg}" transform="translate(${lx} 560) scale(${.9+.1*BK(seg(t,93.9,94.7))})" filter="url(#sh)"><ellipse cx="0" cy="170" rx="220" ry="30" fill="#000" opacity=".25"/><ellipse cx="0" cy="40" rx="190" ry="140" fill="#FF9AB0"/><ellipse cx="170" cy="40" rx="60" ry="50" fill="#FF7E9C"/><circle cx="188" cy="30" r="9" fill="#7A2F48"/><circle cx="156" cy="30" r="9" fill="#7A2F48"/><path d="M-60 -92Q-20 -150 40 -100L-30 -92Z" fill="#FF7E9C"/><rect x="-140" y="130" width="50" height="70" rx="20" fill="#FF7E9C"/><rect x="60" y="130" width="50" height="70" rx="20" fill="#FF7E9C"/><rect x="-70" y="-98" width="110" height="16" rx="8" fill="#9A3A58"/><circle cx="-120" cy="30" r="10" fill="#fff" opacity=".4"/><circle cx="-4" cy="${-170+Math.sin(t*3)*8}" r="40" fill="url(#ggold)"/></g>`;
 h+=pop(`<g transform="translate(0 0)">${I.check(1.5)}</g>`,t,95.2,{x:lx+250,y:330,rise:20});
 h+=pop(glassPill('Tutumlu olmak kötü değil',0,0,56),t,95.4,{x:lx,y:900,rise:30});
 h+=pop(glassPill('Önceki videoda anlattım',0,0,44),t,99.6,{x:lx,y:150,rise:20});
 if(sq>0.001){
  h+=`<g opacity="${E(seg(t,106.8,107.6))}" transform="translate(1380 560)"><rect x="-300" y="-300" width="600" height="620" rx="30" fill="rgba(255,255,255,.06)" stroke="rgba(255,255,255,.3)" stroke-width="2" stroke-dasharray="14 12"/>
   <g transform="translate(0 100)">${man('think',t,0,0,.78)}</g>
   <rect x="${-300}" y="-300" width="${130*sq+10}" height="620" rx="20" fill="url(#gcoral)" opacity=".9"/><rect x="${300-130*sq-10}" y="-300" width="${130*sq+10}" height="620" rx="20" fill="url(#gcoral)" opacity=".9"/></g>`;
  h+=pop(glassPill('Gücü var, ama korkuyla kısıtlıyor',0,0,46,{col:C.coral}),t,108.2,{x:1380,y:960,rise:30});}
 return h}});
// M 111.0-118.0 : yol haritasi
S.push({a:111.0,b:118.4,f:(t,u)=>{
 let h=bgBase(t,0)+stars(t,.5);
 const nodes=[['Neden 1',112.6,'gteal',300],['Neden 2',112.95,'gteal',620],['Neden 3',113.3,'gteal',940],['Bedel 1',114.1,'gcoral',1260],['Bedel 2',114.5,'gcoral',1580]];
 h+=`<path d="M300 520H1580" stroke="rgba(255,255,255,.35)" stroke-width="8" stroke-linecap="round" stroke-dasharray="16 14" opacity="${E(seg(t,112.4,113.2))}"/>`;
 nodes.forEach(([lab,t0,gr,x],i)=>{const act=i==0?E(seg(t,117.1,117.6)):0;
  h+=pop(`<g filter="url(#sh)"><circle r="${86+act*10}" fill="url(#${gr})"/>${T(String(i<3?i+1:i-2),0,26,80,C.ink,{w:900})}</g>${T(lab,0,150,36,C.cream,{w:800})}`,t,t0,{x:x,y:520,rise:50})});
 h+=pop(glassPill('3 neden · 2 bedel',0,0,56),t,112.0,{x:960,y:250,rise:30});
 h+=bullSimple('curious',300,790,.95,t,E(seg(t,111.6,112.2)));
 return h}});
})();
