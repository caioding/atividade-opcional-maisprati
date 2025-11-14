const readline=require('readline');
const rl = readline.createInterface({input:process.stdin,output:process.stdout});
const question = q => new Promise(res=> rl.question(q,res));
(async ()=>{
  const nums=[];
  for(let i=0;i<10;i++){
    const n = Number(await question(`Digite o ${i+1}º inteiro: `));
    nums.push(n);
  }
  console.log('Números pares e suas posições (1-based):');
  nums.forEach((v,i)=>{if(v%2===0) console.log(`Posição ${i+1}: ${v}`)});
  rl.close();
})();
