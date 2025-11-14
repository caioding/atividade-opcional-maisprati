const readline=require('readline');
const rl = readline.createInterface({input:process.stdin,output:process.stdout});
const question = q => new Promise(res=> rl.question(q,res));
(async ()=>{
  let somaHomens=0, somaMulheres=0;
  while(true){
    const salario = Number(await question('Salário: '));
    const sexo = (await question('Sexo (M/F): ')).trim().toUpperCase();
    if(sexo==='M') somaHomens += salario;
    else if(sexo==='F') somaMulheres += salario;
    const c = (await question('Deseja continuar? (s/n): ')).trim().toLowerCase();
    if(c!=='s') break;
  }
  console.log(`Total pago aos homens: R$ ${somaHomens.toFixed(2)}`);
  console.log(`Total pago às mulheres: R$ ${somaMulheres.toFixed(2)}`);
  rl.close();
})();