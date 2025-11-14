// 46. Somar vendas por vendedor
function totalPorVendedor(transacoes){
  return transacoes.reduce((acc,t)=>{ acc[t.vendedor] = (acc[t.vendedor]||0) + t.valor; return acc; }, {});
}
const vendas = [
  { vendedor: 'Ana', valor: 100 },
  { vendedor: 'Pedro', valor: 200 },
  { vendedor: 'Ana', valor: 50 }
];
console.log('Totais por vendedor:', totalPorVendedor(vendas));
