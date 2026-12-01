import type { Fruit } from "@/lib/types";
import { formatPrice } from "@/lib/format";

type FruitCardProps = {
  fruit: Fruit;
};

export function FruitCard({ fruit }: FruitCardProps) {
  return (
    <article>
      <h2>{fruit.name}</h2>
      <p>Origin: {fruit.origin}</p>
      <p>{formatPrice(fruit.priceCents, fruit.unit)}</p>
      {fruit.season && <p>Season: {fruit.season}</p>}
      <p>{fruit.description}</p>
      {!fruit.inStock && (
        <p>
          <strong>Out of stock</strong>
        </p>
      )}
    </article>
  );
}
