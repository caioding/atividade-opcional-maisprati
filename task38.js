const readline=require('readline');
function ask(q){return new Promise(res=>{const rl=readline.createInterface({input:process.stdin,output:process.stdout});rl.question(q,a=>{rl.close();res(a);});});}
(async ()=>{
  const vetor = [];
  for(let i=0;i<6;i++) vetor.push(Number(await ask(`Elemento ${i+1}: `)));
  console.log('Escolha a operação:');
  console.log('1- Soma  2- Produto  3- Média  4- Ordenar  5- Mostrar vetor');
  const op = Number(await ask('Opção (1-5): '));
  switch(op){
    case 1: console.log('Soma:', vetor.reduce((a,b)=>a+b,0)); break;
    case 2: console.log('Produto:', vetor.reduce((a,b)=>a*b,1)); break;
    case 3: console.log('Média:', (vetor.reduce((a,b)=>a+b,0)/vetor.length).toFixed(2)); break;
    case 4: console.log('Ordenado:', [...vetor].sort((a,b)=>a-b).join(', ')); break;
    case 5: console.log('Vetor:', vetor.join(', ')); break;
    default: console.log('Opção inválida.');
  }
})();