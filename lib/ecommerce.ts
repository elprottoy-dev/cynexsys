export const storeTemplates = [
  {
    slug: "linen-and-form",
    name: "Linen & Form",
    industry: "Fashion & lifestyle",
    headline: "Everyday pieces, made to last.",
    description: "An editorial storefront for fashion collections, accessories, and seasonal drops.",
    imageAlt: "Linen clothing in a minimalist boutique",
    style: { background: "#f7f2e9", ink: "#29231e", accent: "#714a35" },
    products: [
      { name: "Linen blazer", category: "Clothing", price: 3450 },
      { name: "Cotton overshirt", category: "Clothing", price: 1890 },
      { name: "Canvas tote", category: "Accessories", price: 790 },
      { name: "Woven scarf", category: "Accessories", price: 950 },
    ],
  },
  {
    slug: "harvest-pantry",
    name: "Harvest Pantry",
    industry: "Food & groceries",
    headline: "Good things for your pantry.",
    description: "A warm, category-led store for groceries, pantry essentials, and gift bundles.",
    imageAlt: "Glass jars of honey and mustard oil on a wooden counter",
    style: { background: "#fff1db", ink: "#38251c", accent: "#9b391f" },
    products: [
      { name: "Wildflower honey", category: "Pantry", price: 590 },
      { name: "Mustard oil", category: "Pantry", price: 440 },
      { name: "Kitchen essentials box", category: "Gift sets", price: 1490 },
      { name: "Tea and honey set", category: "Gift sets", price: 1120 },
    ],
  },
  {
    slug: "fern-house",
    name: "Fern House",
    industry: "Plants & home",
    headline: "Make room for green.",
    description: "A botanical storefront for indoor plants, pots, and growing supplies.",
    imageAlt: "Potted plants on a sunlit nursery bench",
    style: { background: "#eff4e9", ink: "#243527", accent: "#315a40" },
    products: [
      { name: "Monstera", category: "Indoor plants", price: 950 },
      { name: "Snake plant", category: "Indoor plants", price: 690 },
      { name: "Terracotta pot", category: "Accessories", price: 390 },
      { name: "Plant care kit", category: "Accessories", price: 790 },
    ],
  },
];

export type StoreTemplate = (typeof storeTemplates)[number];

export const commercePackages = [
  {
    slug: "launch",
    name: "Launch",
    bdt: "14,900",
    usd: "119",
    audience: "For a small business opening its first online store.",
    stack: "WordPress · WooCommerce",
    features: [
      "One responsive template with your brand colors and logo",
      "Setup for up to 20 products",
      "Cart, checkout, cash on delivery, and shipping zones",
      "Order dashboard and basic SEO setup",
    ],
  },
  {
    slug: "growth",
    name: "Growth",
    bdt: "29,900",
    usd: "239",
    audience: "For growing stores that need payments and better merchandising.",
    stack: "WordPress · WooCommerce · Payment gateway integration",
    features: [
      "Everything in Launch, with setup for up to 75 products",
      "Product variations, coupons, and customer accounts",
      "One supported payment gateway integration",
      "Analytics setup and one supported courier integration",
    ],
  },
  {
    slug: "custom",
    name: "Custom Store",
    bdt: "59,900",
    usd: "479",
    audience: "For businesses that need a tailored storefront and workflow.",
    stack: "Next.js · TypeScript · Tailwind CSS · Supabase/PostgreSQL",
    features: [
      "Custom storefront and responsive design",
      "Product catalog, cart, checkout, and order management",
      "Admin access for managing the catalog and orders",
      "Payment and shipping integrations scoped to your workflow",
    ],
  },
];
