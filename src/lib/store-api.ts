import { BFM_API_URL, PLAZA_KEY, type StoreMapping } from "./store-config";

export interface Product {
  id: string;
  name: string;
  price: number;
  description?: string;
  image: string;
  category: string;
  popular?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
  businessSlug: string;
  businessName: string;
}

export interface StoreCategory {
  id: string;
  name: string;
  count: number;
}

const HEADERS: Record<string, string> = {
  "Content-Type": "application/json",
  "X-Requested-With": "XMLHttpRequest",
  "X-Country-Code": "NG",
};

function plazaHeaders(): Record<string, string> {
  return { ...HEADERS, ...(PLAZA_KEY ? { "X-Plaza-Key": PLAZA_KEY } : {}) };
}

// Fetch menu items for a Visco business from BFM Plaza API
export async function fetchStoreProducts(
  mapping: StoreMapping
): Promise<{ products: Product[]; categories: StoreCategory[] }> {
  if (!mapping.vendorId || !PLAZA_KEY) {
    // No vendor ID or API key yet — use demo data
    return getDemoProducts(mapping);
  }

  try {
    const res = await fetch(
      `${BFM_API_URL}/api/plaza/public/businesses/${mapping.vendorId}`,
      { headers: plazaHeaders() }
    );

    if (!res.ok) return getDemoProducts(mapping);

    const data = await res.json();
    if (!data.success || !data.items?.length) return getDemoProducts(mapping);

    const products: Product[] = data.items.map((i: Record<string, unknown>) => ({
      id: i.id as string,
      name: i.name as string,
      price: Number(i.price),
      description: (i.description as string) || "",
      image:
        (i.image_url as string) ||
        (i.image as string) ||
        "",
      category: (
        (i.category as string) ||
        (i.section_name as string) ||
        "popular"
      )
        .toLowerCase()
        .replace(/\s+/g, "-"),
      popular: Boolean(i.popular),
    }));

    // Build categories from items
    const catMap = new Map<string, number>();
    products.forEach((p) => {
      catMap.set(p.category, (catMap.get(p.category) || 0) + 1);
    });
    const categories: StoreCategory[] = Array.from(catMap, ([id, count]) => ({
      id,
      name: id.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase()),
      count,
    }));

    return { products, categories };
  } catch {
    return getDemoProducts(mapping);
  }
}

// Place order via BFM Plaza API — returns Paystack payment info
export async function placeOrder(payload: {
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  customer_address: string;
  notes: string;
  delivery_fee: number;
  order_type: "delivery" | "pickup";
  items: {
    id: string;
    businessId: string;
    vendor_id: string;
    name: string;
    price: number;
    quantity: number;
    image: string;
  }[];
}): Promise<{
  success: boolean;
  orders?: Record<string, unknown>[];
  payment?: {
    reference: string;
    amount: number;
    paystack_url: string | null;
    public_key: string;
  };
  error?: string;
}> {
  try {
    const res = await fetch(`${BFM_API_URL}/api/plaza/public/orders`, {
      method: "POST",
      headers: plazaHeaders(),
      body: JSON.stringify(payload),
    });
    return await res.json();
  } catch {
    return { success: false, error: "Network error. Please try again." };
  }
}

export interface SearchResult extends Product {
  vendor_id: string;
  business_name: string;
  vendor_slug: string;
}

