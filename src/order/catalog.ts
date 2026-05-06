export interface Product {
  id: string;
  cat: string;
  name: string;
  perCase: number;
  price: number;
}

const rawCatalog: Omit<Product, 'id'>[] = [
  { cat: "Bags", name: "1/6 Large Thank You Bags 11.5x6.5x21 White", perCase: 1000, price: 17.99 },
  { cat: "Bags", name: "1/8 Thank You Bags White", perCase: 1000, price: 16.99 },
  { cat: "Bags", name: "1/10 Thank You Bags White", perCase: 1000, price: 14.99 },
  { cat: "Portion Cups", name: "2 oz Souffle Cup Lids", perCase: 2500, price: 22.99 },
  { cat: "Portion Cups", name: "2 oz Clear Plastic Souffle Cup", perCase: 2500, price: 19.49 },
  { cat: "Portion Cups", name: "Lids 3.25–5 oz Souffle / Portion Cup", perCase: 2500, price: 28.99 },
  { cat: "Portion Cups", name: "3.25 oz Clear Souffle / Portion Cup", perCase: 2500, price: 31.49 },
  { cat: "Portion Cups", name: "4 oz Clear Souffle / Portion Cup", perCase: 2500, price: 37.99 },
  { cat: "Hot Cups", name: "4 oz White Paper Hot Cups", perCase: 1000, price: 28.49 },
  { cat: "Hot Cups", name: "8 oz Hot Coffee Cup", perCase: 1000, price: 37.99 },
  { cat: "Hot Cups", name: "8 oz Hot Coffee Cup Dome Lid", perCase: 1000, price: 29.99 },
  { cat: "Deli Containers", name: "8 oz Deli HWY Soup Grade", perCase: 240, price: 24.99 },
  { cat: "Deli Containers", name: "12 oz Deli HWY Soup Grade", perCase: 240, price: 25.99 },
  { cat: "Deli Containers", name: "16 oz Deli HWY Soup Grade", perCase: 240, price: 26.99 },
  { cat: "Deli Containers", name: "24 oz Clear HWY w/ lid", perCase: 240, price: 28.49 },
  { cat: "Deli Containers", name: "32 oz Clear HWY w/ lid", perCase: 240, price: 32.49 },
  { cat: "Deli Containers", name: "64 oz Clear HWY w/ lid", perCase: 120, price: 63.49 },
  { cat: "Round Containers", name: "16 oz Round Black w/ lid", perCase: 150, price: 21.99 },
  { cat: "Round Containers", name: "24 oz Round Black w/ lid", perCase: 150, price: 26.99 },
  { cat: "Round Containers", name: "28 oz Round Black w/ lid", perCase: 150, price: 30.99 },
  { cat: "Round Containers", name: "32 oz Round Black w/ lid", perCase: 150, price: 31.99 },
  { cat: "Round Containers", name: "48 oz Round Black w/ lid", perCase: 150, price: 43.49 },
  { cat: "Rectangular Containers", name: "24 oz Rectangular Black w/ lid", perCase: 150, price: 26.99 },
  { cat: "Rectangular Containers", name: "28 oz Rectangle Black w/ lid", perCase: 150, price: 30.99 },
  { cat: "Rectangular Containers", name: "32 oz Rectangular Black w/ lid", perCase: 150, price: 31.99 },
  { cat: "Rectangular Containers", name: "38 oz Rectangle Black w/ lid", perCase: 150, price: 33.99 },
  { cat: "Foam", name: "Dart Foam 6x6 Hinged 60ht1r", perCase: 500, price: 28.99 },
  { cat: "Foam", name: "Dart Foam 8x8 Hinged 85ht1r", perCase: 200, price: 23.99 },
  { cat: "Foam", name: "Dart Foam 8x8 Hinged 85HT3R", perCase: 200, price: 22.99 },
  { cat: "Foam", name: "Dart Foam 9x9 Hinged 90ht1r", perCase: 200, price: 24.49 },
  { cat: "Foam", name: "Dart Foam 9x9 Hinged 90HTPF3R", perCase: 200, price: 25.99 },
  { cat: "Foam", name: "Dart Foam 9x9 Hinged 95HTPF1R", perCase: 200, price: 25.99 },
  { cat: "Gloves", name: "Nitrile Gloves Black S/M/L/XL", perCase: 1000, price: 38.99 },
  { cat: "Gloves", name: "Vinyl Gloves Clear S/M/L/XL", perCase: 1000, price: 26.99 },
  { cat: "MFPP", name: "MFPP 6x6 Hinged", perCase: 300, price: 29.99 },
  { cat: "MFPP", name: "MFPP 8x8 Hinged (Shallow)", perCase: 150, price: 34.99 },
  { cat: "MFPP", name: "MFPP 8x8 Hinged", perCase: 150, price: 34.99 },
  { cat: "MFPP", name: "MFPP 9x9 Hinged", perCase: 150, price: 35.99 },
  { cat: "Bagasse", name: "6x6 Bagasse Hinged Container", perCase: 500, price: 57.99 },
  { cat: "Bagasse", name: "9x6 Bagasse Hoagie Container", perCase: 250, price: 41.99 },
  { cat: "Bagasse", name: "8x8 Bagasse Hinged Container", perCase: 200, price: 37.99 },
  { cat: "Bagasse", name: "10 in 3C Bagasse Plate", perCase: 500, price: 51.99 },
  { cat: "Bagasse", name: "7 in Bagasse Plates", perCase: 500, price: 54.49 },
  { cat: "Bagasse", name: "9 in Bagasse Plates 1C/3C", perCase: 500, price: 48.49 },
  { cat: "Eco Bowls", name: "8 oz Compostable White Plant Fiber Bowl", perCase: 1000, price: 56.49 },
  { cat: "Eco Bowls", name: "8 oz Compostable Natural Plant Fiber Bowl", perCase: 1000, price: 56.49 },
  { cat: "Eco Bowls", name: "12 oz Compostable White Plant Fiber Bowl", perCase: 1000, price: 52.49 },
  { cat: "Aluminum", name: "18\" x 1000' Standard Aluminum Foil Roll", perCase: 1, price: 55.99 },
  { cat: "Aluminum", name: "18 x 2000 Food Wrap", perCase: 1, price: 17.99 },
  { cat: "Aluminum", name: "Heavy Half ALM Tray Full Depth", perCase: 100, price: 39.99 },
  { cat: "Aluminum", name: "Heavy Half ALM Tray Med Depth", perCase: 100, price: 38.99 },
  { cat: "Aluminum", name: "Heavy Half ALM Tray Shallow Depth", perCase: 100, price: 38.99 },
  { cat: "Aluminum", name: "Heavy Half ALM Tray Lid", perCase: 100, price: 23.99 },
  { cat: "Aluminum", name: "Heavy Full ALM Tray Full Depth", perCase: 50, price: 54.99 },
  { cat: "Aluminum", name: "Heavy Full ALM Tray Med Depth", perCase: 50, price: 53.99 },
  { cat: "Aluminum", name: "Heavy Full ALM Tray Shallow Depth", perCase: 50, price: 53.99 },
  { cat: "Aluminum", name: "Heavy Full ALM Tray Lid", perCase: 50, price: 31.99 },
  { cat: "Trash Bags", name: "Trash Bag 55–60 Gal 0.9 MIL", perCase: 150, price: 44.99 },
  { cat: "Thermal Rolls", name: "Thermal Receipt Paper 3 1/8 x 230'", perCase: 50, price: 57.99 },
  { cat: "Paper Bags", name: "Paper Bag Small 10x5x13 w/ Handle", perCase: 250, price: 38.49 },
  { cat: "Paper Bags", name: "Paper Bag Small 10x7x12 w/ Handle", perCase: 250, price: 38.49 },
  { cat: "Napkins", name: "2-Ply Dinner Napkin 17x15", perCase: 3000, price: 36.99 },
  { cat: "Napkins", name: "2-Ply Interfold Dispenser Napkin", perCase: 6000, price: 29.99 },
  { cat: "Napkins", name: "Dispenser Napkins Tall Fold 6x13", perCase: 10000, price: 38.49 },
  { cat: "Utensils", name: "Medium Weight Spoons (W/B)", perCase: 2000, price: 16.49 },
  { cat: "Utensils", name: "Medium Weight Soup Spoons (W/B)", perCase: 2000, price: 16.49 },
  { cat: "Utensils", name: "Medium Weight Knives (W/B)", perCase: 2000, price: 17.49 },
  { cat: "Utensils", name: "Medium Weight Forks (W/B)", perCase: 2000, price: 17.49 },
  { cat: "Utensils", name: "Heavy Duty Spoons (W/B)", perCase: 1000, price: 13.49 },
  { cat: "Utensils", name: "Heavy Duty Knives (W/B)", perCase: 1000, price: 14.49 },
  { cat: "Utensils", name: "Heavy Duty Forks (W/B)", perCase: 1000, price: 14.49 },
];

export const CATALOG: Product[] = rawCatalog.map((p, i) => ({
  ...p,
  id: "P" + String(i + 1).padStart(3, "0"),
}));

export const CATEGORIES = [...new Set(CATALOG.map(p => p.cat))];

export const TAX_RATE = 8.875;
export const FLAT_SHIPPING = 50;

export function calcShipping(deliveryDate: string, flatRate = FLAT_SHIPPING): number {
  if (!deliveryDate) return flatRate;
  const d = new Date(deliveryDate + "T00:00:00");
  const day = d.getDay();
  if (day === 1 || day === 3 || day === 5) return 0;
  return flatRate;
}

export function fmt(n: number): string {
  return "$" + n.toFixed(2);
}
