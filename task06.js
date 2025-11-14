const readline=require('readline');
function ask(q){return new Promise(res=>{const rl=readline.createInterface({input:process.stdin,output:process.stdout});rl.question(q,a=>{rl.close();res(a);});});}
(async ()=>{
  const sorteado = Math.floor(Math.random()*5)+1;
  const palpite = Number(await ask('Tente adivinhar (1 a 5): '));
  if(palpite===sorteado) console.log('Parabéns! Você acertou.');
  else console.log(`Errou. O número sorteado foi ${sorteado}.`);
})();