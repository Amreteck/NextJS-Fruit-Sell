import type { Fruit } from "../types";
import { mockFruits } from "./fruits.mock";

/**
 * The only data entry point for fruit. These functions are async so that
 * swapping the mock for a real database only changes this file.
 */

export async function getFruits(): Promise<Fruit[]> {
  return mockFruits;
}

export async function getFruitBySlug(slug: string): Promise<Fruit | undefined> {
  return mockFruits.find((fruit) => fruit.slug === slug);
}
