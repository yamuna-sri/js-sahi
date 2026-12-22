import { isEven, square, isPrime } from "./helper.js";

const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

console.log("evens:", numbers.filter(isEven));
console.log("squares:", numbers.map(square));
console.log("primes:", numbers.filter(isPrime));