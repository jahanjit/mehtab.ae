export type McpProduct = {
  n: string;
  name: string;
  category: string;
  meta: string;
  origin: string;
};

export const PRODUCTS: McpProduct[] = [
  { n: "008", name: "Saffron", category: "Saffron", meta: "All-Red Threads / Premium Quality", origin: "Khorasan, Persia" },
  { n: "042", name: "Inshell Pistachio", category: "Nuts", meta: "Wild Harvested / Hand Opened", origin: "Kerman, Persia" },
  { n: "045", name: "Pistachio Kernel", category: "Nuts", meta: "Premium Kernel / Highest Quality", origin: "Persia" },
  { n: "117", name: "Almond", category: "Nuts", meta: "Wild Harvested / Cold Pressed", origin: "Kashmir Valley" },
  { n: "134", name: "Cashew", category: "Nuts", meta: "Whole Kernel / Premium Quality", origin: "Konkan Coast" },
  { n: "203", name: "Cardamom", category: "Spices", meta: "Mountain Grown / Sun-Cured", origin: "Western Ghats" },
  { n: "211", name: "Black Pepper", category: "Spices", meta: "Aromatic & Flavorful / Highest Grades", origin: "Malabar Coast" },
  { n: "228", name: "Cumin Seeds", category: "Spices", meta: "Sun-Dried / Hand-Winnowed", origin: "Gujarat, India" },
  { n: "230", name: "Fennel Seeds", category: "Spices", meta: "Sweet & Aromatic / Sun-Cured", origin: "Gujarat, India" },
  { n: "232", name: "Aniseed", category: "Spices", meta: "Whole Seed / Naturally Sweet", origin: "Mediterranean" },
  { n: "234", name: "Cloves", category: "Spices", meta: "Hand-Picked Buds / Oil-Rich", origin: "Zanzibar" },
  { n: "302", name: "Heirloom Pulses", category: "Pulses", meta: "Dryland Cultivation / Single-Estate", origin: "Anatolia" },
  { n: "318", name: "Sesame Seeds", category: "Seeds", meta: "Cold-Cleaned / Untreated", origin: "Humera, Ethiopia" },
  { n: "404", name: "Frankincense & Herbs", category: "Gums & Herbs", meta: "Wild-Tapped / Resin Grade A", origin: "Dhofar, Oman" },
  { n: "501", name: "Medjool Date", category: "Dried Fruits", meta: "Jumbo / Tree-Ripened", origin: "Jordan Valley" },
  { n: "527", name: "Dried Figs", category: "Dried Fruits", meta: "Luscious Goodness / High Fiber", origin: "—" },
  { n: "533", name: "Prunes", category: "Dried Fruits", meta: "Sun-Dried / Naturally Sweet", origin: "—" },
  { n: "541", name: "Raisins", category: "Dried Fruits", meta: "Golden & Black / Seedless", origin: "—" },
  { n: "548", name: "Dried Apricots", category: "Dried Fruits", meta: "Tree-Ripened / Unsulphured", origin: "—" },
  { n: "236", name: "Cinnamon", category: "Spices", meta: "Whole Quills / Hand-Rolled Bark", origin: "—" },
  { n: "612", name: "Desiccated Coconut", category: "Dried Fruits", meta: "Finely Shredded / Pure White", origin: "—" },
];

export const CATEGORIES = Array.from(new Set(PRODUCTS.map((p) => p.category)));
