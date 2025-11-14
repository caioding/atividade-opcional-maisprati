// Simula gabarito (13) e 100 apostadores (respostas aleatórias)
const gabarito = Array.from({length:13}, ()=> Math.floor(Math.random()*10)+1);
const apostadores = Array.from({length:100}, (_,i)=> ({ id: i+1, respostas: Array.from({length:13}, ()=> Math.floor(Math.random()*10)+1) }));
console.log('Gabarito:', gabarito.join(', '));
for(const ap of apostadores){
  let acertos = 0;
  for(let i=0;i<13;i++) if(ap.respostas[i]===gabarito[i]) acertos++;
  const msg = acertos===13 ? 'Parabéns, tu foi o GANHADOR' : '';
  console.log(`Apostador ${ap.id} - Acertos: ${acertos} ${msg}`);
}
