let a = 0;
let b = 1;
for (let i = 0; i < 10; i++) {
  console.log(a);
  const next = a + b;
  a = b;
  b = next;
}
// let a = 0;
// let b = 0;
// for (let i = 0; i < 10; i++) {
//     console.log(a);
//     const next = a + b;
//     a = b;
//     b = next;
// }