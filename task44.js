// 44. Contar quantas propriedades do tipo string existem em um objeto
function contarStrings(obj){
  let count=0;
  for(const k of Object.keys(obj)) if(typeof obj[k] === 'string') count++;
  return count;
}
const exemplo = { a: 'x', b: 2, c: 'y', d: [1,2], e: 'z' };
console.log('Quantidade de propriedades string:', contarStrings(exemplo));
