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

function mapItem(i: Record<string, unknown>): Product {
  return {
    id: i.id as string,
    name: i.name as string,
    price: Number(i.price),
    description: (i.description as string) || "",
    image: (i.image_url as string) || (i.image as string) || "",
    category: (
      (i.category as string) ||
      (i.section_name as string) ||
      "popular"
    ).toLowerCase().replace(/\s+/g, "-"),
    popular: Boolean(i.popular),
  };
}

function buildCategories(products: Product[]): StoreCategory[] {
  const catMap = new Map<string, number>();
  products.forEach((p) => catMap.set(p.category, (catMap.get(p.category) || 0) + 1));
  return Array.from(catMap, ([id, count]) => ({
    id,
    name: id.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase()),
    count,
  }));
}

// Fetch products for a Visco store
export async function fetchStoreProducts(
  mapping: StoreMapping
): Promise<{ products: Product[]; categories: StoreCategory[] }> {
  try {
    // All stores: fetch from BFM public vendor endpoint by slug (includes menu + images)
    if (mapping.vendorSlug) {
      const vendorProducts = await fetchVendorBySlug(mapping.vendorSlug);
      if (vendorProducts.products.length > 0) return vendorProducts;
    }

    // Fallback: try plaza API
    if (mapping.vendorId && PLAZA_KEY) {
      const plaza = await fetchPlazaProducts(mapping.vendorId);
      if (plaza.products.length > 0) return plaza;
    }

    return getDemoProducts(mapping);
  } catch {
    return getDemoProducts(mapping);
  }
}

// Fetch vendor menu by slug — returns items WITH images from BFM
async function fetchVendorBySlug(slug: string): Promise<{ products: Product[]; categories: StoreCategory[] }> {
  try {
    const res = await fetch(`${BFM_API_URL}/api/vendors/${slug}`, { headers: HEADERS });
    if (!res.ok) return { products: [], categories: [] };
    const data = await res.json();
    if (!data.success) return { products: [], categories: [] };
    const items = data.data?.menu || [];
    if (!items.length) return { products: [], categories: [] };
    const products = items.map((i: Record<string, unknown>) => mapItem(i));
    return { products, categories: buildCategories(products) };
  } catch {
    return { products: [], categories: [] };
  }
}

// Fetch from plaza API (for specific Visco vendor)
async function fetchPlazaProducts(vendorId: string): Promise<{ products: Product[]; categories: StoreCategory[] }> {
  if (!vendorId || !PLAZA_KEY) return { products: [], categories: [] };

  const res = await fetch(
    `${BFM_API_URL}/api/plaza/public/businesses/${vendorId}`,
    { headers: plazaHeaders() }
  );
  if (!res.ok) return { products: [], categories: [] };

  const data = await res.json();
  if (!data.success || !data.items?.length) return { products: [], categories: [] };

  const products = data.items.map((i: Record<string, unknown>) => mapItem(i));
  return { products, categories: buildCategories(products) };
}

// Fetch from BFM public meal vendors — ALL NG vendors with menus
async function fetchMealProducts(): Promise<{ products: Product[]; categories: StoreCategory[] }> {
  const res = await fetch(
    `${BFM_API_URL}/api/vendors?country_code=NG&vendor_type=meal&limit=50`,
    { headers: HEADERS }
  );
  if (!res.ok) return getDemoProducts({ type: "restaurant" } as StoreMapping);

  const data = await res.json();
  const vendors = data.data || [];
  if (!vendors.length) return getDemoProducts({ type: "restaurant" } as StoreMapping);

  // Fetch menus from top vendors using slug (detail endpoint includes menu + images)
  const allProducts: Product[] = [];
  const fetched = new Set<string>();

  // Fetch up to 8 vendors in parallel using their slugs
  const topVendors = vendors.filter((v: Record<string, unknown>) => v.slug).slice(0, 8);
  const menuPromises = topVendors.map(async (v: Record<string, unknown>) => {
    try {
      const menuRes = await fetch(
        `${BFM_API_URL}/api/vendors/${v.slug}`,
        { headers: HEADERS }
      );
      if (!menuRes.ok) return [];
      const menuData = await menuRes.json();
      if (!menuData.success) return [];
      const items = menuData.data?.menu || [];
      return items
        .filter((i: Record<string, unknown>) => {
          // Only items with images, skip duplicates by name
          const img = (i.image_url as string) || (i.image as string) || "";
          const key = (i.name as string).toLowerCase();
          if (!img || fetched.has(key)) return false;
          fetched.add(key);
          return true;
        })
        .map((i: Record<string, unknown>) => mapItem(i));
    } catch {
      return [];
    }
  });

  const results = await Promise.all(menuPromises);
  results.forEach((items) => allProducts.push(...items));

  if (allProducts.length === 0) return getDemoProducts({ type: "restaurant" } as StoreMapping);
  return { products: allProducts, categories: buildCategories(allProducts) };
}

