export function isEmpty(items) {
  return items.reduce((sum, item) => sum + item.quantity, 0) === 0;
}
