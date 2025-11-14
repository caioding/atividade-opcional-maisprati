// Lê (gera) uma matriz 5x5 e cria SL(5) com soma das linhas e SC(5) com soma das colunas
const n=5;
const M = Array.from({length:n}, ()=> Array.from({length:n}, ()=> Math.floor(Math.random()*101)));
const SL = M.map(row=> row.reduce((a,b)=>a+b,0));
const SC = Array.from({length:n}, (_,j)=> M.reduce((s,row)=> s+row[j],0));
console.log('Matriz 5x5:'); M.forEach(r=>console.log(r.join(', ')));
console.log('\nSL (somas das linhas):', SL.join(', '));
console.log('SC (somas das colunas):', SC.join(', '));
