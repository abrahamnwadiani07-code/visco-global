"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  MapPin,
  Phone,
  Mail,
  User,
  CreditCard,
  ShieldCheck,
  Truck,
  Store,
  Check,
  Loader2,
  ShoppingBag,
} from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { formatPrice, PAYSTACK_PUBLIC_KEY } from "@/lib/store-config";
import { placeOrder } from "@/lib/store-api";

const STEPS = [
  { id: 1, label: "Details", sub: "Your info" },
  { id: 2, label: "Delivery", sub: "Address" },
  { id: 3, label: "Pay", sub: "Confirm" },
];

export default function CheckoutPage() {
  const { items, subtotal, clearCart, itemCount } = useCart();
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    notes: "",
  });
  const [mode, setMode] = useState<"delivery" | "pickup">("delivery");
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState("");

  const deliveryFee = mode === "delivery" ? 500 : 0;
  const total = subtotal + deliveryFee;

  // Group items by business
  const grouped: Record<string, { name: string; items: typeof items }> = {};
  items.forEach((item) => {
    if (!grouped[item.businessSlug]) {
      grouped[item.businessSlug] = { name: item.businessName, items: [] };
    }
    grouped[item.businessSlug].items.push(item);
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const canNext = () => {
    if (step === 1) return form.name && form.email && form.phone;
    if (step === 2) return mode === "pickup" || form.address;
    return true;
  };

  const handlePay = async () => {
    setPlacing(true);
    setError("");
    try {
      const data = await placeOrder({
        customer_name: form.name,
        customer_email: form.email,
        customer_phone: form.phone,
        customer_address:
          mode === "delivery"
            ? form.address
            : "Pickup at Visco Group, Benin City",
        notes: form.notes,
        delivery_fee: deliveryFee,
        order_type: mode,
        items: items.map((i) => ({
          id: i.id,
          businessId: i.businessSlug,
          vendor_id: i.businessSlug,
          name: i.name,
          price: i.price,
          quantity: i.quantity,
          image: i.image,
        })),
      });

      if (!data.success) {
        setError(data.error || "Failed to place order");
        setPlacing(false);
        return;
      }

      // Try Paystack inline popup
      if (
        data.payment?.public_key &&
        data.payment?.reference &&
        form.email
      ) {
        const PaystackPop = (window as unknown as Record<string, unknown>)
          .PaystackPop as {
          setup: (config: Record<string, unknown>) => {
            openIframe: () => void;
          };
        } | undefined;

        const handler = PaystackPop?.setup({
          key: data.payment.public_key || PAYSTACK_PUBLIC_KEY,
          email: form.email,
          amount: Math.round(data.payment.amount * 100),
          ref: data.payment.reference,
          currency: "NGN",
          callback: () => {
            clearCart();
            router.push("/order-success");
          },
          onClose: () => setPlacing(false),
        });
        handler?.openIframe();
        return;
      }

      // Paystack redirect fallback
      if (data.payment?.paystack_url) {
        clearCart();
        window.location.href = data.payment.paystack_url;
        return;
      }

      // Order created without payment (demo/cash)
      clearCart();
      router.push("/order-success");
    } catch {
      setError("Network error. Please try again.");
      setPlacing(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center px-4 pt-20">
        <div className="text-center">
          <ShoppingBag className="w-16 h-16 text-text-muted/20 mx-auto mb-4" />
          <p className="text-lg font-heading font-semibold text-primary mb-2">
            Your cart is empty
          </p>
          <Link
            href="/"
            className="text-accent hover:underline font-medium text-sm"
          >
            Browse our businesses
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface pt-20">
      {/* Header */}
      <div className="bg-white border-b sticky top-20 z-30">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center gap-3">
          <button
            onClick={() => router.back()}
            className="p-2 hover:bg-surface rounded-lg transition"
          >
            <ArrowLeft className="w-5 h-5 text-text-muted" />
          </button>
          <div className="flex-1">
            <h1 className="text-lg font-heading font-bold text-primary">
              Checkout
            </h1>
            <p className="text-xs text-text-muted">
              {itemCount} item{itemCount !== 1 ? "s" : ""} from{" "}
              {Object.keys(grouped).length} business
              {Object.keys(grouped).length !== 1 ? "es" : ""}
            </p>
          </div>
          <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">V</span>
          </div>
        </div>

        {/* Steps */}
        <div className="max-w-4xl mx-auto px-4 pb-3">
          <div className="flex items-center">
            {STEPS.map((s, i) => (
              <div key={s.id} className="flex items-center flex-1">
                <div className="flex items-center gap-2">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                      step > s.id
                        ? "bg-green-500 text-white"
                        : step === s.id
                          ? "bg-primary text-white"
                          : "bg-surface-dark text-text-muted"
                    }`}
                  >
                    {step > s.id ? <Check className="w-4 h-4" /> : s.id}
                  </div>
                  <div className="hidden sm:block">
                    <p
                      className={`text-xs font-semibold ${
                        step >= s.id ? "text-primary" : "text-text-muted"
                      }`}
                    >
                      {s.label}
                    </p>
                    <p className="text-[10px] text-text-muted">{s.sub}</p>
                  </div>
                </div>
                {i < STEPS.length - 1 && (
                  <div
                    className={`flex-1 h-0.5 mx-3 rounded ${
                      step > s.id ? "bg-green-500" : "bg-surface-dark"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6">
        <div className="grid lg:grid-cols-5 gap-6">
          {/* Main content */}
          <div className="lg:col-span-3">
            {/* STEP 1: Details */}
            {step === 1 && (
              <div className="bg-white rounded-2xl border border-gray-100 p-6">
                <h2 className="text-lg font-heading font-bold text-primary mb-1">
                  Your Details
                </h2>
                <p className="text-sm text-text-muted mb-6">
                  We&apos;ll use this to send your order confirmation
                </p>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-primary mb-1.5 block">
                      Full Name
                    </label>
                    <div className="relative">
                      <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="John Doe"
                        className="w-full pl-11 pr-4 py-3 bg-surface border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition"
                      />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-primary mb-1.5 block">
                        Email
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                        <input
                          type="email"
                          name="email"
                          value={form.email}
                          onChange={handleChange}
                          required
                          placeholder="you@email.com"
                          className="w-full pl-11 pr-4 py-3 bg-surface border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-primary mb-1.5 block">
                        Phone
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                        <input
                          type="tel"
                          name="phone"
                          value={form.phone}
                          onChange={handleChange}
                          required
                          placeholder="+234 800 000 0000"
                          className="w-full pl-11 pr-4 py-3 bg-surface border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 2: Delivery */}
            {step === 2 && (
              <div className="bg-white rounded-2xl border border-gray-100 p-6">
                <h2 className="text-lg font-heading font-bold text-primary mb-1">
                  Delivery Method
                </h2>
                <p className="text-sm text-text-muted mb-6">
                  Choose how you&apos;d like to receive your order
                </p>
                <div className="grid grid-cols-2 gap-3 mb-6">
                  {[
                    {
                      id: "delivery" as const,
                      label: "Delivery",
                      sub: "To your address",
                      icon: Truck,
                      fee: formatPrice(500),
                    },
                    {
                      id: "pickup" as const,
                      label: "Pickup",
                      sub: "At Visco, Benin City",
                      icon: Store,
                      fee: "Free",
                    },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => setMode(opt.id)}
                      className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-all text-left ${
                        mode === opt.id
                          ? "border-accent bg-accent/5"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <div
                        className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                          mode === opt.id
                            ? "bg-accent text-white"
                            : "bg-surface text-text-muted"
                        }`}
                      >
                        <opt.icon className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-primary">
                          {opt.label}
                        </p>
                        <p className="text-xs text-text-muted">
                          {opt.sub} &middot; {opt.fee}
                        </p>
                      </div>
                      {mode === opt.id && (
                        <Check className="w-5 h-5 text-accent ml-auto" />
                      )}
                    </button>
                  ))}
                </div>

                {mode === "delivery" && (
                  <div>
                    <label className="text-sm font-medium text-primary mb-1.5 block">
                      Delivery Address
                    </label>
                    <div className="relative">
                      <MapPin className="absolute left-3.5 top-3.5 w-4 h-4 text-text-muted" />
                      <textarea
                        name="address"
                        value={form.address}
                        onChange={handleChange}
                        required
                        placeholder="Enter your full delivery address in Benin City"
                        className="w-full pl-11 pr-4 py-3 bg-surface border border-gray-200 rounded-xl text-sm resize-none h-20 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition"
                      />
                    </div>
                  </div>
                )}

                {mode === "pickup" && (
                  <div className="bg-surface rounded-xl p-4 flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-accent mt-0.5 shrink-0" />
                    <div>
                      <p className="text-sm font-semibold text-primary">
                        Visco Group of Companies
                      </p>
                      <p className="text-xs text-text-muted">
                        9, Igbinaduwa Street Off Siluko Road, Benin City, Edo
                        State
                      </p>
                      <p className="text-xs text-text-muted mt-1">
                        Your order will be ready for pickup in 15-30 minutes
                      </p>
                    </div>
                  </div>
                )}

                <div className="mt-4">
                  <label className="text-sm font-medium text-primary mb-1.5 block">
                    Order Notes (optional)
                  </label>
                  <textarea
                    name="notes"
                    value={form.notes}
                    onChange={handleChange}
                    placeholder="Any special instructions..."
                    className="w-full px-4 py-3 bg-surface border border-gray-200 rounded-xl text-sm resize-none h-16 focus:outline-none focus:ring-2 focus:ring-accent/20 transition"
                  />
                </div>
              </div>
            )}

            {/* STEP 3: Pay */}
            {step === 3 && (
              <div className="space-y-4">
                {/* Order review */}
                <div className="bg-white rounded-2xl border border-gray-100 p-6">
                  <h2 className="text-lg font-heading font-bold text-primary mb-4">
                    Review Your Order
                  </h2>
                  <div className="space-y-4">
                    {Object.entries(grouped).map(([bizSlug, group]) => (
                      <div key={bizSlug}>
                        <p className="text-xs font-bold text-accent uppercase tracking-wider mb-2">
                          {group.name}
                        </p>
                        <div className="space-y-2">
                          {group.items.map((item) => (
                            <div
                              key={`${item.businessSlug}-${item.id}`}
                              className="flex items-center justify-between text-sm"
                            >
                              <div className="flex items-center gap-2 min-w-0">
                                <div className="w-10 h-10 rounded-lg overflow-hidden shrink-0 bg-surface">
                                  {item.image && (
                                    <img
                                      src={item.image}
                                      alt=""
                                      className="w-full h-full object-cover"
                                    />
                                  )}
                                </div>
                                <div className="min-w-0">
                                  <p className="text-primary font-medium truncate">
                                    {item.name}
                                  </p>
                                  <p className="text-xs text-text-muted">
                                    {item.quantity}x{" "}
                                    {formatPrice(item.price)}
                                  </p>
                                </div>
                              </div>
                              <span className="text-primary font-semibold shrink-0 ml-2">
                                {formatPrice(item.price * item.quantity)}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Customer info summary */}
                <div className="bg-white rounded-2xl border border-gray-100 p-6">
                  <div className="grid sm:grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-xs text-text-muted mb-0.5">Name</p>
                      <p className="font-medium text-primary">{form.name}</p>
                    </div>
                    <div>
                      <p className="text-xs text-text-muted mb-0.5">Phone</p>
                      <p className="font-medium text-primary">{form.phone}</p>
                    </div>
                    <div>
                      <p className="text-xs text-text-muted mb-0.5">Email</p>
                      <p className="font-medium text-primary">{form.email}</p>
                    </div>
                    <div>
                      <p className="text-xs text-text-muted mb-0.5">
                        {mode === "delivery" ? "Delivery Address" : "Pickup"}
                      </p>
                      <p className="font-medium text-primary">
                        {mode === "delivery"
                          ? form.address
                          : "Visco Group, Benin City"}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setStep(1)}
                    className="text-xs text-accent hover:underline mt-3"
                  >
                    Edit details
                  </button>
                </div>

                {/* Payment method */}
                <div className="bg-white rounded-2xl border border-gray-100 p-6">
                  <h3 className="text-sm font-bold text-primary mb-3">
                    Payment Method
                  </h3>
                  <div className="flex items-center gap-3 p-3 bg-accent/5 border border-accent/20 rounded-xl">
                    <CreditCard className="w-5 h-5 text-accent" />
                    <div>
                      <p className="text-sm font-medium text-primary">
                        Pay with Paystack
                      </p>
                      <p className="text-xs text-text-muted">
                        Card, Bank Transfer, USSD
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 mt-3 text-xs text-text-muted">
                    <ShieldCheck className="w-3.5 h-3.5 text-green-500" />
                    Secured by Paystack. Your payment info is encrypted.
                  </div>
                </div>
              </div>
            )}

            {/* Navigation buttons */}
            <div className="flex gap-3 mt-6">
              {step > 1 && (
                <button
                  onClick={() => setStep((s) => s - 1)}
                  className="flex items-center gap-2 px-6 py-3 border border-gray-200 text-text-muted font-medium rounded-xl hover:bg-surface transition text-sm"
                >
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>
              )}
              {step < 3 ? (
                <button
                  onClick={() => setStep((s) => s + 1)}
                  disabled={!canNext()}
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-primary hover:bg-primary-light disabled:bg-gray-300 text-white font-bold rounded-xl transition text-sm"
                >
                  Continue <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={handlePay}
                  disabled={placing}
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-3.5 bg-accent hover:bg-accent-dark disabled:bg-gray-300 text-white font-bold rounded-xl transition text-base"
                >
                  {placing ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />{" "}
                      Processing...
                    </>
                  ) : (
                    `Pay ${formatPrice(total)}`
                  )}
                </button>
              )}
            </div>

            {error && (
              <p className="text-red-500 text-sm mt-3 text-center">{error}</p>
            )}

            {/* Powered by */}
            <div className="flex items-center justify-center gap-2 mt-4 pb-4">
              <span className="text-[10px] text-text-muted">Powered by</span>
              <a
                href="https://www.bestfoodmarket.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[10px] font-bold text-accent"
              >
                BestFoodMarket
              </a>
            </div>
          </div>

          {/* Sidebar — Order Summary */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl border border-gray-100 p-5 sticky top-44">
              <h3 className="font-heading font-bold text-primary mb-4 flex items-center gap-2">
                <ShoppingBag className="w-4 h-4 text-accent" /> Order Summary
              </h3>

              <div className="space-y-3 mb-4">
                {Object.entries(grouped).map(([bizSlug, group]) => (
                  <div key={bizSlug}>
                    <p className="text-[10px] font-bold text-accent uppercase tracking-wider mb-1.5">
                      {group.name}
                    </p>
                    <div className="space-y-1.5">
                      {group.items.map((item) => (
                        <div
                          key={`${item.businessSlug}-${item.id}`}
                          className="flex items-center justify-between text-sm"
                        >
                          <div className="flex items-center gap-1.5 min-w-0">
                            <span className="w-5 h-5 bg-surface text-text-muted text-[10px] font-bold rounded flex items-center justify-center shrink-0">
                              {item.quantity}x
                            </span>
                            <span className="text-text-muted truncate text-xs">
                              {item.name}
                            </span>
                          </div>
                          <span className="text-primary font-medium shrink-0 ml-2 text-xs">
                            {formatPrice(item.price * item.quantity)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="border-t border-gray-100 pt-3 space-y-1.5 text-sm">
                <div className="flex justify-between text-text-muted">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-text-muted">
                  <span>Delivery</span>
                  <span>
                    {mode === "pickup" ? "Free" : formatPrice(deliveryFee)}
                  </span>
                </div>
                <div className="flex justify-between font-bold text-primary text-base pt-2 border-t border-gray-100">
                  <span>Total</span>
                  <span className="text-accent">{formatPrice(total)}</span>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {["Secure payment", "Fast delivery", "Order tracking"].map(
                  (b) => (
                    <span
                      key={b}
                      className="flex items-center gap-1 px-2 py-1 bg-green-50 text-green-700 text-[10px] font-medium rounded-full"
                    >
                      <Check className="w-3 h-3" /> {b}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
