numbers = [1, 2, 3, 4, 5, 6, 7, 82];
let sum = 0;
let min = numbers[0];
let max = numbers[0];
for (let i = 0; i < numbers.length; i ++){
    sum = sum + numbers[i];
    if (numbers[i] < min){
        min = numbers[i];
    }
    if (numbers[i] > max){
        max = numbers[i];
    }
}
const average = sum /numbers.length;
console.log(sum);
console.log(min);
console.log(max);
console.log(average);