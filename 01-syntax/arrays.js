const numbers = [11, 22, 3, 4, 5, 6, 7, 8, 9, 10];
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
console.log("even:", even);


// destructuring and rest
const [first, second, ...others] = numbers;
console.log(`first: ${first}, second: ${second}`);
console.log("others:", others);

// spread: new array with extra items
const moreNumbers = [...numbers, 7, 8];
console.log("more:", moreNumbers);

// rest parameters: a function that takes any number of inputs
const addAll = (...nums) => nums.reduce((total, n) => total + n, 0);
console.log(`addAll(1, 2, 3, 4) = ${addAll(1, 2, 3, 4)}`);