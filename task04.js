const readline=require('readline');
const rl = readline.createInterface({input:process.stdin,output:process.stdout});
const question = q => new Promise(res=> rl.question(q,res));
(async ()=>{
  const a = Number(await question('Tamanho do segmento A: '));
  const b = Number(await question('Tamanho do segmento B: '));
  const c = Number(await question('Tamanho do segmento C: '));
  const can = a < b + c && b < a + c && c < a + b;
  console.log(can ? 'É possível formar um triângulo.' : 'Não é possível formar um triângulo.');
  rl.close();
})();