// MASKOT GORSELLERI (kullanici karari 16.12.2026): bogа/ayi artik kodla cizilmez, referans pozlarindan (maskot/*.webp) gelir.
// mascot.js'teki MASCOT.mascot'u ezer; sahne verisi ayni: maskot:[{who:'bull'|'bear', ex|poz, t0, t1, x, y?, s, from:'l'|'r'|'b', fx}]
// - poz: dosya adi ('boga_basparmak_goz_kirpan'), yoksa ex -> varsayilan poz eslemesi.
// - Gorselin alt kenari (tisort kesigi) her zaman kadrajin altinda kalir: alt kenar = 1080 + 8 (y verilse de). x = yatay merkez. s=.6 ~ 235 px boy (v6'dan %25 kucuk).
// - Kucuk, kosede, seyrek (30 sn'de 1-2). Konusma balonu yok.
(function(){
const EX={bull:{happy:'boga_basparmak_goz_kirpan',laugh:'boga_kahkaha',calm:'boga_kollar_kavusuk_gulumseyen',shock:'boga_sok_eller_yanakta',curious:'boga_cene_dusunceli',
  think:'boga_cene_dusunceli',serious:'boga_kollar_kavusuk_ciddi',sad:'boga_aglayan',worry:'boga_endiseli_eller_agizda',cheer:'boga_iki_yumruk_cosku',point:'boga_yana_isaret',ok:'boga_ok_isareti',shrug:'boga_omuz_silken',facepalm:'boga_facepalm',money:'boga_para_tutan'},
 bear:{happy:'ayi_basparmak_goz_kirpan',laugh:'ayi_yumruk_cosku',calm:'ayi_kollar_kavusuk',shock:'ayi_sok',curious:'ayi_cene_dusunceli',think:'ayi_cene_dusunceli',
  serious:'ayi_kollar_kavusuk_kizgin',sad:'ayi_aglayan',worry:'ayi_kirmizi_okla_endiseli',cheer:'ayi_iki_yumruk_zafer',point:'ayi_yana_isaret',shrug:'ayi_omuz_silken',facepalm:'ayi_alnina_el_yorgun',money:'ayi_para_tutan',tired:'ayi_alnina_el_yorgun'}};
const lin=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))),eio=x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2;
const geri=x=>{x=Math.max(0,Math.min(1,x));const c=1.9;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
let IDX={};try{const r=new XMLHttpRequest();r.open('GET','maskot/index.json',false);r.send();IDX=JSON.parse(r.responseText)}catch(e){console.error('maskot/index.json yok')}
// gorselleri onceden yukle (ilk karede bos kalmasin)
window.MASKOT_HAZIR=Promise.all(Object.keys(IDX).map(a=>new Promise(r=>{const i=new Image();i.onload=i.onerror=r;i.src='maskot/'+a+'.webp'})));
function pozAdi(o){if(o.poz)return o.poz;const m=EX[o.who=='bear'?'bear':'bull'];return m[o.ex]||m.happy}
function mascot(t,o){const t0=o.t0,t1=o.t1==null?99:o.t1;if(t<t0||t>t1+.6)return'';
 // pozlar: [[t,'ad'],...] ile poz degisimi (capraz solma)
 const P=o.pozlar||[[t0,pozAdi(o)]];
 const k=geri(lin(t,t0,t0+.6)),out=eio(lin(t,t1,t1+.5));const f=o.from||'b';const d=(1-k)+out;
 const H=390*(o.s||.6);   // 16.12.2026: kullanici istegiyle v6'ya gore %25 kucuk (eski 520)
 const dx=f=='l'?-H*1.4*d:f=='r'?H*1.4*d:0,dy=f=='b'?H*1.05*d:0;
 const lt=t-t0;const nef=1+.012*Math.sin(lt*2.6+(o.ph||0)),tilt=(o.tilt||0)+2*Math.sin(lt*1.3+(o.ph||0));
 const sq=1+.05*Math.exp(-6*lt)*Math.sin(lt*22);
 let ai=0;for(let i=0;i<P.length;i++)if(t>=P[i][0])ai=i;const tg=P[ai][0],kk=ai>0?lin(t,tg,tg+.22):1;const zip=ai>0?Math.sin(Math.PI*lin(t,tg,tg+.4))*H*.06:0;
 const img=(ad,op)=>{const wh=IDX[ad]||[300,300];const w=H*wh[0]/wh[1];return `<image href="maskot/${ad}.webp" x="${-w/2}" y="${-H}" width="${w}" height="${H}" opacity="${op}" preserveAspectRatio="none"/>`};
 let g='';if(ai>0&&kk<1)g+=img(P[ai-1][1],1-kk);g+=img(P[ai][1],ai>0?kk:1);
 return `<g transform="translate(${o.x+dx} ${1088+dy-zip}) rotate(${tilt}) scale(${sq} ${nef/sq})" style="filter:drop-shadow(0 10px 18px rgba(30,10,0,.35))">${g}</g>`}
window.MASCOT.mascot=mascot;window.MASCOT.pozAdi=pozAdi;
})();
