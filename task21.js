const readline=require('readline');
function ask(q){return new Promise(res=>{const rl=readline.createInterface({input:process.stdin,output:process.stdout});rl.question(q,a=>{rl.close();res(a);});});}
(async ()=>{
  const alt = Number(await ask('Altura (m): '));
  const sexo = (await ask('Sexo (M/F): ')).trim().toUpperCase();
  if(isNaN(alt) || (sexo!=='M' && sexo!=='F')){
    console.log('Entrada inválida. Use altura numérica e sexo M ou F.');
    return;
  }
  const pesoIdeal = sexo==='M' ? 72.7*alt - 58 : 62.1*alt - 44.7;
  console.log(`Peso ideal: ${pesoIdeal.toFixed(2)} kg`);
})();