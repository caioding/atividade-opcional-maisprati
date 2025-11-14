// Lê (gera) uma matriz 5x5 e calcula várias somas
const n=5;
const M = Array.from({length:n}, ()=> Array.from({length:n}, ()=> Math.floor(Math.random()*101)));
const somaLinha4 = M[3].reduce((a,b)=>a+b,0); // linha 4 (1-based)
let somaCol2=0, somaDiag=0, somaTotal=0;
for(let i=0;i<n;i++){
  somaCol2 += M[i][1];
  somaDiag += M[i][i];
  somaTotal += M[i].reduce((a,b)=>a+b,0);
}
console.log('Matriz 5x5:'); M.forEach(r=>console.log(r.join(', ')));
console.log(`\nSoma da linha 4: ${somaLinha4}`);
console.log(`Soma da coluna 2: ${somaCol2}`);
console.log(`Soma da diagonal principal: ${somaDiag}`);
console.log(`Soma de todos os elementos: ${somaTotal}`);
