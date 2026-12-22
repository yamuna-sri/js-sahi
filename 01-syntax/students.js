const students = {
  Asha: [78, 85, 92],
  Ravi: [55, 62, 48],
  Meena: [90, 95, 88],
  Kiran: [35, 40, 29],
};
const sum = (nums) => nums.reduce((total, n) => total + n, 0);
const average = (nums) => sum(nums) / nums.length;
const grade = (avg) => {
  if (avg >= 90) {
    return "A";
  } else if (avg >= 75) {
    return "B";
  } else if (avg >= 60) {
    return "C";
  } else if (avg >= 40) {
    return "D";
  } else {
    return "F";
  }
};
const passed = [];
for (const [name, marks] of Object.entries(students)) {
  const avg = average(marks);
  console.log(
    `${name}: avg ${avg.toFixed(2)}, highest ${Math.max(...marks)}, lowest ${Math.min(...marks)}, grade ${grade(avg)}`
  );
  if (avg >= 40) {
    passed.push(name);
  }
}
console.log("Passed:", passed);
const allMarks = Object.values(students).flat();
console.log("Class average:", Number(average(allMarks).toFixed(2)));