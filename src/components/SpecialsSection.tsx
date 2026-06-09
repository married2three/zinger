import heroBurger from "@/assets/hero-burger.png";
import menuBucket from "@/assets/menu-chicken-bucket.png";

const SpecialsSection = () => {
  return (
    <section id="specials" className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="font-body text-sm font-medium text-secondary uppercase tracking-widest">Limited Time</span>
          <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl mt-3 text-foreground">
            TODAY'S <span className="text-gradient-fire">SPECIALS</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary/20 to-muted border border-primary/30 p-8 flex flex-col justify-between min-h-[400px]">
            <div className="relative z-10">
              <span className="bg-gradient-fire text-primary-foreground text-xs font-body font-bold px-4 py-1.5 rounded-full">
                SAVE 30%
              </span>
              <h3 className="font-display text-4xl sm:text-5xl text-foreground mt-6">
                MEGA ZINGER<br />
                <span className="text-gradient-fire">COMBO</span>
              </h3>
              <p className="font-body text-muted-foreground mt-3 max-w-xs">
                Zinger Burger + Loaded Fries + Ice Cold Drink. The ultimate meal deal.
              </p>
              <div className="mt-6 flex items-end gap-3">
                <span className="font-display text-5xl text-gradient-fire">$12.99</span>
                <span className="font-body text-muted-foreground line-through text-lg mb-1">$18.47</span>
              </div>
            </div>
            <img
              src={heroBurger}
              alt="Mega Zinger Combo"
              loading="lazy"
              width={1024}
              height={1024}
              className="absolute bottom-0 right-0 w-64 opacity-30 md:opacity-60"
            />
          </div>

          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-secondary/20 to-muted border border-secondary/30 p-8 flex flex-col justify-between min-h-[400px]">
            <div className="relative z-10">
              <span className="bg-secondary text-secondary-foreground text-xs font-body font-bold px-4 py-1.5 rounded-full">
                FAMILY DEAL
              </span>
              <h3 className="font-display text-4xl sm:text-5xl text-foreground mt-6">
                BUCKET<br />
                <span className="text-gradient-fire">FEAST</span>
              </h3>
              <p className="font-body text-muted-foreground mt-3 max-w-xs">
                8pc Chicken Bucket + 2 Large Fries + Coleslaw + 4 Drinks. Feed the whole family.
              </p>
              <div className="mt-6 flex items-end gap-3">
                <span className="font-display text-5xl text-gradient-fire">$29.99</span>
                <span className="font-body text-muted-foreground line-through text-lg mb-1">$42.00</span>
              </div>
            </div>
            <img
              src={menuBucket}
              alt="Bucket Feast"
              loading="lazy"
              width={768}
              height={768}
              className="absolute bottom-0 right-0 w-56 opacity-30 md:opacity-60"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default SpecialsSection;
