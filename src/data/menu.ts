export type Dish = {
  id: string;
  name: string;
  description: string;
  /** Sample price in Pakistani rupees. */
  pricePkr: number;
  category: string;
  image: string;
  imageAlt: string;
};

export const signatureDishes: Dish[] = [
  {
    id: "grilled-chicken-steak",
    name: "Grilled Chicken Steak",
    description:
      "Char-grilled chicken breast with seasonal vegetables, lemon and fresh herbs, finished with our house pepper sauce.",
    pricePkr: 1850,
    category: "Main Course",
    image: "/images/grilled-chicken-steak.jpg",
    imageAlt: "Grilled chicken steak served with seasonal vegetables and lemon",
  },
  {
    id: "creamy-alfredo-pasta",
    name: "Creamy Alfredo Pasta",
    description:
      "Silky parmesan cream sauce folded through fresh fettuccine with sautéed mushrooms, herbs and cracked black pepper.",
    pricePkr: 1650,
    category: "Pasta",
    image: "/images/alfredo-creamy.jpg",
    imageAlt:
      "Creamy alfredo fettuccine in white parmesan sauce with mushrooms and fresh herbs",
  },
  {
    id: "classic-beef-burger",
    name: "Classic Beef Burger",
    description:
      "Smashed beef patty, melted cheese, crisp lettuce and house sauce in a toasted brioche bun, served with fries.",
    pricePkr: 1450,
    category: "Burgers",
    image: "/images/classic-beef-burger.jpg",
    imageAlt: "Classic beef burger with melted cheese and fresh lettuce",
  },
  {
    id: "margherita-pizza",
    name: "Margherita Pizza",
    description:
      "Wood-fired crust, rich tomato sauce, fresh mozzarella and basil, baked until the edges blister and char.",
    pricePkr: 1950,
    category: "Pizza",
    image: "/images/margherita-pizza.jpg",
    imageAlt: "Margherita pizza with fresh mozzarella and basil leaves",
  },
  {
    id: "chocolate-lava-cake",
    name: "Chocolate Lava Cake",
    description:
      "Warm dark chocolate cake with a molten centre, served with a dusting of cocoa and fresh berries.",
    pricePkr: 950,
    category: "Desserts",
    image: "/images/chocolate-lava-cake.jpg",
    imageAlt: "Rich chocolate lava cake with chocolate sauce being poured over it",
  },
  {
    id: "signature-mocktail",
    name: "Signature Mocktail",
    description:
      "Our house blend of berry, citrus and mint over crushed ice — bright, refreshing and alcohol-free.",
    pricePkr: 650,
    category: "Beverages",
    image: "/images/signature-mocktail.jpg",
    imageAlt: "Signature berry and citrus mocktail garnished with mint",
  },
];

export function formatPkr(pricePkr: number): string {
  return `PKR ${pricePkr.toLocaleString("en-PK")}`;
}

export type MenuCategory = {
  id: string;
  label: string;
  blurb: string;
  image: string;
  imageAlt: string;
};

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  /** Sample price in Pakistani rupees. */
  pricePkr: number;
  categoryId: string;
};

/** Complete-menu categories with a representative photo each. */
export const menuCategories: MenuCategory[] = [
  {
    id: "starters",
    label: "Starters",
    blurb: "Small plates to open the table — crisp, warm and made to share.",
    image: "/images/starters-plated.jpg",
    imageAlt: "Elegantly plated starter dishes arranged on a service table",
  },
  {
    id: "main-course",
    label: "Main Course",
    blurb: "From the grill and the karahi — generous plates, cooked to order.",
    image: "/images/grilled-chicken-steak.jpg",
    imageAlt: "Grilled chicken steak served with seasonal vegetables and lemon",
  },
  {
    id: "burgers",
    label: "Burgers",
    blurb: "Smashed, stacked and served in toasted brioche with fries.",
    image: "/images/classic-beef-burger.jpg",
    imageAlt: "Classic beef burger with melted cheese and fresh lettuce",
  },
  {
    id: "pasta",
    label: "Pasta",
    blurb: "Fresh pasta folded through sauces made in-house, every day.",
    image: "/images/alfredo-creamy.jpg",
    imageAlt:
      "Creamy alfredo fettuccine in white parmesan sauce with mushrooms and fresh herbs",
  },
  {
    id: "pizza",
    label: "Pizza",
    blurb: "Wood-fired crusts with blistered edges and honest toppings.",
    image: "/images/margherita-pizza.jpg",
    imageAlt: "Margherita pizza with fresh mozzarella and basil leaves",
  },
  {
    id: "desserts",
    label: "Desserts",
    blurb: "A sweet finish, plated with the same care as the first course.",
    image: "/images/chocolate-lava-cake.jpg",
    imageAlt: "Rich chocolate lava cake with chocolate sauce being poured over it",
  },
  {
    id: "beverages",
    label: "Beverages",
    blurb: "Mocktails, coolers and coffee — refreshing and alcohol-free.",
    image: "/images/signature-mocktail.jpg",
    imageAlt: "Signature berry and citrus mocktail garnished with mint",
  },
];

