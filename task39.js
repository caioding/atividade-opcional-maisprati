// Gera vetor A com 100 posições (contendo negativos, zeros e positivos) e compacta removendo nulos(zeros) e negativos
const A = Array.from({length:100}, ()=> Math.floor(Math.random()*201)-100); // -100..100
const B = A.filter(x => x>0);
console.log('Vetor A (exemplo início):', A.slice(0,20).join(', ') + (A.length>20? ', ...':''));
console.log('\nVetor B (A compactado, somente >0):');
console.log(B.join(', '));
