// Preenche um vetor de 15 posições com os primeiros 15 elementos da sequência de Fibonacci
const fib = [1,1];
while(fib.length<15) fib.push(fib[fib.length-1]+fib[fib.length-2]);
console.log('Vetor Fibonacci (15 primeiros elementos):');
console.log(fib.join(', '));
