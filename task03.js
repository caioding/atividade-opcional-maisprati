const readline=require('readline');
function ask(q){return new Promise(res=>{const rl=readline.createInterface({input:process.stdin,output:process.stdout});rl.question(q,a=>{rl.close();res(a);});});}
(async ()=>{
  const km = Number(await ask('Distância em Km: '));
  const price = km<=200 ? 0.5*km : 0.45*km;
  console.log(`Preço da passagem: R$ ${price.toFixed(2)}`);
})();