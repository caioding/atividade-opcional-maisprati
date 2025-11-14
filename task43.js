// 43. Mesclar obj1 e obj2 com precedência para obj2
function mergePrefer(obj1, obj2){
  return { ...obj1, ...obj2 };
}
const obj1 = { a:1, b:2, c:3 };
const obj2 = { b:20, d:4 };
console.log('Resultado da mesclagem:', mergePrefer(obj1,obj2));
