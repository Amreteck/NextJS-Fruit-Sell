export type FruitUnit = "each" | "lb" | "box";

export type Fruit = {
  id: string;
  /** URL-safe identifier, for future /fruits/[slug] pages. */
  slug: string;
  name: string;
  /** Country or region of origin. */
  origin: string;
  description: string;
  /** Price in integer cents. Format with formatPrice() at render time. */
  priceCents: number;
  unit: FruitUnit;
  inStock: boolean;
  imageUrl?: string;
  /** Peak season, e.g. "May–Sep". */
  season?: string;
};