// Search products across all plaza stores
export async function searchProducts(query: string): Promise<SearchResult[]> {
  if (!query || query.trim().length < 2) return [];

  if (!PLAZA_KEY) {
    // Demo: search across all demo products
    return searchDemoProducts(query);
  }

  try {
    const res = await fetch(
      `${BFM_API_URL}/api/plaza/public/search?q=${encodeURIComponent(query)}&limit=30`,
      { headers: plazaHeaders() }
    );
    if (!res.ok) return searchDemoProducts(query);
    const data = await res.json();
    if (!data.success) return searchDemoProducts(query);

    return (data.items || []).map((i: Record<string, unknown>) => ({
      id: i.id as string,
      name: i.name as string,
      price: Number(i.price),
      description: (i.description as string) || "",
      image: (i.image_url as string) || (i.image as string) || "",
      category: ((i.category as string) || "popular").toLowerCase().replace(/\s+/g, "-"),
      vendor_id: i.vendor_id as string,
      business_name: i.business_name as string,
      vendor_slug: (i.vendor_slug as string) || "",
    }));
  } catch {
    return searchDemoProducts(query);
  }
}

function searchDemoProducts(query: string): SearchResult[] {
  const q = query.toLowerCase();
  const allStores = [
    { type: "supermarket" as const, name: "Visco Supermarket", slug: "supermarket-solutions" },
    { type: "restaurant" as const, name: "Visco Restaurant & Lounge", slug: "restaurant-services" },
    { type: "pharmacy" as const, name: "Visco Pharmacy", slug: "pharmacy-services" },
  ];

  const results: SearchResult[] = [];
  for (const store of allStores) {
    const demo = getDemoProducts({ type: store.type } as StoreMapping);
    for (const p of demo.products) {
      if (p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || p.description?.toLowerCase().includes(q)) {
        results.push({
          ...p,
          vendor_id: store.slug,
          business_name: store.name,
          vendor_slug: store.slug,
        });
      }
    }
  }
  return results;
}

