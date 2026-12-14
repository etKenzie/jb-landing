export const categories = [
  "Seafood",
  "Meat & Poultry",
  "Ready to Cook",
  "Vegetables",
  "Dairy & Bakery",
] as const;

export type Category = (typeof categories)[number];

export type Product = {
  slug: string;
  name: string;
  category: Category;
  summary: string;
  details: string;
  pack: string;
  unit: string;
  storage: string;
  featured?: boolean;
};

export const categoryStyles: Record<
  Category,
  { panel: string; chip: string }
> = {
  Seafood: {
    panel: "bg-sky-100 text-sky-950",
    chip: "bg-sky-100 text-sky-950",
  },
  "Meat & Poultry": {
    panel: "bg-rose-100 text-rose-950",
    chip: "bg-rose-100 text-rose-950",
  },
  "Ready to Cook": {
    panel: "bg-amber-100 text-amber-950",
    chip: "bg-amber-100 text-amber-950",
  },
  Vegetables: {
    panel: "bg-emerald-100 text-emerald-950",
    chip: "bg-emerald-100 text-emerald-950",
  },
  "Dairy & Bakery": {
    panel: "bg-orange-100 text-orange-950",
    chip: "bg-orange-100 text-orange-950",
  },
};

export const products: Product[] = [
  {
    slug: "dory-fillet",
    name: "Dory Fillet",
    category: "Seafood",
    summary: "Boneless fillet, individually quick frozen for line cooking.",
    details:
      "A kitchen staple for grilling, battering, or steaming. Packed boneless so prep stays fast during service.",
    pack: "10 kg carton",
    unit: "Carton",
    storage: "-18°C",
    featured: true,
  },
  {
    slug: "vannamei-shrimp",
    name: "Vannamei Shrimp",
    category: "Seafood",
    summary: "Peeled and deveined shrimp for stir-fry, pasta, and dim sum.",
    details:
      "Sized for consistent portions. Keep frozen until the ticket fires, then thaw under refrigeration.",
    pack: "1 kg bag, 10 per carton",
    unit: "Carton",
    storage: "-18°C",
    featured: true,
  },
  {
    slug: "squid-rings",
    name: "Squid Rings",
    category: "Seafood",
    summary: "Cleaned rings ready for flour, fryer, or seafood mix.",
    details:
      "Pre-cut rings reduce prep on fried platters and mixed seafood dishes.",
    pack: "1 kg bag, 10 per carton",
    unit: "Carton",
    storage: "-18°C",
  },
  {
    slug: "chicken-cuts",
    name: "Chicken Cuts",
    category: "Meat & Poultry",
    summary: "Mixed cuts for soup, grill, and rice plates.",
    details:
      "Portioned chicken for high-volume kitchens. Specify cut preference when you place the order.",
    pack: "10 kg carton",
    unit: "Carton",
    storage: "-18°C",
    featured: true,
  },
  {
    slug: "beef-slices",
    name: "Beef Slices",
    category: "Meat & Poultry",
    summary: "Thin slices for hotpot, stir-fry, and noodle bowls.",
    details:
      "Even slices that cook quickly. Designed for service, not for long dry-aging displays.",
    pack: "1 kg pack, 10 per carton",
    unit: "Carton",
    storage: "-18°C",
    featured: true,
  },
  {
    slug: "beef-sausage",
    name: "Beef Sausage",
    category: "Meat & Poultry",
    summary: "Cooked sausage links for breakfast lines and kids' menus.",
    details:
      "Heat and serve. Useful as a side, a topping, or a grab-and-go breakfast item.",
    pack: "1 kg pack, 8 per carton",
    unit: "Carton",
    storage: "-18°C",
  },
  {
    slug: "chicken-nuggets",
    name: "Chicken Nuggets",
    category: "Ready to Cook",
    summary: "Breaded nuggets that go straight from freezer to fryer.",
    details:
      "A reliable kids' and sharing item. Fry from frozen so the crust stays crisp.",
    pack: "1 kg bag, 10 per carton",
    unit: "Carton",
    storage: "-18°C",
    featured: true,
  },
  {
    slug: "dimsum-mix",
    name: "Dim Sum Mix",
    category: "Ready to Cook",
    summary: "Assorted steamed dumplings for dim sum service and banquets.",
    details:
      "Steam from frozen. The mix is built for shared plates and set menus.",
    pack: "40 pcs per tray",
    unit: "Tray",
    storage: "-18°C",
  },
  {
    slug: "straight-cut-fries",
    name: "Straight-Cut Fries",
    category: "Vegetables",
    summary: "Classic fries with a finish that holds under a heat lamp.",
    details:
      "Fry from frozen. A high-turn side for burgers, steak, and fried chicken.",
    pack: "2.5 kg bag, 4 per carton",
    unit: "Carton",
    storage: "-18°C",
    featured: true,
  },
  {
    slug: "mixed-vegetables",
    name: "Mixed Vegetables",
    category: "Vegetables",
    summary: "Carrot, corn, and peas for rice, soup, and staff meals.",
    details:
      "Blanched and frozen. A fast way to add vegetables without daily prep.",
    pack: "1 kg bag, 10 per carton",
    unit: "Carton",
    storage: "-18°C",
  },
  {
    slug: "mozzarella-shred",
    name: "Shredded Mozzarella",
    category: "Dairy & Bakery",
    summary: "Shredded mozzarella for pizza, pasta bakes, and toast.",
    details:
      "Free-flow shred that melts evenly. Keep sealed after the bag is opened.",
    pack: "2 kg bag",
    unit: "Bag",
    storage: "-18°C",
  },
  {
    slug: "puff-pastry",
    name: "Puff Pastry Sheets",
    category: "Dairy & Bakery",
    summary: "Ready sheets for pies, sausage rolls, and banquet pastry.",
    details:
      "Thaw in the chiller, then bake. Useful when the pastry section is short-staffed.",
    pack: "10 sheets per pack",
    unit: "Pack",
    storage: "-18°C",
  },
];

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function getFeaturedProducts() {
  return products.filter((product) => product.featured);
}

export function getRelatedProducts(product: Product, limit = 3) {
  return products
    .filter(
      (item) => item.category === product.category && item.slug !== product.slug
    )
    .slice(0, limit);
}
