import { lineTotal, applyCode, countProducts } from "./carthelper.js";
const cart = [
  { item: "pen", qty: 5 },
  { item: "book", qty: 2 },
  { item: "bag", qty: 1 },
  { item: "bottle", qty: 3 },
];
const store = {
  name: "Store",
  children: [
    {
      name: "Stationery",
      children: [
        { name: "pen", children: [] },
        { name: "book", children: [] },
      ],
    },
    { name: "Bags", children: [{ name: "bag", children: [] }] },
  ],
};
for (const entry of cart) {
  const { item, qty } = entry;
  console.log(`${item} x${qty} = ${lineTotal(entry)} (pairs: ${Math.floor(qty / 2)})`);
}
const subtotal = cart.map(lineTotal).reduce((total, n) => total + n, 0);
console.log(`Subtotal: ${subtotal}`);
const expensive = cart.filter((e) => lineTotal(e) > 100).map((e) => e.item);
console.log("Expensive lines:", expensive);
for (const code of ["SAVE10", "FEST20", "BOGUS"]) {
  const final = applyCode(subtotal, code);
  if (final === null) {
    console.log(`${code} -> invalid code`);
  } else {
    console.log(`${code} -> ${final.toFixed(2)}`);
  }
}
let shipping;
if (subtotal >= 1000) {
  shipping = 0;
} else {
  shipping = 50;
}
console.log(`Shipping: ${shipping}`);
const newCart = [...cart, { item: "pen", qty: 1 }];
console.log(`Original cart: ${cart.length} lines, new cart: ${newCart.length} lines`);
console.log(`Products in store: ${countProducts(store)}`);