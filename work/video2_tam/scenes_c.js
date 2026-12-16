(function(){
const {C,clamp,E,EO,BK,seg,R,fmt,T,bgBase,stars,dust,snow,city,glassPill,pop,smoothstep,man,bullAt,win,card,badge,topic,I,kid,S}=V2;
const bl=(ex,x,y,s,t,a)=>`<g opacity="${a}">${bullAt(ex,x,y,s,t)}</g>`;
const room=(w=1000,hh=780,wall='url(#gwall)',floor=C.floor)=>`<rect width="${w}" height="${hh}" rx="40" fill="${wall}" filter="url(#sh)"/><rect y="${hh-170}" width="${w}" height="170" fill="${floor}"/><path d="M0 ${hh-170}H${w}" stroke="#3B4A92" stroke-width="4"/>`;
const N1=(t,a,b)=>topic(t,a,b,'NEDEN 1 · Çocukluk','gteal');
// N 117.4-132.5 : cocuk, defter, ay sonu
S.push({a:117.4,b:132.8,f:(t,u)=>{
 let h=bgBase(t,2)+dust(t,'#FFD9A0',.4)+N1(t,117.4,132.8);
 h+=`<g transform="translate(160 170)">${room(1000,760,'#3A2B63','#251B46')}<g transform="translate(600 90)"><rect width="230" height="280" rx="12" fill="#14102C" stroke="#8C74D6" stroke-width="10"/><path d="M115 0V280M0 140H230" stroke="#8C74D6" stroke-width="7"/></g>
  <g transform="translate(0 -0)"><ellipse cx="640" cy="170" rx="420" ry="230" fill="url(#glamp)" opacity=".5"/></g>
  <rect x="350" y="460" width="560" height="26" rx="13" fill="#8A5A3C"/><rect x="380" y="486" width="22" height="200" fill="#6A432A"/><rect x="858" y="486" width="22" height="200" fill="#6A432A"/>
  ${kid(t,210,400,1.5)}
  </g>`;
 // defter
 const dn=E(seg(t,123.2,124.2));
 h+=`<g opacity="${dn}" transform="translate(${760+ (1-dn)*0} ${640}) rotate(-4)" filter="url(#sh)"><rect x="-220" y="-130" width="440" height="270" rx="20" fill="#FFF1D6"/><path d="M0 -130V140" stroke="#CDBA94" stroke-width="4"/>${[0,1,2,3].map(i=>`<path d="M-190 ${-70+i*48}H-30" stroke="#8A8FB5" stroke-width="4"/>`).join('')}${T('Ay sonu',110,-80,40,'#3A2B63',{w:800})}${T('+ − ×',110,40,64,'#C0504F',{w:900})}</g>`;
 h+=pop(card(0,0,520,130,`${T('“Bu ay bunu almayalım”',0,16,38,C.cream,{w:800})}`,{r:50}),t,126.0,{x:1450,y:310,rise:30});
 h+=pop(card(0,0,520,110,`${T('bir şeylerden kısılıyor',0,14,36,C.cream,{w:700})}`,{r:46}),t,128.6,{x:1450,y:450,rise:30});
 h+=pop(`<rect x="-440" y="-64" width="880" height="128" rx="64" fill="url(#gcoral)" filter="url(#sh)"/>${T('Para biter → kötü şeyler olur',0,20,52,'#fff',{w:900})}`,t,130.9,{x:1260,y:860,rise:40});
 return h}});
// O 132.5-155.5 : yetiskin, cümleler, bilincalti
S.push({a:132.5,b:155.8,f:(t,u)=>{
 let h=bgBase(t,0)+stars(t,.5)+N1(t,132.5,155.8);
 h+=`<g transform="translate(120 160)">${room(1000,780)}<g transform="translate(500 470)"><rect x="-290" y="30" width="580" height="170" rx="44" fill="#5A4FA3"/><rect x="-260" y="-70" width="520" height="130" rx="50" fill="#6B5FB8"/></g><g transform="translate(500 400)">${man('think',t,0,0,.9)}</g></g>`;
 const bal=2480000*EO(seg(t,132.9,136.0));
 h+=`<g opacity="${E(seg(t,132.9,133.5))*(1-E(seg(t,136.4,137.0)))}">${card(1500,300,520,200,`${T('₺ '+fmt(bal),0,18,56,C.gold,{w:900})}${T('hesabı doluyor',0,-50,30,C.sky,{w:700})}`)}</g>`;
 const th=[['“Ya bir gün param biterse?”',138.7,260],['“Ya eski günlerime dönersem?”',140.2,400],['“Harcarsam pişman olur muyum?”',142.4,540]];
 th.forEach(([s,t0,y])=>{h+=`<g opacity="${1-E(seg(t,152.4,153.0))}">`+pop(card(0,0,760,120,`${T(s,0,14,34,C.cream,{w:800})}`,{r:60,stroke:'rgba(255,111,97,.6)'}),t,t0,{x:1450,y:y+120,rise:30})+`</g>`});
 const ga=E(seg(t,152.8,153.6));
 if(ga>0.01){h+=`<g opacity="${ga}">${card(960,540,1500,520,'',{fill:'rgba(10,17,40,.88)'})}`+
  `<g transform="translate(560 540)">${T('Maddi durum',0,-170,44,C.cream,{w:800})}<rect x="-100" y="${150-300*EO(seg(t,153.2,154.2))}" width="200" height="${300*EO(seg(t,153.2,154.2))}" rx="22" fill="url(#gteal)"/><path d="M-130 150H130" stroke="rgba(255,255,255,.35)" stroke-width="3"/></g>`+
  `<g transform="translate(1360 540)">${T('Güvenlik algısı',0,-170,44,C.cream,{w:800})}<rect x="-100" y="50" width="200" height="100" rx="22" fill="url(#gcoral)"/><path d="M-130 150H130" stroke="rgba(255,255,255,.35)" stroke-width="3"/>${T('değişmedi',0,-40,34,C.coral,{w:800,op:E(seg(t,154.0,154.6))})}</g></g>`}
 return h}});
// P 155.0-170.5 : kitlik zihniyeti, tunel
S.push({a:155.0,b:170.8,f:(t,u)=>{
 let h=bgBase(t,1)+stars(t,.4)+N1(t,155.0,170.8);
 h+=pop(glassPill('Kıtlık zihniyeti',0,0,64,{col:C.gold}),t,155.4,{x:960,y:160,rise:30});
 const tun=E(seg(t,164.8,166.4)),fade=E(seg(t,166.4,168.2));
 // cevredeki seyler
 const items=[[300,330,()=>I.house(.9)],[1620,320,()=>`<g transform="rotate(10)">${I.plane(1)}</g>`],[330,800,()=>I.heart(.9,C.coral)],[1600,800,()=>I.sun(.9,t)]];
 items.forEach(([x,y,g],i)=>{h+=`<g transform="translate(${x} ${y})" opacity="${(.9-.7*fade)*(1-.0)}">${g()}${T(['Gelecek','Seyahat','Aile','Yaşam'][i],0,100,30,C.cream,{w:700})}</g>`});
 // merkez: bugunku acik
 h+=`<g transform="translate(960 560)" filter="url(#sh)"><circle r="${240-60*tun}" fill="rgba(255,111,97,.14)" stroke="${C.coral}" stroke-width="6"/><circle r="${170-30*tun}" fill="rgba(255,111,97,.25)"/>${T('bugünkü',0,-20,56,C.cream,{w:800})}${T('AÇIK',0,70,92,C.coral,{w:900})}</g>`;
 // tunel vinyeti
 h+=`<defs><radialGradient id="tn" cx=".5" cy=".52" r=".7"><stop offset="${.18+.2*(1-tun)}" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".92"/></radialGradient></defs><rect width="1920" height="1080" fill="url(#tn)" opacity="${.15+.85*tun}"/>`;
 h+=pop(glassPill('Dikkat dar bir tünele girer',0,0,48),t,164.9,{x:960,y:960,rise:30});
 return h}});
// Q 170.0-193.5 : kusaklar, krizler
S.push({a:170.0,b:194.0,f:(t,u)=>{
 let h=bgBase(t,0)+stars(t,.4)+N1(t,170.0,194.0);
 const ln=E(seg(t,170.4,172.0));
 h+=`<g transform="translate(960 600)"><path d="M-760 0H${-760+1520*ln}" stroke="rgba(255,255,255,.5)" stroke-width="8" stroke-linecap="round"/>
  ${pop(`<g transform="translate(0 0)"><circle r="26" fill="${C.coral}"/><path d="M6 -48L-14 -4H8L-6 40L22 -10H2Z" fill="${C.gold}"/></g>${T('Gençken kriz',0,86,38,C.cream,{w:800})}`,t,171.0,{x:-560,y:0,rise:40})}
  ${pop(`<circle r="26" fill="${C.teal}"/>${T('Yıllar sonra: temkin',0,86,38,C.cream,{w:800})}`,t,174.0,{x:560,y:0,rise:40})}
  ${pop(`<g transform="translate(0 -170)"><g transform="scale(.9)">${I.shield(1.0)}</g></g>`,t,176.4,{x:560,y:0,rise:40})}
  </g>`;
 // fiyat etiketi gecede degisir
 const fl=E(seg(t,180.2,181.0));
 if(fl>0.01){const k=EO(seg(t,182.4,184.2)),v=Math.round(100+k*140);
  h+=`<g opacity="${fl*(1-E(seg(t,186.4,187.2)))}" transform="translate(620 300)">${card(0,0,430,210,`${T('Bir gecede',0,-54,32,C.sky,{w:700})}${T('₺'+v,0,46,86,k>0.3?C.coral:C.gold,{w:900})}`)}</g>`;
  h+=`<g opacity="${fl*(1-E(seg(t,186.4,187.2)))}" transform="translate(1300 290)"><circle r="56" fill="${k<.5?'#F4E7B8':'#8FA5D6'}" opacity=".9"/>${k>.5?`<circle cx="22" cy="-10" r="48" fill="#0B1230"/>`:''}</g>`}
 const bx=E(seg(t,185.6,186.4));
 h+=`<g opacity="${bx}">${card(960,880,1100,130,`${T('Boş bir korku değil: yaşanmış tecrübe',0,16,44,C.cream,{w:800})}`,{r:65})}</g>`;
 return h}});
// R 193.6-219.0 : para inanclari
S.push({a:193.6,b:219.5,f:(t,u)=>{
 let h=bgBase(t,2)+dust(t,'#FFD9A0',.35)+N1(t,193.6,219.5);
 h+=`<g opacity="${win(t,194.0,200.4,.35)}">`+pop(glassPill('Bu içgüdü boşuna değil',0,0,60,{col:C.gold}),t,194.2,{x:960,y:540,rise:30})+`</g>`;
 h+=pop(glassPill('Para inançları',0,0,60,{col:C.gold}),t,200.6,{x:960,y:170,rise:30});
 const hw=win(t,203.4,209.8,.5);
 if(hw>0.01){h+=`<g opacity="${hw}" transform="translate(960 560)"><g transform="scale(2.4)">${I.house(1,'#B58CF0')}</g>${[0,1,2].map(i=>`<path d="M${150+i*34} -40Q${190+i*34} 0 ${150+i*34} 40" stroke="${C.gold}" stroke-width="8" fill="none" stroke-linecap="round" opacity="${.35+.65*Math.abs(Math.sin(t*3-i))}"/>`).join('')}${T('Evde duyduğumuz cümleler',0,230,44,C.cream,{w:800})}</g>`}
 h+=pop(card(0,0,760,170,`${T('“Para harcanmaz,',0,-12,46,C.cream,{w:800})}${T('saklanır.”',0,48,46,C.cream,{w:800})}`,{r:60}),t,209.7,{x:560,y:420,rise:40});
 h+=pop(card(0,0,880,170,`${T('“Bugün harcayan',0,-12,46,C.cream,{w:800})}${T('yarın aç kalır.”',0,48,46,C.cream,{w:800})}`,{r:60}),t,211.4,{x:1290,y:600,rise:40});
 const g=EO(seg(t,215.6,218.6));
 h+=`<g opacity="${E(seg(t,215.4,216.0))}"><g transform="translate(600 880)"><rect x="-60" y="${-20-190*g}" width="120" height="${40+190*g}" rx="16" fill="url(#gteal)"/>${T('Hesabın',0,70,30,C.cream,{w:700})}</g><g transform="translate(1100 880)"><g transform="translate(0 -120) scale(.55)">${kid(t,0,0,1)}</g>${T('İçindeki çocuk',0,70,30,C.cream,{w:700})}</g></g>`;
 return h}});
// S 218.8-246.5 : ben farkliyim
S.push({a:218.8,b:246.8,f:(t,u)=>{
 let h=bgBase(t,0)+stars(t,.4)+N1(t,218.8,246.8);
 h+=pop(glassPill('“Ben ailemden farklıyım.”',0,0,60,{col:C.gold}),t,219.2,{x:960,y:190,rise:30});
 const rows=[[['Ailem aşırı tutumluydu','Ben harcıyorum'],225.2],[['Ailem tutumlu değildi','Ben deli gibi biriktiriyorum'],229.0]];
 rows.forEach(([r,t0],i)=>{const y=420+i*210;
  h+=pop(card(0,0,620,130,`${T(r[0],0,14,38,C.cream,{w:800})}`,{r:50}),t,t0,{x:560,y:y,rise:30});
  h+=`<g opacity="${E(seg(t,t0+.6,t0+1.1))}" transform="translate(960 ${y})"><path d="M-70 0H70M40 -26L70 0L40 26" stroke="${C.gold}" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  h+=pop(card(0,0,700,130,`${T(r[1],0,14,38,C.cream,{w:800})}`,{r:50,stroke:'rgba(95,230,208,.7)'}),t,t0+1.2,{x:1400,y:y,rise:30});});
 h+=pop(card(0,0,1260,150,`${T('Çoğu aile, bir önceki nesilden daha sıkıntılı',0,-8,40,C.cream,{w:800})}${T('günler yaşadığı için tutumlu olmaya itildi',0,44,40,C.cream,{w:800})}`,{r:60}),t,233.0,{x:960,y:830,rise:40});
 return h}});
// T 245.0-278.0 : iz tasiyoruz, kardes
S.push({a:245.0,b:278.0,f:(t,u)=>{
 let h=bgBase(t,1)+stars(t,.4)+N1(t,245.0,278.0);
 const st=E(seg(t,245.6,246.6));
 h+=pop(card(0,0,520,140,`${T('Çocuklukta gördüğümüz',0,-6,36,C.cream,{w:800})}${T('para alışkanlıkları',0,40,36,C.cream,{w:800})}`,{r:50}),t,245.6,{x:360,y:540,rise:30});
 const a=E(seg(t,248.4,249.4)),b=E(seg(t,252.0,253.0));
 h+=`<g opacity="${a}"><path d="M640 540Q820 400 1020 330" stroke="${C.gold}" stroke-width="10" fill="none" stroke-linecap="round" stroke-dasharray="${900}" stroke-dashoffset="${900*(1-a)}"/></g>`;
 h+=`<g opacity="${b}"><path d="M640 540Q820 680 1020 750" stroke="${C.coral}" stroke-width="10" fill="none" stroke-linecap="round" stroke-dasharray="${900}" stroke-dashoffset="${900*(1-b)}"/></g>`;
 h+=pop(card(0,0,620,130,`${T('Aynen tekrar',0,14,42,C.gold,{w:800})}`,{r:50}),t,249.2,{x:1340,y:330,rise:30});
 h+=pop(card(0,0,620,130,`${T('Tam tersini yap',0,14,42,C.coral,{w:800})}`,{r:50}),t,252.8,{x:1340,y:750,rise:30});
 const c=E(seg(t,257.0,258.0))*(1-E(seg(t,262.0,262.8)));
 h+=`<g opacity="${c}" transform="translate(1340 540)">${card(0,0,640,150,`${T('İkisi de aynı kaynaktan',0,-4,38,C.cream,{w:800})}${T('duygusal tepki',0,44,38,C.teal,{w:800})}`,{r:50})}</g>`;
 // kardes ornegi
 const k=E(seg(t,262.4,263.2))*(1-E(seg(t,274.0,275.0)));
 if(k>0.01){h+=`<g opacity="${k}"><rect width="1920" height="1080" fill="#0B1230" opacity=".96"/><g transform="translate(560 540)">${card(0,0,520,420,`<g transform="translate(0 -40) scale(.8)">${kid(t,0,0,1)}</g>${T('Sen',0,170,40,C.cream,{w:800})}`)}</g><g transform="translate(1360 540)">${card(0,0,520,420,`<g transform="translate(0 -40) scale(.8)">${kid(t+1,0,0,1)}</g>${T('Kardeşin',0,170,40,C.cream,{w:800})}`)}</g>${T('Aynı evde büyüdünüz, tepkiniz farklı olabilir',960,160,44,C.gold,{w:800})}</g>`}
 const e=E(seg(t,274.6,275.6));
 h+=`<g opacity="${e}">${card(960,880,1300,140,`${T('Önemli olan: fark etmek ve bilinçli bakmak',0,16,46,C.cream,{w:800})}`,{r:70,stroke:'rgba(95,230,208,.7)'})}</g>`;
 return h}});
// U 277.0-303.5 : NEDEN 2 harcamak = kayip
const N2=(t,a,b)=>topic(t,a,b,'NEDEN 2 · Harcamak = kayıp','gteal');
S.push({a:277.0,b:303.6,f:(t,u)=>{
 let h=bgBase(t,0)+stars(t,.4)+N2(t,277.0,303.6);
 h+=pop(glassPill('Harcamak: bir şey almak değil…',0,0,52),t,281.6,{x:960,y:190,rise:30});
 const sw=E(seg(t,283.8,284.6)),loss=E(seg(t,286.0,287.0));
 h+=`<g transform="translate(560 560)">${card(0,0,640,520,`<g transform="translate(-130 -30)">${I.coin(60)}</g><path d="M-30 -30H120M90 -56L120 -30L90 -4" stroke="${C.cream}" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="130" y="-90" width="110" height="110" rx="20" fill="#7C8FD0"/>${T('Alışveriş',0,-190,44,C.sky,{w:800})}`,{})}</g>`;
 h+=`<g opacity="${loss}" transform="translate(1360 560)">${card(0,0,640,520,`<g transform="translate(-130 -30) translate(${loss*140} ${-loss*30})" opacity="${1-.8*E(seg(t,287.5,289.5))}">${I.coin(60)}</g><path d="M-30 -30H120" stroke="${C.coral}" stroke-width="10" stroke-dasharray="10 12" stroke-linecap="round"/><g transform="translate(180 -30)">${T('?',0,40,120,C.coral,{w:900})}</g>${T('Kıtlık bakışı',0,-190,44,C.coral,{w:800})}`,{stroke:'rgba(255,111,97,.6)'})}</g>`;
 h+=pop(`<rect x="-520" y="-70" width="1040" height="140" rx="70" fill="url(#gcoral)" filter="url(#sh)"/>${T('“O para gitti, kaybettik.”',0,22,56,'#fff',{w:900})}`,t,292.6,{x:960,y:900,rise:40});
 h+=bl('curious',1720,860,.7,t,E(seg(t,299.4,300.2)));
 return h}});
// V 302.6-330.5 : herkeste var, siddeti degisir
S.push({a:302.6,b:330.6,f:(t,u)=>{
 let h=bgBase(t,1)+stars(t,.4)+N2(t,302.6,330.6);
 h+=`<g opacity="${win(t,303.2,309.6,.4)}">`+pop(card(0,0,1300,200,`${T('“Ekonomi çok iyi, herkesin harcayacak parası var',0,-14,44,C.cream,{w:800})}${T('da millet çekiniyor mu sanki?”',0,48,44,C.cream,{w:800})}`,{r:70}),t,303.3,{x:960,y:520,rise:40})+`</g>`;
 h+=pop(glassPill('Harcarken çekinmek herkeste var',0,0,52),t,309.4,{x:960,y:190,rise:30});
 const a=EO(seg(t,312.8,315.0)),b=EO(seg(t,318.2,321.4));
 const bar=(y,lab,v,gr,t0)=>pop(card(0,0,1400,190,`${T(lab,-640,-40,42,C.cream,{w:800,a:'start'})}<rect x="-640" y="20" width="1280" height="34" rx="17" fill="rgba(255,255,255,.12)"/><rect x="-640" y="20" width="${1280*v}" height="34" rx="17" fill="url(#${gr})"/><circle cx="${-640+1280*v}" cy="37" r="26" fill="${C.cream}"/>`,{r:50}),t,t0,{x:960,y:y,rise:30});
 h+=bar(450,'Herkes',.25*a,'gteal',311.8);
 h+=bar(690,'Konuştuğumuz insanlar',.9*b,'gcoral',317.4);
 h+=pop(`<rect x="-480" y="-64" width="960" height="128" rx="64" fill="url(#gteal)" filter="url(#sh)"/>${T('Mekanizma aynı, şiddet farklı',0,20,50,C.ink,{w:900})}`,t,324.2,{x:960,y:900,rise:40});
 h+=bl('curious',1740,830,.8,t,E(seg(t,326.6,327.4)));
 return h}});
// W 326.8-340.8 : kayiptan kacinma, 2x
S.push({a:326.8,b:341.0,f:(t,u)=>{
 let h=bgBase(t,0)+stars(t,.4)+N2(t,326.8,341.0);
 h+=pop(glassPill('Kayıptan kaçınma',0,0,60,{col:C.gold}),t,327.0,{x:960,y:180,rise:30});
 const tilt=-14*E(seg(t,331.0,333.4));
 h+=`<g transform="translate(960 700) scale(.8)"><g transform="rotate(${tilt})"><rect x="-560" y="-8" width="1120" height="16" rx="8" fill="${C.cream}"/>
  <g transform="translate(-440 -140)" opacity="${E(seg(t,331.0,331.8))}">${card(0,0,300,240,`<g transform="translate(0 -30)"><circle r="56" fill="${C.teal}"/><path d="M-28 6Q0 38 28 6" stroke="#0A1128" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="-20" cy="-14" r="7" fill="#0A1128"/><circle cx="20" cy="-14" r="7" fill="#0A1128"/></g>${T('+100 kazanç',0,100,34,C.cream,{w:800})}`)}</g>
  <g transform="translate(440 -170)" opacity="${E(seg(t,332.0,332.8))}">${card(0,0,360,320,`<g transform="translate(0 -40) scale(1.2)"><circle r="56" fill="${C.coral}"/><path d="M-28 30Q0 4 28 30" stroke="#0A1128" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="-20" cy="-14" r="7" fill="#0A1128"/><circle cx="20" cy="-14" r="7" fill="#0A1128"/></g>${T('−100 kayıp',0,130,36,C.cream,{w:800})}`)}</g></g>
  <path d="M-60 250L0 8L60 250Z" fill="#3A4A8C"/></g>`;
 h+=pop(`${T('≈ 2×',0,0,150,C.gold,{w:900,st:'#0A1128',sw:12})}`,t,334.0,{x:1560,y:330,rise:30});
 h+=pop(card(0,0,760,150,`<g transform="translate(-250 0) scale(.8)"><rect x="-44" y="-30" width="88" height="62" rx="12" fill="#7B5CF0"/><path d="M-44 -6H44" stroke="#fff" stroke-width="5" opacity=".5"/></g>${T('+ ödeme acısı',60,18,50,C.cream,{w:900})}`,{r:60}),t,337.4,{x:960,y:900,rise:40});
 return h}});
// X 339.5-368.6 : 80 bin liralik tatil
S.push({a:339.5,b:368.8,f:(t,u)=>{
 let h=bgBase(t,1)+dust(t,'#BFE9FF',.3)+N2(t,339.5,368.8);
 h+=pop(card(0,0,760,150,`${T('₺80.000 aile tatili',0,20,64,C.gold,{w:900})}`,{r:70}),t,340.3,{x:960,y:200,rise:30});
 const dim=E(seg(t,363.2,364.4));
 h+=`<g opacity="${E(seg(t,344.8,345.6))}" transform="translate(520 600)">${card(0,0,780,520,`${T('Normal bakış: ne verecek?',0,-200,40,C.teal,{w:800})}
  <g transform="translate(-230 -40)" opacity="${1-.8*dim}">${I.sun(1.1,t)}${T('Dinlenme',0,110,32,C.cream,{w:700})}</g>
  <g transform="translate(0 -40)" opacity="${1-.8*dim}"><g transform="translate(0 0)">${I.plane(1)}</g>${T('Anı',0,110,32,C.cream,{w:700})}</g>
  <g transform="translate(230 -40)" opacity="${1-.8*dim}">${I.heart(1.1,C.coral)}${T('Birlikte zaman',0,110,32,C.cream,{w:700})}</g>`,{stroke:'rgba(95,230,208,.6)'})}</g>`;
 const kk=E(seg(t,351.2,352.2));
 h+=`<g opacity="${kk}" transform="translate(1400 600)">${card(0,0,780,520,`${T('Kıtlık bakışı: ne çıkacak?',0,-200,40,C.coral,{w:800})}${T('− ₺80.000',0,60,110,C.coral,{w:900})}${T('hesabımdan eksilecek',0,150,38,C.cream,{w:700})}`,{stroke:'rgba(255,111,97,.6)'})}</g>`;
 h+=pop(glassPill('Sadece çıkan rakam görünür',0,0,50),t,366.6,{x:960,y:960,rise:30});
 return h}});
// Y 368.2-389.8 : kontrol hissi
S.push({a:368.2,b:389.8,f:(t,u)=>{
 let h=bgBase(t,0)+stars(t,.4)+N2(t,368.2,389.8);
 h+=pop(glassPill('Kontrol hissi',0,0,60,{col:C.gold}),t,368.6,{x:960,y:180,rise:30});
 // telefon sabit bakiye
 h+=pop(`<g filter="url(#sh)"><rect x="-170" y="-250" width="340" height="500" rx="46" fill="#0A1128" stroke="#4B5CA8" stroke-width="6"/><rect x="-150" y="-226" width="300" height="452" rx="30" fill="#17224F"/>${T('Hesap',-120,-160,26,C.sky,{a:'start',w:700})}${T('₺ 2.478.137',-120,-100,40,C.gold,{a:'start',w:900})}<path d="M-120 -10H120" stroke="${C.teal}" stroke-width="8" stroke-linecap="round"/></g>`,t,371.0,{x:520,y:600,rise:50});
 [['sabit',374.2],['tahmin edilebilir',375.2],['güvenli',376.2]].forEach(([s,t0],i)=>{h+=pop(glassPill(s,0,0,36,{col:C.teal}),t,t0,{x:520,y:410+i*0+ (i*0),rise:20,x:960,y:470+i*92})});
 // kapi
 const door=E(seg(t,377.8,379.2));
 h+=`<g transform="translate(1400 600)" opacity="${E(seg(t,377.6,378.2))}"><rect x="-150" y="-260" width="300" height="520" rx="22" fill="#0A1128" stroke="#4B5CA8" stroke-width="8"/><g transform="translate(-150 -260)"><path d="M0 0H${300*(1-.45*door)}V520H0Z" fill="#3A4A8C" opacity="0"/></g><path d="M-150 -260L${-150+120*door} -230V230L-150 260Z" fill="#4B5CA8"/><rect x="${-150+120*door}" y="-230" width="${300-120*door}" height="460" fill="#050A1E" opacity="${.7*door}"/>${T('?',40,40,170,C.coral,{w:900,op:door})}</g>`;
 h+=`<g opacity="${win(t,378.4,384.2,.3)}">`+pop(glassPill('Harcama = belirsizliğe açılan kapı',0,0,44),t,378.4,{x:1400,y:960,rise:30})+`</g>`;
 const sw=E(seg(t,384.4,385.4));
 h+=`<g opacity="${sw}">${card(960,880,1260,140,`${T('Özgürlük aracı değil',-300,14,40,C.cream,{w:700,op:.55})}<path d="M-560 4H-40" stroke="${C.coral}" stroke-width="8"/>${T('kontrol aracı',330,14,50,C.gold,{w:900})}`,{r:70})}</g>`;
 return h}});
// Z 389.0-402.8 : fis kontrolu
S.push({a:389.0,b:402.8,f:(t,u)=>{
 let h=bgBase(t,1)+dust(t,'#BFE9FF',.3)+N2(t,389.0,402.8);
 const s=E(seg(t,392.4,393.4));
 h+=`<g transform="translate(960 600) rotate(-3)" opacity="${s}" filter="url(#sh)"><rect x="-260" y="-420" width="520" height="840" rx="18" fill="${C.cream}"/>${T('MARKET',0,-350,44,'#3A3F5C',{w:900,ls:6})}${[0,1,2,3,4,5,6].map(i=>{const y=-270+i*80,k=E(seg(t,393.6+i*.7,394.2+i*.7));return `<path d="M-200 ${y}H80M140 ${y}H200" stroke="#8A8FB5" stroke-width="6"/><g transform="translate(236 ${y-6}) scale(.4)" opacity="${k}">${I.check(1,C.teal)}</g>`}).join('')}${T('TOPLAM',-130,340,38,'#3A3F5C',{w:900})}</g>`;
 const mx=-120+Math.sin(t*1.2)*60,my=-220+((t-393)*86)%560;
 h+=`<g transform="translate(${960+mx} ${600+my})" opacity="${s}"><circle r="70" fill="rgba(255,255,255,.2)" stroke="${C.gold}" stroke-width="14"/><path d="M50 50L110 112" stroke="${C.gold}" stroke-width="18" stroke-linecap="round"/></g>`;
 h+=pop(glassPill('Fiş kontrolü',0,0,46),t,394.6,{x:360,y:540,rise:30});
 h+=pop(glassPill('Harcamak = kayıp',0,0,46,{col:C.coral}),t,398.4,{x:1560,y:540,rise:30});
 return h}});
// AA 402.5-428.9 : ekonomik ortam, para eriyor
S.push({a:402.5,b:429.0,f:(t,u)=>{
 let h=bgBase(t,0)+stars(t,.4)+N2(t,402.5,429.0);
 h+=pop(glassPill('Ekonomik ortam bu zihniyeti pekiştirdi',0,0,50),t,403.6,{x:960,y:190,rise:30});
 // kumbara/para yigini: harcamazsam guvende
 const melt=EO(seg(t,417.6,424.6));
 h+=pop(`<g filter="url(#sh)"><rect x="-240" y="-60" width="480" height="260" rx="40" fill="#3A4A8C"/><rect x="-210" y="-30" width="420" height="200" rx="24" fill="#2A3874"/><g transform="translate(0 70)">${I.lock(1.1)}</g>${[0,1,2,3,4].map(i=>`<g transform="translate(${-160+i*80} ${110-(1-melt)*0-i*0}) ">${''}</g>`).join('')}</g>`,t,404.4,{x:560,y:660,rise:40});
 const n=5;
 for(let i=0;i<n;i++){const vis=1-E(seg(t,418.0+i*1.2,419.0+i*1.2));
  h+=`<g opacity="${E(seg(t,405.2,406.0))*vis}" transform="translate(${400+i*80} ${560-i*0}) "><g transform="translate(0 ${-20-i*0})">${I.coin(44)}</g></g>`;}
 h+=`<g opacity="${win(t,411.4,424.6,.3)}">`+pop(glassPill('Harcamazsam güvendedir',0,0,44,{col:C.teal}),t,411.4,{x:560,y:860,rise:30})+`</g>`;
 h+=`<g opacity="${E(seg(t,417.6,418.4))}" transform="translate(1340 560)">${card(0,0,700,560,`${T('Ama kriz ve enflasyon…',0,-210,42,C.coral,{w:800})}
  ${[['Market',+1],['Fatura',+1],['Zorunlu ihtiyaçlar',+1]].map(([s,v],i)=>`<g transform="translate(0 ${-110+i*100})"><rect x="-290" y="-36" width="580" height="72" rx="36" fill="rgba(255,255,255,.1)"/>${T(s,-250,12,34,C.cream,{w:700,a:'start'})}<path d="M200 12L230 -14L260 12" stroke="${C.coral}" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="${E(seg(t,421.6+i*.8,422.4+i*.8))}"/></g>`).join('')}
  ${T('para değeri eriyor',0,230,40,C.gold,{w:900,op:E(seg(t,422.6,423.4))})}`,{stroke:'rgba(255,111,97,.5)'})}</g>`;
 h+=pop(`<rect x="-600" y="-64" width="1200" height="128" rx="64" fill="url(#gcoral)" filter="url(#sh)"/>${T('Oturduğun yerden bile para kaybediyorsun',0,16,42,'#fff',{w:900})}`,t,425.0,{x:960,y:960,rise:40});
 return h}});
// AB 428.2-456.6 : yonelim
S.push({a:428.2,b:456.8,f:(t,u)=>{
 let h=bgBase(t,2)+stars(t,.4)+dust(t,'#FFD9A0',.3);
 h+=pop(card(0,0,440,300,`${T('Nakit',0,-40,40,C.cream,{w:800})}<g transform="translate(0 40)">${I.coin(64)}</g>`),t,428.6,{x:380,y:520,rise:40});
 const items=[['Altın',433.6,()=>`<g transform="scale(1.1)"><path d="M-70 26L-48 -26H48L70 26Z" fill="url(#ggold)"/><path d="M-48 -26L-34 -52H34L48 -26Z" fill="#FFE29A"/></g>`,960,360],['Hisse senedi',436.6,()=>`<g><rect x="-70" y="-56" width="140" height="112" rx="18" fill="#7C8FD0"/><path d="M-50 30L-14 -6L14 14L52 -30" stroke="${C.teal}" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`,960,520],['Gayrimenkul',440.6,()=>I.house(1.1,'#B58CF0'),960,680]];
 const ar=E(seg(t,432.4,433.6));
 h+=`<g opacity="${ar}"><path d="M640 520H760" stroke="${C.gold}" stroke-width="12" stroke-linecap="round"/><path d="M740 490L780 520L740 550" stroke="${C.gold}" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
 items.forEach(([lab,t0,g,x,y])=>{h+=pop(card(0,0,560,150,`<g transform="translate(-190 -4) scale(.8)">${g()}</g>${T(lab,40,16,42,C.cream,{w:800})}`,{r:60}),t,t0,{x:x+300,y:y-0,rise:30})});
 h+=pop(glassPill('Sadece bizde değil, enflasyonda yaygın bir yönelim',0,0,40),t,444.4,{x:960,y:880,rise:30});
 h+=bl('curious',1650,820,.9,t,E(seg(t,451.0,451.8)));
 h+=pop(glassPill('Konumuz: bu insanlar nasıl oluştu?',0,0,44,{col:C.gold}),t,452.2,{x:1150,y:960,rise:30});
 return h}});
})();
