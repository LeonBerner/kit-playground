export function total(items, code) {
  const sum = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  if (code === undefined) return sum;
  if (code !== "SAVE10") throw new Error("unknown discount code");
  return Math.floor((sum * 90) / 100);
}
