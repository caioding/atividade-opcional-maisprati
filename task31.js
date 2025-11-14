const readline = require('readline');
function ask(q){return new Promise(res=>{const rl=readline.createInterface({input:process.stdin,output:process.stdout});rl.question(q,a=>{rl.close();res(a);});});}
(async ()=>{
  const A = Number(await ask('Informe o número A a buscar na matriz 30x30: '));
  const rows=30, cols=30;
  // Para não pedir 900 valores, geramos uma matriz aleatória para demonstração
  const V = Array.from({length:rows}, ()=> Array.from({length:cols}, ()=> Math.floor(Math.random()*11)-5));
  let count=0;
  for(let i=0;i<rows;i++) for(let j=0;j<cols;j++) if(V[i][j]===A) count++;
  // Criar matriz X contendo todos os elementos de V diferentes de A (flattened em um vetor)
  const X = [];
  for(let i=0;i<rows;i++) for(let j=0;j<cols;j++) if(V[i][j]!==A) X.push(V[i][j]);
  console.log(`Número de ocorrências de ${A} na matriz: ${count}`);
  console.log(`Tamanho de V: ${rows*cols} | Tamanho de X (elementos != A): ${X.length}`);
})();