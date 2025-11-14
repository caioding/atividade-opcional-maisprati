// Lê (gera) resultado oficial da Loto (5 números) e 50 apostas; verifica quem acertou todos os 5
const oficial = Array.from({length:5}, ()=> Math.floor(Math.random()*60)+1);
const apostas = Array.from({length:50}, (_,i)=> ({ id:i+1, nums: Array.from({length:5}, ()=> Math.floor(Math.random()*60)+1) }))
console.log('Resultado oficial:', oficial.join(', '));
for(const a of apostas){
  // comparar se todos os números correspondem na mesma posição (ou se contiverem os mesmos números?)
  // O enunciado pede "se todos os números corresponderem ao resultado oficial" — vamos checar se conjuntos são iguais (quinas independente de ordem)
  const sortOff = [...oficial].sort((x,y)=>x-y).join(',');
  const sortA = [...a.nums].sort((x,y)=>x-y).join(',');
  if(sortOff===sortA) console.log(`Apostador ${a.id}: Ganhador (quina)!`);
}
console.log('Verificação concluída.');
