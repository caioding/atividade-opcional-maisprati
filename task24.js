// Dada M[6][8], criar vetor C com quantidade de elementos negativos por linha (usa números aleatórios para demonstração)
const rows = 6, cols = 8;
const M = Array.from({length:rows}, ()=> Array.from({length:cols}, ()=> Math.floor(Math.random()*101)-50));
const C = M.map(row => row.filter(x=>x<0).length);
console.log('Matriz M (6x8):');
M.forEach(r=>console.log(r.join('\t')));
console.log('\nVetor C (quantidade de negativos por linha):');
console.log(C.join(', '));