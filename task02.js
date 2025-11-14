const readline = require('readline');
function ask(q){return new Promise(res=>{const rl=readline.createInterface({input:process.stdin,output:process.stdout});rl.question(q,a=>{rl.close();res(a);});});}
(async ()=>{
  const vel = Number(await ask('Informe a velocidade do carro (Km/h): '));
  if(vel>80){
    const multa = (vel-80)*5;
    console.log(`Multado! Valor da multa: R$ ${multa.toFixed(2)}`);
  } else console.log('Dentro do limite. Sem multa.');
})();