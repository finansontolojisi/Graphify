(function(){
const {C,clamp,E,EO,BK,seg,R,fmt,T,bgBase,stars,dust,snow,city,glassPill,pop,smoothstep,man,bullAt,win,card,badge,topic,I,kid,S}=V2;
const bl=(ex,x,y,s,t,a)=>`<g opacity="${a}">${bullAt(ex,x,y,s,t)}</g>`;
const room=(w=1000,hh=780,wall='url(#gwall)',floor=C.floor)=>`<rect width="${w}" height="${hh}" rx="40" fill="${wall}" filter="url(#sh)"/><rect y="${hh-170}" width="${w}" height="170" fill="${floor}"/><path d="M0 ${hh-170}H${w}" stroke="#3B4A92" stroke-width="4"/>`;
// ---- kullanicinin kendi goruntu koyacagi bolgeler: sade, hareketli arka plan ----
S.push({a:455.8,b:503.9,f:(t,u)=>bgBase(t,1)+stars(t,.45)+dust(t,'#BFE9FF',.25)});
// AC 503.5-520.7 : kotu yorum yazan izleyici
S.push({a:503.5,b:520.9,f:(t,u)=>{
 let h=bgBase(t,0)+stars(t,.4);
 h+=pop(`<g filter="url(#sh)"><rect x="-560" y="-250" width="1120" height="500" rx="40" fill="#10173A" stroke="rgba(255,255,255,.3)" stroke-width="2"/><rect x="-520" y="-210" width="1040" height="200" rx="22" fill="#1B2552"/><path d="M-30 -150L50 -110L-30 -70Z" fill="#FFF1D6" opacity=".8"/><rect x="-520" y="10" width="760" height="14" rx="7" fill="#3A4A8C"/><rect x="-520" y="34" width="420" height="14" rx="7" fill="#2A3874"/>
  <circle cx="-490" cy="130" r="34" fill="#7C8FD0"/>${T('Bir izleyici',-436,126,30,C.sky,{a:'start',w:800})}
  <rect x="-436" y="150" width="940" height="78" rx="20" fill="rgba(255,255,255,.1)"/></g>`,t,503.6,{x:960,y:380,rise:40});
 const full='“2020’de zaten pandemi vardı, herkes altına yüklendi.”';
 const k=Math.floor(full.length*E(seg(t,504.4,508.6)));
 h+=`<g transform="translate(960 380)">${T(full.slice(0,k)+(k<full.length&&Math.floor(t*3)%2?'|':''),-418,214,30,C.cream,{a:'start',w:700})}</g>`;
 h+=pop(`<rect x="-340" y="-64" width="680" height="128" rx="64" fill="url(#ggold)" filter="url(#sh)"/>${T('Doğru, ama eksik',0,20,56,C.ink,{w:900})}`,t,508.8,{x:960,y:760,rise:40});
 h+=pop(glassPill('TL’nin değer kaybı pandemiyle doğrudan ilişkili değil',0,0,40),t,512.8,{x:960,y:900,rise:30});
 h+=pop(glassPill('Dolar da değer kaybetti — ama biz diğer para birimlerine karşı da düştük',0,0,36,{col:C.coral}),t,516.2,{x:960,y:990,rise:30});
 return h}});
S.push({a:520.6,b:537.4,f:(t,u)=>bgBase(t,1)+stars(t,.45)+dust(t,'#BFE9FF',.25)});
// AD 536.9-559.9 : kimseyi suclamiyorum
S.push({a:536.9,b:560.4,f:(t,u)=>{
 let h=bgBase(t,0)+stars(t,.4);
 h+=pop(glassPill('Kimseyi suçlamıyorum',0,0,64,{col:C.gold}),t,537.2,{x:960,y:180,rise:30});
 const cs=[['Enflasyonun sebebi bu insanlar',541.6,420],['“Yanlış yatırım yaptınız”',547.4,590],['Nakitten çıkmak yaygın',556.0,760]];
 cs.forEach(([s,t0,y],i)=>{h+=pop(card(0,0,1160,128,`${T(s,20,16,42,C.cream,{w:800})}<g transform="translate(-500 0)">${i<2?I.cross(1.1):I.check(1.1)}</g>`,{r:60,stroke:i<2?'rgba(255,111,97,.6)':'rgba(95,230,208,.7)'}),t,t0,{x:960,y:y,rise:30})});
 return h}});
// AE 559.8-581.0 : konumuz bu psikolojiye nasil evrildi + harcamamak != korumak
S.push({a:559.8,b:581.2,f:(t,u)=>{
 let h=bgBase(t,1)+stars(t,.4);
 h+=pop(card(0,0,1260,170,`${T('Konumuz: varlık içinde yokluk yaşayanlar',0,-10,48,C.cream,{w:800})}${T('bu psikolojiye nasıl evrildi?',0,50,48,C.gold,{w:900})}`,{r:70}),t,560.4,{x:960,y:230,rise:30});
 h+=bl('curious',280,780,.95,t,E(seg(t,561.0,561.8)));
 const e=E(seg(t,571.6,572.6));
 h+=`<g opacity="${e}" transform="translate(1100 640)">${card(0,0,1260,260,`${T('Harcamamak',-380,12,64,C.cream,{w:900})}<g transform="translate(0 0)"><path d="M-80 -18H80M-80 26H80" stroke="${C.cream}" stroke-width="14" stroke-linecap="round"/><path d="M-100 50L100 -42" stroke="${C.coral}" stroke-width="14" stroke-linecap="round"/></g>${T('Korumak',380,12,64,C.teal,{w:900})}`,{r:60})}</g>`;
 h+=pop(glassPill('Korkuyla beklemek de bir karar',0,0,48),t,574.2,{x:1100,y:880,rise:30});
 h+=pop(glassPill('Ve her kararın bir bedeli var',0,0,48,{col:C.coral}),t,577.6,{x:1100,y:980,rise:30});
 return h}});
// AF 580.6-592.2 : market fiyatlari
S.push({a:580.6,b:592.4,f:(t,u)=>{
 let h=bgBase(t,2)+dust(t,'#FFD9A0',.35);
 h+=`<rect x="160" y="620" width="1600" height="16" rx="8" fill="#6B5FB8"/><rect x="160" y="900" width="1600" height="16" rx="8" fill="#6B5FB8"/>`;
 const items=[['#7C8FD0','Süt'],['#FFB547','Ekmek'],['#35D0BA','Sebze'],['#B58CF0','Yağ'],['#FF6F61','Et'],['#FFD166','Çay']];
 items.forEach(([c,n],i)=>{const row=i<3?0:1,x=380+(i%3)*500,y=row?900:620,k=E(seg(t,582.2+i*.7,583.2+i*.7));
  h+=`<g transform="translate(${x} ${y})" opacity="${E(seg(t,581.4,582.2))}"><rect x="-90" y="-180" width="180" height="180" rx="24" fill="${c}"/><rect x="-60" y="-140" width="120" height="30" rx="10" fill="#fff" opacity=".35"/><g transform="translate(0 ${-210+ -k*14}) "><rect x="-80" y="-38" width="160" height="76" rx="14" fill="${C.cream}" transform="rotate(${-4+i*2})"/>${T('₺'+(60+i*14+Math.round(k*45)),0,12,40,k>.4?C.coral:C.ink,{w:900})}<path d="M54 -6L70 -26L86 -6" stroke="${C.coral}" stroke-width="7" fill="none" stroke-linecap="round" opacity="${k}" transform="translate(-6 0)"/></g></g>`});
 h+=pop(glassPill('Kararların bedeli market fiyatlarına yansıdı',0,0,52),t,583.6,{x:960,y:130,rise:30});
 return h}});
// AG 589.0-617.8 : NEDEN 3
const N3=(t,a,b)=>topic(t,a,b,'NEDEN 3 · Hedef kayar','gteal');
S.push({a:588.6,b:618.2,f:(t,u)=>{
 let h=bgBase(t,0)+stars(t,.4)+N3(t,588.6,618.2);
 h+=pop(glassPill('Birikim zamanla amaca dönüşür',0,0,52),t,589.4,{x:960,y:200,rise:30});
 // hedef bayraklari: 2M, 5M, 10M
 const flags=[['₺2 milyon',601.8,420],['₺5 milyon',605.4,860],['₺10 milyon',609.2,1360]];
 h+=`<path d="M200 760H1740" stroke="rgba(255,255,255,.4)" stroke-width="8" stroke-linecap="round" opacity="${E(seg(t,597.0,598.0))}"/>`;
 flags.forEach(([s,t0,x],i)=>{const hit=E(seg(t,t0+1.6,t0+2.2));
  h+=pop(`<g><rect x="-6" y="-200" width="12" height="200" fill="#C9D3F5"/><path d="M6 -200H250L210 -160L250 -120H6Z" fill="${hit>.5?'url(#gteal)':'url(#ggold)'}"/>${T(s,118,-152,28,C.ink,{w:900})}<g transform="translate(0 -230)" opacity="${hit}">${I.check(.8)}</g></g>`,t,t0,{x:x,y:760,rise:50})});
 const ca=win(t,594.2,601.4,.4);
 if(ca>0.01){h+=`<g opacity="${ca}">`+card(560,450,640,300,`<g transform="translate(0 -40)">${I.shield(1.2)}</g>${T('Başlangıçta: güvence için',0,110,38,C.cream,{w:800})}`)+`<g opacity="${E(seg(t,597.2,598.0))}">`+card(1360,450,640,300,`<g transform="translate(0 -40)"><path d="M-50 -60H50V-10Q50 40 0 50Q-50 40 -50 -10Z" fill="url(#ggold)"/><path d="M-50 -48H-76Q-76 0 -36 6M50 -48H76Q76 0 36 6" stroke="#E19A1B" stroke-width="10" fill="none"/><rect x="-14" y="48" width="28" height="30" fill="#E19A1B"/><rect x="-40" y="76" width="80" height="14" rx="6" fill="#B8791A"/></g>${T('Zamanla: başarı ölçüsü',0,120,38,C.gold,{w:800})}`,{stroke:'rgba(255,209,102,.7)'})+`<path d="M900 450H1000M980 424L1010 450L980 476" stroke="${C.cream}" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g></g>`}
 // kosucu
 const rx=240+1300*EO(seg(t,602.0,611.6)),ry=700;
 h+=`<g opacity="${E(seg(t,601.4,602.0))*(1-E(seg(t,612.0,613.0)))}" transform="translate(${rx} ${ry})"><circle cy="-60" r="26" fill="${C.skin}"/><path d="M0 -34V30M0 -10L${28*Math.sin(t*9)} 14M0 30L${-26*Math.sin(t*9)} 80M0 30L${26*Math.sin(t*9)} 80" stroke="${C.cream}" stroke-width="12" stroke-linecap="round"/></g>`;
 h+=pop(glassPill('Hiçbir rakam yetmiyor',0,0,56,{col:C.coral}),t,611.6,{x:960,y:340,rise:30});
 h+=pop(glassPill('Hedef sürekli ileri taşınıyor',0,0,48),t,613.0,{x:960,y:440,rise:30});
 // kosu bandi
 const tb=E(seg(t,616.0,617.0));
 h+=`<g opacity="${tb}" transform="translate(960 880)"><rect x="-300" y="-30" width="600" height="60" rx="30" fill="#3A4A8C"/>${[...Array(12)].map((_,i)=>`<rect x="${-280+((i*50+t*120)%560)}" y="-8" width="24" height="16" rx="8" fill="#7C8FD0"/>`).join('')}</g>`;
 return h}});
// AH 617.0-639.9 : hedonik kosu bandi
S.push({a:617.0,b:640.0,f:(t,u)=>{
 let h=bgBase(t,1)+stars(t,.4)+N3(t,617.0,640.0);
 h+=pop(glassPill('Hedonik koşu bandı',0,0,64,{col:C.gold}),t,617.4,{x:960,y:180,rise:30});
 const sp=(x)=>{const p=((x-622.8)%4+4)%4;return p<1?p:1-(p-1)/3};
 const pts=[];const T0=622.8;for(let i=0;i<=120;i++){const tt=i/120*13;const ph=tt%3.2;const v=ph<.8?ph/.8:1-(ph-.8)/2.4;pts.push([-560+i*(1120/120),200-v*280*E(seg(T0+tt,T0,T0+tt+.01))])}
 const reveal=EO(seg(t,622.0,637.0)),np=Math.floor(120*reveal);
 h+=card(960,600,1300,560,`<path d="M-560 200H560" stroke="rgba(255,255,255,.3)" stroke-width="3"/><path d="${pts.slice(0,np+1).map((p,i)=>(i?'L':'M')+p[0]+' '+p[1]).join('')}" stroke="${C.teal}" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${T('mutluluk',-560,-230,34,C.teal,{a:'start',w:800})}${T('Hedefe ulaşınca kısa süre yükselir, sonra eski seviyeye döner',0,260,32,C.cream,{w:700})}`);
 h+=pop(glassPill('“Şu kadar olunca çekilirim” → hedef bir adım ileri',0,0,44,{col:C.coral}),t,630.8,{x:960,y:980,rise:30});
 return h}});
// AI 639.0-661.9 : sorun rakamda degil
S.push({a:639.0,b:662.0,f:(t,u)=>{
 let h=bgBase(t,0)+stars(t,.4)+N3(t,639.0,662.0);
 h+=pop(glassPill('Sorun rakam değil, içindeki kaygı',0,0,56),t,639.6,{x:960,y:190,rise:30});
 const g=EO(seg(t,644.6,648.6));
 h+=`<g opacity="${win(t,640.6,645.2,.35)}"><g transform="translate(960 480)">${card(0,0,900,130,`<g transform="translate(-380 0)">${I.cross(1.1)}</g>${T('Hesaptaki sayı',40,16,46,C.cream,{w:800,op:.6})}`,{r:60})}</g><g transform="translate(960 660)">${card(0,0,900,130,`<g transform="translate(-380 0)">${I.check(1.1)}</g>${T('İçindeki kaygı',40,16,46,C.gold,{w:900})}`,{r:60,stroke:'rgba(95,230,208,.7)'})}</g></g>`;
 h+=`<g opacity="${E(seg(t,644.4,645.0))}">${card(520,560,700,520,`${T('Kaygı',-250,-190,38,C.coral,{a:'start',w:800})}${T('“Yeterli” rakam',-250,-140,38,C.gold,{a:'start',w:800})}<path d="M-300 190L${-300+600*g} ${190-300*g}" stroke="url(#gcoral)" stroke-width="14" stroke-linecap="round"/><circle cx="${-300+600*g}" cy="${190-300*g}" r="16" fill="${C.coral}"/>`)}</g>`;
 h+=pop(card(0,0,620,230,`${T('₺1.000.000',0,-20,72,C.teal,{w:900})}${T('“Bu bana yeter”',0,60,38,C.cream,{w:700})}`,{stroke:'rgba(95,230,208,.7)'}),t,653.8,{x:1380,y:420,rise:40});
 h+=pop(card(0,0,620,230,`${T('₺8.000.000',0,-20,72,C.coral,{w:900})}${T('“Hâlâ yetmez”',0,60,38,C.cream,{w:700})}`,{stroke:'rgba(255,111,97,.7)'}),t,655.8,{x:1380,y:700,rise:40});
 h+=pop(`<rect x="-640" y="-66" width="1280" height="132" rx="66" fill="url(#gteal)" filter="url(#sh)"/>${T('Zenginlik: rakama verdiğin anlam',0,20,54,C.ink,{w:900})}`,t,659.0,{x:960,y:940,rise:40});
 return h}});
// AJ 661.5-673.5 : yol haritasi, bedel 1
S.push({a:661.5,b:673.8,f:(t,u)=>{
 let h=bgBase(t,2)+dust(t,'#FFD9A0',.3);
 const nodes=[['Neden 1',300],['Neden 2',620],['Neden 3',940],['Bedel 1',1260],['Bedel 2',1580]];
 h+=`<path d="M300 520H1580" stroke="rgba(255,255,255,.35)" stroke-width="8" stroke-linecap="round" stroke-dasharray="16 14"/>`;
 nodes.forEach(([lab,x],i)=>{const act=i==3?E(seg(t,665.0,666.0)):0,done=i<3;
  h+=`<g transform="translate(${x} 520)" opacity="${i==4?.45:1}"><g filter="url(#sh)"><circle r="${86+act*14}" fill="url(#${i<3?'gteal':'gcoral'})" opacity="${done?.55:1}"/>${done?`<g transform="translate(0 0)">${I.check(1.5,'#FFF1D6')}</g>`:T(String(i-2),0,26,80,C.ink,{w:900})}</g>${T(lab,0,150,36,C.cream,{w:800})}</g>`});
 h+=pop(glassPill('İlk bedel: görünmeyen bir bedel',0,0,56,{col:C.coral}),t,666.6,{x:960,y:260,rise:30});
 h+=pop(glassPill('Bir örnekle anlatayım',0,0,46),t,668.4,{x:960,y:880,rise:30});
 return h}});
// AK 672.5-700.9 : bekleyen para, alim gucu
const B1=(t,a,b)=>topic(t,a,b,'BEDEL 1 · Görünmeyen maliyet','gcoral');
S.push({a:672.4,b:701.2,f:(t,u)=>{
 let h=bgBase(t,0)+stars(t,.4)+B1(t,672.4,701.2);
 h+=pop(card(0,0,620,180,`${T('Hesap: ₺2.000.000',0,-14,50,C.gold,{w:900})}${T('getirisi yok, bekliyor',0,50,32,C.cream,{w:700})}`,{r:60}),t,673.9,{x:560,y:270,rise:40});
 h+=pop(card(0,0,520,160,`${T('Fiyatlar +%25',0,-8,56,C.coral,{w:900})}${T('(varsayım, tahmin değil)',0,48,28,C.sky,{w:700})}`,{r:60}),t,675.9,{x:1340,y:270,rise:40});
 h+=pop(card(0,0,780,150,`${T('₺100.000',-240,16,48,C.cream,{w:800})}<path d="M-100 4H80M52 -22L80 4L52 30" stroke="${C.gold}" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${T('₺125.000',240,16,48,C.coral,{w:900})}`,{r:60}),t,681.0,{x:960,y:470,rise:40});
 const rows=[['Bugün',2000000,684.6],['1 yıl sonra',1600000,686.8],['2 yıl sonra',1280000,693.6]];
 rows.forEach(([lab,v,t0],i)=>{const w=760*(v/2000000)*EO(seg(t,t0,t0+1.0));
  h+=`<g opacity="${E(seg(t,t0-.1,t0+.4))}" transform="translate(240 ${650+i*115})">${T(lab,0,6,34,C.cream,{a:'start',w:800})}<rect x="240" y="-30" width="760" height="60" rx="30" fill="rgba(255,255,255,.1)"/><rect x="240" y="-30" width="${w}" height="60" rx="30" fill="${i==0?'url(#gteal)':'url(#gcoral)'}"/>${T('₺'+fmt(v*EO(seg(t,t0,t0+1.0))),250+w+16,10,34,C.cream,{a:'start',w:900})}</g>`});
 h+=pop(glassPill('Hesapta yine ₺2.000.000 yazıyor',0,0,40,{col:C.gold}),t,689.4,{x:960,y:1020,rise:20});
 return h}});
// AL 699.5-718.2 : eriyen guc, cozum onermiyorum
S.push({a:699.6,b:718.6,f:(t,u)=>{
 let h=bgBase(t,1)+dust(t,'#BFE9FF',.3)+B1(t,699.6,718.6);
 const m=EO(seg(t,700.0,708.0));
 h+=`<g transform="translate(560 640)" filter="url(#sh)"><rect x="-220" y="-260" width="440" height="470" rx="30" fill="none" stroke="rgba(255,255,255,.5)" stroke-width="5" stroke-dasharray="14 12"/><rect x="-200" y="${-240+400*m*.45}" width="400" height="${430-400*m*.45}" rx="22" fill="url(#ggold)"/>${T('₺2.000.000',0,0,48,C.ink,{w:900})}${T('yazan rakam',0,250,30,C.cream,{w:700})}</g>`;
 h+=pop(card(0,0,760,140,`${T('Ürün ya da çözüm önermiyorum',0,16,42,C.cream,{w:800})}`,{r:60}),t,703.0,{x:1330,y:300,rise:30});
 h+=pop(card(0,0,840,170,`${T('“Param orada duruyor,',0,-8,42,C.cream,{w:800})}${T('o yüzden güvendeyim”',0,44,42,C.cream,{w:800})}`,{r:60}),t,709.6,{x:1330,y:560,rise:30});
 h+=pop(`<g transform="translate(0 0)">${I.cross(1.4)}</g>`,t,711.6,{x:1800,y:560,rise:20});
 h+=pop(glassPill('Beklemek de bir karar — maliyeti var',0,0,48,{col:C.gold}),t,714.2,{x:1330,y:800,rise:30});
 return h}});
// AM 717.4-727.5 : iki risk
S.push({a:717.4,b:727.9,f:(t,u)=>{
 let h=bgBase(t,0)+stars(t,.4)+B1(t,717.4,727.9);
 h+=pop(card(0,0,720,420,`${T('Harcamak',0,-130,50,C.coral,{w:900})}${T('görünen risk',0,-70,34,C.cream,{w:700})}<g transform="translate(0 70)"><path d="M0 -60L60 50H-60Z" fill="${C.coral}"/><path d="M0 -24V12" stroke="#fff" stroke-width="9" stroke-linecap="round"/><circle cy="32" r="6" fill="#fff"/></g>`),t,718.0,{x:520,y:540,rise:40});
 const gh=E(seg(t,719.8,720.8));
 h+=`<g opacity="${.35+.65*gh}" transform="translate(1400 540)">${card(0,0,720,420,`${T('Hiç harcamamak',0,-130,50,C.gold,{w:900})}${T('sessiz ve yavaş risk',0,-70,34,C.cream,{w:700})}<g transform="translate(0 70)" opacity="${.5+.5*Math.sin(t*2)*0+.0}"><circle r="60" fill="none" stroke="${C.sky}" stroke-width="8" stroke-dasharray="12 12"/><path d="M0 -30V0L22 14" stroke="${C.sky}" stroke-width="8" fill="none" stroke-linecap="round"/></g>`,{stroke:'rgba(255,209,102,.6)'})}</g>`;
 return h}});
// AN 726.2-760.9 : BEDEL 2 zaman
const B2=(t,a,b)=>topic(t,a,b,'BEDEL 2 · Zaman','gcoral');
S.push({a:726.2,b:761.4,f:(t,u)=>{
 let h=bgBase(t,2)+stars(t,.3)+dust(t,'#FFD9A0',.3)+B2(t,726.2,761.4);
 const a1=win(t,727.0,732.2,.5);
 if(a1>0.01){h+=`<g opacity="${a1}">${card(520,520,640,420,`<g transform="translate(0 -40)"><path d="M-70 0A70 70 0 1 1 -20 66" stroke="${C.teal}" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M-98 20L-70 -10L-42 22" stroke="${C.teal}" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>${T('Para: geri kazanılabilir',0,150,38,C.cream,{w:800})}`)}${card(1400,520,640,420,`<g transform="translate(0 -40)"><circle r="76" fill="none" stroke="${C.coral}" stroke-width="12"/><path d="M0 -44V0L30 20" stroke="${C.coral}" stroke-width="12" fill="none" stroke-linecap="round"/></g>${T('Zaman: geri gelmez',0,150,38,C.cream,{w:800})}`)}</g>`}
 const tl=E(seg(t,732.2,733.0))*(1-E(seg(t,748.0,749.0)));
 if(tl>0.01){const win2=E(seg(t,742.6,743.4)),clo=EO(seg(t,744.2,749.4));
  h+=`<g opacity="${tl}"><path d="M240 760H1680" stroke="rgba(255,255,255,.5)" stroke-width="8" stroke-linecap="round"/>
   ${pop(`<circle r="22" fill="${C.gold}"/>${T('50 yaş',0,70,34,C.cream,{w:800})}`,t,732.6,{x:320,y:760,rise:20})}
   ${pop(`<circle r="22" fill="${C.teal}"/>${T('Çocuk evden çıkar',0,70,32,C.cream,{w:800})}`,t,737.4,{x:900,y:760,rise:20})}
   ${pop(`<circle r="22" fill="${C.coral}"/>${T('15 yıl sonra',0,70,34,C.cream,{w:800})}`,t,745.2,{x:1580,y:760,rise:20})}
   <g opacity="${win2}" transform="translate(1050 330)"><rect x="-130" y="-160" width="260" height="320" rx="20" fill="#0C1536" stroke="#8C74D6" stroke-width="12"/><path d="M0 -160V160M-130 0H130" stroke="#8C74D6" stroke-width="8"/><rect x="-130" y="-160" width="260" height="${320*clo}" rx="12" fill="#3A2B63" opacity=".92"/>${T('Sağlık da bir pencere',0,230,36,C.cream,{w:800})}</g>
   ${pop(card(0,0,700,150,`${T('Rahatça gidebildiğin yerlere',0,-6,36,C.cream,{w:700})}${T('aynı rahatlıkla gidemeyebilirsin',0,42,36,C.cream,{w:700})}`,{r:60}),t,745.0,{x:400,y:380,rise:30})}
  </g>`}
 const ex=E(seg(t,748.4,749.4))*(1-E(seg(t,760.0,761.0)));
 if(ex>0.01){h+=`<g opacity="${ex}"><rect width="1920" height="1080" fill="#0B1230" opacity=".97"/>${card(560,540,640,520,`<g transform="translate(0 -60) scale(1.3)"><rect x="-70" y="-60" width="140" height="120" rx="14" fill="#8A5A3C" opacity="${1-.6*E(seg(t,752.4,754.0))}"/><path d="M-70 -20H70" stroke="#6A432A" stroke-width="6"/></g>${T('Eşya',0,170,44,C.cream,{w:800,op:.6})}`)}${card(1360,540,640,520,`<g transform="translate(0 -60)"><path d="M-110 70L-30 -50L10 10L50 -30L110 70Z" fill="#7C8FD0"/><circle cx="60" cy="-70" r="30" fill="${C.gold}"/></g>${T('Deneyim',0,170,44,C.teal,{w:900})}${T('daha kalıcı memnuniyet',0,224,32,C.cream,{w:700,op:E(seg(t,756.6,757.6))})}`,{stroke:'rgba(95,230,208,.7)'})}</g>`}
 return h}});
// AO 760.0-772.6 : ertelemenin yanlisligi, guvenlik ve yasam bir arada
S.push({a:760.0,b:772.6,f:(t,u)=>{
 let h=bgBase(t,1)+stars(t,.4)+B2(t,760.0,772.6);
 h+=pop(card(0,0,980,170,`<g transform="translate(-400 0) scale(.7)"><rect x="-50" y="-60" width="100" height="110" rx="12" fill="${C.cream}"/><rect x="-50" y="-60" width="100" height="32" rx="12" fill="${C.coral}"/>${T('?',0,36,60,C.ink,{w:900})}</g>${T('Ama o deneyimin bir tarihi var',60,16,40,C.cream,{w:800})}`,{r:70}),t,760.4,{x:960,y:220,rise:30});
 const mg=EO(seg(t,769.4,771.4));
 h+=`<g transform="translate(${960-310*(1-mg)} 640)" opacity="${E(seg(t,763.4,764.2))}">${card(0,0,400,400,`<g transform="translate(0 -40)">${I.shield(1.6)}</g>${T('Güvenlik',0,160,44,C.teal,{w:900})}`,{stroke:'rgba(95,230,208,.7)'})}</g>`;
 h+=`<g transform="translate(${960+310*(1-mg)} 640)" opacity="${E(seg(t,763.4,764.2))}">${card(0,0,400,400,`<g transform="translate(0 -40)">${I.sun(1.8,t)}</g>${T('Yaşamak',0,160,44,C.gold,{w:900})}`,{stroke:'rgba(255,209,102,.7)'})}</g>`;
 const en=E(seg(t,766.4,767.2))*(1-E(seg(t,769.0,769.6)));
 h+=`<g opacity="${en}" transform="translate(960 640)"><path d="M-70 0H70" stroke="${C.coral}" stroke-width="16" stroke-linecap="round"/><path d="M-30 -40L30 40M30 -40L-30 40" stroke="${C.coral}" stroke-width="14" stroke-linecap="round" opacity="0"/>${T('düşman değil',0,-50,26,C.coral,{w:800})}</g>`;
 h+=pop(glassPill('İkisi bir arada olabilir',0,0,56,{col:C.gold}),t,770.8,{x:960,y:960,rise:30});
 return h}});
// AP 772.0-786.8 : peki ne yapariz, uc soru
S.push({a:772.0,b:787.2,f:(t,u)=>{
 let h=bgBase(t,0)+stars(t,.4)+dust(t,'#FFE3A6',.3);
 h+=pop(glassPill('Peki ne yaparız?',0,0,72,{col:C.gold}),t,772.3,{x:960,y:190,rise:30});
 h+=`<g opacity="${win(t,775.0,782.0,.4)}">`+pop(card(0,0,900,320,`${T('?',0,60,190,C.gold,{w:900})}${T('Çözüm formülü ne?',0,130,46,C.cream,{w:800})}`,{r:70}),t,775.2,{x:960,y:520,rise:40})+`</g>`;
 h+=pop(glassPill('Formül yok, ama bir çerçeve var',0,0,46),t,781.6,{x:960,y:900,rise:30});
 [['1','Ne kadar güvenlik yeter?',784.4],['2','Hangi para ne için?',785.0],['3','Harcamak için nasıl izin veririm?',785.6]].forEach(([n,s,t0],i)=>{
  h+=pop(card(0,0,1200,130,`<g transform="translate(-520 0)"><circle r="42" fill="url(#gteal)"/>${T(n,0,16,48,C.ink,{w:900})}</g>${T(s,-440,16,44,C.cream,{a:'start',w:800})}`,{r:64}),t,t0-.0,{x:960,y:400+i*160,rise:30})});
 h+=bl('curious',240,820,.85,t,E(seg(t,773.0,773.8)));
 return h}});
// AQ 786.0-815.8 : soru 1
const Q=(t,a,b,n,txt)=>`<g opacity="${win(t,a,b,.5)}">${badge(`SORU ${n} · ${txt}`,70,80,'gteal',34)}</g>`;
S.push({a:786.0,b:816.0,f:(t,u)=>{
 let h=bgBase(t,1)+stars(t,.4)+Q(t,786.0,816.0,1,'Ne kadar güvenlik yeter?');
 const fe=win(t,789.8,797.4,.4);
 if(fe>.01){h+=`<g opacity="${fe}">`+pop(card(0,0,620,150,`${T('Gelecek senaryoları',0,16,40,C.cream,{w:800})}`,{r:60}),t,790.0,{x:560,y:420,rise:30})+pop(card(0,0,620,150,`${T('Ailemden kalan izler',0,16,40,C.cream,{w:800})}`,{r:60}),t,792.0,{x:1360,y:420,rise:30})+pop(card(0,0,900,150,`${T('Para harcamaktan korkmak',0,16,46,C.coral,{w:900})}`,{r:70,stroke:'rgba(255,111,97,.7)'}),t,794.6,{x:960,y:700,rise:30})+`</g>`}
 h+=pop(glassPill('“Daha fazla” değil, kendi hayatına göre bir rakam',0,0,46),t,797.4,{x:960,y:200,rise:30});
 h+=pop(card(0,0,520,200,`${T('Aylık gider',0,-20,36,C.sky,{w:700})}${T('₺45.000',0,56,74,C.gold,{w:900})}`),t,805.0,{x:420,y:560,rise:40});
 h+=pop(`${T('× 6 ay',0,20,64,C.cream,{w:900})}`,t,806.4,{x:960,y:560,rise:20});
 h+=pop(card(0,0,560,200,`${T('Güvenlik tutarı',0,-20,36,C.sky,{w:700})}${T('₺270.000',0,56,74,C.teal,{w:900})}`,{stroke:'rgba(95,230,208,.7)'}),t,808.4,{x:1500,y:560,rise:40});
 h+=pop(glassPill('Bir sayı olması önemli: tanımı olmayan “yeterli” hiç yeterli olmaz',0,0,40,{col:C.gold}),t,812.6,{x:960,y:900,rise:30});
 return h}});
// AR 815.4-826.8 : soru 2
S.push({a:815.4,b:827.2,f:(t,u)=>{
 let h=bgBase(t,0)+stars(t,.4)+Q(t,815.4,827.2,2,'Hangi para ne için?');
 const sp=EO(seg(t,820.0,822.4));
 h+=`<g transform="translate(960 560)" opacity="${1-sp}"><circle r="${200}" fill="url(#gteal)" opacity=".9"/>${T('Tek havuz değil',0,12,32,C.ink,{w:900})}</g>`;
 const jars=[['Güvenlik',-520,'gteal',()=>I.shield(.9)],['Gelecek',0,'ggold',()=>I.house(.9,'#FFD166')],['Bugün',520,'gcoral',()=>I.sun(.9,t)]];
 jars.forEach(([s,x,g,ic],i)=>{const k=E(seg(t,820.2+i*.9,821.4+i*.9));h+=`<g opacity="${k}" transform="translate(${960+x*sp} ${560})">${card(0,0,400,460,`<g transform="translate(0 -60)">${ic()}</g><rect x="-150" y="80" width="300" height="26" rx="13" fill="url(#${g})"/>${T(s,0,170,46,C.cream,{w:900})}`)}</g>`});
 h+=pop(glassPill('Ayırmak: korkuyu ve suçluluğu azaltır',0,0,48),t,824.0,{x:960,y:940,rise:30});
 return h}});
// AS 826.2-843.9 : soru 3
S.push({a:826.2,b:844.2,f:(t,u)=>{
 let h=bgBase(t,2)+dust(t,'#FFD9A0',.35)+Q(t,826.2,844.2,3,'Harcamak için kendime nasıl izin veririm?');
 h+=`<g opacity="${win(t,826.6,830.2,.35)}">`+pop(card(0,0,1200,260,`${T('Harcamak için',0,-20,56,C.cream,{w:800})}${T('kendime nasıl izin veririm?',0,60,60,C.gold,{w:900})}`,{r:80}),t,826.8,{x:960,y:520,rise:40})+`</g>`;
 h+=pop(glassPill('Küçük adımlar işe yarıyor',0,0,56,{col:C.gold}),t,829.6,{x:960,y:200,rise:30});
 // takvim
 h+=pop(`<g filter="url(#sh)"><rect x="-300" y="-250" width="600" height="500" rx="36" fill="${C.cream}"/><rect x="-300" y="-250" width="600" height="96" rx="36" fill="${C.coral}"/>${[...Array(21)].map((_,i)=>{const cx=-240+(i%7)*80,cy=-90+Math.floor(i/7)*90,sel=i==10;return `<circle cx="${cx}" cy="${cy}" r="${sel?32:12}" fill="${sel?C.teal:'#C5C9DD'}"/>${sel?T('✓',cx,cy+14,40,C.ink,{w:900}):''}`}).join('')}</g>`,t,833.6,{x:560,y:600,rise:40});
 h+=pop(glassPill('Ayın belli bir günü, belli bir tutar',0,0,40),t,834.6,{x:560,y:920,rise:30});
 h+=pop(card(0,0,640,110,`${T('Eski bir eşyayı yenilemek',0,14,38,C.cream,{w:800})}`,{r:55}),t,836.8,{x:1400,y:420,rise:30});
 h+=pop(card(0,0,640,110,`${T('Bir akşam dışarıda yemek',0,14,38,C.cream,{w:800})}`,{r:55}),t,839.6,{x:1400,y:560,rise:30});
 const al=EO(seg(t,841.0,843.8));
 h+=`<g opacity="${E(seg(t,840.6,841.4))}" transform="translate(1400 760)">${T('Zihin alışıyor',0,-50,36,C.teal,{w:800})}<rect x="-280" y="-20" width="560" height="40" rx="20" fill="rgba(255,255,255,.12)"/><rect x="-280" y="-20" width="${560*al}" height="40" rx="20" fill="url(#gteal)"/></g>`;
 return h}});
// AT 843.5-853.6 : kapanis
S.push({a:843.5,b:854.0,f:(t,u)=>{
 let h=bgBase(t,2)+stars(t,.5)+dust(t,'#FFD9A0',.45);
 h+=`<g transform="translate(120 130)">${room(1000,780,'#4A3470','#2A1E4A')}<g transform="translate(110 100)"><rect width="260" height="330" rx="14" fill="#2A3874" stroke="#B58CF0" stroke-width="12"/><circle cx="130" cy="170" r="${70}" fill="url(#glamp)"/><g transform="translate(130 170)">${I.sun(1.0,t)}</g><path d="M130 0V330M0 165H260" stroke="#B58CF0" stroke-width="8"/></g>
  <g transform="translate(870 360)"><circle cx="0" cy="-20" r="280" fill="url(#glamp)" opacity=".9"/><rect x="-6" y="60" width="12" height="250" fill="#6D6A86"/><path d="M-60 60L60 60L38 -26L-38 -26Z" fill="${C.lamp}"/></g>
  <g transform="translate(520 470)"><rect x="-290" y="30" width="580" height="170" rx="44" fill="#6A58B8"/><rect x="-260" y="-70" width="520" height="130" rx="50" fill="#7C6BCB"/></g><g transform="translate(520 400)">${man('calm',t,0,0,.9)}</g></g>`;
 h+=pop(card(0,0,720,260,`${T('Gerçek maddi zenginlik:',0,-60,38,C.gold,{w:800})}${T('imkânlardan huzurla',0,10,46,C.cream,{w:900})}${T('yararlanabilmek',0,70,46,C.cream,{w:900})}`,{r:60}),t,844.6,{x:1450,y:300,rise:40});
 h+=pop(`<rect x="-450" y="-130" width="900" height="260" rx="70" fill="rgba(255,255,255,.14)" stroke="rgba(255,255,255,.6)" stroke-width="3" filter="url(#sh)"/>${T('Bazı insanlar o kadar fakirdir ki',0,-18,52,C.cream,{w:900})}${T('sahip oldukları tek şey paradır.',0,52,52,C.gold,{w:900})}`,t,847.4,{x:1380,y:820,rise:40});
 h+=bl('calm',1760,545,.55,t,E(seg(t,850.0,850.8)));
 return h}});
})();
