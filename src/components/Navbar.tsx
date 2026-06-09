import { useState } from "react";
import { Menu, X, ShoppingBag, Sun, Moon, Package } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "@/contexts/CartContext";
import { useTheme } from "@/contexts/ThemeContext";
import logo from "@/assets/zinger-logo.png";

const navLinks = [
  { label: "Home", href: "/#home" },
  { label: "Menu", href: "/#menu" },
  { label: "Specials", href: "/#specials" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { itemCount, setIsCartOpen } = useCart();
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border">
      <div className="container mx-auto flex items-center justify-between h-20 px-4">
        <a href="#home" className="flex items-center gap-3">
          <img src={logo} alt="Zinger Logo" className="h-20 w-20 -my-2" />
          <span className="font-display text-4xl text-gradient-fire">ZINGER</span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="font-body text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              {link.label}
            </a>
          ))}

          <Link
            to="/track"
            className="flex items-center gap-1.5 font-body text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            <Package size={16} /> Track Order
          </Link>

          <button
            onClick={toggleTheme}
            className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button
            onClick={() => setIsCartOpen(true)}
            className="relative w-10 h-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
          >
            <ShoppingBag size={18} />
            {itemCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-primary text-primary-foreground text-xs font-body font-bold flex items-center justify-center">
                {itemCount}
              </span>
            )}
          </button>

          <a
            href="#menu"
            className="bg-gradient-fire px-6 py-2.5 rounded-lg font-body text-sm font-semibold text-primary-foreground hover:opacity-90 transition-opacity"
          >
            Order Now
          </a>
        </div>

        <div className="flex md:hidden items-center gap-3">
          <button
            onClick={toggleTheme}
            className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative w-10 h-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground"
          >
            <ShoppingBag size={18} />
            {itemCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-primary text-primary-foreground text-xs font-body font-bold flex items-center justify-center">
                {itemCount}
              </span>
            )}
          </button>
          <button className="text-foreground" onClick={() => { setOpen(!open); setIsCartOpen(false); }}>
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-background border-t border-border px-4 pb-6 relative z-[60]">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="block py-3 font-body text-muted-foreground hover:text-foreground transition-colors"
              onClick={() => { setOpen(false); setIsCartOpen(false); }}
            >
              {link.label}
            </a>
          ))}
          <Link
            to="/track"
            className="flex items-center gap-2 py-3 font-body text-muted-foreground hover:text-foreground transition-colors"
            onClick={() => { setOpen(false); setIsCartOpen(false); }}
          >
            <Package size={16} /> Track Order
          </Link>
          <a
            href="/#menu"
            className="mt-2 block text-center bg-gradient-fire px-6 py-3 rounded-lg font-body font-semibold text-primary-foreground"
            onClick={() => { setOpen(false); setIsCartOpen(false); }}
          >
            Order Now
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
