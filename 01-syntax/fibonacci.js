let a = 0;
let b = 1;
for (let i = 0; i < 10; i++) {
  console.log(a);
  const next = a + b;
  a = b;
  b = next;
}
// function fib(Count){
//     let a = 0;
//     let b = 1;
//     for (let i = 0; i < Count; i++){
//         console.log(a)
//         const next = a + b;
//         a = b;
//         b = next;
//     }
// }
// fib(10);