import { X, Plus, Minus, ShoppingBag } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { useNavigate } from "react-router-dom";

const CartDrawer = () => {
  const { items, removeItem, updateQuantity, total, itemCount, isCartOpen, setIsCartOpen } = useCart();
  const navigate = useNavigate();

  const handleClose = () => setIsCartOpen(false);

  if (!isCartOpen) return null;

  return (
    <>
      <div className="fixed inset-0 bg-background/60 backdrop-blur-sm z-50" onClick={() => setIsCartOpen(false)} />
      <div className="fixed top-0 right-0 h-full w-full max-w-md bg-card border-l border-border z-50 flex flex-col shadow-2xl">
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center gap-3">
            <ShoppingBag size={24} className="text-primary" />
            <h2 className="font-display text-2xl text-foreground">YOUR CART</h2>
            <span className="bg-primary text-primary-foreground text-xs font-body font-bold px-2 py-0.5 rounded-full">
              {itemCount}
            </span>
          </div>
          <button onClick={() => setIsCartOpen(false)} className="text-muted-foreground hover:text-foreground transition-colors">
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <ShoppingBag size={64} className="text-muted-foreground/30 mb-4" />
              <p className="font-display text-2xl text-muted-foreground">CART IS EMPTY</p>
              <p className="font-body text-sm text-muted-foreground mt-2">Add some delicious items from our menu!</p>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.name} className="flex gap-4 bg-muted rounded-xl p-4">
                <img src={item.image} alt={item.name} className="w-20 h-20 object-contain rounded-lg" />
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <h3 className="font-display text-lg text-foreground">{item.name}</h3>
                    <button onClick={() => removeItem(item.name)} className="text-muted-foreground hover:text-destructive transition-colors">
                      <X size={16} />
                    </button>
                  </div>
                  <p className="font-display text-lg text-gradient-fire">${(item.price * item.quantity).toFixed(2)}</p>
                  <div className="flex items-center gap-3 mt-2">
                    <button
                      onClick={() => updateQuantity(item.name, item.quantity - 1)}
                      className="w-8 h-8 rounded-lg bg-card border border-border flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="font-body font-semibold text-foreground w-6 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.name, item.quantity + 1)}
                      className="w-8 h-8 rounded-lg bg-card border border-border flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="p-6 border-t border-border space-y-4">
            <div className="flex justify-between items-center">
              <span className="font-body text-muted-foreground">Subtotal</span>
              <span className="font-display text-2xl text-foreground">${total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="font-body text-muted-foreground">Delivery</span>
              <span className="font-body text-sm text-secondary font-semibold">FREE</span>
            </div>
            <div className="flex justify-between items-center pt-2 border-t border-border">
              <span className="font-display text-xl text-foreground">TOTAL</span>
              <span className="font-display text-3xl text-gradient-fire">${total.toFixed(2)}</span>
            </div>
            <button
              onClick={() => {
                setIsCartOpen(false);
                navigate("/checkout");
              }}
              className="w-full py-4 rounded-xl bg-gradient-fire font-body font-semibold text-primary-foreground text-lg hover:opacity-90 transition-opacity shadow-glow"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default CartDrawer;
