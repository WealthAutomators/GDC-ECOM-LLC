import {
  Feature,
  HeroSlide,
  PromoBanner,
} from "@/types";

export const heroSlides: HeroSlide[] = [
  {
    id: "1",
    image: "/hero/hero-1.jpg",
    headline: "Less Clutter.\nMore Living.",
    description:
      "Premium products thoughtfully selected for modern homes, workspaces and everyday life.",
    ctaText: "Shop Now",
    ctaLink: "/shop",
    secondaryCtaText: "Explore Collection",
    secondaryCtaLink: "/categories",
  },
];

export const features: Feature[] = [
  {
    id: "1",
    icon: "star",
    title: "Thoughtful Curation",
    description: "Every product is selected for quality, design, and lasting everyday value.",
  },
  {
    id: "2",
    icon: "truck",
    title: "Fast Shipping",
    description: "Free shipping on orders over $75. Most orders arrive in 3–5 business days.",
  },
  {
    id: "3",
    icon: "shield",
    title: "Secure Checkout",
    description: "Your payment details are protected with industry-standard encryption.",
  },
  {
    id: "4",
    icon: "rotate",
    title: "Easy Returns",
    description: "Hassle-free 30-day returns on most items. We make it simple.",
  },
];

export const featuredCollections = [
  {
    id: "1",
    title: "Modern Home",
    subtitle: "Spaces that feel calm and intentional",
    href: "/categories/home",
    image: "/categories/home.jpg",
  },
  {
    id: "2",
    title: "Work Essentials",
    subtitle: "Tools for focused, beautiful work",
    href: "/categories/office",
    image: "/categories/office.jpg",
  },
  {
    id: "3",
    title: "Daily Favorites",
    subtitle: "The pieces you reach for every day",
    href: "/shop",
    image: "/categories/kitchen.jpg",
  },
];

export const dealsEndTime = new Date(Date.now() + 1000 * 60 * 60 * 18).toISOString();

export const homepageDealsSlugs = [
  "wireless-earbuds",
  "electric-kettle",
  "air-fryer",
  "linen-duvet-cover",
  "bath-towel-set",
  "wireless-charger-stand",
] as const;

export const homepageTrendingSlugs = [
  "wireless-earbuds",
  "bluetooth-speaker",
  "ceramic-dinner-plates",
  "yoga-mat",
  "standing-desk-lamp",
  "cashmere-scarf",
  "portable-blender",
  "stoneware-planter",
] as const;

export const homepageBestsellerSlugs = [
  "wireless-earbuds",
  "bluetooth-speaker",
  "bath-towel-set",
  "yoga-mat",
  "air-fryer",
  "coffee-grinder",
  "dog-bed",
  "electric-kettle",
] as const;

export const homepageFeaturedSlugs = [
  "linen-duvet-cover",
  "wireless-earbuds",
  "ceramic-dinner-plates",
  "standing-desk-lamp",
  "air-fryer",
  "cashmere-scarf",
  "yoga-mat",
  "stoneware-planter",
] as const;

export const homepageNewArrivalSlugs = [
  "linen-duvet-cover",
  "matte-phone-stand",
  "oak-cutlery-set",
  "brass-desk-organizer",
  "silk-pillowcase-set",
  "hiking-daypack",
] as const;

export const promotionalBanner: PromoBanner = {
  id: "1",
  title: "Designed Around Real Life.",
  description:
    "Quality products that fit seamlessly into your everyday routine.",
  buttonText: "Discover More",
  buttonLink: "/shop",
  image: "/banners/featured.jpg",
};

export const featuredCollection = {
  title: "Featured Products",
  description:
    "Hand-picked favorites across electronics, home, beauty, and more.",
  bannerImage: "/banners/featured.jpg",
  categorySlug: "electronics",
};

export const bestSellerTabs = [
  { label: "All", slug: "all" },
  { label: "Electronics", slug: "electronics" },
  { label: "Kitchen", slug: "kitchen" },
  { label: "Home", slug: "home" },
  { label: "Beauty", slug: "beauty" },
];

export const newsletter = {
  title: "Stay Updated.",
  description:
    "Receive exclusive product launches and seasonal offers.",
  placeholder: "Enter your email address",
  buttonText: "Subscribe",
};

export const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];

export const aboutSection = {
  title: "Made for how you live.",
  description:
    "GDC ECOM LLC curates quiet, enduring products for modern homes and workspaces. We believe beauty belongs in the everyday — in the mug you reach for each morning, the lamp on your desk, the tools that make life feel a little more intentional.",
  checklist: [
    "Curated selection across every category",
    "Design-led products at everyday prices",
    "Fast, reliable shipping nationwide",
    "Dedicated customer support team",
  ],
  buttonText: "Our Story",
  buttonLink: "/about",
  image: "/banners/about.jpg",
};

export const lifestyleBanner = {
  title: "Designed Around Real Life.",
  description: "Quality products that fit seamlessly into your everyday routine.",
  buttonText: "Discover More",
  buttonLink: "/shop",
  image: "/banners/featured.jpg",
};
