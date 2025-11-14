const readline = require('readline');
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const question = q => new Promise(res => rl.question(q, res));
(async ()=>{
  const cig = Number(await question('Quantos cigarros por dia? '));
  const anos = Number(await question('Há quantos anos fuma? '));
  const totalCigarros = cig * 365 * anos;
  const minutosPerdidos = totalCigarros * 10;
  const diasPerdidos = minutosPerdidos / (60*24);
  console.log(`Total de dias perdidos (aprox): ${diasPerdidos.toFixed(2)} dias`);
  rl.close();
})();