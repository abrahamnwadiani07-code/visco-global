import {
  FlaskConical,
  Pill,
  ShoppingCart,
  UtensilsCrossed,
  Building2,
  type LucideIcon,
} from "lucide-react";

export interface Business {
  slug: string;
  name: string;
  shortName: string;
  category: string;
  description: string;
  longDescription: string;
  icon: LucideIcon;
  color: string;
  image: string;
  hasStore: boolean;
  storeType: "grocery" | "meals" | "pharmacy" | "none";
  features: string[];
}

export const businesses: Business[] = [
  {
    slug: "laboratory-services",
    name: "Laboratory & Diagnostics",
    shortName: "Laboratory",
    category: "Healthcare",
    description:
      "Accurate, reliable, and advanced diagnostic and laboratory services supporting healthcare providers and patients.",
    longDescription:
      "Our laboratory and diagnostics division delivers cutting-edge healthcare testing with precision and care. From routine blood work to specialized diagnostics, we provide comprehensive services that healthcare providers and patients can trust. Our state-of-the-art facilities and experienced team ensure accurate results with quick turnaround times.",
    icon: FlaskConical,
    color: "#2563eb",
    image: "/images/laboratory.jpg",
    hasStore: false,
    storeType: "none",
    features: [
      "Full-panel blood work and diagnostics",
      "Advanced molecular testing",
      "Quick turnaround results",
      "HIPAA-compliant reporting",
      "Walk-in and appointment services",
      "Corporate wellness testing",
    ],
  },
  {
    slug: "pharmacy-services",
    name: "Pharmaceutical Services",
    shortName: "Pharmacy",
    category: "Healthcare",
    description:
      "Trusted pharmaceutical retail and distribution services focused on accessibility and quality medications.",
    longDescription:
      "Our pharmaceutical division combines trusted retail pharmacy with efficient distribution, ensuring communities have access to quality medications when they need them. With trained pharmacists, comprehensive inventory, and a commitment to patient care, we bridge the gap between healthcare providers and the people they serve.",
    icon: Pill,
    color: "#059669",
    image: "/images/pharmacy.jpg",
    hasStore: true,
    storeType: "pharmacy",
    features: [
      "Prescription fulfillment",
      "Over-the-counter medications",
      "Health & wellness products",
      "Pharmaceutical consultation",
      "Home delivery available",
      "Corporate pharmacy services",
    ],
  },
  {
    slug: "supermarket-solutions",
    name: "Supermarket & Retail",
    shortName: "Supermarket",
    category: "Retail",
    description:
      "Modern retail operations delivering quality products, efficient service, and a seamless shopping experience.",
    longDescription:
      "Our supermarket division redefines the grocery shopping experience with carefully curated products, competitive pricing, and exceptional customer service. From fresh produce to household essentials, we ensure every visit is convenient, affordable, and enjoyable. Our stores are designed with the modern shopper in mind.",
    icon: ShoppingCart,
    color: "#d97706",
    image: "/images/supermarket.jpg",
    hasStore: true,
    storeType: "grocery",
    features: [
      "Fresh produce & groceries",
      "Household essentials",
      "Competitive pricing",
      "Online ordering & delivery",
      "Loyalty rewards program",
      "Bulk & wholesale options",
    ],
  },
  {
    slug: "restaurant-services",
    name: "Restaurant & Lounge",
    shortName: "Restaurant",
    category: "Hospitality",
    description:
      "Customer-focused restaurant and lounge experiences offering quality cuisine, premium drinks, and relaxing ambience.",
    longDescription:
      "Our restaurant and lounge division offers an elevated dining experience that combines quality cuisine with premium beverages in a sophisticated yet welcoming atmosphere. Whether it's a business lunch, family dinner, or evening out, our culinary team delivers memorable experiences with every visit.",
    icon: UtensilsCrossed,
    color: "#dc2626",
    image: "/images/restaurant.jpg",
    hasStore: true,
    storeType: "meals",
    features: [
      "Signature Nigerian & continental cuisine",
      "Premium cocktails & drinks lounge",
      "Private dining & event hosting",
      "Online food ordering",
      "Catering services",
      "Live entertainment nights",
    ],
  },
  {
    slug: "apartments-homes",
    name: "Serviced Apartments & Homes",
    shortName: "Apartments",
    category: "Real Estate",
    description:
      "Comfortable, secure, and fully managed serviced apartments offering convenience and quality living spaces.",
    longDescription:
      "Our serviced apartments division provides premium, fully-furnished living spaces for short and long-term stays. Each unit is thoughtfully designed with modern amenities, 24/7 security, and professional management to ensure guests enjoy a seamless, home-away-from-home experience in the heart of Benin City.",
    icon: Building2,
    color: "#7c3aed",
    image: "/images/apartments.jpg",
    hasStore: false,
    storeType: "none",
    features: [
      "Fully furnished apartments",
      "24/7 security & management",
      "Short & long-term stays",
      "Modern amenities & utilities",
      "Prime Benin City locations",
      "Corporate housing packages",
    ],
  },
];

