// Run this script to create Visco vendors on BFM production
// Usage: node setup-vendors.js

const API = "https://api.bestfoodmarket.com/api";
const SECRET = "foodmarket_super_secret_jwt_key_2026";
const PLAZA_PUBLIC_KEY = "kp_pub_33df5d3f5876f2e672005433f8ff09df057614e8de7105ad";
const PLAZA_SECRET_KEY = "kp_sec_b5676d776a7272525fb334e4aa8868bd16626478327da6a2";
const PLAZA_ID = 2;

async function createVendorViaAdmin(vendor) {
  // Use the admin seed-vendor endpoint from plaza
  const res = await fetch(`${API}/plaza/admin/seed-vendor`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Plaza-Secret": PLAZA_SECRET_KEY,
      "X-Country-Code": "NG",
    },
    body: JSON.stringify(vendor),
  });
  return res.json();
}

// Since there's no seed-vendor endpoint, let's use the registration flow
// Actually, the simplest way is to use the admin vendors endpoint on the BFM server
// Let me try the internal admin approach
async function run() {
  console.log("Creating Visco vendors...\n");

  // We'll use the BFM admin API with internal secret to create vendors
  // Then assign them to the plaza

  const vendors = [
    {
      business_name: "Visco Supermarket",
      vendor_type: "grocery",
      cuisine_type: "Supermarket",
      is_food: true,
      plaza_type: "supermarket",
    },
    {
      business_name: "Visco Restaurant & Lounge",
      vendor_type: "meal",
      cuisine_type: "Nigerian, Continental",
      is_food: true,
      plaza_type: "restaurant",
    },
    {
      business_name: "Visco Pharmacy",
      vendor_type: "grocery",
      cuisine_type: "Pharmacy",
      is_food: false, // NON-FOOD — hidden from BFM storefront
      plaza_type: "pharmacy",
    },
  ];

  for (const v of vendors) {
    console.log(`Creating: ${v.business_name}...`);

    // Create via admin internal endpoint
    const res = await fetch(`${API}/admin/vendors/create`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-BFM-Internal-Secret": SECRET,
        "X-Country-Code": "NG",
      },
      body: JSON.stringify({
        ...v,
        address: "9, Igbinaduwa Street Off Siluko Road, Benin City",
        city: "Benin City",
        country_code: "NG",
        country: "Nigeria",
        status: "approved",
        bio: "Part of Visco Group of Companies, Benin City.",
        phone: "+234 704 700 0574",
        email: `${v.plaza_type}@viscoglobalgroup.com`,
      }),
    });
    const data = await res.json();

    if (data.success && data.vendor) {
      console.log(`  ✓ Created: ${data.vendor.id}`);

      // Assign to plaza
      const assignRes = await fetch(`${API}/plaza/assign-vendor`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Country-Code": "NG",
        },
        body: JSON.stringify({
          plaza_id: PLAZA_ID,
          vendor_id: data.vendor.id,
          is_food: v.is_food,
          plaza_type: v.plaza_type,
          plaza_featured: true,
          plaza_order_types: ["delivery", "pickup"],
        }),
      });
      const assignData = await assignRes.json();
      console.log(`  ✓ Assigned to plaza: ${assignData.success}`);
    } else {
      console.log(`  ✗ Failed:`, data.error || data);
    }
  }

  // Verify
  console.log("\nVerifying plaza businesses...");
  const bizRes = await fetch(`${API}/plaza/public/businesses`, {
    headers: { "X-Plaza-Key": PLAZA_PUBLIC_KEY, "X-Country-Code": "NG" },
  });
  const bizData = await bizRes.json();
  console.log(`Found ${bizData.businesses?.length || 0} businesses:`);
  (bizData.businesses || []).forEach(b => {
    console.log(`  - ${b.name} (${b.id}) type=${b.type} food=${b.is_food}`);
  });
}

run().catch(console.error);
