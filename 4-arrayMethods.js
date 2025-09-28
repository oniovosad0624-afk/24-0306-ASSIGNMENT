const numbers = [1, 2, 3, 4, 5];

// map
const doubled = numbers.map(num => num * 2);

// filter
const evens = numbers.filter(num => num % 2 === 0);

// reduce
const sum = numbers.reduce((total, num) => total + num, 0);

console.log(doubled, evens, sum);