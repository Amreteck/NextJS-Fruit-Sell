import type { Fruit } from "../types";

/**
 * Mock fruit catalogue. Do not import this file outside src/lib/data —
 * use the accessors in ./fruits.ts so a real database can replace it later.
 */
export const mockFruits: Fruit[] = [
  {
    id: "f-001",
    slug: "mangosteen",
    name: "Mangosteen",
    origin: "Thailand",
    description:
      "Thick purple rind around snow-white segments that taste sweet, tangy and lightly floral.",
    priceCents: 1299,
    unit: "lb",
    inStock: true,
    season: "May–Sep",
  },
  {
    id: "f-002",
    slug: "rambutan",
    name: "Rambutan",
    origin: "Malaysia",
    description:
      "Hairy red shell hiding a juicy, translucent flesh similar to lychee but creamier.",
    priceCents: 899,
    unit: "lb",
    inStock: true,
    season: "Jun–Oct",
  },
  {
    id: "f-003",
    slug: "durian",
    name: "Durian",
    origin: "Malaysia",
    description:
      "The famously pungent 'king of fruits', with rich custard-like flesh and notes of almond and caramel.",
    priceCents: 4999,
    unit: "each",
    inStock: true,
    season: "Jun–Aug",
  },
  {
    id: "f-004",
    slug: "dragon-fruit",
    name: "Dragon Fruit",
    origin: "Vietnam",
    description:
      "Vivid pink skin with mildly sweet, speckled flesh. Crisp and refreshing when chilled.",
    priceCents: 599,
    unit: "each",
    inStock: true,
    season: "Jun–Nov",
  },
  {
    id: "f-005",
    slug: "jabuticaba",
    name: "Jabuticaba",
    origin: "Brazil",
    description:
      "Grape-like berries that grow straight from the tree trunk, with a sweet, slightly tart taste.",
    priceCents: 2499,
    unit: "box",
    inStock: false,
    season: "Aug–Nov",
  },
  {
    id: "f-006",
    slug: "cherimoya",
    name: "Cherimoya",
    origin: "Peru",
    description:
      "Called the 'custard apple' for its creamy texture, tasting of banana, pineapple and vanilla.",
    priceCents: 799,
    unit: "each",
    inStock: true,
    season: "Nov–May",
  },
  {
    id: "f-007",
    slug: "salak",
    name: "Salak (Snake Fruit)",
    origin: "Indonesia",
    description:
      "Scaly brown skin that peels away to reveal crunchy lobes with a sweet, acidic, pineapple-like flavour.",
    priceCents: 1099,
    unit: "lb",
    inStock: true,
  },
  {
    id: "f-008",
    slug: "lychee",
    name: "Lychee",
    origin: "China",
    description:
      "Bumpy pink shell around fragrant, juicy white flesh with a rose-like sweetness.",
    priceCents: 999,
    unit: "lb",
    inStock: true,
    season: "May–Jul",
  },
  {
    id: "f-009",
    slug: "buddhas-hand",
    name: "Buddha's Hand",
    origin: "India",
    description:
      "A fingered citron with no pulp or juice, prized for its intensely fragrant zest.",
    priceCents: 1499,
    unit: "each",
    inStock: false,
    season: "Nov–Jan",
  },
  {
    id: "f-010",
    slug: "kiwano",
    name: "Kiwano (Horned Melon)",
    origin: "New Zealand",
    description:
      "Spiky orange shell filled with lime-green jelly that tastes like cucumber, banana and lime.",
    priceCents: 699,
    unit: "each",
    inStock: true,
  },
];
