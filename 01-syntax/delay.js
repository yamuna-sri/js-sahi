export const delay = (ms) => {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
};
console.log("start");
delay(1).then(() => {
  console.log("1 mseconds later");
});
console.log("end");