const factors = {
  m: 1,
  km: 1000,
  cm: 0.01,
  mm: 0.001,
  mile: 1609.344,
  ft: 0.3048,
  inch: 0.0254,
};
const round2 = (n) => Number(n.toFixed(2));

const convert = (value, from, to) => {
  if (factors[from] === undefined || factors[to] === undefined) {
    return null;
  }

  const metres = value * factors[from];
  return round2(metres / factors[to]);
};

console.log("1 km to m:", convert(1, "km", "m"));
console.log("5 km to mile:", convert(5, "km", "mile"));
console.log("100 cm to m:", convert(100, "cm", "m"));
console.log("1 mile to km:", convert(1, "mile", "km"));
console.log("12 inch to ft:", convert(12, "inch", "ft"));
console.log("6 ft to cm:", convert(6, "ft", "cm"));
console.log("10 m to ft:", convert(10, "m", "ft"));
console.log("5 km to grtrh:", convert(5, "km", "lrth"));