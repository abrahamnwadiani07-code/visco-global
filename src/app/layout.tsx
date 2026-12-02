import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CartProvider } from "@/lib/cart-context";
import CartDrawer from "@/components/CartDrawer";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Visco Group of Companies | Excellence in Every Business",
    template: "%s | Visco Group",
  },
  description:
    "A unified group building trusted and future-ready businesses across healthcare, retail, hospitality, and real estate in Benin City, Nigeria.",
  keywords: [
    "Visco Group",
    "Benin City",
    "Nigeria",
    "healthcare",
    "supermarket",
    "restaurant",
    "pharmacy",
    "apartments",
    "laboratory",
    "diagnostics",
  ],
  openGraph: {
    title: "Visco Group of Companies",
    description:
      "Excellence in healthcare, retail, hospitality, and real estate.",
    url: "https://viscoglobalgroup.com",
    siteName: "Visco Group of Companies",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <script src="https://js.paystack.co/v2/inline.js" async />
      </head>
      <body className="min-h-screen flex flex-col antialiased">
        <CartProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
