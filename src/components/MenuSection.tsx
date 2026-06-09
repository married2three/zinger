import { useState } from "react";
import { useCart } from "@/contexts/CartContext";
import { toast } from "sonner";
import { categories, menuItems, type MenuItem } from "@/data/menuData";

const MenuSection = () => {
  const [active, setActive] = useState("All");
  const { addItem } = useCart();
  const filtered = active === "All" ? menuItems : menuItems.filter((i) => i.category === active);

  const handleAddToCart = (item: MenuItem) => {
    addItem({ name: item.name, price: item.price, image: item.image });
    toast.success(`${item.name} added to cart!`, { duration: 2000 });
  };

  return (
    <section id="menu" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/30 to-background" />
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <span className="font-body text-sm font-medium text-secondary uppercase tracking-widest">What We Serve</span>
          <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl mt-3 text-foreground">
            OUR <span className="text-gradient-fire">MENU</span>
          </h2>
          <p className="font-body text-muted-foreground mt-4">{menuItems.length} items across {categories.length - 1} categories</p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-14">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-6 py-2.5 rounded-full font-body text-sm font-medium transition-all ${
                active === cat
                  ? "bg-gradient-fire text-primary-foreground shadow-glow"
                  : "bg-muted text-muted-foreground hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <div
              key={item.name}
              className="group bg-card rounded-2xl border border-border overflow-hidden hover:border-primary/50 transition-all duration-300 hover:shadow-glow"
            >
              <div className="relative h-56 bg-muted flex items-center justify-center overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  width={768}
                  height={768}
                  className="w-48 h-48 object-contain group-hover:scale-110 transition-transform duration-500"
                />
                {item.tag && (
                  <span className="absolute top-4 right-4 bg-gradient-fire text-primary-foreground text-xs font-body font-semibold px-3 py-1 rounded-full">
                    {item.tag}
                  </span>
                )}
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-display text-2xl text-foreground">{item.name}</h3>
                  <span className="font-display text-2xl text-gradient-fire">${item.price.toFixed(2)}</span>
                </div>
                <p className="font-body text-sm text-muted-foreground mb-4">{item.description}</p>
                <button
                  onClick={() => handleAddToCart(item)}
                  className="w-full py-3 rounded-xl border border-border font-body font-semibold text-sm text-foreground hover:bg-gradient-fire hover:text-primary-foreground hover:border-transparent transition-all"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MenuSection;
