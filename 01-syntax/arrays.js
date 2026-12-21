const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
function isEven(n) {
    return n % 2 === 0;
}
function square(n) {
    return n * n;
}
const even = numbers.filter(isEven);
const squares = numbers.map(square);
const evenSquare = numbers.filter(isEven).map(square);
console.log(numbers);
console.log(squares);
console.log(evenSquare)
console.log(even)