// Le (gera) uma matriz 10x10 e calcula:
// a) soma dos elementos acima da diagonal principal (exclui diagonal)
// b) soma dos elementos abaixo da diagonal principal (exclui diagonal)
const n = 10;
const M = Array.from({length:n}, ()=> Array.from({length:n}, ()=> Math.floor(Math.random()*101)-50));
let somaAcima=0, somaAbaixo=0;
for(let i=0;i<n;i++){
  for(let j=0;j<n;j++){
    if(j>i) somaAcima += M[i][j];
    if(j<i) somaAbaixo += M[i][j];
  }
}
console.log('Matriz 10x10:');
M.forEach(r=>console.log(r.join('\t')));
console.log(`\nSoma acima da diagonal principal: ${somaAcima}`);
console.log(`Soma abaixo da diagonal principal: ${somaAbaixo}`);
