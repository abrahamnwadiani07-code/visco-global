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

// Cloudinary base
const CLD = "https://res.cloudinary.com/drjzvwjat/image/upload";
const SITE = "https://viscoglobalgroup.com";

export const images = {
  logo: "/images/visco-logo.png",
  heroSlides: [
    `${CLD}/v1768028689/business-site/home/y3syiswukltgbdw2sjqt.jpg`,
    `${CLD}/v1768028716/business-site/home/xwnldypmqqkye1b5byrl.jpg`,
    `${CLD}/v1768028745/business-site/home/szswua0za5cj2fm0ybhy.jpg`,
  ],
  about: `${CLD}/v1768029141/business-site/home/ubb9sdbq4vihenvzvmdh.jpg`,
  testimonials: [
    `${CLD}/v1768302808/business-site/home/qrebjvm3lnozwyo6ydta.png`,
    `${CLD}/v1768302716/business-site/home/p17wuaoz2y90fodqcmcg.png`,
    `${CLD}/v1768302828/business-site/home/beo0xsyk7w5zg0mydpbu.png`,
  ],
  blog: [
    `${CLD}/v1767712469/business-site/home/rd5kagw22bgybgb9wpum.jpg`,
    `${CLD}/v1767712750/business-site/home/fdqmudmx0mndjk7sjkjv.jpg`,
    `${CLD}/v1767712789/business-site/home/w6bnynvtwkfxkop8cbxc.jpg`,
  ],
};

export const businesses: Business[] = [
  {
    slug: "laboratory-services",
    name: "Laboratory & Diagnostics",
    shortName: "Laboratory Services",
    category: "Healthcare",
    description:
      "Accurate, reliable, and advanced diagnostic and laboratory services supporting healthcare providers and individuals with timely results.",
    longDescription:
      "Our laboratory and diagnostics division delivers cutting-edge healthcare testing with precision and care. From routine blood work to specialized diagnostics, we provide comprehensive services that healthcare providers and patients can trust. Our state-of-the-art facilities and experienced team ensure accurate results with quick turnaround times.",
    icon: FlaskConical,
    color: "#2563eb",
    image: `${SITE}/laboratory.jpg`,
    hasStore: false,
    storeType: "none",
    features: [
      "Full-panel blood work and diagnostics",
      "Advanced molecular testing",
      "Quick turnaround results",
      "Walk-in and appointment services",
      "Corporate wellness testing",
      "Home sample collection",
    ],
  },
  {
    slug: "pharmacy-services",
    name: "Pharmaceutical Services",
    shortName: "Pharmacy Services",
    category: "Healthcare",
    description:
      "Trusted pharmaceutical retail and distribution services focused on accessibility, quality medications, and professional care.",
    longDescription:
      "Our pharmaceutical division combines trusted retail pharmacy with efficient distribution, ensuring communities have access to quality medications when they need them. With trained pharmacists, comprehensive inventory, and a commitment to patient care, we bridge the gap between healthcare providers and the people they serve.",
    icon: Pill,
    color: "#059669",
    image: `${SITE}/pharmacy.png`,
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
    shortName: "Supermarket Solutions",
    category: "Retail",
    description:
      "Modern retail operations delivering quality products, efficient service, and a seamless shopping experience for everyday needs.",
    longDescription:
      "Our supermarket division redefines the grocery shopping experience with carefully curated products, competitive pricing, and exceptional customer service. From fresh produce to household essentials, we ensure every visit is convenient, affordable, and enjoyable. Our stores are designed with the modern shopper in mind.",
    icon: ShoppingCart,
    color: "#d97706",
    image: `${SITE}/supermarket.jpg`,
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
    name: "Restaurant & Lounge Services",
    shortName: "Restaurant Services",
    category: "Hospitality",
    description:
      "Customer-focused restaurant and lounge experiences offering quality cuisine, premium drinks, relaxing ambience and consistent service standards.",
    longDescription:
      "Our restaurant and lounge division offers an elevated dining experience that combines quality cuisine with premium beverages in a sophisticated yet welcoming atmosphere. Whether it's a business lunch, family dinner, or evening out, our culinary team delivers memorable experiences with every visit.",
    icon: UtensilsCrossed,
    color: "#dc2626",
    image: `${CLD}/v1767731181/business-site/home/ejnxuwgberajms4uf0h6.jpg`,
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
    name: "Apartments & Homes",
    shortName: "Apartments & Homes",
    category: "Real Estate",
    description:
      "Experience the perfect blend of comfort, security, and convenience in our fully managed serviced apartments, ideal for short or long-term stays.",
    longDescription:
      "Our serviced apartments division provides premium, fully-furnished living spaces for short and long-term stays. Each unit is thoughtfully designed with modern amenities, 24/7 security, and professional management to ensure guests enjoy a seamless, home-away-from-home experience in the heart of Benin City.",
    icon: Building2,
    color: "#7c3aed",
    image: `${SITE}/apartments.jpg`,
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
      "We value people, diversity, and dignity \u2014 treating colleagues, partners, and customers with courtesy and fairness.",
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
  { value: "360 Living", description: "Integrated services spanning healthcare, retail, and hospitality." },
  { value: "5 Diverse Sectors", description: "A unified ecosystem of essential lifestyle brands." },
  { value: "Expert-Led", description: "Specialized teams across medical, culinary, and real estate domains" },
  { value: "Customer-First", description: "Crafting seamless experiences for every part of your day." },
];

export const testimonials = [
  {
    name: "Industry Partner",
    role: "Partner Organization",
    avatar: images.testimonials[0],
    quote:
      "Visco Group demonstrates a strong commitment to professionalism, consistency, and long-term value creation.",
  },
  {
    name: "Business Associate",
    role: "Strategic Partner",
    avatar: images.testimonials[1],
    quote:
      "Their ability to combine innovation with reliable execution sets them apart across the businesses they operate.",
  },
  {
    name: "Executive Manager",
    role: "Executive Partner",
    avatar: images.testimonials[2],
    quote:
      "Working with Visco has been seamless. Their team blends deep expertise with a genuine focus on collaboration and impact.",
  },
];

export const approachSteps = [
  {
    step: 1,
    title: "Insight and direction",
    description:
      "We begin by understanding market realities, business objectives, and long-term opportunities across each industry we operate in.",
  },
  {
    step: 2,
    title: "Execution and development",
    description:
      "Our teams apply expertise, innovation, and operational discipline to build and scale businesses with clarity and purpose.",
  },
  {
    step: 3,
    title: "Evaluation and continuous improvement",
    description:
      "We consistently review performance, refine strategies, and invest in improvement to ensure sustainable growth and reliability.",
  },
];

export const blogPosts = [
  {
    id: 1,
    title: "How Small Businesses Can Increase Sales with Smart...",
    excerpt:
      "Running a small business is challenging, especially when it comes to keeping track of inventory. Too much stock ties down...",
    author: "Visco CEO",
    date: "Feb 15, 2026",
    category: "business",
    image: images.blog[0],
  },
  {
    id: 2,
    title: "Why Your Next Stay Should Be a Service Apartment (And Not...",
    excerpt:
      "Experience the perfect blend of hotel luxury and the comfort of home in our spacious, fully-serviced apartments. Enj...",
    author: "Anthony Igbinoghodua",
    date: "Jan 22, 2026",
    category: "general",
    image: images.blog[1],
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
