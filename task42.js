// 42. Filtrar propriedades que sejam arrays
const dados = {
  nome: 'Maria',
  idade: 28,
  notas: [8, 9, 10],
  hobbies: ['ler','cozinhar'],
  endereco: { cidade: 'SP' },
  telefones: ['1111-1111']
};
function apenasArrays(obj){
  const res = {};
  for(const k of Object.keys(obj)) if(Array.isArray(obj[k])) res[k]=obj[k];
  return res;
}
console.log('Propriedades que são arrays:');
console.log(apenasArrays(dados));
