// Sahne verisinin zaman cizelgesini JSON olarak yazar (tarayicisiz).
// node dump_timeline.js <klasor> [sahne.js] [cues.js]   -> stdout JSON (sahneler, olaylar, maskotlar, ses, cues)
// klasor: lib.js, sE.js, mascot.js, palettes.js, props.js, scene_runtime.js dosyalarinin oldugu yer
const fs=require('fs'),path=require('path'),vm=require('vm');
const D=process.argv[2]||'.',SAHNE=process.argv[3]||path.join(D,'sahne.js'),CUES=process.argv[4]||path.join(D,'cues.js');
const ctx={console:{log(){},warn(){},error:console.error},Math,JSON,String,Number,Array,Object};ctx.window=ctx;ctx.document={};vm.createContext(ctx);
const yukle=f=>vm.runInContext(fs.readFileSync(f,'utf8')+'\n;this.__son=1;',ctx,{filename:f});
// lib.js'deki const/let tanimlari global olmali: script olarak calistirilir (vm ayni baglam), sorun yok
for(const f of ['lib.js','sE.js','mascot.js','palettes.js','props.js','scene_runtime.js'])yukle(path.join(D,f));
if(fs.existsSync(CUES))yukle(CUES);
yukle(SAHNE);
process.stdout.write(JSON.stringify(vm.runInContext('ZAMAN()',ctx),null,1));
