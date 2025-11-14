const readline=require('readline');
function ask(q){return new Promise(res=>{const rl=readline.createInterface({input:process.stdin,output:process.stdout});rl.question(q,a=>{rl.close();res(a);});});}
(async ()=>{
  let salarios=[]; let filhos=[];
  while(true){
    const s = Number(await ask('Salário (R$): '));
    const f = Number(await ask('Número de filhos: '));
    salarios.push(s); filhos.push(f);
    const cont = (await ask('Continuar? (s/n): ')).trim().toLowerCase();
    if(cont!=='s') break;
  }
  const n = salarios.length;
  const mediaSalario = salarios.reduce((a,b)=>a+b,0)/n;
  const mediaFilhos = filhos.reduce((a,b)=>a+b,0)/n;
  const maiorSalario = Math.max(...salarios);
  const até350 = salarios.filter(x=>x<=350).length;
  const percAté350 = (até350/n)*100;
  console.log(`Média salarial: R$ ${mediaSalario.toFixed(2)}`);
  console.log(`Média de filhos: ${mediaFilhos.toFixed(2)}`);
  console.log(`Maior salário: R$ ${maiorSalario.toFixed(2)}`);
  console.log(`Percentual com salário até R$ 350,00: ${percAté350.toFixed(2)}%`);
})();