export const prideValues = [
  {
    letter: "P",
    title: "Professionalism",
    description:
      "We maintain the highest standards of conduct, expertise, and service delivery across every interaction.",
  },
  {
    letter: "R",
    title: "Respect",
    description:
      "We value people, diversity, and dignity — treating colleagues, partners, and customers with courtesy and fairness.",
  },
  {
    letter: "I",
    title: "Integrity",
    description:
      "We operate with honesty, transparency, and ethical principles, building trust through consistent and responsible actions.",
  },
  {
    letter: "D",
    title: "Dedication",
    description:
      "We are committed to excellence and continuous improvement, going the extra mile to deliver outstanding results.",
  },
  {
    letter: "E",
    title: "Excellence",
    description:
      "We pursue quality, innovation, and superior outcomes, setting benchmarks and raising standards in everything we do.",
  },
];

export const stats = [
  { value: "5", label: "Business Sectors" },
  { value: "2015", label: "Year Established" },
  { value: "10,000+", label: "Customers Served" },
  { value: "50+", label: "Team Members" },
];

export const testimonials = [
  {
    name: "Dr. Ehigie Osaro",
    role: "Industry Partner",
    org: "Partner Organization",
    quote:
      "Visco Group has consistently delivered on their promises. Their professionalism and attention to detail make them an invaluable partner in healthcare delivery.",
  },
  {
    name: "Mrs. Adesua Omoruyi",
    role: "Business Associate",
    org: "Strategic Partner",
    quote:
      "The innovation and reliability that Visco brings to every project is remarkable. They have transformed how we think about integrated business solutions.",
  },
  {
    name: "Chief Osaze Iyamu",
    role: "Executive Manager",
    org: "Executive Partner",
    quote:
      "Working with Visco Group has been a masterclass in collaboration and expertise. Their PRIDE values are evident in every business interaction.",
  },
];

export const approachSteps = [
  {
    step: 1,
    title: "Insight & Direction",
    description:
      "We begin with thorough market research and objective alignment, understanding the landscape before making strategic decisions.",
  },
  {
    step: 2,
    title: "Execution & Development",
    description:
      "Our teams apply deep expertise with operational discipline, translating strategy into measurable outcomes across all business units.",
  },
  {
    step: 3,
    title: "Evaluation & Improvement",
    description:
      "We continuously review performance and refine strategies, ensuring sustainable growth and adaptation to evolving market demands.",
  },
];

export const companyInfo = {
  name: "Visco Group of Companies Limited",
  shortName: "Visco Group",
  phone: "+234 704 700 0574",
  email: "info@viscoglobalgroup.com",
  address: "9, Igbinaduwa Street Off Siluko Road, Benin City, Edo State, Nigeria",
  socials: {
    facebook: "https://facebook.com/viscoglobalgroup",
    linkedin: "https://linkedin.com/company/viscoglobalgroup",
    twitter: "https://twitter.com/viscoglobal",
    instagram: "https://instagram.com/viscoglobalgroup",
  },
};
