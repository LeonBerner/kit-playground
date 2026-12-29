export function total(items, discount = 0) {
  if (!(discount >= 0 && discount <= 100)) {
    throw new RangeError(`The discount must be from 0 to 100, not ${discount}`);
  }
  const sum = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  return (sum * (100 - discount)) / 100;
}
