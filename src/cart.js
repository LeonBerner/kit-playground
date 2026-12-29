export function total(items) {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

export function products(items) {
  return items.filter((item) => item.quantity > 0).length;
}
