import type { Fruit } from "@/lib/types";
import { FruitCard } from "./FruitCard";

type FruitListProps = {
  fruits: Fruit[];
};

export function FruitList({ fruits }: FruitListProps) {
  if (fruits.length === 0) {
    return <p>No fruit available.</p>;
  }

  return (
    <ul>
      {fruits.map((fruit) => (
        <li key={fruit.id}>
          <FruitCard fruit={fruit} />
        </li>
      ))}
    </ul>
  );
}
