// Ortak yardimcilar + ana render dongusu (4 tarz)
const W=1920,H=1080;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const lin=(t,a,b)=>cl((t-a)/(b-a));
const eo=x=>1-Math.pow(1-cl(x),3);
const eio=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};
const spr=x=>{x=cl(x,0,1)*1.7;return x>=1.7?1:1-Math.exp(-5*x)*Math.cos(8.5*x)};   // yay
const pop=(t,t0,d=.6)=>t<t0?0:spr(lin(t,t0,t0+d));
const fd=(t,t0,d=.45)=>eo(lin(t,t0,t0+d));
const mix=(a,b,k)=>a+(b-a)*k;
const fmt=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,'.');
const TL=n=>'₺'+fmt(n);
const sn=(t,f,ph=0)=>Math.sin(t*f+ph);
// zamanlama (tum tarzlarda ayni, efekt sesleri de buna bagli)
const K={s1_char:.7,s1_bar1:2.9,s1_bar2:3.35,s1_note:4.3,
 s2_card:5.85,s2_c0:5.95,s2_c1:7.2,s2_stamp:7.25,s2_car:7.7,s2_phone:8.75,s2_trip:9.85,s2_strike:10.5,
 s3_dial:11.55,s3_c0:12.2,s3_c1:14.2,s3_note:12.8,
 s4_q:16.65,s4_r:16.95,s4_f:18.15,s4_note:15.4,
 s5_l:19.75,s5_lw:20.35,s5_r:21.15,s5_h:22.2,
 s6_band:23.3,s6_title:23.45,s6_sub:25.0,s6_psy:28.15};
const SC=[[0,5.7],[5.7,11.4],[11.4,15.25],[15.25,19.6],[19.6,23.2],[23.2,99]];
const XF=.5;
const CUES=[[0.56,2.72,"Hepinizin çevresinde mutlaka vardır."],
[2.8,5.62,"İyi kazanıyor, ortalamanın çok üzerinde bir geliri var."],
[5.76,7.44,"Parası var ama hesabında duruyor."],
[7.44,11.36,"Arabası yıllardır aynı, telefonu çatlak, tatile gitmeyeli yıllar olmuş."],
[11.36,15.2,"Hatta kışın fatura az gelsin diye kombiyi bile düşükte kullanan biri."],
[15.2,16.6,"Bakın, parası olduğu hâlde."],
[16.64,19.55,"Size sorsaydım: bu insan zengin mi, fakir mi?"],
[19.68,23.15,"Hesabına bakarsan zengin, hayatına bakarsan durum öyle gözükmüyor."],
[23.2,24.92,"İşte videonun konusu bu."],
[24.96,28.1,"Parası olduğu hâlde yokluk içindeymiş gibi yaşayan insanlar."],
[28.16,29.4,"Buna psikoloji ne diyor?"]];
function cueAt(t,L){for(const c of (L||CUES)){if(t>=c[0]-.05&&t<c[1]+.12){const a=Math.min(fd(t,c[0]-.05,.18),1-lin(t,c[1]-.02,c[1]+.12));return[c[2],a]}}return null}
const STYLES={};
let LAYERS=null;
function render(t){
  const st=STYLES[window.STYLE||'A'];
  if(!LAYERS){const w=document.getElementById('w');w.innerHTML='';LAYERS=[];
    for(let i=0;i<8;i++){const d=document.createElement('div');d.className='L';w.appendChild(d);LAYERS.push(d)}
    const o=document.createElement('div');o.className='L';o.id='ov';w.appendChild(o);
    const c=document.createElement('div');c.className='L';c.id='cap';w.appendChild(c);}
  const SCX=st.SC||SC,DUR=st.dur||29.4;if(LAYERS.length<SCX.length+2){LAYERS=null;}
  for(let i=0;i<LAYERS.length-2;i++){const L=LAYERS[i];if(i>=SCX.length){L.style.display='none';L.innerHTML='';continue}const [a,b]=SCX[i];
    if(t>=a&&t<b+XF){const lt=t-a,dur=Math.min(b,DUR)-a,op=i==0?1:eio(lin(t,a,a+XF));
      const pr=cl(lt/dur);const s=1.035-.035*eo(lin(lt,0,1.1))+.022*pr;
      const fn=st.scenes[i];
      L.style.display='block';L.style.opacity=op;
      L.style.transform=`scale(${s}) translate(${(st.drift?st.drift[i]:0)*pr}px,0)`;
      L.innerHTML=fn(lt,t,dur);
    } else {L.style.display='none';L.innerHTML=''}}
  document.getElementById('ov').innerHTML=st.overlay?st.overlay(t):'';
  const c=cueAt(t,st.cues);document.getElementById('cap').innerHTML=c?st.cap(c[0],c[1],t):'';
}
window.render=render;
