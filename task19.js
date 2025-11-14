const readline=require('readline');
const rl = readline.createInterface({input:process.stdin,output:process.stdout});
const question = q => new Promise(res=> rl.question(q,res));
function validTime(h,m,s){if(h<0||h>23) return false; if(m<0||m>59) return false; if(s<0||s>59) return false; return true}
(async ()=>{
  const times = [];
  for(let i=0;i<5;i++){
    let valid=false;
    while(!valid){
      const raw = await question(`Digite o horário ${i+1} (HH:MM:SS): `);
      const parts = raw.trim().split(':');
      if(parts.length!==3){console.log('Formato inválido. Use HH:MM:SS'); continue}
      const h = Number(parts[0]), m = Number(parts[1]), s = Number(parts[2]);
      if(!validTime(h,m,s)){console.log('Horário inválido. Tente novamente.'); continue}
      times.push(`${String(h).padStart(2,'0')}.${String(m).padStart(2,'0')}.${String(s).padStart(2,'0')}`);
      valid=true;
    }
  }
  console.log('Horários validados:');
  times.forEach(t=>console.log(t));
  rl.close();
})();
