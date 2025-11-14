const readline=require('readline');
const rl = readline.createInterface({input:process.stdin,output:process.stdout});
const question = q => new Promise(res=> rl.question(q,res));
function pcChoice(){return ['Pedra','Papel','Tesoura'][Math.floor(Math.random()*3)];}
function normalize(input){
  const s = input.trim().toLowerCase();
  if(['pedra','p','r','rock'].includes(s)) return 'Pedra';
  if(['papel','pa','paper'].includes(s)) return 'Papel';
  if(['tesoura','t','scissors'].includes(s)) return 'Tesoura';
  return null;
}
function result(user,pc){
  if(user===pc) return 'Empate';
  if((user==='Pedra'&&pc==='Tesoura')||(user==='Papel'&&pc==='Pedra')||(user==='Tesoura'&&pc==='Papel')) return 'Você venceu!';
  return 'Computador venceu!';
}
(async ()=>{
  const raw = await question('Escolha Pedra, Papel ou Tesoura: ');
  const u = normalize(raw);
  if(!u){ console.log('Entrada inválida. Use Pedra, Papel ou Tesoura.'); rl.close(); return; }
  const p = pcChoice();
  console.log(`Computador: ${p}`);
  console.log(result(u,p));
  rl.close();
})();