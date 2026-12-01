import type { Fruit } from "@/lib/types";
import { FruitCard } from "./FruitCard";
import styles from "./FruitList.module.css";

type FruitListProps = {
  fruits: Fruit[];
};

export function FruitList({ fruits }: FruitListProps) {
  if (fruits.length === 0) {
    return <p className={styles.empty}>No fruit available.</p>;
  }

  return (
    <ul className={styles.list}>
      {fruits.map((fruit) => (
        <li key={fruit.id}>
          <FruitCard fruit={fruit} />
        </li>
      ))}
    </ul>
  );
}
