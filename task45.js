// 45. Contar ocorrências de strings em um array
function contarOcorrencias(arr){
  return arr.reduce((acc, s)=>{ acc[s] = (acc[s]||0)+1; return acc; }, {});
}
const arr = ['maçã','banana','maçã','laranja','banana','maçã'];
console.log('Contagem:', contarOcorrencias(arr));
