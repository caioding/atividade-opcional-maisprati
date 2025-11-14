// 48. Combinar dois inventários somando quantidades de itens iguais
function combinarInventarios(invA, invB){
  const res = { ...invA };
  for(const k of Object.keys(invB)) res[k] = (res[k]||0) + invB[k];
  return res;
}
const inventarioLojaA = { caneta: 10, caderno: 5 };
const inventarioLojaB = { caneta: 3, borracha: 7 };
console.log('Inventário combinado:', combinarInventarios(inventarioLojaA, inventarioLojaB));
