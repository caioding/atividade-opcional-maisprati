const readline = require('readline');
const rl = readline.createInterface({input:process.stdin,output:process.stdout});
const question = q => new Promise(res=> rl.question(q,res));
(async ()=>{
  const a1 = Number(await question('Primeiro termo da PA: '));
  const r = Number(await question('Razão da PA: '));
  const terms = [];
  for(let i=0;i<10;i++) terms.push(a1 + i*r);
  const sum = terms.reduce((s,v)=>s+v,0);
  console.log('10 primeiros termos:', terms.join(', '));
  console.log('Soma dos termos:', sum);
  rl.close();
})();