const readline=require('readline');
function ask(q){return new Promise(res=>{const rl=readline.createInterface({input:process.stdin,output:process.stdout});rl.question(q,a=>{rl.close();res(a);});});}
(async ()=>{
  const A = Number(await ask('Valor A (multiplicador): '));
  const n = 6;
  const M = Array.from({length:n}, ()=> Array.from({length:n}, ()=> +(Math.random()*100).toFixed(2)));
  const V = [];
  for(let i=0;i<n;i++) for(let j=0;j<n;j++) V.push(+(M[i][j]*A).toFixed(2));
  console.log('Vetor V (M multiplicada por A, flatten):');
  console.log(V.join(', '));
})();