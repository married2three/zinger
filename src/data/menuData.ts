import menuBucket from "@/assets/menu-chicken-bucket.png";
import menuWings from "@/assets/menu-wings.png";
import menuStrips from "@/assets/menu-strips.png";
import menuFries from "@/assets/menu-fries.png";
import menuWrap from "@/assets/menu-wrap.png";
import menuColeslaw from "@/assets/menu-coleslaw.png";
import menuDrink from "@/assets/menu-drink.png";
import menuSundae from "@/assets/menu-sundae.png";
import heroBurger from "@/assets/hero-burger.png";
import menuPizzaPepperoni from "@/assets/menu-pizza-pepperoni.png";
import menuPizzaBBQ from "@/assets/menu-pizza-bbq.png";
import menuPizzaMargherita from "@/assets/menu-pizza-margherita.png";
import menuCocaCola from "@/assets/menu-coca-cola.png";
import menuFanta from "@/assets/menu-fanta.png";
import menuSprite from "@/assets/menu-sprite.png";
import menuMonster from "@/assets/menu-monster.png";
import menuCheesecake from "@/assets/menu-cheesecake.png";
import menuBrownie from "@/assets/menu-brownie.png";
import menuOnionRings from "@/assets/menu-onion-rings.png";
import menuSpicyBurger from "@/assets/menu-spicy-burger.png";
import menuDoubleBurger from "@/assets/menu-double-burger.png";
import menuMozzarellaSticks from "@/assets/menu-mozzarella-sticks.png";
import menuApplePie from "@/assets/menu-apple-pie.png";
import menuChocolateMilkshake from "@/assets/menu-chocolate-milkshake.png";
import menuStrawberryMilkshake from "@/assets/menu-strawberry-milkshake.png";
import menuVanillaMilkshake from "@/assets/menu-vanilla-milkshake.png";
import menuOreoMilkshake from "@/assets/menu-oreo-milkshake.png";
import menuIceCreamVanilla from "@/assets/menu-ice-cream-vanilla.png";
import menuIceCreamChocolate from "@/assets/menu-ice-cream-chocolate.png";
import menuIceCreamStrawberry from "@/assets/menu-ice-cream-strawberry.png";
import menuChickenSandwich from "@/assets/menu-chicken-sandwich.png";
import menuClubSandwich from "@/assets/menu-club-sandwich.png";
import menuSpicySandwich from "@/assets/menu-spicy-sandwich.png";
import menuBbqSandwich from "@/assets/menu-bbq-sandwich.png";
import menuChikwiz from "@/assets/menu-chikwiz.png";
import menuPizzaHawaiian from "@/assets/menu-pizza-hawaiian.png";
import menuPizzaMeatLovers from "@/assets/menu-pizza-meat-lovers.png";
import menuPizzaVeggie from "@/assets/menu-pizza-veggie.png";
import menuChickenTenders from "@/assets/menu-chicken-tenders.png";
import menuPopcornChicken from "@/assets/menu-popcorn-chicken.png";
import menuNachos from "@/assets/menu-nachos.png";
import menuFishChips from "@/assets/menu-fish-chips.png";
import menuTiramisu from "@/assets/menu-tiramisu.png";
import menuClassicBurger from "@/assets/menu-classic-burger.png";
import menuSmokyBbqBurger from "@/assets/menu-smoky-bbq-burger.png";
import menuBbqWings from "@/assets/menu-bbq-wings.png";
import menuMegaBucket from "@/assets/menu-mega-bucket.png";
import menuCheesyFries from "@/assets/menu-cheesy-fries.png";
import menuCornCob from "@/assets/menu-corn-cob.png";
import menuLemonade from "@/assets/menu-lemonade.png";
import menuIcedTea from "@/assets/menu-iced-tea.png";
import menuChurros from "@/assets/menu-churros.png";
import menuLavaCake from "@/assets/menu-lava-cake.png";
import menuWaffles from "@/assets/menu-waffles.png";
import menuCookieDoughSundae from "@/assets/menu-cookie-dough-sundae.png";
import menuMintChocChip from "@/assets/menu-mint-choc-chip.png";
import menuBananaSplit from "@/assets/menu-banana-split.png";
import menuFishSandwich from "@/assets/menu-fish-sandwich.png";
import menuVeggieSandwich from "@/assets/menu-veggie-sandwich.png";
import menuPizzaFourCheese from "@/assets/menu-pizza-four-cheese.png";
import menuCaramelMilkshake from "@/assets/menu-caramel-milkshake.png";
import menuChikwizSpicy from "@/assets/menu-chikwiz-spicy.png";
import menuChikwizBbq from "@/assets/menu-chikwiz-bbq.png";
import menuChikwizDoubleCheese from "@/assets/menu-chikwiz-double-cheese.png";
import menuChikwizRanch from "@/assets/menu-chikwiz-ranch.png";
import menuChikwizMushroom from "@/assets/menu-chikwiz-mushroom.png";
import menuIceColdCola from "@/assets/menu-ice-cold-cola.png";