/** Sample complete menu — 4 items per category, prices in PKR. */
export const menuItems: MenuItem[] = [
  // Starters
  { id: "crispy-chicken-strips", name: "Crispy Chicken Strips", description: "Golden fried chicken strips with house garlic sauce and a lemon wedge.", pricePkr: 750, categoryId: "starters" },
  { id: "cheesy-garlic-bread", name: "Cheesy Garlic Bread", description: "Toasted bread layered with garlic butter, mozzarella and herbs.", pricePkr: 550, categoryId: "starters" },
  { id: "chicken-corn-soup", name: "Chicken Corn Soup", description: "A comforting classic with shredded chicken, sweet corn and egg ribbons.", pricePkr: 650, categoryId: "starters" },
  { id: "loaded-fries", name: "Loaded Fries", description: "Crisp fries topped with cheese sauce, chicken chunks and jalapeños.", pricePkr: 850, categoryId: "starters" },
  // Main Course
  { id: "menu-grilled-chicken-steak", name: "Grilled Chicken Steak", description: "Char-grilled chicken breast, seasonal vegetables and house pepper sauce.", pricePkr: 1850, categoryId: "main-course" },
  { id: "beef-steak-pepper-sauce", name: "Beef Steak with Pepper Sauce", description: "Seared beef steak with creamy pepper sauce, mash and grilled vegetables.", pricePkr: 2450, categoryId: "main-course" },
  { id: "grilled-fish-lemon-butter", name: "Grilled Fish with Lemon Butter", description: "Delicate grilled fish finished with lemon butter, herbs and seasonal greens.", pricePkr: 2150, categoryId: "main-course" },
  { id: "chicken-karahi", name: "Chicken Karahi (Half)", description: "Wok-tossed chicken with tomatoes, ginger and green chillies, served sizzling.", pricePkr: 1650, categoryId: "main-course" },
  // Burgers
  { id: "menu-classic-beef-burger", name: "Classic Beef Burger", description: "Smashed beef patty, melted cheese, lettuce and house sauce in toasted brioche.", pricePkr: 1450, categoryId: "burgers" },
  { id: "crispy-chicken-burger", name: "Crispy Chicken Burger", description: "Crunchy fried chicken thigh, slaw and garlic mayo in a soft potato bun.", pricePkr: 1150, categoryId: "burgers" },
  { id: "cheese-melt-burger", name: "Cheese Melt Burger", description: "Double cheese, caramelised onions and smoky sauce over a juicy beef patty.", pricePkr: 1550, categoryId: "burgers" },
  { id: "grilled-chicken-burger", name: "Grilled Chicken Burger", description: "Char-grilled chicken, fresh salad and herb sauce — light but full of flavour.", pricePkr: 1250, categoryId: "burgers" },
  // Pasta
  { id: "menu-creamy-alfredo-pasta", name: "Creamy Alfredo Pasta", description: "Fettuccine in silky parmesan cream with sautéed mushrooms and cracked pepper.", pricePkr: 1650, categoryId: "pasta" },
  { id: "chicken-tikka-pasta", name: "Chicken Tikka Pasta", description: "Smoky tikka chicken folded through a spiced creamy tomato sauce.", pricePkr: 1550, categoryId: "pasta" },
  { id: "arrabbiata-pasta", name: "Arrabbiata Pasta", description: "Penne in a fiery tomato and garlic sauce with fresh basil.", pricePkr: 1350, categoryId: "pasta" },
  { id: "creamy-mushroom-pasta", name: "Creamy Mushroom Pasta", description: "Earthy mushrooms, garlic cream and parmesan over fresh pasta.", pricePkr: 1600, categoryId: "pasta" },
  // Pizza
  { id: "menu-margherita-pizza", name: "Margherita Pizza", description: "Wood-fired crust, rich tomato sauce, fresh mozzarella and basil.", pricePkr: 1950, categoryId: "pizza" },
  { id: "chicken-tikka-pizza", name: "Chicken Tikka Pizza", description: "Tikka chicken, onions and green chillies over a spiced tomato base.", pricePkr: 1850, categoryId: "pizza" },
  { id: "beef-pepperoni-pizza", name: "Beef Pepperoni Pizza", description: "Generous beef pepperoni, mozzarella and a hint of oregano.", pricePkr: 2150, categoryId: "pizza" },
  { id: "veggie-supreme-pizza", name: "Veggie Supreme Pizza", description: "Seasonal vegetables, olives and mozzarella on a hand-stretched base.", pricePkr: 1650, categoryId: "pizza" },
  // Desserts
  { id: "menu-chocolate-lava-cake", name: "Chocolate Lava Cake", description: "Warm dark chocolate cake with a molten centre and cocoa dusting.", pricePkr: 950, categoryId: "desserts" },
  { id: "basque-cheesecake", name: "Basque Cheesecake", description: "Caramelised top, creamy centre — baked the slow, honest way.", pricePkr: 850, categoryId: "desserts" },
  { id: "brownie-ice-cream", name: "Brownie with Ice Cream", description: "Warm fudge brownie served with vanilla ice cream and chocolate sauce.", pricePkr: 750, categoryId: "desserts" },
  { id: "tiramisu-cup", name: "Tiramisu Cup", description: "Coffee-soaked layers, mascarpone cream and a dusting of cocoa.", pricePkr: 900, categoryId: "desserts" },
  // Beverages
  { id: "menu-signature-mocktail", name: "Signature Mocktail", description: "Berry, citrus and mint over crushed ice — bright and alcohol-free.", pricePkr: 650, categoryId: "beverages" },
  { id: "mint-margarita", name: "Mint Margarita", description: "Fresh mint, lime and soda — the table's favourite cooler.", pricePkr: 550, categoryId: "beverages" },
  { id: "cold-coffee", name: "Cold Coffee", description: "Blended iced coffee with a smooth, creamy finish.", pricePkr: 600, categoryId: "beverages" },
  { id: "fresh-lime-soda", name: "Fresh Lime Soda", description: "Fresh lime, soda and a touch of mint. Simple and refreshing.", pricePkr: 350, categoryId: "beverages" },
];
