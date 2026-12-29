const format = new Intl.NumberFormat("nb-NO", { style: "currency", currency: "NOK" });

export function price(cents) {
  if (cents === 0) return "gratis";
  return format.format(cents / 100);
}