export interface MenuItem {
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  tag?: string;
}

export const categories = ["All", "Burgers", "Chicken", "Sandwiches", "Chikwiz", "Pizza", "Sides", "Milkshakes", "Drinks", "Ice Cream", "Desserts"];

export const menuItems: MenuItem[] = [
  // Burgers
  { name: "Zinger Burger", description: "Crispy chicken fillet with spicy mayo, lettuce on a sesame bun", price: 8.99, image: heroBurger, category: "Burgers", tag: "Bestseller" },
  { name: "Spicy Crunch Burger", description: "Double-breaded spicy chicken with jalapeño sauce, pickles & slaw", price: 9.49, image: menuSpicyBurger, category: "Burgers", tag: "Spicy" },
  { name: "Double Down Burger", description: "Two juicy patties, double cheese, smoky BBQ sauce on a toasted bun", price: 11.99, image: menuDoubleBurger, category: "Burgers", tag: "New" },
  { name: "Twister Wrap", description: "Spicy chicken, lettuce, cheese & sauce in a tortilla", price: 7.99, image: menuWrap, category: "Burgers" },
  { name: "Classic Chicken Burger", description: "Golden fried chicken fillet with lettuce, tomato & mayo", price: 7.49, image: menuClassicBurger, category: "Burgers" },
  { name: "Smoky BBQ Burger", description: "Crispy chicken with smoky BBQ glaze, onion rings & cheddar", price: 10.49, image: menuSmokyBbqBurger, category: "Burgers", tag: "Popular" },

  // Chicken
  { name: "Chicken Bucket", description: "8 pieces of our signature crispy fried chicken", price: 19.99, image: menuBucket, category: "Chicken", tag: "Family Deal" },
  { name: "Hot Wings", description: "6 spicy glazed chicken wings with buffalo sauce", price: 7.49, image: menuWings, category: "Chicken", tag: "Spicy" },
  { name: "Chicken Strips", description: "5 tender chicken strips with your choice of dipping sauce", price: 6.99, image: menuStrips, category: "Chicken" },
  { name: "Chicken Tenders", description: "4 crispy golden tenders with creamy ranch dip", price: 6.49, image: menuChickenTenders, category: "Chicken" },
  { name: "Popcorn Chicken", description: "Bite-sized crispy chicken pieces seasoned with herbs & spices", price: 5.99, image: menuPopcornChicken, category: "Chicken", tag: "Snack" },
  { name: "BBQ Wings", description: "6 sticky BBQ glazed wings with celery sticks", price: 7.99, image: menuBbqWings, category: "Chicken" },
  { name: "Mega Bucket", description: "12 pieces of crispy chicken with 2 large sides", price: 27.99, image: menuMegaBucket, category: "Chicken", tag: "Value" },

  // Sandwiches
  { name: "Grilled Chicken Sandwich", description: "Grilled chicken breast with lettuce, tomato & garlic mayo", price: 7.99, image: menuChickenSandwich, category: "Sandwiches" },
  { name: "Club Sandwich", description: "Triple-decker with chicken, bacon, lettuce, tomato & mayo", price: 9.49, image: menuClubSandwich, category: "Sandwiches", tag: "Popular" },
  { name: "Spicy Chicken Sandwich", description: "Crispy spicy chicken with jalapeños, cheese & hot sauce", price: 8.99, image: menuSpicySandwich, category: "Sandwiches", tag: "Spicy" },
  { name: "BBQ Pulled Chicken", description: "Slow-cooked pulled chicken in smoky BBQ sauce with slaw", price: 9.99, image: menuBbqSandwich, category: "Sandwiches", tag: "New" },
  { name: "Crispy Fish Sandwich", description: "Battered fish fillet with tartar sauce & fresh lettuce", price: 8.49, image: menuFishSandwich, category: "Sandwiches" },
  { name: "Veggie Deluxe Sandwich", description: "Grilled halloumi, roasted veggies & herb mayo on ciabatta", price: 7.49, image: menuVeggieSandwich, category: "Sandwiches" },

  // Chikwiz
  { name: "Classic Chikwiz", description: "Crispy chicken & melted cheese in a toasted tortilla", price: 5.99, image: menuChikwiz, category: "Chikwiz", tag: "Bestseller" },
  { name: "Spicy Chikwiz", description: "Spicy chicken, jalapeño cheese & hot sauce in a grilled wrap", price: 6.49, image: menuChikwizSpicy, category: "Chikwiz", tag: "Spicy" },
  { name: "BBQ Chikwiz", description: "BBQ chicken, caramelized onions & smoky cheese", price: 6.49, image: menuChikwizBbq, category: "Chikwiz" },
  { name: "Double Cheese Chikwiz", description: "Extra chicken, double mozzarella & cheddar cheese blend", price: 7.49, image: menuChikwizDoubleCheese, category: "Chikwiz", tag: "Cheesy" },
  { name: "Ranch Chikwiz", description: "Crispy chicken with cool ranch sauce & lettuce", price: 5.99, image: menuChikwizRanch, category: "Chikwiz" },
  { name: "Mushroom Chikwiz", description: "Chicken, sautéed mushrooms & Swiss cheese melt", price: 6.99, image: menuChikwizMushroom, category: "Chikwiz", tag: "New" },

  // Pizza
  { name: "Pepperoni Pizza", description: "Classic pepperoni with mozzarella cheese and tangy tomato sauce", price: 12.99, image: menuPizzaPepperoni, category: "Pizza", tag: "Popular" },
  { name: "BBQ Chicken Pizza", description: "Grilled chicken, red onions, BBQ sauce & melted cheese", price: 13.99, image: menuPizzaBBQ, category: "Pizza" },
  { name: "Margherita Pizza", description: "Fresh basil, mozzarella, and rich tomato sauce on thin crust", price: 10.99, image: menuPizzaMargherita, category: "Pizza" },
  { name: "Hawaiian Pizza", description: "Ham, pineapple chunks & mozzarella on a golden crust", price: 12.49, image: menuPizzaHawaiian, category: "Pizza" },
  { name: "Meat Lovers Pizza", description: "Pepperoni, sausage, bacon & ground beef loaded with cheese", price: 14.99, image: menuPizzaMeatLovers, category: "Pizza", tag: "Loaded" },
  { name: "Veggie Supreme Pizza", description: "Peppers, mushrooms, olives, onions & tomatoes on thin crust", price: 11.99, image: menuPizzaVeggie, category: "Pizza" },
  { name: "Four Cheese Pizza", description: "Mozzarella, cheddar, parmesan & gorgonzola blend", price: 13.49, image: menuPizzaFourCheese, category: "Pizza", tag: "Cheesy" },

  // Sides
  { name: "Loaded Fries", description: "Golden crispy fries seasoned with our signature spice blend", price: 3.99, image: menuFries, category: "Sides" },
  { name: "Onion Rings", description: "Crispy golden battered onion rings with ranch dip", price: 4.49, image: menuOnionRings, category: "Sides" },
  { name: "Mozzarella Sticks", description: "6 breaded mozzarella sticks with marinara sauce", price: 5.49, image: menuMozzarellaSticks, category: "Sides", tag: "Cheesy" },
  { name: "Coleslaw", description: "Fresh creamy coleslaw with cabbage and carrots", price: 2.49, image: menuColeslaw, category: "Sides" },
  { name: "Loaded Nachos", description: "Tortilla chips with cheese, jalapeños, salsa & sour cream", price: 6.99, image: menuNachos, category: "Sides", tag: "Sharing" },
  { name: "Fish & Chips", description: "Crispy battered fish with golden fries & tartar sauce", price: 9.99, image: menuFishChips, category: "Sides" },
  { name: "Cheesy Fries", description: "Golden fries smothered in melted nacho cheese sauce", price: 4.99, image: menuCheesyFries, category: "Sides" },
  { name: "Corn on the Cob", description: "Buttered sweet corn with herb seasoning", price: 2.99, image: menuCornCob, category: "Sides" },

  // Milkshakes
  { name: "Chocolate Milkshake", description: "Rich Belgian chocolate blended with creamy vanilla ice cream", price: 5.49, image: menuChocolateMilkshake, category: "Milkshakes", tag: "Popular" },
  { name: "Strawberry Milkshake", description: "Fresh strawberries blended with vanilla ice cream & cream", price: 5.49, image: menuStrawberryMilkshake, category: "Milkshakes" },
  { name: "Vanilla Milkshake", description: "Classic creamy vanilla bean milkshake with whipped cream", price: 4.99, image: menuVanillaMilkshake, category: "Milkshakes" },
  { name: "Oreo Milkshake", description: "Crushed Oreo cookies blended with vanilla ice cream", price: 5.99, image: menuOreoMilkshake, category: "Milkshakes", tag: "Bestseller" },
  { name: "Caramel Milkshake", description: "Salted caramel swirled with vanilla ice cream & toffee bits", price: 5.99, image: menuCaramelMilkshake, category: "Milkshakes", tag: "New" },

  // Drinks
  { name: "Coca Cola", description: "Ice-cold classic Coca Cola in a glass bottle", price: 2.49, image: menuCocaCola, category: "Drinks" },
  { name: "Fanta Orange", description: "Refreshing orange Fanta with real fruit flavor", price: 2.49, image: menuFanta, category: "Drinks" },
  { name: "Sprite", description: "Crisp lemon-lime Sprite to cool things down", price: 2.49, image: menuSprite, category: "Drinks" },
  { name: "Monster Energy", description: "Full-throttle energy drink for the bold", price: 3.99, image: menuMonster, category: "Drinks", tag: "Energy" },
  { name: "Ice Cold Cola", description: "Refreshing ice-cold draft cola to wash it all down", price: 2.99, image: menuIceColdCola, category: "Drinks" },
  { name: "Lemonade", description: "Fresh-squeezed lemonade with a hint of mint", price: 3.49, image: menuLemonade, category: "Drinks" },
  { name: "Iced Tea", description: "Cold-brewed peach iced tea with lemon", price: 2.99, image: menuIcedTea, category: "Drinks" },

  // Ice Cream
  { name: "Vanilla Cone", description: "Creamy vanilla soft-serve in a waffle cone with sprinkles", price: 3.49, image: menuIceCreamVanilla, category: "Ice Cream" },
  { name: "Chocolate Sundae", description: "Rich chocolate ice cream with hot fudge & whipped cream", price: 4.49, image: menuIceCreamChocolate, category: "Ice Cream", tag: "Popular" },
  { name: "Strawberry Cup", description: "Fresh strawberry ice cream with real fruit pieces", price: 3.99, image: menuIceCreamStrawberry, category: "Ice Cream" },
  { name: "Cookie Dough Sundae", description: "Vanilla ice cream with cookie dough chunks & caramel drizzle", price: 5.49, image: menuCookieDoughSundae, category: "Ice Cream", tag: "New" },
  { name: "Mint Choc Chip", description: "Cool mint ice cream loaded with chocolate chips", price: 3.99, image: menuMintChocChip, category: "Ice Cream" },
  { name: "Banana Split", description: "Three scoops with banana, whipped cream, nuts & cherry", price: 6.49, image: menuBananaSplit, category: "Ice Cream", tag: "Sharing" },

  // Desserts
  { name: "Chocolate Sundae Classic", description: "Rich chocolate ice cream with whipped cream & chocolate drizzle", price: 4.49, image: menuSundae, category: "Desserts" },
  { name: "Strawberry Cheesecake", description: "Creamy New York cheesecake with fresh strawberry topping", price: 5.99, image: menuCheesecake, category: "Desserts", tag: "Popular" },
  { name: "Chocolate Brownie", description: "Warm fudgy brownie with vanilla ice cream & chocolate sauce", price: 5.49, image: menuBrownie, category: "Desserts" },
  { name: "Apple Pie", description: "Warm cinnamon apple pie with a flaky golden crust", price: 3.99, image: menuApplePie, category: "Desserts" },
  { name: "Tiramisu", description: "Classic Italian coffee-soaked layers with mascarpone cream", price: 6.49, image: menuTiramisu, category: "Desserts", tag: "Premium" },
  { name: "Churros", description: "Golden fried churros dusted in cinnamon sugar with chocolate dip", price: 4.99, image: menuChurros, category: "Desserts" },
  { name: "Lava Cake", description: "Warm chocolate cake with a molten chocolate center", price: 5.99, image: menuLavaCake, category: "Desserts", tag: "New" },
  { name: "Waffles & Cream", description: "Crispy Belgian waffles with whipped cream & maple syrup", price: 5.49, image: menuWaffles, category: "Desserts" },
];
