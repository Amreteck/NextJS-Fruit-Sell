import { FruitList } from "@/components/FruitList";
import { getFruits } from "@/lib/data/fruits";

export default async function HomePage() {
  const fruits = await getFruits();

  return (
    <main>
      <h1>Exotic Fruits</h1>
      <p>Rare and exotic fruits from around the world.</p>
      <FruitList fruits={fruits} />
    </main>
  );
}
