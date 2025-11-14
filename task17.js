const readline=require('readline');
const rl = readline.createInterface({input:process.stdin,output:process.stdout});
const question = q => new Promise(res=> rl.question(q,res));
(async ()=>{
  const nomes=[]; const idades=[];
  for(let i=0;i<9;i++){
    const n = await question(`Nome ${i+1}: `);
    const id = Number(await question(`Idade ${i+1}: `));
    nomes.push(n.trim()); idades.push(id);
  }
  console.log('Pessoas menores de idade:');
  for(let i=0;i<9;i++){
    if(idades[i]<18) console.log(`${nomes[i]} - ${idades[i]} anos`);
  }
  rl.close();
})();