// Demo products for each store type (used before vendors are created on BFM)
function getDemoProducts(mapping: StoreMapping): {
  products: Product[];
  categories: StoreCategory[];
} {
  const demos: Record<string, Product[]> = {
    supermarket: [
      { id: "g1", name: "Premium Basmati Rice (5kg)", price: 8500, category: "rice-grains", image: "", description: "Long-grain premium basmati rice" },
      { id: "g2", name: "Golden Penny Semovita (2kg)", price: 3200, category: "rice-grains", image: "", description: "Smooth semolina flour" },
      { id: "g3", name: "Fresh Tomatoes (1kg)", price: 1800, category: "fresh-produce", image: "", description: "Fresh local tomatoes" },
      { id: "g4", name: "Scotch Bonnet Peppers (500g)", price: 1200, category: "fresh-produce", image: "", description: "Hot and flavourful peppers" },
      { id: "g5", name: "Palm Oil (4L)", price: 6500, category: "cooking-oils", image: "", description: "Pure red palm oil" },
      { id: "g6", name: "Groundnut Oil (3L)", price: 5800, category: "cooking-oils", image: "", description: "Cold-pressed groundnut oil" },
      { id: "g7", name: "Peak Milk (400g)", price: 2800, category: "dairy-beverages", image: "", description: "Full cream milk powder" },
      { id: "g8", name: "Nestl\u00e9 Milo (500g)", price: 3500, category: "dairy-beverages", image: "", description: "Chocolate energy drink mix" },
      { id: "g9", name: "Indomie Noodles (Carton of 40)", price: 7200, category: "pantry-staples", image: "", description: "Instant noodles carton" },
      { id: "g10", name: "Maggi Seasoning Cubes (100)", price: 1500, category: "pantry-staples", image: "", description: "Seasoning cubes pack" },
      { id: "g11", name: "Fresh Catfish (1kg)", price: 4500, category: "protein", image: "", description: "Live catfish cleaned" },
      { id: "g12", name: "Frozen Chicken (Whole)", price: 7800, category: "protein", image: "", description: "Whole frozen chicken" },
    ],
    restaurant: [
      { id: "m1", name: "Jollof Rice with Chicken", price: 3500, category: "main-dishes", image: "", description: "Smoky party-style jollof with grilled chicken" },
      { id: "m2", name: "Pounded Yam & Egusi Soup", price: 4000, category: "main-dishes", image: "", description: "Smooth pounded yam served with melon soup" },
      { id: "m3", name: "Fried Rice with Beef", price: 3200, category: "main-dishes", image: "", description: "Colourful fried rice with tender beef" },
      { id: "m4", name: "Amala & Ewedu Soup", price: 3000, category: "main-dishes", image: "", description: "Traditional Yoruba amala and ewedu" },
      { id: "m5", name: "Pepper Soup (Goat Meat)", price: 4500, category: "soups-starters", image: "", description: "Spicy goat meat pepper soup" },
      { id: "m6", name: "Suya Platter (Mixed)", price: 5000, category: "soups-starters", image: "", description: "Assorted suya meat platter" },
      { id: "m7", name: "Chapman (Large)", price: 2500, category: "drinks", image: "", description: "Classic Nigerian cocktail" },
      { id: "m8", name: "Zobo Drink (1L)", price: 1500, category: "drinks", image: "", description: "Chilled hibiscus drink" },
      { id: "m9", name: "Grilled Fish with Plantain", price: 5500, category: "specials", image: "", description: "Tilapia grilled with spicy sauce and fried plantain" },
      { id: "m10", name: "Ofada Rice & Ayamase", price: 3800, category: "specials", image: "", description: "Local rice with spicy green pepper sauce" },
      { id: "m11", name: "Chicken Shawarma", price: 2800, category: "quick-bites", image: "", description: "Wraps with chicken, veggies and sauce" },
      { id: "m12", name: "Meat Pie & Doughnut Combo", price: 1800, category: "quick-bites", image: "", description: "Freshly baked pastry combo" },
    ],
    pharmacy: [
      { id: "p1", name: "Paracetamol (500mg, 96 tabs)", price: 1200, category: "pain-relief", image: "", description: "General pain and fever relief" },
      { id: "p2", name: "Ibuprofen (400mg, 30 tabs)", price: 800, category: "pain-relief", image: "", description: "Anti-inflammatory pain relief" },
      { id: "p3", name: "Vitamin C (1000mg, 30 tabs)", price: 2500, category: "vitamins-supplements", image: "", description: "Immune system support" },
      { id: "p4", name: "Multivitamin Complex (60 tabs)", price: 4500, category: "vitamins-supplements", image: "", description: "Complete daily vitamins" },
      { id: "p5", name: "Oral Rehydration Salts (20 sachets)", price: 1500, category: "first-aid", image: "", description: "ORS for dehydration" },
      { id: "p6", name: "First Aid Kit (Complete)", price: 8500, category: "first-aid", image: "", description: "Full emergency first aid kit" },
      { id: "p7", name: "Dettol Antiseptic (500ml)", price: 2200, category: "personal-care", image: "", description: "Antiseptic liquid" },
      { id: "p8", name: "Blood Pressure Monitor (Digital)", price: 18000, category: "medical-devices", image: "", description: "Digital BP monitor with cuff" },
      { id: "p9", name: "Cough Syrup (150ml)", price: 1800, category: "cold-flu", image: "", description: "Cough suppressant syrup" },
      { id: "p10", name: "Malaria Test Kit (5 pack)", price: 3500, category: "diagnostics", image: "", description: "Rapid diagnostic test kit" },
      { id: "p11", name: "Hand Sanitizer (500ml)", price: 1500, category: "personal-care", image: "", description: "Alcohol-based hand sanitizer" },
      { id: "p12", name: "Thermometer (Digital)", price: 3200, category: "medical-devices", image: "", description: "Quick-read digital thermometer" },
    ],
  };

  const products = demos[mapping.type] || demos.supermarket;
  const catMap = new Map<string, number>();
  products.forEach((p) => catMap.set(p.category, (catMap.get(p.category) || 0) + 1));
  const categories: StoreCategory[] = Array.from(catMap, ([id, count]) => ({
    id,
    name: id.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase()),
    count,
  }));

  return { products, categories };
}
