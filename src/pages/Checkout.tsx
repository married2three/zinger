import { useState } from "react";
import { useCart } from "@/contexts/CartContext";
import { useNavigate } from "react-router-dom";
import { CreditCard, CheckCircle2, ArrowLeft, Loader2, MapPin, User, Phone, Building2 } from "lucide-react";
import logo from "@/assets/zinger-logo.png";
import { saveOrder } from "@/lib/orders";

type Step = "details" | "payment" | "processing" | "success";
type PaymentMethod = "card" | "transfer";

const CheckoutPage = () => {
  const { items, total, clearCart } = useCart();
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>("details");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("card");
  const [form, setForm] = useState({ name: "", phone: "", address: "", cardNumber: "", expiry: "", cvv: "" });
  const [orderNumber] = useState(() => Math.floor(Math.random() * 9000 + 1000));

  const handleDetailsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep("payment");
  };

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    setStep("processing");
    setTimeout(() => {
      saveOrder({
        orderNumber,
        placedAt: Date.now(),
        total,
        paymentMethod,
        name: form.name,
        phone: form.phone,
        address: form.address,
        items: items.map((i) => ({ name: i.name, quantity: i.quantity, price: i.price, image: i.image })),
      });
      clearCart();
      setStep("success");
    }, 2500);
  };

  if (items.length === 0 && step !== "success") {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="font-display text-3xl text-foreground mb-4">NO ITEMS IN CART</p>
          <button onClick={() => navigate("/")} className="bg-gradient-fire px-8 py-3 rounded-xl font-body font-semibold text-primary-foreground">
            Back to Menu
          </button>
        </div>
      </div>
    );
  }

  if (step === "processing") {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-6">
          <Loader2 size={64} className="text-primary animate-spin mx-auto" />
          <p className="font-display text-3xl text-foreground">
            {paymentMethod === "card" ? "PROCESSING PAYMENT..." : "VERIFYING TRANSFER..."}
          </p>
          <p className="font-body text-muted-foreground">Please wait while we confirm your order</p>
        </div>
      </div>
    );
  }

  if (step === "success") {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-6 max-w-md px-4">
          <div className="w-24 h-24 mx-auto rounded-full bg-green-500/20 flex items-center justify-center">
            <CheckCircle2 size={48} className="text-green-500" />
          </div>
          <h1 className="font-display text-4xl sm:text-5xl text-foreground">ORDER CONFIRMED!</h1>
          <p className="font-body text-muted-foreground">
            Your order <span className="text-secondary font-semibold">#{orderNumber}</span> has been placed successfully. Your food is being prepared!
          </p>
          <div className="bg-card border border-border rounded-2xl p-6 text-left space-y-2">
            <div className="flex justify-between font-body text-sm">
              <span className="text-muted-foreground">Estimated Delivery</span>
              <span className="text-foreground font-semibold">25-35 minutes</span>
            </div>
            <div className="flex justify-between font-body text-sm">
              <span className="text-muted-foreground">Payment Method</span>
              <span className="text-foreground font-semibold">{paymentMethod === "card" ? "Card" : "Bank Transfer"}</span>
            </div>
            <div className="flex justify-between font-body text-sm">
              <span className="text-muted-foreground">Payment</span>
              <span className="text-green-500 font-semibold">Paid ✓</span>
            </div>
            <div className="flex justify-between font-body text-sm pt-2 border-t border-border">
              <span className="text-muted-foreground">Total Charged</span>
              <span className="font-display text-xl text-gradient-fire">${total.toFixed(2)}</span>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={() => navigate(`/track/${orderNumber}`)}
              className="bg-gradient-fire px-8 py-4 rounded-xl font-body font-semibold text-primary-foreground text-lg hover:opacity-90 transition-opacity shadow-glow"
            >
              Track My Order
            </button>
            <button
              onClick={() => navigate("/")}
              className="border border-border px-8 py-4 rounded-xl font-body font-semibold text-foreground text-lg hover:bg-muted transition-colors"
            >
              Back to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pt-8 pb-16">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="flex items-center gap-4 mb-8">
          <button onClick={() => navigate("/")} className="text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft size={24} />
          </button>
          <img src={logo} alt="Zinger" className="h-10 w-10" />
          <h1 className="font-display text-3xl text-foreground">CHECKOUT</h1>
        </div>

        <div className="flex gap-2 mb-10">
          <div className={`flex-1 h-1.5 rounded-full ${step === "details" || step === "payment" ? "bg-gradient-fire" : "bg-muted"}`} />
          <div className={`flex-1 h-1.5 rounded-full ${step === "payment" ? "bg-gradient-fire" : "bg-muted"}`} />
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          <div className="lg:col-span-3">
            {step === "details" && (
              <form onSubmit={handleDetailsSubmit} className="space-y-6">
                <h2 className="font-display text-2xl text-foreground">DELIVERY DETAILS</h2>
                <div className="space-y-4">
                  <div className="relative">
                    <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    <input
                      required
                      type="text"
                      placeholder="Full Name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full pl-12 pr-4 py-4 rounded-xl bg-muted border border-border text-foreground font-body placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>
                  <div className="relative">
                    <Phone size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    <input
                      required
                      type="tel"
                      placeholder="Phone Number"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full pl-12 pr-4 py-4 rounded-xl bg-muted border border-border text-foreground font-body placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>
                  <div className="relative">
                    <MapPin size={18} className="absolute left-4 top-4 text-muted-foreground" />
                    <textarea
                      required
                      placeholder="Delivery Address"
                      value={form.address}
                      onChange={(e) => setForm({ ...form, address: e.target.value })}
                      rows={3}
                      className="w-full pl-12 pr-4 py-4 rounded-xl bg-muted border border-border text-foreground font-body placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors resize-none"
                    />
                  </div>
                </div>
                <button type="submit" className="w-full py-4 rounded-xl bg-gradient-fire font-body font-semibold text-primary-foreground text-lg hover:opacity-90 transition-opacity shadow-glow">
                  Continue to Payment
                </button>
              </form>
            )}

            {step === "payment" && (
              <form onSubmit={handlePayment} className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-2xl text-foreground">PAYMENT</h2>
                  <button type="button" onClick={() => setStep("details")} className="font-body text-sm text-primary hover:underline">
                    ← Back
                  </button>
                </div>

                {/* Payment method selector */}
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("card")}
                    className={`flex items-center justify-center gap-2 py-4 rounded-xl border-2 font-body font-semibold text-sm transition-all ${
                      paymentMethod === "card"
                        ? "border-primary bg-primary/10 text-foreground"
                        : "border-border text-muted-foreground hover:border-primary/50"
                    }`}
                  >
                    <CreditCard size={18} />
                    Card Payment
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("transfer")}
                    className={`flex items-center justify-center gap-2 py-4 rounded-xl border-2 font-body font-semibold text-sm transition-all ${
                      paymentMethod === "transfer"
                        ? "border-primary bg-primary/10 text-foreground"
                        : "border-border text-muted-foreground hover:border-primary/50"
                    }`}
                  >
                    <Building2 size={18} />
                    Bank Transfer
                  </button>
                </div>

                {paymentMethod === "card" && (
                  <div className="bg-muted border border-border rounded-2xl p-6 space-y-4">
                    <div className="flex items-center gap-3 mb-2">
                      <CreditCard size={20} className="text-primary" />
                      <span className="font-body font-semibold text-foreground">Credit / Debit Card</span>
                    </div>
                    <input
                      required
                      type="text"
                      placeholder="Card Number"
                      maxLength={19}
                      value={form.cardNumber}
                      onChange={(e) => {
                        const val = e.target.value.replace(/\D/g, "").replace(/(.{4})/g, "$1 ").trim();
                        setForm({ ...form, cardNumber: val });
                      }}
                      className="w-full px-4 py-4 rounded-xl bg-card border border-border text-foreground font-body placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors tracking-widest"
                    />
                    <div className="grid grid-cols-2 gap-4">
                      <input
                        required
                        type="text"
                        placeholder="MM/YY"
                        maxLength={5}
                        value={form.expiry}
                        onChange={(e) => {
                          let val = e.target.value.replace(/\D/g, "");
                          if (val.length >= 2) val = val.slice(0, 2) + "/" + val.slice(2);
                          setForm({ ...form, expiry: val });
                        }}
                        className="w-full px-4 py-4 rounded-xl bg-card border border-border text-foreground font-body placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                      />
                      <input
                        required
                        type="text"
                        placeholder="CVV"
                        maxLength={3}
                        value={form.cvv}
                        onChange={(e) => setForm({ ...form, cvv: e.target.value.replace(/\D/g, "") })}
                        className="w-full px-4 py-4 rounded-xl bg-card border border-border text-foreground font-body placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                      />
                    </div>
                    <p className="font-body text-xs text-muted-foreground text-center mt-2">
                      🔒 This is a simulated payment. No real charges will be made.
                    </p>
                  </div>
                )}

                {paymentMethod === "transfer" && (
                  <div className="bg-muted border border-border rounded-2xl p-6 space-y-4">
                    <div className="flex items-center gap-3 mb-2">
                      <Building2 size={20} className="text-primary" />
                      <span className="font-body font-semibold text-foreground">Bank Transfer Details</span>
                    </div>
                    <div className="bg-card border border-border rounded-xl p-4 space-y-3">
                      <div className="flex justify-between font-body text-sm">
                        <span className="text-muted-foreground">Bank Name</span>
                        <span className="text-foreground font-semibold">Zinger National Bank</span>
                      </div>
                      <div className="flex justify-between font-body text-sm">
                        <span className="text-muted-foreground">Account Name</span>
                        <span className="text-foreground font-semibold">Zinger Foods Ltd</span>
                      </div>
                      <div className="flex justify-between font-body text-sm">
                        <span className="text-muted-foreground">Account Number</span>
                        <span className="text-foreground font-semibold tracking-wider">1234 5678 9012</span>
                      </div>
                      <div className="flex justify-between font-body text-sm">
                        <span className="text-muted-foreground">Reference</span>
                        <span className="text-secondary font-semibold">ZNG-{orderNumber}</span>
                      </div>
                      <div className="flex justify-between font-body text-sm pt-2 border-t border-border">
                        <span className="text-muted-foreground">Amount</span>
                        <span className="font-display text-xl text-gradient-fire">${total.toFixed(2)}</span>
                      </div>
                    </div>
                    <p className="font-body text-xs text-muted-foreground text-center mt-2">
                      🔒 This is a simulated transfer. Use the reference above when making payment.
                    </p>
                  </div>
                )}

                <button type="submit" className="w-full py-4 rounded-xl bg-gradient-fire font-body font-semibold text-primary-foreground text-lg hover:opacity-90 transition-opacity shadow-glow">
                  {paymentMethod === "card" ? `Pay $${total.toFixed(2)}` : "I've Made the Transfer"}
                </button>
              </form>
            )}
          </div>

          <div className="lg:col-span-2">
            <div className="bg-card border border-border rounded-2xl p-6 sticky top-8">
              <h3 className="font-display text-xl text-foreground mb-4">ORDER SUMMARY</h3>
              <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
                {items.map((item) => (
                  <div key={item.name} className="flex items-center gap-3">
                    <img src={item.image} alt={item.name} className="w-12 h-12 object-contain rounded-lg" />
                    <div className="flex-1">
                      <p className="font-body text-sm text-foreground">{item.name}</p>
                      <p className="font-body text-xs text-muted-foreground">x{item.quantity}</p>
                    </div>
                    <span className="font-body text-sm font-semibold text-foreground">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-border pt-4 space-y-2">
                <div className="flex justify-between font-body text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="text-foreground">${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-body text-sm">
                  <span className="text-muted-foreground">Delivery</span>
                  <span className="text-secondary font-semibold">FREE</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-border">
                  <span className="font-display text-xl text-foreground">TOTAL</span>
                  <span className="font-display text-2xl text-gradient-fire">${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
