import { db, menuItemsTable } from "@workspace/db";

const menuItems = [
  // Tea
  {
    name: "Masala Chai",
    price: "20",
    description: "Classic Indian spiced tea with ginger, cardamom, and aromatic spices",
    category: "Tea" as const,
    imageUrl: null,
    isPopular: true,
    isAvailable: true,
  },
  {
    name: "Kulhad Chai",
    price: "25",
    description: "Traditional chai served in an authentic earthen clay cup (kulhad)",
    category: "Tea" as const,
    imageUrl: null,
    isPopular: true,
    isAvailable: true,
  },
  {
    name: "Adrak Chai",
    price: "20",
    description: "Strong ginger-infused tea, perfect for monsoon days",
    category: "Tea" as const,
    imageUrl: null,
    isPopular: false,
    isAvailable: true,
  },
  {
    name: "Lemon Grass Chai",
    price: "30",
    description: "Refreshing tea brewed with fresh lemongrass and hint of ginger",
    category: "Tea" as const,
    imageUrl: null,
    isPopular: false,
    isAvailable: true,
  },
  {
    name: "Green Tea",
    price: "35",
    description: "Premium green tea leaves, lightly steeped for a healthy refreshment",
    category: "Tea" as const,
    imageUrl: null,
    isPopular: false,
    isAvailable: true,
  },
  // Coffee
  {
    name: "Cutting Coffee",
    price: "25",
    description: "Strong half-cup coffee, a Mumbai favourite now at Araria",
    category: "Coffee" as const,
    imageUrl: null,
    isPopular: true,
    isAvailable: true,
  },
  {
    name: "Cold Coffee",
    price: "60",
    description: "Chilled blended coffee with ice cream, rich and creamy",
    category: "Coffee" as const,
    imageUrl: null,
    isPopular: true,
    isAvailable: true,
  },
  {
    name: "Cappuccino",
    price: "70",
    description: "Espresso with steamed milk foam, Italian classic done right",
    category: "Coffee" as const,
    imageUrl: null,
    isPopular: false,
    isAvailable: true,
  },
  // Snacks
  {
    name: "Maggi Noodles",
    price: "40",
    description: "Classic Maggi noodles cooked with vegetables and spices",
    category: "Snacks" as const,
    imageUrl: null,
    isPopular: true,
    isAvailable: true,
  },
  {
    name: "Bread Toast",
    price: "30",
    description: "Crispy buttered toast with your choice of spread",
    category: "Snacks" as const,
    imageUrl: null,
    isPopular: false,
    isAvailable: true,
  },
  {
    name: "Veg Sandwich",
    price: "50",
    description: "Grilled sandwich loaded with fresh veggies and mint chutney",
    category: "Snacks" as const,
    imageUrl: null,
    isPopular: false,
    isAvailable: true,
  },
  {
    name: "Samosa",
    price: "15",
    description: "Crispy fried samosa filled with spiced potato and peas",
    category: "Snacks" as const,
    imageUrl: null,
    isPopular: true,
    isAvailable: true,
  },
  // Combos
  {
    name: "Chai + Maggi Combo",
    price: "55",
    description: "The perfect student combo - a hot chai and Maggi noodles",
    category: "Combos" as const,
    imageUrl: null,
    isPopular: true,
    isAvailable: true,
  },
  {
    name: "Chai + Samosa Combo",
    price: "35",
    description: "Classic pairing - masala chai with two crispy samosas",
    category: "Combos" as const,
    imageUrl: null,
    isPopular: true,
    isAvailable: true,
  },
  {
    name: "Coffee + Sandwich Combo",
    price: "110",
    description: "Cappuccino or cold coffee with a grilled veg sandwich",
    category: "Combos" as const,
    imageUrl: null,
    isPopular: false,
    isAvailable: true,
  },
  // Beverages
  {
    name: "Mango Lassi",
    price: "60",
    description: "Thick yogurt-based mango drink, refreshing and creamy",
    category: "Beverages" as const,
    imageUrl: null,
    isPopular: false,
    isAvailable: true,
  },
  {
    name: "Fresh Lime Soda",
    price: "40",
    description: "Fizzy lime soda with a hint of salt and sugar, energizing",
    category: "Beverages" as const,
    imageUrl: null,
    isPopular: false,
    isAvailable: true,
  },
  {
    name: "Shikanji",
    price: "30",
    description: "Traditional Indian lemonade with black salt, cumin, and mint",
    category: "Beverages" as const,
    imageUrl: null,
    isPopular: true,
    isAvailable: true,
  },
];

async function seed() {
  console.log("Seeding menu items...");
  
  // Check if already seeded
  const existing = await db.select().from(menuItemsTable);
  if (existing.length > 0) {
    console.log(`Menu already has ${existing.length} items. Skipping seed.`);
    process.exit(0);
  }

  for (const item of menuItems) {
    await db.insert(menuItemsTable).values(item);
  }
  
  console.log(`Seeded ${menuItems.length} menu items successfully!`);
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
