(function(){
const {C,clamp,E,EO,BK,seg,R,fmt,T,STARS,SNOW,DUST,bgBase,stars,dust,snow,city,glassPill,pop,smoothstep,man,bullAt,bullActE,bullActG,win,card,badge,topic,I,kid,S}=V2;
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
S.push({a:24.8,b:30.0,f:(t,u)=>{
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
})();
