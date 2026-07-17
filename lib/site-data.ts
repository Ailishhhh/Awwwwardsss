export type Collection = {
  slug: string;
  name: string;
  index: string;
  ethos: string;
  image: string;
  overture: string;
  next: string;
};

export type Product = {
  slug: string;
  collection: string;
  name: string;
  intent: string;
  price: number;
  priceLabel: string;
  image: string;
  detail: string;
  styled: string;
  sizes: string[];
  material: string;
  weight: string;
  origin: string;
};

const unsplash = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=2400&q=84`;

export const collections: Collection[] = [
  {
    slug: "presence",
    name: "Presence",
    index: "01",
    ethos: "For the room that notices before you speak.",
    image: unsplash("photo-1529139574466-a303027c1d8b"),
    overture: unsplash("photo-1469334031218-e382a71b716b"),
    next: "gravity",
  },
  {
    slug: "gravity",
    name: "Gravity",
    index: "02",
    ethos: "Weight, cut into a silhouette.",
    image: unsplash("photo-1490481651871-ab68de25d43d"),
    overture: unsplash("photo-1539109136881-3be0616acf4b"),
    next: "after-dark",
  },
  {
    slug: "after-dark",
    name: "After Dark",
    index: "03",
    ethos: "Quiet forms for the hours without witnesses.",
    image: unsplash("photo-1483985988355-763728e1935b"),
    overture: unsplash("photo-1517841905240-472988babdf9"),
    next: "presence",
  },
];

export const products: Product[] = [
  {
    slug: "the-monument",
    collection: "presence",
    name: "The Monument",
    intent: "For taking up the space you were told to shrink from.",
    price: 240,
    priceLabel: "£240",
    image: unsplash("photo-1529139574466-a303027c1d8b"),
    detail: unsplash("photo-1523381210434-271e8be1f52b"),
    styled: unsplash("photo-1469334031218-e382a71b716b"),
    sizes: ["XS", "S", "M", "L", "XL"],
    material: "Long-staple cotton, compact-spun for density and a dry, architectural hand.",
    weight: "480 GSM",
    origin: "Cut and finished in London",
  },
  {
    slug: "the-silence",
    collection: "presence",
    name: "The Silence",
    intent: "A soft structure that asks for nothing and changes everything.",
    price: 195,
    priceLabel: "£195",
    image: unsplash("photo-1539109136881-3be0616acf4b"),
    detail: unsplash("photo-1523381294911-8d3cead13475"),
    styled: unsplash("photo-1490481651871-ab68de25d43d"),
    sizes: ["XS", "S", "M", "L", "XL"],
    material: "Brushed loopback cotton with a surface kept intentionally honest.",
    weight: "420 GSM",
    origin: "Milled in Portugal",
  },
  {
    slug: "the-shoulder",
    collection: "presence",
    name: "The Shoulder",
    intent: "A line that holds its own architecture.",
    price: 285,
    priceLabel: "£285",
    image: unsplash("photo-1517841905240-472988babdf9"),
    detail: unsplash("photo-1523381210434-271e8be1f52b"),
    styled: unsplash("photo-1529139574466-a303027c1d8b"),
    sizes: ["S", "M", "L", "XL"],
    material: "Dense cotton fleece, reinforced through the shoulder and left fluid at the hem.",
    weight: "520 GSM",
    origin: "Made in England",
  },
  {
    slug: "the-fall",
    collection: "gravity",
    name: "The Fall",
    intent: "Built for the moment fabric becomes movement.",
    price: 320,
    priceLabel: "£320",
    image: unsplash("photo-1490481651871-ab68de25d43d"),
    detail: unsplash("photo-1523381294911-8d3cead13475"),
    styled: unsplash("photo-1469334031218-e382a71b716b"),
    sizes: ["XS", "S", "M", "L"],
    material: "Double-faced cotton twill that holds the body, then releases with each step.",
    weight: "460 GSM",
    origin: "Woven in Italy",
  },
  {
    slug: "the-weight",
    collection: "gravity",
    name: "The Weight",
    intent: "Not heavy for effect. Heavy because honesty has mass.",
    price: 360,
    priceLabel: "£360",
    image: unsplash("photo-1469334031218-e382a71b716b"),
    detail: unsplash("photo-1523381210434-271e8be1f52b"),
    styled: unsplash("photo-1539109136881-3be0616acf4b"),
    sizes: ["S", "M", "L", "XL"],
    material: "Compact brushed cotton with a deep pile and deliberate, weighted drape.",
    weight: "600 GSM",
    origin: "Finished in London",
  },
  {
    slug: "the-shadow",
    collection: "after-dark",
    name: "The Shadow",
    intent: "The shape that remains after the light moves on.",
    price: 275,
    priceLabel: "£275",
    image: unsplash("photo-1483985988355-763728e1935b"),
    detail: unsplash("photo-1523381294911-8d3cead13475"),
    styled: unsplash("photo-1517841905240-472988babdf9"),
    sizes: ["XS", "S", "M", "L", "XL"],
    material: "Garment-dyed cotton jersey, washed down until the black feels lived rather than faded.",
    weight: "450 GSM",
    origin: "Dyed in Portugal",
  },
  {
    slug: "the-arc",
    collection: "gravity",
    name: "The Arc",
    intent: "A curved line held against the pull of the earth.",
    price: 295,
    priceLabel: "£295",
    image: unsplash("photo-1517841905240-472988babdf9"),
    detail: unsplash("photo-1523381210434-271e8be1f52b"),
    styled: unsplash("photo-1490481651871-ab68de25d43d"),
    sizes: ["XS", "S", "M", "L", "XL"],
    material: "Interlock cotton engineered with enough body to hold its line without stiffness.",
    weight: "500 GSM",
    origin: "Made in England",
  },
  {
    slug: "the-veil",
    collection: "after-dark",
    name: "The Veil",
    intent: "A layer between what is seen and what is known.",
    price: 220,
    priceLabel: "£220",
    image: unsplash("photo-1539109136881-3be0616acf4b"),
    detail: unsplash("photo-1523381294911-8d3cead13475"),
    styled: unsplash("photo-1483985988355-763728e1935b"),
    sizes: ["XS", "S", "M", "L"],
    material: "Fine compact jersey layered twice for opacity, movement, and a softened edge.",
    weight: "360 GSM",
    origin: "Cut in London",
  },
  {
    slug: "the-nocturne",
    collection: "after-dark",
    name: "The Nocturne",
    intent: "Made for the hour when the room belongs to no one.",
    price: 340,
    priceLabel: "£340",
    image: unsplash("photo-1469334031218-e382a71b716b"),
    detail: unsplash("photo-1523381210434-271e8be1f52b"),
    styled: unsplash("photo-1539109136881-3be0616acf4b"),
    sizes: ["S", "M", "L", "XL"],
    material: "Dense mercerised cotton with a low sheen that appears only when the light moves.",
    weight: "540 GSM",
    origin: "Finished in Portugal",
  },
];

export const worldImages = {
  hero: unsplash("photo-1529139574466-a303027c1d8b"),
  story: unsplash("photo-1490481651871-ab68de25d43d"),
  craft: unsplash("photo-1523381210434-271e8be1f52b"),
  interior: unsplash("photo-1600210492486-724fe5c67fb0"),
};

export function getCollection(slug: string) {
  return collections.find((collection) => collection.slug === slug);
}

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function getCollectionProducts(slug: string) {
  return products.filter((product) => product.collection === slug);
}
