// Sicak paletler. Her video yeni bir palet (ya da PAL.yeni(...) ile turetilmis) kullanir.
// Anahtarlar eslerin varsayilan renkleridir; sahne verisinde {p:'nar'} ya da {p:{...}} ile secilir.
(function(){
const ORTAK={navy:'#22304F',paper:'#FBF6EC',cream:'#F6E9D2',red:'#C8452F',green:'#2F7A4A',ink:'#2a1d16',skin:'#EDB993',hair:'#3B2A22',
 glass:'#CFE3F2',lampLight:'#FFD98A',winLit:'#FFD978',snow:'#ffffff',metal:'#3B3858',bark:'#7A4E35',pigeon:'#8E95A8'};
const P={
 // video2 canli testi (Kemal) - referans, yeni videoda aynen kullanma
 kayisi:{wall:'#E9A866',wall2:'#F1B877',floor:'#B8774A',floor2:'#9C5F38',rug:'#D2603F',rugTrim:'#E9A93A',sofa:'#2F8C88',cushion:['#E9A93A','#E98AA0','#8B5A86'],
  curtain:'#2F8C88',wood:'#A8683F',woodDark:'#7A4B2E',plant:'#8DB27A',pot:'#D2603F',lamp:'#E9A93A',frame:'#6B4A33',
  sky:['#7EC3E6','#FBD9A8','#FCE7C2'],dusk:['#3C3F78','#C9627A','#F2A066'],night:['#1E2552','#2D3570','#3E4F82'],
  bldg:['#D9714E','#E9B14E','#3F9590','#E98A7C','#8FAF6E','#C9634A'],far:'#E7B9A0',tree:['#E9963A','#D9714E','#F2B33D'],
  acc:['#D2603F','#E9A93A','#2F8C88','#F08A6C','#8B5A86','#8DB27A','#3F6FA8','#F2E0C0'],tint:'#FFB36B',car:'#B03A2E',must:'#E9A93A',coral:'#F08A6C',teal:'#2F8C88'},
 // video1 yeni testi (Halil & Murat) ofis/kafe tonlari
 nane:{wall:'#BFE0CF',wall2:'#AFD4C0',floor:'#C8A27A',floor2:'#B38D66',rug:'#E0603F',rugTrim:'#F6D77A',sofa:'#2F8C88',cushion:['#F6D77A','#F7A8B8','#6B4C8C'],
  curtain:'#E0603F',wood:'#B07A4F',woodDark:'#7A4E35',plant:'#8DB27A',pot:'#F08A6C',lamp:'#E9A93A',frame:'#8E3B4A',
  sky:['#8CC9E8','#FCD9A8','#FCE2B6'],dusk:['#F7A072','#FBD38A','#F9E6C4'],night:['#1E2552','#2D3570','#5B4A86'],
  bldg:['#E59A7A','#D97E6A','#C9A0B8','#E7B27A','#9CCBE3','#E7C9A6'],far:'#C97A7A',tree:['#E9963A','#D9714E','#6FA05A'],
  acc:['#E0603F','#E9A93A','#2F8C88','#F7A8B8','#6B4C8C','#8DB27A','#7FB8E6','#F6D77A'],tint:'#FFC98A',car:'#4C76B8',must:'#E9A93A',coral:'#F08A6C',teal:'#2F8C88'},
 // yeni paletler
 nar:{wall:'#E58C7A',wall2:'#EFA28F',floor:'#9E6440',floor2:'#86512F',rug:'#3F6FA8',rugTrim:'#F2C14E',sofa:'#8E3B4A',cushion:['#F2C14E','#7FB8B0','#F6E1C3'],
  curtain:'#F2C14E',wood:'#B57446',woodDark:'#6E4128',plant:'#6FA05A',pot:'#3F6FA8',lamp:'#7FB8B0',frame:'#3D2C3E',
  sky:['#9BD0EA','#FFD7B0','#FFEACB'],dusk:['#46356E','#D0607A','#F7A86A'],night:['#1B1F48','#2B2F66','#41497F'],
  bldg:['#C8553D','#F2C14E','#4C8C84','#E58C7A','#A3B86C','#8E3B4A'],far:'#E3A894',tree:['#E2703A','#C8553D','#F2C14E'],
  acc:['#C8553D','#F2C14E','#4C8C84','#E58C7A','#8E3B4A','#A3B86C','#3F6FA8','#F6E1C3'],tint:'#FF9F7A',car:'#3F6FA8',must:'#F2C14E',coral:'#E58C7A',teal:'#4C8C84'},
 safran:{wall:'#F2C76B',wall2:'#F7D58A',floor:'#A96A3E',floor2:'#8C5530',rug:'#2E6E8E',rugTrim:'#E8643C',sofa:'#E8643C',cushion:['#2E6E8E','#F7EBD3','#7A9C5A'],
  curtain:'#2E6E8E',wood:'#9A5E36',woodDark:'#6A3E22',plant:'#5E9A55',pot:'#E8643C',lamp:'#2E6E8E',frame:'#5A3A28',
  sky:['#86C6E4','#FFE1A6','#FFF0CF'],dusk:['#3B3A72','#D35F6B','#F6A35C'],night:['#1A2149','#283264','#3A4A7E'],
  bldg:['#E8643C','#F2C76B','#2E6E8E','#F09A7A','#7A9C5A','#B5553A'],far:'#EBC08E',tree:['#E8892F','#D35B32','#F2C14E'],
  acc:['#E8643C','#F2C76B','#2E6E8E','#F09A7A','#7A4E8C','#7A9C5A','#4A8FC0','#F7EBD3'],tint:'#FFB85C',car:'#2E6E8E',must:'#F2C76B',coral:'#F09A7A',teal:'#2E6E8E'},
 gul:{wall:'#E8A3A8',wall2:'#F0B8BB',floor:'#B07B55',floor2:'#93603E',rug:'#5D8A6B',rugTrim:'#F4D58D',sofa:'#5D8A6B',cushion:['#F4D58D','#E46F5E','#F8EBDD'],
  curtain:'#E46F5E',wood:'#A8714A',woodDark:'#71482D',plant:'#6E9F62',pot:'#E46F5E',lamp:'#F4D58D',frame:'#5B3B4A',
  sky:['#A7D4EC','#FFD9C2','#FFEEDD'],dusk:['#4A3A78','#D9677F','#F4A671'],night:['#1E1D4A','#2E2E66','#474A84'],
  bldg:['#E46F5E','#F4D58D','#5D8A6B','#E8A3A8','#8FB5D6','#B75A55'],far:'#E9B4A8',tree:['#E98F52','#D86B55','#F4C66B'],
  acc:['#E46F5E','#F4D58D','#5D8A6B','#E8A3A8','#7E5A9A','#8FB5D6','#C9864E','#F8EBDD'],tint:'#FFA98F',car:'#5D8A6B',must:'#F4D58D',coral:'#E46F5E',teal:'#5D8A6B'},
 zeytin:{wall:'#C9C27A',wall2:'#D6D08E',floor:'#9B6B44',floor2:'#7F5534',rug:'#B9483A',rugTrim:'#F2D49A',sofa:'#B9483A',cushion:['#F2D49A','#4F7C8A','#E9A06A'],
  curtain:'#4F7C8A',wood:'#8E5E3A',woodDark:'#5E3C24',plant:'#5F8F4E',pot:'#B9483A',lamp:'#E9A06A',frame:'#4A3A2A',
  sky:['#94CBE2','#F8DDAE','#FBEFD2'],dusk:['#3D3E6E','#C76A6A','#EFA65E'],night:['#1A2245','#29345F','#3D4B78'],
  bldg:['#B9483A','#E9C46A','#4F7C8A','#E9A06A','#8DAA5B','#A3563E'],far:'#D9C18F',tree:['#D98B3A','#B9483A','#E9C46A'],
  acc:['#B9483A','#E9C46A','#4F7C8A','#E9A06A','#7A5A8C','#8DAA5B','#5B8DB8','#F2D49A'],tint:'#FFC46B',car:'#4F7C8A',must:'#E9C46A',coral:'#E9A06A',teal:'#4F7C8A'},
 tarcin:{wall:'#D98F5C',wall2:'#E4A574',floor:'#7E4E33',floor2:'#653C26',rug:'#3E7C7A',rugTrim:'#F0CF8A',sofa:'#F0CF8A',cushion:['#3E7C7A','#C2523C','#8A6BA8'],
  curtain:'#C2523C',wood:'#9C6440',woodDark:'#5E3A24',plant:'#6E9A58',pot:'#3E7C7A',lamp:'#C2523C',frame:'#3A2A22',
  sky:['#8FC4E0','#FBD3A2','#FDE8C6'],dusk:['#3A3470','#C45A70','#F09C5E'],night:['#191C44','#272C60','#38407A'],
  bldg:['#C2523C','#F0CF8A','#3E7C7A','#D98F5C','#93AE64','#8A6BA8'],far:'#DDAA86',tree:['#D9792E','#C2523C','#EDB64B'],
  acc:['#C2523C','#F0CF8A','#3E7C7A','#D98F5C','#8A6BA8','#93AE64','#4E7FB5','#F7E6CC'],tint:'#FF9F5C',car:'#C2523C',must:'#F0CF8A',coral:'#D98F5C',teal:'#3E7C7A'},
 lavanta:{wall:'#B7A6D9',wall2:'#C6B8E2',floor:'#A87552',floor2:'#8A5C3E',rug:'#E8784E',rugTrim:'#F6D27A',sofa:'#E8784E',cushion:['#F6D27A','#4E9A8E','#FBEFE0'],
  curtain:'#4E9A8E',wood:'#A06A44',woodDark:'#6A432A',plant:'#6FA562',pot:'#E8784E',lamp:'#F6D27A',frame:'#4B3B66',
  sky:['#9FC9EC','#FFD3B8','#FFE9D6'],dusk:['#40347A','#CF5F86','#F5A66E'],night:['#1C1B4C','#2C2B6A','#46468A'],
  bldg:['#E8784E','#F6D27A','#4E9A8E','#B7A6D9','#97B86A','#C55A6E'],far:'#D9B6C9',tree:['#EC8A3E','#D8644C','#F6C55A'],
  acc:['#E8784E','#F6D27A','#4E9A8E','#B7A6D9','#C55A6E','#97B86A','#5A86C4','#FBEFE0'],tint:'#FFB08A',car:'#E8784E',must:'#F6D27A',coral:'#E8784E',teal:'#4E9A8E'},
 // --- SICAK KOYU paletler (kullanici karari 16.12: samimi, sicak koyu renkler + isik/golge) ---
 // kor: bordo, pas, koyu hardal, is mavisi-yesil vurgu
 kor:{wall:'#6E2E26',wall2:'#7C3A2E',floor:'#4A2A1C',floor2:'#3A2015',rug:'#B8662C',rugTrim:'#E2A84C',sofa:'#2F4E4A',cushion:['#D08A3A','#9A3C34','#E0C08A'],
  curtain:'#4E1C20',wood:'#7A4528',woodDark:'#4A2817',plant:'#6E8A42',pot:'#A4502C',lamp:'#E2A84C',frame:'#3A2215',
  sky:['#B85E3A','#DE9252','#F0BE76'],dusk:['#2A1C36','#7A3446','#C86A36'],night:['#150F22','#231A38','#3A2848'],
  bldg:['#8E3A2C','#B8662C','#3A5A54','#7A3446','#6E6A36','#A0522D'],far:'#5E2E2A',tree:['#B8662C','#8E3A2C','#CC8A36'],
  acc:['#C0582E','#E2A84C','#3A6A64','#9A3C34','#7A4E8A','#7E9A4A','#3E5E8E','#E8D2A8'],tint:'#FF9448',car:'#7A2A22',must:'#E2A84C',coral:'#C9603A',teal:'#2F5E5A'},
 // kahve: cikolata, bakir, koyu zeytin, krem
 kahve:{wall:'#5A3626',wall2:'#664030',floor:'#3E2518',floor2:'#301B11',rug:'#A8542C',rugTrim:'#D9A45A',sofa:'#5E6A30',cushion:['#D9A45A','#A8542C','#E6D2AE'],
  curtain:'#7A3A22',wood:'#8A5232',woodDark:'#4E2C1A',plant:'#7A8E44',pot:'#B0602E',lamp:'#E6B060',frame:'#2E1A10',
  sky:['#A8603E','#D49058','#ECC07E'],dusk:['#2C1E30','#6E3A40','#BE7038'],night:['#140E1C','#22182E','#382A40'],
  bldg:['#8A4A2E','#B0702E','#4E5E3A','#6E3A40','#A8542C','#7A5A3A'],far:'#4E3024',tree:['#B0702E','#8A4A2E','#C8903E'],
  acc:['#B0602E','#D9A45A','#5E6A30','#8E3A30','#6E4E7A','#8A9A4E','#4A5E7A','#E6D2AE'],tint:'#FF9A50',car:'#6E3020',must:'#D9A45A',coral:'#C0603A',teal:'#3E5A52'},
};
for(const k in P)P[k]=Object.assign({},ORTAK,P[k]);
// al: ad ya da nesne (+ uzerine yazilacaklar)
function al(p,ek){const b=typeof p=='string'?(P[p]||P.nar):Object.assign({},ORTAK,p||P.nar);return ek?Object.assign({},b,ek):b}
// yeni: tabandan renk tonunu kaydirarak yeni palet uret (sh ile acma/koyulastirma)
function yeni(taban,kayma){const b=al(taban),o={};const S=window.E_PARTS?window.E_PARTS.sh:(c=>c);
 for(const k in b){const v=b[k];o[k]=Array.isArray(v)?v.map(c=>c[0]=='#'?S(c,kayma):c):(typeof v=='string'&&v[0]=='#'&&!ORTAK[k]?S(v,kayma):v)}return o}
window.PAL={P,al,yeni,ORTAK};
})();
