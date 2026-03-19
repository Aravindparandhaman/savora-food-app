const mongoose = require("mongoose");
const dotenv = require("dotenv");
dotenv.config();

const MenuItem = require("./models/MenuItem");

const seedData = [
  // Starters
  { name: "Crispy Calamari", category: "Starters", price: 12.99, rating: 4.7, prepTime: 10, calories: 320, image: "https://picsum.photos/seed/calamari1/600/400", description: "Golden fried rings served with marinara dipping sauce and lemon wedges.", isVeg: false, isBestseller: true },
  { name: "Bruschetta Classica", category: "Starters", price: 9.99, rating: 4.5, prepTime: 8, calories: 210, image: "https://picsum.photos/seed/bruschetta2/600/400", description: "Toasted sourdough topped with fresh tomato, basil, and aged balsamic glaze.", isVeg: true, isBestseller: false },
  { name: "Loaded Nachos", category: "Starters", price: 13.49, rating: 4.6, prepTime: 12, calories: 540, image: "https://picsum.photos/seed/nachos3/600/400", description: "Tortilla chips loaded with cheddar, jalapeños, sour cream, and guacamole.", isVeg: true, isBestseller: true },
  { name: "Chicken Wings", category: "Starters", price: 14.99, rating: 4.8, prepTime: 18, calories: 480, image: "https://picsum.photos/seed/wings4/600/400", description: "Crispy wings tossed in our signature buffalo or honey-garlic sauce.", isVeg: false, isBestseller: true },
  // Mains
  { name: "Grilled Salmon Fillet", category: "Mains", price: 24.99, rating: 4.9, prepTime: 20, calories: 420, image: "https://picsum.photos/seed/salmon10/600/400", description: "Atlantic salmon over lemon risotto with asparagus and dill cream.", isVeg: false, isBestseller: true },
  { name: "Mushroom Risotto", category: "Mains", price: 18.99, rating: 4.6, prepTime: 22, calories: 510, image: "https://picsum.photos/seed/risotto11/600/400", description: "Creamy Arborio rice with wild mushrooms, parmesan, and truffle oil.", isVeg: true, isBestseller: false },
  { name: "Spaghetti Carbonara", category: "Mains", price: 17.49, rating: 4.7, prepTime: 15, calories: 620, image: "https://picsum.photos/seed/carbonara12/600/400", description: "Classic Roman pasta with guanciale, egg yolk, pecorino, and black pepper.", isVeg: false, isBestseller: false },
  { name: "Butter Chicken", category: "Mains", price: 19.99, rating: 4.8, prepTime: 25, calories: 550, image: "https://picsum.photos/seed/butterchicken13/600/400", description: "Tender chicken in rich tomato-cream masala, served with garlic naan.", isVeg: false, isBestseller: true },
  // Pizzas
  { name: "Margherita Supreme", category: "Pizzas", price: 15.99, rating: 4.8, prepTime: 18, calories: 680, image: "https://picsum.photos/seed/margherita20/600/400", description: "San Marzano tomato, buffalo mozzarella, fresh basil on stone-baked crust.", isVeg: true, isBestseller: true },
  { name: "BBQ Chicken Pizza", category: "Pizzas", price: 17.99, rating: 4.7, prepTime: 20, calories: 760, image: "https://picsum.photos/seed/bbqpizza21/600/400", description: "Smoky BBQ base, grilled chicken, red onion, cilantro, and mozzarella.", isVeg: false, isBestseller: true },
  { name: "Truffle Mushroom Pizza", category: "Pizzas", price: 19.49, rating: 4.6, prepTime: 20, calories: 650, image: "https://picsum.photos/seed/trufflepizza22/600/400", description: "White cream base with wild mushrooms, truffle oil, fontina, and arugula.", isVeg: true, isBestseller: false },
  // Burgers
  { name: "Classic Smash Burger", category: "Burgers", price: 14.99, rating: 4.9, prepTime: 12, calories: 720, image: "https://picsum.photos/seed/smashburger30/600/400", description: "Double smash patty, American cheese, pickles, onion, and special sauce.", isVeg: false, isBestseller: true },
  { name: "Crispy Chicken Burger", category: "Burgers", price: 13.99, rating: 4.7, prepTime: 14, calories: 690, image: "https://picsum.photos/seed/chickenburger31/600/400", description: "Buttermilk-fried thigh, slaw, sriracha mayo on a brioche bun.", isVeg: false, isBestseller: false },
  { name: "Black Bean Burger", category: "Burgers", price: 12.99, rating: 4.4, prepTime: 12, calories: 520, image: "https://picsum.photos/seed/beanburger32/600/400", description: "Smoky black bean patty, avocado, pico de gallo, chipotle sauce.", isVeg: true, isBestseller: false },
  // Desserts
  { name: "Tiramisu Classico", category: "Desserts", price: 8.99, rating: 4.9, prepTime: 5, calories: 380, image: "https://picsum.photos/seed/tiramisu40/600/400", description: "Espresso-soaked ladyfingers layered with mascarpone cream and cocoa dust.", isVeg: true, isBestseller: true },
  { name: "Warm Brownie Sundae", category: "Desserts", price: 9.49, rating: 4.8, prepTime: 8, calories: 560, image: "https://picsum.photos/seed/brownie41/600/400", description: "Fudgy chocolate brownie, vanilla bean ice cream, salted caramel drizzle.", isVeg: true, isBestseller: true },
  { name: "Mango Panna Cotta", category: "Desserts", price: 7.99, rating: 4.5, prepTime: 5, calories: 290, image: "https://picsum.photos/seed/pannacotta42/600/400", description: "Silky Italian cream dessert topped with fresh mango coulis.", isVeg: true, isBestseller: false },
  // Drinks
  { name: "Fresh Lemonade", category: "Drinks", price: 4.99, rating: 4.6, prepTime: 3, calories: 120, image: "https://picsum.photos/seed/lemonade50/600/400", description: "Hand-squeezed lemons, cane sugar, fresh mint, served over ice.", isVeg: true, isBestseller: false },
  { name: "Mango Lassi", category: "Drinks", price: 5.49, rating: 4.8, prepTime: 3, calories: 200, image: "https://picsum.photos/seed/lassi51/600/400", description: "Alphonso mango blended with chilled yogurt, cardamom, and rose water.", isVeg: true, isBestseller: true },
  { name: "Iced Cold Brew", category: "Drinks", price: 5.99, rating: 4.7, prepTime: 2, calories: 15, image: "https://picsum.photos/seed/coldbrew52/600/400", description: "24-hour steeped dark roast coffee over ice, milk and syrup optional.", isVeg: true, isBestseller: false },
];

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB...");
    await MenuItem.deleteMany({});
    console.log("Cleared existing menu items.");
    await MenuItem.insertMany(seedData);
    console.log(`✅ Seeded ${seedData.length} menu items successfully!`);
    process.exit(0);
  } catch (err) {
    console.error("❌ Seeding failed:", err.message);
    process.exit(1);
  }
};

seed();
