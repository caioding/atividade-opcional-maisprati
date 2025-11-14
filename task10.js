const readline=require('readline');
const rl = readline.createInterface({input:process.stdin,output:process.stdout});
const question = q => new Promise(res=> rl.question(q,res));
(async ()=>{
  let soma=0, menor=null, count=0, pares=0;
  let cont='s';
  do{
    const n = Number(await question('Digite um número: '));
    soma += n; count++;
    if(menor===null || n<menor) menor=n;
    if(n%2===0) pares++;
    cont = (await question('Continuar? (s/n): ')).trim().toLowerCase();
  }while(cont==='s');
  console.log(`Somatório: ${soma}`);
  console.log(`Menor valor: ${menor}`);
  console.log(`Média: ${(soma/count).toFixed(2)}`);
  console.log(`Quantidade de pares: ${pares}`);
  rl.close();
})();