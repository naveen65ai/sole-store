export type Product = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  hoverImage?: string;
  price: number;
  compareAt?: number;
  pack: string;
  notes: string[];
  accent: string;
  rating: number;
  reviewCount: number;
  caffeine: string;
  sugar: string;
};

export const products: Product[] = [
  {
    id: "original-black",
    name: "Original Black",
    tagline: "Bold. Crisp. Unsweetened.",
    description:
      "Single-origin Colombian beans steeped cold for 18 hours and canned black. Zero sugar, smooth finish, and 250mg of citicoline with adaptogens for steady focus.",
    image: "/img/can-original.webp",
    price: 45.99,
    pack: "12-Pack · 335ml",
    notes: ["Single Origin", "Zero Sugar", "200mg Caffeine"],
    accent: "#d9ff3f",
    rating: 4.9,
    reviewCount: 2418,
    caffeine: "200mg",
    sugar: "0g",
  },
  {
    id: "toasted-vanilla",
    name: "Toasted Vanilla",
    tagline: "Warm vanilla bean, never syrupy.",
    description:
      "Roasted vanilla bean layered into rich Colombian cold brew. Lightly sweetened, plant-based, and crafted for early starts and deep work.",
    image: "/img/can-vanilla.webp",
    pack: "12-Pack · 335ml",
    price: 45.99,
    notes: ["Dairy-Free", "Lightly Sweet", "Real Vanilla"],
    accent: "#f0c987",
    rating: 4.8,
    reviewCount: 1932,
    caffeine: "200mg",
    sugar: "<5g",
  },
  {
    id: "smooth-mocha",
    name: "Smooth Mocha",
    tagline: "Velvety dark cocoa meets cold brew.",
    description:
      "Bittersweet Dutch cocoa blended into slow-steeped cold brew. Rich and dairy-free without the heavy sweetness, backed by our daily focus stack.",
    image: "/img/can-mocha.webp",
    price: 45.99,
    pack: "12-Pack · 335ml",
    notes: ["Dark Cocoa", "Dairy-Free", "Zero Crash"],
    accent: "#b98a5e",
    rating: 4.9,
    reviewCount: 1504,
    caffeine: "200mg",
    sugar: "<5g",
  },
  {
    id: "variety-pack",
    name: "The Full Set",
    tagline: "All three flavors, one case.",
    description:
      "Four Original Black, four Toasted Vanilla, and four Smooth Mocha cans in one 12-pack. Built for rotating through the week.",
    image: "/img/can-variety.webp",
    price: 47.99,
    compareAt: 54.99,
    pack: "12-Pack · 3 Flavors",
    notes: ["Best Seller", "3 Flavors", "Save 13%"],
    accent: "#d9ff3f",
    rating: 4.9,
    reviewCount: 3120,
    caffeine: "200mg",
    sugar: "0–5g",
  },
];
