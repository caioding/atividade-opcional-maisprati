// Dadas A[3][5] e B[3][5], calcular P = A ⊙ B (produto elemento a elemento / Hadamard)
// Observação: como as dimensões são iguais (3x5), este exercício interpreta
// "matriz produto" como produto de Hadamard, não multiplicação matricial clássica.
const rows=3, cols=5;
const A = Array.from({length:rows}, ()=> Array.from({length:cols}, ()=> Math.floor(Math.random()*11)));
const B = Array.from({length:rows}, ()=> Array.from({length:cols}, ()=> Math.floor(Math.random()*11)));
const P = Array.from({length:rows}, (_,i)=> Array.from({length:cols}, (_,j)=> A[i][j]*B[i][j] ));
console.log('A:'); A.forEach(r=>console.log(r.join('\t')));
console.log('\nB:'); B.forEach(r=>console.log(r.join('\t')));
console.log('\nP (Hadamard):'); P.forEach(r=>console.log(r.join('\t')));