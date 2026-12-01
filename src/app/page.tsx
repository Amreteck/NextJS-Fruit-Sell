import { FruitList } from "@/components/FruitList";
import { getFruits } from "@/lib/data/fruits";
import styles from "./page.module.css";

export default async function HomePage() {
  const fruits = await getFruits();

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>Fresh from the tropics</p>
        <h1 className={styles.title}>
          <span className={styles.titleHighlight}>Exotic</span> Fruits
        </h1>
        <p className={styles.intro}>
          Rare and exotic fruits from around the world.
        </p>
      </header>
      <FruitList fruits={fruits} />
    </main>
  );
}
