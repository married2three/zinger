import { MapPin, Phone, Mail, Instagram, Facebook, Twitter } from "lucide-react";
import logo from "@/assets/zinger-logo.png";

const Footer = () => {
  return (
    <footer id="contact" className="border-t border-border bg-card pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img src={logo} alt="Zinger" className="h-10 w-10" />
              <span className="font-display text-2xl text-gradient-fire">ZINGER</span>
            </div>
            <p className="font-body text-sm text-muted-foreground">
              Crispy chicken, proper sauces, and a menu we'd happily eat ourselves.
            </p>
          </div>

          <div>
            <h4 className="font-display text-xl text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-2 font-body text-sm text-muted-foreground">
              <li><a href="#home" className="hover:text-foreground transition-colors">Home</a></li>
              <li><a href="#menu" className="hover:text-foreground transition-colors">Menu</a></li>
              <li><a href="#specials" className="hover:text-foreground transition-colors">Specials</a></li>
              <li><a href="#about" className="hover:text-foreground transition-colors">About Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-xl text-foreground mb-4">Contact</h4>
            <ul className="space-y-3 font-body text-sm text-muted-foreground">
              <li className="flex items-center gap-2"><MapPin size={16} className="text-primary" /> 123 Flavor Street, Food City</li>
              <li className="flex items-center gap-2"><Phone size={16} className="text-primary" /> +1 (555) 123-4567</li>
              <li className="flex items-center gap-2"><Mail size={16} className="text-primary" /> hello@zinger.com</li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-xl text-foreground mb-4">Hours</h4>
            <ul className="space-y-2 font-body text-sm text-muted-foreground">
              <li>Mon - Thu: 10am - 10pm</li>
              <li>Fri - Sat: 10am - 12am</li>
              <li>Sunday: 11am - 9pm</li>
            </ul>
            <div className="flex gap-3 mt-4">
              <a href="#" className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-colors">
                <Twitter size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-6 text-center">
          <p className="font-body text-sm text-muted-foreground">
            © 2026 Zinger. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
