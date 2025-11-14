// Mostra os 10 primeiros elementos da sequência de Fibonacci em uma única linha limpa
const fib = [1,1];
while(fib.length<10) fib.push(fib[fib.length-1]+fib[fib.length-2]);
process.stdout.write('Sequência Fibonacci (10 primeiros): ' + fib.join(', ') + '\n');