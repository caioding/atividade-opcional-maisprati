// 47. Transformar um objeto aplicando uma função a cada propriedade
function mapObject(obj, fn){
  const res = {};
  for(const k of Object.keys(obj)) res[k] = fn(obj[k], k, obj);
  return res;
}
const entrada = { a:1, b:2, c:3 };
const dobrado = mapObject(entrada, v => v*2);
console.log('Entrada:', entrada);
console.log('Transformado:', dobrado);
