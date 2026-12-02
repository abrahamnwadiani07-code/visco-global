// Visco Group uses the BFM Plaza API — same pattern as Kada Plaza.
// Each Visco business that has a store maps to a BFM vendor within the plaza.
// The Plaza API key authenticates the storefront.

export const BFM_API_URL =
  process.env.NEXT_PUBLIC_BFM_API_URL || "https://api.bestfoodmarket.com";

// Plaza API key — live production key
export const PLAZA_KEY =
  process.env.NEXT_PUBLIC_PLAZA_API_KEY || "kp_pub_33df5d3f5876f2e672005433f8ff09df057614e8de7105ad";

// Paystack public key for checkout
export const PAYSTACK_PUBLIC_KEY =
  process.env.NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY || "";

export interface StoreMapping {
  slug: string;
  vendorId: string;
  vendorSlug: string;
  businessName: string;
  type: "restaurant" | "supermarket" | "pharmacy";
  currency: string;
  currencySymbol: string;
}

// Maps Visco business slugs → BFM vendor identifiers (LIVE)
export const storeMappings: Record<string, StoreMapping> = {
  "supermarket-solutions": {
    slug: "supermarket-solutions",
    vendorId: "4fe94160-42d7-436e-a731-c864bc5b6dd4",
    vendorSlug: "visco-supermarket-retail",
    businessName: "Visco Supermarket & Retail",
    type: "supermarket",
    currency: "NGN",
    currencySymbol: "\u20A6",
  },
  "restaurant-services": {
    slug: "restaurant-services",
    vendorId: "8f00b71e-46e5-4eed-9e00-a8e6268f5718",
    vendorSlug: "virelo-restaurant-and-lounge",
    businessName: "Virelo Restaurant and Lounge",
    type: "restaurant",
    currency: "NGN",
    currencySymbol: "\u20A6",
  },
  "pharmacy-services": {
    slug: "pharmacy-services",
    vendorId: "98a5cc8e-9483-4585-a3aa-a33f5c9442ed",
    vendorSlug: "visco-pharmacy",
    businessName: "Visco Pharmacy",
    type: "pharmacy",
    currency: "NGN",
    currencySymbol: "\u20A6",
  },
};

export function getStoreMapping(businessSlug: string): StoreMapping | null {
  return storeMappings[businessSlug] || null;
}

export function formatPrice(amount: number): string {
  return `\u20A6${amount.toLocaleString("en-NG", { minimumFractionDigits: 0 })}`;
}
