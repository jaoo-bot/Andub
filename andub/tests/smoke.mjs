import vm from 'node:vm'; import fs from 'node:fs';
const els={}; const mk=()=>({innerHTML:'',textContent:'',value:'',dataset:{},style:{},className:'',classList:{add(){},remove(){}},setAttribute(){},appendChild(){},focus(){},showModal(){},close(){},scrollIntoView(){},querySelector(){return null},querySelectorAll(){return[]}});
const el=s=>els[s]??=mk();
const ctx=vm.createContext({console,setTimeout,clearTimeout,setInterval(){},encodeURIComponent,Date,Math,
 document:{querySelector:el,querySelectorAll:()=>[],createElement:()=>mk(),documentElement:{dataset:{},lang:''},addEventListener(){}},
 window:{scrollTo(){}},matchMedia:()=>({matches:false}),navigator:{language:'pt-BR'},fetch:async()=>({ok:false})});
for(const f of ['src/data/ui.js','src/data/quiz.js','src/data/films.js','src/data/series-books.js','src/data/awards.js','src/app.js'])
  vm.runInContext(fs.readFileSync(new URL('../'+f,import.meta.url),'utf8'),ctx,{filename:f});
const run=s=>vm.runInContext(s,ctx);
let fails=0; const bad=(m)=>{fails++;console.log('FALHA:',m)};
// 1) integridade dos catalogos
const known=run('Object.keys(Z)'); const extra=new Set(['es','fr','uk','us','pt','nd','xx','br','mx','cl','ar','ir','tr','kr','la','jp','ru','qr','mod','pes','lev']);
for(const k of ['F','SE','BK']){
  const arr=run(k); const seen=new Set(); const unk=new Set();
  arr.forEach((m,i)=>{
    if(m.length!==6)bad(`${k}[${i}] campos=${m.length} ${m[0]}`);
    if(!Number.isInteger(m[1])||typeof m[3]!=='number')bad(`${k}[${i}] ano/idade ${m[0]}`);
    const key=m[0]+m[1]; if(seen.has(key))bad(`${k} duplicado ${m[0]} ${m[1]}`); seen.add(key);
    m[4].split(' ').forEach(t=>{if(!known.includes(t)&&!extra.has(t))unk.add(t)});
  });
  console.log(k,'itens:',arr.length,'| tags sem rotulo:',[...unk].join(',')||'-');
}
// 2) paginas por modo
for(const kind of ['f','s','b']){
  run(`kind="${kind}";P.age=18;P.name="Ana";`);
  for(const [p] of run('NV[kind]')){ run(`pg="${p}"`); const v=run('view()'); if(typeof v!=='string'||v.length<50)bad(`view ${kind}/${p}`); }
  run('pg="home"'); if(!run('dia()').includes('<h2>'))bad('dia '+kind);
  // 3) questionario completo (opcao 0 em tudo) + rank
  run('ans={};step=0');
  const n=run('seq().length'); for(let s=0;s<20;s++){const sq=run('seq()'); if(s>=sq.length)break; run(`ans[${sq[s]}]=[0]`);}
  const R=run('rank()'); console.log(kind,'perguntas:',run('seq().length'),'| top:',R.map(r=>r.f[0]).slice(0,3).join(' / '));
  if(!R.length)bad('rank vazio '+kind);
  run('pg="res"'); const rv=run('view()'); if(!rv.includes('class="res'))bad('result '+kind);
  // idade infantil
  run('P.age=8;ans={}'); const sq=run('seq()'); sq.forEach(i=>run(`ans[${i}]=[0]`));
  const K=run('rank()'); console.log(kind,'crianca perguntas:',sq.length,'| top:',K.map(r=>r.f[0]+'('+r.f[3]+'+)').join(' / '));
  if(K.some(r=>r.f[3]>8))bad('classificacao > idade '+kind);
}
// 4) idade adulta nao recebe filme 18+ aos 15
run('kind="f";P.age=15;ans={};'); run('seq().forEach(i=>ans[i]=[0])'); if(run('rank()').some(r=>r.f[3]>15))bad('15 anos recebeu >15');
console.log(fails?`${fails} falha(s)`:'TUDO OK');