// Fetch from BFM public grocery/platform-products API
async function fetchGroceryProducts(): Promise<{ products: Product[]; categories: StoreCategory[] }> {
  const res = await fetch(
    `${BFM_API_URL}/api/platform-products?country_code=NG&status=active&limit=50`,
    { headers: HEADERS }
  );
  if (!res.ok) return { products: [], categories: [] };

  const data = await res.json();
  const items = data.data || [];
  const products = items.map((i: Record<string, unknown>) => ({
    id: i.id as string,
    name: i.name as string,
    price: Number(i.default_price || i.price),
    description: (i.description as string) || "",
    image: Array.isArray(i.images) ? (i.images as string[])[0] || "" : "",
    category: ((i.category_name as string) || "grocery").toLowerCase().replace(/\s+/g, "-"),
    popular: false,
  }));
  return { products, categories: buildCategories(products) };
}

// Place order via BFM Plaza API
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

  if (!PLAZA_KEY) return searchDemoProducts(query);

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
        results.push({ ...p, vendor_id: store.slug, business_name: store.name, vendor_slug: store.slug });
      }
    }
  }
  return results;
}

// Demo products fallback
function getDemoProducts(mapping: StoreMapping): {
  products: Product[];
  categories: StoreCategory[];
} {
  const demos: Record<string, Product[]> = {
    supermarket: [
      { id: "g1", name: "Premium Basmati Rice (5kg)", price: 8500, category: "rice-grains", image: "", description: "Long-grain premium basmati rice" },
      { id: "g2", name: "Golden Penny Semovita (2kg)", price: 3200, category: "rice-grains", image: "", description: "Smooth semolina flour" },
      { id: "g3", name: "Fresh Tomatoes (1kg)", price: 1800, category: "fresh-produce", image: "", description: "Fresh local tomatoes" },
      { id: "g4", name: "Palm Oil (4L)", price: 6500, category: "cooking-oils", image: "", description: "Pure red palm oil" },
      { id: "g5", name: "Peak Milk (400g)", price: 2800, category: "dairy-beverages", image: "", description: "Full cream milk powder" },
      { id: "g6", name: "Indomie Noodles (Carton of 40)", price: 7200, category: "pantry-staples", image: "", description: "Instant noodles carton" },
    ],
    restaurant: [
      { id: "m1", name: "Jollof Rice with Chicken", price: 3500, category: "main-dishes", image: "", description: "Smoky party-style jollof" },
      { id: "m2", name: "Pounded Yam & Egusi Soup", price: 4000, category: "main-dishes", image: "", description: "Smooth pounded yam with melon soup" },
      { id: "m3", name: "Pepper Soup (Goat Meat)", price: 4500, category: "soups", image: "", description: "Spicy goat meat pepper soup" },
      { id: "m4", name: "Chapman (Large)", price: 2500, category: "drinks", image: "", description: "Classic Nigerian cocktail" },
      { id: "m5", name: "Suya Platter (Mixed)", price: 5000, category: "grills", image: "", description: "Assorted suya meat platter" },
      { id: "m6", name: "Chicken Shawarma", price: 2800, category: "quick-bites", image: "", description: "Wraps with chicken and veggies" },
    ],
    pharmacy: [
      { id: "p1", name: "Paracetamol (500mg, 96 tabs)", price: 1200, category: "pain-relief", image: "", description: "Pain and fever relief" },
      { id: "p2", name: "Vitamin C (1000mg, 30 tabs)", price: 2500, category: "vitamins", image: "", description: "Immune system support" },
      { id: "p3", name: "First Aid Kit (Complete)", price: 8500, category: "first-aid", image: "", description: "Full emergency kit" },
      { id: "p4", name: "Blood Pressure Monitor", price: 18000, category: "medical-devices", image: "", description: "Digital BP monitor" },
      { id: "p5", name: "Cough Syrup (150ml)", price: 1800, category: "cold-flu", image: "", description: "Cough suppressant" },
      { id: "p6", name: "Hand Sanitizer (500ml)", price: 1500, category: "personal-care", image: "", description: "Alcohol-based sanitizer" },
    ],
  };

  const products = demos[mapping.type] || demos.supermarket;
  return { products, categories: buildCategories(products) };
}
