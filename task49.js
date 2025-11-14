// 49. Agrupar transações por categoria e incluir subtotal
function agruparPorCategoria(transacoes){
  const res = {};
  for(const t of transacoes){
    if(!res[t.categoria]) res[t.categoria] = { transacoes: [], subtotal: 0 };
    res[t.categoria].transacoes.push(t);
    res[t.categoria].subtotal += t.valor;
  }
  // arredondar subtotais
  for(const k of Object.keys(res)) res[k].subtotal = +res[k].subtotal.toFixed(2);
  return res;
}
const transacoes = [
  { id:1, valor:100.5, data:'2025-11-01', categoria:'Alimentação' },
  { id:2, valor:50, data:'2025-11-02', categoria:'Transporte' },
  { id:3, valor:25.75, data:'2025-11-03', categoria:'Alimentação' }
];
console.log(JSON.stringify(agruparPorCategoria(transacoes), null, 2));
