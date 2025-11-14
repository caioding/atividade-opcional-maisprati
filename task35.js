// Lê (gera) 30 valores e os coloca em vetores de pares/ímpares de tamanho 5, escrevendo quando cheio
const valores = Array.from({length:30}, ()=> Math.floor(Math.random()*100)+1);
const paresCollection = [];
const imparesCollection = [];
let pares = [];
let impares = [];
for(const v of valores){
  if(v%2===0) pares.push(v);
  else impares.push(v);
  if(pares.length===5){ paresCollection.push(pares.slice()); console.log('Vetor pares cheio:', pares); pares = []; }
  if(impares.length===5){ imparesCollection.push(impares.slice()); console.log('Vetor impares cheio:', impares); impares = []; }
}
// Ao final, mostrar o que restou (se houver)
if(pares.length>0) console.log('Restante pares (não cheio):', pares);
if(impares.length>0) console.log('Restante ímpares (não cheio):', impares);
console.log('\nResumo:');
console.log('Quantidade de vetores pares preenchidos:', paresCollection.length);
console.log('Quantidade de vetores impares preenchidos:', imparesCollection.length);
