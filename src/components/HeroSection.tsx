import heroBurger from "@/assets/hero-burger.png";

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden pt-36 md:pt-40 pb-16">
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-muted" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/10 blur-[120px]" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <h1 className="font-display text-6xl sm:text-7xl lg:text-8xl xl:text-9xl leading-none">
              <span className="text-foreground">TASTE THE</span>
              <br />
              <span className="text-gradient-fire">FIRE</span>
            </h1>
            <p className="font-body text-lg text-muted-foreground max-w-md">
              Hand-breaded chicken, soft buns, and sauces we make in-house. Simple food, done properly.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#menu"
                className="bg-gradient-fire px-8 py-4 rounded-xl font-body font-semibold text-primary-foreground hover:opacity-90 transition-opacity shadow-glow text-lg"
              >
                View Menu
              </a>
              <a
                href="#about"
                className="border border-border px-8 py-4 rounded-xl font-body font-semibold text-foreground hover:bg-muted transition-colors text-lg"
              >
                Our Story
              </a>
            </div>

            <div className="flex gap-12 pt-4">
              <div>
                <p className="font-display text-4xl text-gradient-fire">50+</p>
                <p className="font-body text-sm text-muted-foreground">Menu Items</p>
              </div>
              <div>
                <p className="font-display text-4xl text-gradient-fire">12hr</p>
                <p className="font-body text-sm text-muted-foreground">Marinated</p>
              </div>
              <div>
                <p className="font-display text-4xl text-gradient-fire">100%</p>
                <p className="font-body text-sm text-muted-foreground">Fresh Chicken</p>
              </div>
            </div>
          </div>

          <div className="relative flex justify-center">
            <div className="absolute inset-0 bg-primary/20 rounded-full blur-[80px] scale-75" />
            <img
              src={heroBurger}
              alt="Zinger Burger - Crispy Chicken Burger"
              className="relative z-10 w-full max-w-lg animate-float drop-shadow-2xl"
              width={1024}
              height={1024}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
