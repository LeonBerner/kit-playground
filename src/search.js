export function search(products, text) {
  const wanted = text.trim().toLowerCase();
  return products.filter((product) => product.name.toLowerCase().includes(wanted));
}
