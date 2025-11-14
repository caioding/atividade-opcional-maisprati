const readline=require('readline');
function ask(q){return new Promise(res=>{const rl=readline.createInterface({input:process.stdin,output:process.stdout});rl.question(q,a=>{rl.close();res(a);});});}
async function main(){
  const funcionarios = [];
  if(process.env.DEMO==='1'){
    // Generate demo data instead of interactive input
    for(let i=1;i<=10;i++){ // smaller demo set
      const salarioBruto = 3000 + i*150;
      const deducaoINSS = salarioBruto * 0.12;
      const salarioLiquido = salarioBruto - deducaoINSS;
      funcionarios.push({ matricula: 'MAT'+String(i).padStart(3,'0'), nome: 'Funcionario'+i, salarioBruto, deducaoINSS, salarioLiquido });
    }
  } else {
    for(let i=0;i<80;i++){
      console.log(`--- Funcionário ${i+1} de 80 ---`);
      const matricula = await ask('Matrícula: ');
      const nome = await ask('Nome: ');
      const salarioBruto = Number(await ask('Salário bruto: '));
      const deducaoINSS = salarioBruto * 0.12;
      const salarioLiquido = salarioBruto - deducaoINSS;
      funcionarios.push({ matricula: matricula.trim(), nome: nome.trim(), salarioBruto, deducaoINSS, salarioLiquido });
    }
  }
  console.log('\n--- Contracheques ---');
  funcionarios.forEach(f=>{
    console.log(`Matrícula: ${f.matricula}`);
    console.log(`Nome: ${f.nome}`);
    console.log(`Salário bruto: R$ ${f.salarioBruto.toFixed(2)}`);
    console.log(`Dedução INSS: R$ ${f.deducaoINSS.toFixed(2)}`);
    console.log(`Salário líquido: R$ ${f.salarioLiquido.toFixed(2)}`);
    console.log('-----------------------------');
  });
}
main();
