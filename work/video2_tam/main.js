(function(){
const {E,seg,S,DEFS}=V2;
window.render=function(t){
 let body='';
 for(const s of S){const fi=E(seg(t,s.a,s.a+.45)),fo=1-E(seg(t,s.b-.45,s.b));const op=s===S[0]?fo:Math.min(fi,fo);if(op<=0)continue;body+=`<g opacity="${op}">${s.f(t,Math.min(Math.max((t-s.a)/(s.b-s.a),0),1))}</g>`}
 const endf=1-E(seg(t,852.9,853.6));
 svg.innerHTML=DEFS+`<g opacity="${endf}">${body}</g><rect width="1920" height="1080" fill="url(#gvig)"/><rect width="1920" height="1080" fill="url(#grain)" opacity=".7"/>`;
};
})();
