const readline=require('readline');
const rl = readline.createInterface({input:process.stdin,output:process.stdout});
const question = q => new Promise(res=> rl.question(q,res));
(async ()=>{
  const nomes=[];
  for(let i=0;i<7;i++){
    const n = await question(`Nome ${i+1}: `);
    nomes.push(n.trim());
  }
  console.log('Nomes na ordem inversa:');
  for(let i=nomes.length-1;i>=0;i--) console.log(nomes[i]);
  rl.close();
})();
