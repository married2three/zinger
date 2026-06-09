import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, CheckCircle2, ChefHat, Bike, Home, Search, Package } from "lucide-react";
import logo from "@/assets/zinger-logo.png";
import { getOrder, getOrders, getCurrentStageIndex, STAGE_TIMELINE } from "@/lib/orders";

const stageIcons = [CheckCircle2, ChefHat, Bike, Home];

const TrackOrder = () => {
  const { orderNumber } = useParams();
  const navigate = useNavigate();
  const [lookup, setLookup] = useState("");
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 5000);
    return () => clearInterval(t);
  }, []);

  const order = orderNumber ? getOrder(Number(orderNumber)) : getOrders()[0];

  if (!order) {
    return (
      <div className="min-h-screen bg-background pt-8 pb-16">
        <div className="container mx-auto px-4 max-w-md">
          <div className="flex items-center gap-4 mb-8">
            <button onClick={() => navigate("/")} className="text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft size={24} />
            </button>
            <img src={logo} alt="Zinger" className="h-10 w-10" />
            <h1 className="font-display text-3xl text-foreground">TRACK ORDER</h1>
          </div>

          <div className="bg-card border border-border rounded-2xl p-8 text-center space-y-6">
            <Package size={56} className="text-primary mx-auto" />
            <p className="font-body text-muted-foreground">
              {orderNumber ? `We couldn't find order #${orderNumber}.` : "Enter your order number to see its status."}
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (lookup.trim()) navigate(`/track/${lookup.trim()}`);
              }}
              className="space-y-3"
            >
              <div className="relative">
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  inputMode="numeric"
                  placeholder="Order number"
                  value={lookup}
                  onChange={(e) => setLookup(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 rounded-xl bg-muted border border-border text-foreground font-body placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                />
              </div>
              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-gradient-fire font-body font-semibold text-primary-foreground hover:opacity-90 transition-opacity shadow-glow"
              >
                Track Order
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  const currentIdx = getCurrentStageIndex(order.placedAt, now);
  const placed = new Date(order.placedAt);
  const eta = new Date(order.placedAt + 30 * 60000);

  return (
    <div className="min-h-screen bg-background pt-8 pb-16">
      <div className="container mx-auto px-4 max-w-2xl">
        <div className="flex items-center gap-4 mb-8">
          <button onClick={() => navigate("/")} className="text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft size={24} />
          </button>
          <img src={logo} alt="Zinger" className="h-10 w-10" />
          <h1 className="font-display text-3xl text-foreground">TRACK ORDER</h1>
        </div>

        <div className="bg-card border border-border rounded-2xl p-6 mb-6">
          <div className="flex justify-between items-start mb-1">
            <div>
              <p className="font-body text-sm text-muted-foreground">Order</p>
              <p className="font-display text-3xl text-gradient-fire">#{order.orderNumber}</p>
            </div>
            <div className="text-right">
              <p className="font-body text-sm text-muted-foreground">ETA</p>
              <p className="font-display text-xl text-foreground">
                {eta.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
              </p>
            </div>
          </div>
          <p className="font-body text-xs text-muted-foreground">
            Placed at {placed.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
          </p>
        </div>

        <div className="bg-card border border-border rounded-2xl p-6 mb-6">
          <h2 className="font-display text-xl text-foreground mb-6">STATUS</h2>
          <div className="space-y-6">
            {STAGE_TIMELINE.map((s, i) => {
              const Icon = stageIcons[i];
              const reached = i <= currentIdx;
              const isCurrent = i === currentIdx;
              return (
                <div key={s.stage} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-11 h-11 rounded-full flex items-center justify-center transition-all ${
                        reached
                          ? "bg-gradient-fire text-primary-foreground shadow-glow"
                          : "bg-muted text-muted-foreground"
                      } ${isCurrent ? "animate-pulse" : ""}`}
                    >
                      <Icon size={20} />
                    </div>
                    {i < STAGE_TIMELINE.length - 1 && (
                      <div className={`w-0.5 flex-1 mt-2 ${i < currentIdx ? "bg-primary" : "bg-border"}`} style={{ minHeight: 24 }} />
                    )}
                  </div>
                  <div className="pb-2">
                    <p className={`font-display text-lg ${reached ? "text-foreground" : "text-muted-foreground"}`}>{s.label}</p>
                    <p className="font-body text-sm text-muted-foreground">{s.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-card border border-border rounded-2xl p-6">
          <h3 className="font-display text-lg text-foreground mb-4">DELIVERY TO</h3>
          <p className="font-body text-sm text-foreground">{order.name}</p>
          <p className="font-body text-sm text-muted-foreground">{order.phone}</p>
          <p className="font-body text-sm text-muted-foreground">{order.address}</p>
          <div className="border-t border-border mt-4 pt-4 flex justify-between">
            <span className="font-body text-sm text-muted-foreground">Total</span>
            <span className="font-display text-xl text-gradient-fire">${order.total.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrackOrder;
