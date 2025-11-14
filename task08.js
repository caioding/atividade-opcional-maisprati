const readline=require('readline');
function ask(q){return new Promise(res=>{const rl=readline.createInterface({input:process.stdin,output:process.stdout});rl.question(q,a=>{rl.close();res(a);});});}
(async ()=>{
  const horas = Number(await ask('Horas de atividade no mês: '));
  let pontosPorHora = horas<=10 ? 2 : (horas<=20 ? 5 : 10);
  const pontos = pontosPorHora * horas;
  const ganho = pontos * 0.05;
  console.log(`Pontos: ${pontos} | Valor ganho: R$ ${ganho.toFixed(2)}`);
})();