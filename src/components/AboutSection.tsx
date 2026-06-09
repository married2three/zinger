import { Flame, Clock, Award, Truck } from "lucide-react";

const features = [
  { icon: Flame, title: "Our Spice Mix", desc: "A blend we've tweaked over the years until it tasted right." },
  { icon: Clock, title: "Marinated Overnight", desc: "We let the chicken sit in seasoning for a full day before it hits the fryer." },
  { icon: Award, title: "Fresh Chicken", desc: "Delivered fresh, never frozen. If it isn't good enough for us, it doesn't go out." },
  { icon: Truck, title: "Quick Delivery", desc: "Most orders reach you in around 30 minutes, still hot." },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/20 to-background" />
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <span className="font-body text-sm font-medium text-secondary uppercase tracking-widest">Why People Come Back</span>
          <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl mt-3 text-foreground">
            WHAT MAKES <span className="text-gradient-fire">ZINGER</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="bg-card border border-border rounded-2xl p-8 text-center hover:border-primary/50 transition-all duration-300 group hover:shadow-glow"
            >
              <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-fire flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <f.icon className="text-primary-foreground" size={28} />
              </div>
              <h3 className="font-display text-2xl text-foreground mb-2">{f.title}</h3>
              <p className="font-body text-sm text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
