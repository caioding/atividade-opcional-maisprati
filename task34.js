// Gera matriz 50x50 e multiplica cada linha pelo elemento da diagonal principal daquela linha
const n=50;
const M = Array.from({length:n}, ()=> Array.from({length:n}, ()=> +(Math.random()*10).toFixed(2)));
const resultado = M.map((row,i)=> row.map(v=> +(v * M[i][i]).toFixed(2)));
console.log('Matriz 50x50 gerada. Para não poluir o console, mostrarei as primeiras 3 linhas:');
resultado.slice(0,3).forEach(r=>console.log(r.slice(0,10).join(', ') + (r.length>10? ', ...':'')));
