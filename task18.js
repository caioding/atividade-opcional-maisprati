const readline=require('readline');
const rl = readline.createInterface({input:process.stdin,output:process.stdout});
const question = q => new Promise(res=> rl.question(q,res));
(async ()=>{
  const nome = await question('Nome do funcionário: ');
  const cargo = await question('Cargo: ');
  const salario = Number(await question('Salário: '));
  const funcionario = { nome: nome.trim(), cargo: cargo.trim(), salario };
  console.log('Registro do funcionário:');
  console.log(funcionario);
  rl.close();
})();
