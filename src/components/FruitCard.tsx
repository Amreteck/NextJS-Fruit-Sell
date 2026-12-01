import type { Fruit } from "@/lib/types";
import { formatPrice } from "@/lib/format";
import styles from "./FruitCard.module.css";

type FruitCardProps = {
  fruit: Fruit;
};

export function FruitCard({ fruit }: FruitCardProps) {
  return (
    <article className={styles.card} data-in-stock={fruit.inStock}>
      <div className={styles.swatch} aria-hidden="true">
        {fruit.name.charAt(0)}
      </div>
      <div className={styles.body}>
        <div className={styles.top}>
          <h2 className={styles.name}>{fruit.name}</h2>
          <p className={styles.price}>
            {formatPrice(fruit.priceCents, fruit.unit)}
          </p>
        </div>
        <div className={styles.metaRow}>
          <p className={styles.meta}>
            {fruit.origin}
            {fruit.season && <> · In season {fruit.season}</>}
          </p>
          {!fruit.inStock && (
            <span className={styles.badgeOut}>Out of stock</span>
          )}
        </div>
        <p className={styles.description}>{fruit.description}</p>
      </div>
    </article>
  );
}
