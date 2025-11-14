// Gabarito de 20 elementos e 50 alunos; mostra acertos e resultado APROVADO/REPROVADO
const gabarito = Array.from({length:20}, ()=> String.fromCharCode(65 + Math.floor(Math.random()*4))); // A-D
const alunos = Array.from({length:50}, (_,i)=> ({ id: i+1, respostas: Array.from({length:20}, ()=> String.fromCharCode(65 + Math.floor(Math.random()*4))) }));
console.log('Gabarito:', gabarito.join(' '));
for(const a of alunos){
  let acertos = 0;
  for(let i=0;i<20;i++) if(a.respostas[i]===gabarito[i]) acertos++;
  const status = acertos>=12 ? 'APROVADO' : 'REPROVADO';
  console.log(`Aluno ${a.id} - Acertos: ${acertos} - ${status}`);
}
