import { Category } from "@/types";

export const categories: Category[] = [
  {
    id: "1",
    slug: "electronics",
    name: "Electronics",
    image: "/categories/electronics.jpg",
    description: "Quiet tech for focus, sound, and modern living.",
    productCount: 4,
  },
  {
    id: "2",
    slug: "kitchen",
    name: "Kitchen",
    image: "/categories/kitchen.jpg",
    description: "Tools and tableware for everyday cooking rituals.",
    productCount: 6,
  },
  {
    id: "3",
    slug: "home",
    name: "Home",
    image: "/categories/home.jpg",
    description: "Soft textures and calm pieces for intentional spaces.",
    productCount: 3,
  },
  {
    id: "4",
    slug: "bathroom",
    name: "Bathroom",
    image: "/categories/bathroom.jpg",
    description: "Spa-calm essentials for everyday comfort.",
    productCount: 2,
  },
  {
    id: "5",
    slug: "beauty",
    name: "Beauty",
    image: "/categories/beauty.jpg",
    description: "Clean formulas and rituals that feel considered.",
    productCount: 2,
  },
  {
    id: "6",
    slug: "gaming",
    name: "Gaming",
    image: "/categories/gaming.jpg",
    description: "Precision gear for immersive play.",
    productCount: 3,
  },
  {
    id: "7",
    slug: "office",
    name: "Office",
    image: "/categories/office.jpg",
    description: "Desk essentials that keep workspaces clear.",
    productCount: 2,
  },
  {
    id: "8",
    slug: "fashion",
    name: "Fashion",
    image: "/categories/fashion.jpg",
    description: "Understated accessories with lasting style.",
    productCount: 3,
  },
  {
    id: "9",
    slug: "baby",
    name: "Baby",
    image: "/categories/baby.jpg",
    description: "Thoughtful products for little ones.",
    productCount: 2,
  },
  {
    id: "10",
    slug: "sports",
    name: "Sports",
    image: "/categories/sports.jpg",
    description: "Gear for movement, recovery, and the outdoors.",
    productCount: 2,
  },
  {
    id: "11",
    slug: "pet",
    name: "Pet",
    image: "/categories/pet.jpg",
    description: "Comfort and care for the animals at home.",
    productCount: 1,
  },
  {
    id: "12",
    slug: "health",
    name: "Health",
    image: "/categories/health.jpg",
    description: "Simple tools that support everyday wellness.",
    productCount: 2,
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
