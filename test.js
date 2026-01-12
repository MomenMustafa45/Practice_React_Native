let counter = 0;

console.time('Execution Time');

function incrementCounter() {
  counter++;
  return counter;
}

for (let i = 0; i < 1000000; i++) {
  incrementCounter();
}

console.log(counter, 'with jit');
console.timeEnd('Execution Time');
