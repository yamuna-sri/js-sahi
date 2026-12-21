const numbers = [4, 8, 15, 16, 23, 42];
const sum = numbers.reduce(function (total, current) {
  return total + current;
}, 0);
const min = numbers.reduce(function (smallest, current) {
  return Math.min(smallest, current);
}, numbers[0]);
const max = numbers.reduce(function (biggest, current) {
  return Math.max(biggest, current);
}, numbers[0]);
const average = sum / numbers.length;
console.log("sum:", sum);
console.log("average:", average);
console.log("min:", min);
console.log("max:", max);