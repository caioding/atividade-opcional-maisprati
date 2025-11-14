// Lê (gera) matriz 3x3 e multiplica os elementos da diagonal principal pela média da diagonal secundária
const n=3;
const M = Array.from({length:n}, ()=> Array.from({length:n}, ()=> Math.floor(Math.random()*21)));
const secDiag = [M[0][2], M[1][1], M[2][0]];
const mediaSec = secDiag.reduce((a,b)=>a+b,0)/secDiag.length;
const result = M.map((row,i)=> row.map((v,j)=> (i===j? +(v*mediaSec).toFixed(2) : v)));
console.log('Matriz 3x3:'); M.forEach(r=>console.log(r.join(', ')));
console.log('\nMédia da diagonal secundária:', mediaSec.toFixed(2));
console.log('\nMatriz resultante (diagonal principal multiplicada):'); result.forEach(r=>console.log(r.join(', ')));