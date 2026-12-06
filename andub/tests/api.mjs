const lina=(await import('../api/lina.mjs')).default;
const fb=(await import('../api/feedback.mjs')).default;
const wind=(await import('../api/wind.mjs')).default;
const req=(b,m='POST')=>new Request('http://x/api',{method:m,headers:{'content-type':'application/json','x-forwarded-for':'1.2.3.4'},body:m==='GET'?undefined:JSON.stringify(b)});
const realFetch=globalThis.fetch; let seen;
globalThis.fetch=async(u,o)=>{
  if(String(u).includes('anthropic')){seen={u,h:o.headers,b:JSON.parse(o.body)};return new Response(JSON.stringify({content:[{type:'text',text:'Oi, sou a Lina.'}]}),{status:200})}
  if(String(u).includes('open-meteo')){seen={u};return new Response(JSON.stringify({current:{wind_speed_10m:11.6,wind_direction_10m:118,time:'2026-12-05T15:00'}}),{status:200})}
  return realFetch(u,o)};
delete process.env.ANTHROPIC_API_KEY;
console.log('sem chave ->',(await lina.fetch(req({input:'oi'}))).status);
process.env.ANTHROPIC_API_KEY='teste';
let r=await lina.fetch(req({input:[{role:'user',content:'quero algo triste'}],lang:1,kind:'s',age:17}));
console.log('ok ->',r.status,await r.json(),'| modelo:',seen.b.model,'| versao:',seen.h['anthropic-version'],'| system tem idade:',seen.b.system.includes('17'));
console.log('input ruim ->',(await lina.fetch(req({input:[{role:'assistant',content:'x'}]}))).status);
console.log('GET ->',(await lina.fetch(req(null,'GET'))).status);
let last;for(let i=0;i<35;i++)last=(await lina.fetch(req({input:'oi'}))).status;console.log('limite apos 30 ->',last);
console.log('feedback ->',(await fb.fetch(req({r:5,c:'otimo',l:0,k:'f',f:'Weekend'}))).status,(await fb.fetch(req({r:9}))).status);
const w=await (await wind.fetch()).json();console.log('vento ->',w,'| url ok:',seen.u.includes('wind_speed_10m'));
