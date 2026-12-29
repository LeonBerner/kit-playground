export function total(items) {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

export function count(items) {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}
