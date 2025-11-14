// Matriz identidade 7x7
const n = 7;
const MI = Array.from({length:n}, (_,i)=>
  Array.from({length:n}, (_,j)=> (i===j?1:0))
);
console.log('Matriz Identidade 7x7:');
MI.forEach(row=>console.log(row.join(' ')));