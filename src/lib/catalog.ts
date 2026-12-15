export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  image: string;
  colors?: string[];
};

export const categories = [
  "Logos & Identity",
  "Branded Items",
  "Signposts",
  "Prizes & Awards",
  "Print",
  "Digital",
];

export const products: Product[] = [
  {
    id: "logo-design",
    name: "Logo & Brand Identity",
    category: "Logos & Identity",
    price: 150000,
    description: "Custom logo design with brand colors, typography and full identity kit.",
    image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=800&q=80",
    colors: ["Purple", "Gold", "Black", "White"],
  },
  {
    id: "tshirt-print",
    name: "Custom Printed T-Shirts",
    category: "Branded Items",
    price: 35000,
    description: "Branded T-shirts with your logo or custom design.",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80",
    colors: ["Black", "White", "Navy", "Red"],
  },
  {
    id: "signpost",
    name: "Shop Signpost & Banners",
    category: "Signposts",
    price: 180000,
    description: "Durable outdoor signposts, banners and shop signage.",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80",
    colors: ["Full Color", "Purple", "Gold"],
  },
  {
    id: "trophy",
    name: "Awards & Trophies",
    category: "Prizes & Awards",
    price: 90000,
    description: "Custom engraved trophies, plaques and awards.",
    image: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=800&q=80",
    colors: ["Gold", "Silver", "Bronze"],
  },
  {
    id: "posters",
    name: "Posters & Flyers",
    category: "Print",
    price: 20000,
    description: "High-quality posters, flyers and promotional brochures.",
    image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=800&q=80",
    colors: ["Full Color", "Gloss", "Matte"],
  },
  {
    id: "business-cards",
    name: "Business Cards",
    category: "Print",
    price: 15000,
    description: "Premium business cards with your logo and contact details.",
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&q=80",
    colors: ["White", "Purple", "Gold", "Black"],
  },
  {
    id: "hoodies",
    name: "Branded Hoodies",
    category: "Branded Items",
    price: 65000,
    description: "Warm branded hoodies for teams, staff and events.",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80",
    colors: ["Black", "Navy", "Grey", "Purple"],
  },
  {
    id: "mugs",
    name: "Company Caps & Mugs",
    category: "Branded Items",
    price: 25000,
    description: "Branded caps, mugs and corporate gifts.",
    image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=800&q=80",
    colors: ["White", "Black", "Purple", "Gold"],
  },
];

export function formatUGX(amount: number): string {
  return `UGX ${amount.toLocaleString()}`;
}