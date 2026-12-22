
export const PRICES = { pen: 10, book: 120, bag: 450, bottle: 90 };
export const DISCOUNTS = { SAVE10: 10, FEST20: 20 };
export const lineTotal = ({ item, qty }) => PRICES[item] * qty;
export const applyCode = (total, code) => {
  if (DISCOUNTS[code] === undefined) {
    return null;
  }
  return total - (total * DISCOUNTS[code]) / 100;
};
export const countProducts = (node) => {
  if (node.children.length === 0) {
    return 1;
  }
  return node.children.reduce((total, child) => total + countProducts(child), 0);
};