// TARZ F: kagit maket (E) daha sade + Boga/Ayi maskotlari
(function(){const M=window.MASCOT,P=window.E_PARTS;const L={lite:1};
const wrap=(svg,add)=>svg.replace('</svg>',add+'</svg>');
function f1(lt,t,d){return wrap(P.e1(lt,t,d,L),M.mascot(t,{who:'bull',ex:'happy',hR:'thumb',fx:'spark',t0:3.45,t1:5.4,x:780,y:820,s:.78,say:'Bravo!',sayX:-40,from:'b'}))}
function f2(lt,t,d){return wrap(P.e2(lt,t,d,L),M.mascot(t,{who:'bear',ex:'sad',hL:'cheek',hR:'cheek',fx:'rain',t0:10.0,t1:11.25,x:820,y:840,s:.78,from:'b'}))}
function f3(lt,t,d){return wrap(P.e3(lt,t,d,L),M.mascot(t,{who:'bear',ex:'worry',hL:'face',fx:'sweat',t0:13.1,t1:15.0,x:300,y:700,s:.85,say:'Of ya…',from:'l'}))}
function f4(lt,t,d){return wrap(P.e4(lt,t,d,L),M.mascot(t,{who:'bull',ex:'proud',hR:'point',t0:K.s4_r,t1:19.3,x:290,y:660,s:.85,say:'Zengin mi?',from:'l',tilt:-4})+M.mascot(t,{who:'bear',ex:'think',hR:'chin',t0:K.s4_f,t1:19.3,x:1630,y:660,s:.85,say:'Fakir mi?',from:'r',tilt:4,ph:1}))}
function f5(lt,t,d){return wrap(P.e5(lt,t,d,L),M.mascot(t,{who:'bull',ex:'happy',hL:'cheer',hR:'cheer',fx:'spark',t0:19.95,t1:22.9,x:200,y:560,s:.66,from:'l'})+M.mascot(t,{who:'bear',ex:'sad',hL:'cheek',hR:'cheek',t0:21.45,t1:22.9,x:1760,y:600,s:.66,from:'r'}))}
function f6(lt,t,d){return wrap(P.e6(lt,t,d,L),M.mascot(t,{who:'bull',ex:'curious',hR:'chin',fx:'q',t0:K.s6_psy-.05,x:470,y:900,s:.7,from:'b',tilt:-6})+M.mascot(t,{who:'bear',ex:'curious',hL:'chin',t0:K.s6_psy+.15,x:1450,y:900,s:.7,from:'b',tilt:6,ph:2}))}
STYLES.F={scenes:[f1,f2,f3,f4,f5,f6],cap:P.cap,overlay:()=>'<div class="grainA"></div><div class="vigE"></div>',drift:[-6,-8,6,0,0,4]};
})();
