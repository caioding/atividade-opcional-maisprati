// Preenche vetor com 20 números aleatórios [0..99], mostra e ordena
const arr = Array.from({length:20},()=>Math.floor(Math.random()*100));
console.log('Gerados:', arr.join(', '));
const sorted = [...arr].sort((a,b)=>a-b);
console.log('Ordenados:', sorted.join(', '));
