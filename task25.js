// Lê (gera) uma matriz 15x20 de números reais e mostra a soma de cada coluna
const rows = 15, cols = 20;
const M = Array.from({length:rows}, ()=> Array.from({length:cols}, ()=> +(Math.random()*100).toFixed(2)));
const somaColunas = [];
for(let j=0;j<cols;j++){
  let s=0; for(let i=0;i<rows;i++) s+=M[i][j];
  somaColunas.push(+s.toFixed(2));
}
console.log('Soma de cada coluna (20 valores):');
console.log(somaColunas.join(', '));