export function total(items) {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

const STANDARD_FEE = 4900;
const SHIP_FEE = 2900;
const FREE_DELIVERY_FROM = 50000;

function delivery(items, code) {
  if (code !== undefined && code !== "SHIP") throw new Error("unknown code");
  if (items.length === 0 || total(items) >= FREE_DELIVERY_FROM) {
    return { name: "free", fee: 0 };
  }
  return code === "SHIP"
    ? { name: "ship", fee: SHIP_FEE }
    : { name: "standard", fee: STANDARD_FEE };
}

export function withDelivery(items, code) {
  return total(items) + delivery(items, code).fee;
}

export function deliveryName(items, code) {
  return delivery(items, code).name;
}
