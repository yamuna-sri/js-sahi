const numbers = [1, 2, 4, 5, 768];
const isEven = (n) => n % 2 === 0;
const square = (n) => n * n;
const double = (n) => n * 2;
console.log(numbers.filter(isEven))
console.log(numbers.map(square))
console.log(numbers.map(double))
const isPrime = (n) => {
  if (n < 2) {
    return false;
  }

  for (let d = 2; d <= Math.sqrt(n); d++) {
    if (n % d === 0) {
      return false;
    }
  }

  return true;
};
console.log("primes up to 10:", [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].filter(isPrime));
