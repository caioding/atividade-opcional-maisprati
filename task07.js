const readline=require('readline');
const rl = readline.createInterface({input:process.stdin,output:process.stdout});
const question = q => new Promise(res=> rl.question(q,res));
(async ()=>{
  const tipo = (await question('Tipo de carro (popular/luxo): ')).trim().toLowerCase();
  const dias = Number(await question('Dias de aluguel: '));
  const km = Number(await question('Km percorridos: '));
  const isLuxo = tipo==='luxo' || tipo==='l';
  const isPopular = tipo==='popular' || tipo==='p';
  let diaria = isLuxo ? 150 : 90;
  let kmRate = 0;
  if(isPopular) kmRate = km<=100 ? 0.20 : 0.10;
  else kmRate = km<=200 ? 0.30 : 0.25;
  const total = diaria*dias + km*kmRate;
  console.log(`Total a pagar: R$ ${total.toFixed(2)}`);
  rl.close();
})();