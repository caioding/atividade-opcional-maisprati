// Gera matriz M[12][13] e divide cada linha pelo maior elemento em módulo da linha
const rows=12, cols=13;
const M = Array.from({length:rows}, ()=> Array.from({length:cols}, ()=> (Math.random()*200-100).toFixed(2))).map(r=>r.map(Number));
const Mmod = M.map(row=>{
  const maxAbs = Math.max(...row.map(x=>Math.abs(x)));
  if(maxAbs===0) return row.slice();
  return row.map(x=>+(x/maxAbs).toFixed(4));
});
console.log('Matriz original (12x13) — primeiras 3 linhas mostradas:');
M.slice(0,3).forEach(r=>console.log(r.slice(0,10).join(', ') + (r.length>10? ', ...':'')));
console.log('\nMatriz modificada (cada linha dividida pelo maior elemento em módulo) — primeiras 3 linhas:');
Mmod.slice(0,3).forEach(r=>console.log(r.slice(0,10).join(', ') + (r.length>10? ', ...':'')));
