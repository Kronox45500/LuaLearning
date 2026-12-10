const fs=require('fs');const F=require('fengari');
const {Engine}=require('../src/engine.js');
eval(fs.readFileSync(__dirname+'/../src/lessons.js','utf8').replace('const LESSONS','global.LESSONS'));eval(fs.readFileSync(__dirname+'/../src/more.js','utf8'));eval(fs.readFileSync(__dirname+'/../src/projets.js','utf8'));eval(fs.readFileSync(__dirname+'/../src/expl.js','utf8').replace('const EXPL','global.EXPL'));for(const l of LESSONS)if(l.x&&!(EXPL[l.id]&&EXPL[l.id]['-']&&EXPL[l.id]['=']&&EXPL[l.id]['+']))console.log('NO EXPL',l.id);eval(fs.readFileSync(__dirname+'/../src/voc.js','utf8').replace('const VOC','global.VOC'));global.NIVEAUX_PROJET=[];global.BIBLIO=[];global.CMDBAR='';eval(fs.readFileSync(__dirname+'/../src/modelisation.js','utf8').replace('const CMDBAR','global.CMDBAR'));for(const l of LESSONS)if(!VOC[l.id]&&l.x)console.log('NO VOC',l.id);
const E=Engine(F,fs.readFileSync(__dirname+'/../src/prelude.lua','utf8'));
function check(code,x){E.reset();const ok=E.start(code);
  if(!x) return {out:E.out};
  if(E.errs) return {fail:'errs',out:E.out};
  const lines=E.out.filter(o=>o.k==='p').map(o=>o.s);let pos=0;
  for(const r of x.out||[]){const re=new RegExp(r,'i');let f=-1;for(let i=pos;i<lines.length;i++)if(re.test(lines[i])){f=i;break}if(f<0)return{fail:'out '+r,out:E.out};pos=f+1}
  for(const [re,m] of x.src||[])if(!new RegExp(re).test(code))return{fail:'src '+m,out:E.out};
  if(x.lua){const e=E.exec(x.lua,'=Verif');if(e)return{fail:e,out:E.out}}
  if(E.errs) return {fail:'errs after',out:E.out};
  return {ok:true}}
for(const l of LESSONS){
  if(l.x){const a=check(l.x.sol,l.x);const b=check(l.x.code,l.x);
   console.log(l.id,'sol:',a.ok?'OK':'FAIL '+a.fail,'| starter:',b.ok?'PASSES(bad)':'fails ('+b.fail+')');
   if(!a.ok)console.log(a.out)}
  const ex=check(l.ex);const errs=ex.out.filter(o=>o.k==='e');console.log('  ex', errs.length?errs:'ok', ex.out.filter(o=>o.k=='p').slice(0,3).map(o=>o.t+' '+o.s).join(' | '));
}
