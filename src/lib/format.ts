import type { FruitUnit } from "./types";

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

/** Formats integer cents as a price per unit, e.g. "$4.99 / lb". */
export function formatPrice(priceCents: number, unit: FruitUnit): string {
  return `${usd.format(priceCents / 100)} / ${unit}`;
}
