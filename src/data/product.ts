import type { Product } from "@/types/menu";

export const RESTAURANT_BANNER_IMAGE = "/images/burger3.jpg";

export const products: Product[] = [
  // BURGERS
  {
    id: "burger-1",
    name: "Classic Zinger",
    description:
      "Crispy golden chicken fillet with iceberg lettuce, tomato, and house mayo.",
    price: 550,
    image: "/images/burger2.jpg",
    category: "burgers",
    isAvailable: true,
    isPopular: true,
  },
  {
    id: "burger-2",
    name: "Smoky Cheddar Fillet",
    description:
      "Crisp spiced fillet topped with melted cheddar and crisp red onions.",
    price: 620,
    image: "/images/burger1.jpg",
    category: "burgers",
    isAvailable: true,
  },
  {
    id: "burger-3",
    name: "Beef Smash Burger",
    description:
      "Seared beef patty with sharp cheddar, pickles, red onion, and signature sauce.",
    price: 750,
    image: "/images/burger3.jpg",
    category: "burgers",
    isAvailable: true,
    isPopular: true,
  },
  {
    id: "burger-4",
    name: "Classic Beef Burger",
    description:
      "Chargrilled beef patty on a toasted sesame bun with fresh greens.",
    price: 680,
    image: "/images/burger4.jpg",
    category: "burgers",
    isAvailable: true,
  },
  {
    id: "burger-5",
    name: "Double Cheese Smash",
    description:
      "Two seared beef patties layered with double cheddar and house glaze.",
    price: 920,
    image: "/images/burger5.jpg",
    category: "burgers",
    isAvailable: true,
  },

  // PIZZAS
  {
    id: "pizza-1",
    name: "Chicken Fajita Pizza",
    description:
      "Marinated fajita chicken, mushrooms, olives, capsicum, and mozzarella.",
    price: 1250,
    image: "/images/pizza1.jpg",
    category: "pizzas",
    isAvailable: true,
    isPopular: true,
  },
  {
    id: "pizza-2",
    name: "Jalapeño & Corn Pizza",
    description:
      "Stone-baked crust with stretched mozzarella, sweetcorn, and sliced jalapeños.",
    price: 1300,
    image: "/images/pizza2.jpg",
    category: "pizzas",
    isAvailable: true,
  },
  {
    id: "pizza-3",
    name: "Classic Margherita",
    description:
      "San Marzano style tomato sauce, melted mozzarella, and fresh basil.",
    price: 1150,
    image: "/images/pizza3.jpg",
    category: "pizzas",
    isAvailable: true,
  },
  {
    id: "pizza-4",
    name: "Pepperoni Pizza",
    description:
      "Crisp beef pepperoni slices over rich tomato sauce and aged mozzarella.",
    price: 1450,
    image: "/images/pizza4.jpg",
    category: "pizzas",
    isAvailable: true,
    isPopular: true,
  },
  {
    id: "pizza-5",
    name: "Supreme Olive & Pepper",
    description:
      "Black olives, vine tomatoes, green peppers, red onions, and oregano.",
    price: 1350,
    image: "/images/pizza5.jpg",
    category: "pizzas",
    isAvailable: true,
  },
  {
    id: "pizza-6",
    name: "New York Cheese",
    description:
      "Thin crisp hand-stretched crust finished with a blend of three cheeses.",
    price: 1200,
    image: "/images/pizza6.jpg",
    category: "pizzas",
    isAvailable: true,
  },
  {
    id: "pizza-7",
    name: "Artisan Mushroom",
    description:
      "Roasted mushrooms, black olives, bell peppers, and fresh garden basil.",
    price: 1400,
    image: "/images/pizza7.jpg",
    category: "pizzas",
    isAvailable: true,
  },

  // DRINKS
  {
    id: "drink-1",
    name: "Blue Lagoon Cooler",
    description:
      "Chilled sparkling citrus cooler garnished with fresh lemon and mint.",
    price: 280,
    image: "/images/drinks1.jpg",
    category: "drinks",
    isAvailable: true,
  },
  {
    id: "drink-2",
    name: "Strawberry Cream Shake",
    description:
      "Thick blended strawberries and chilled cream served over crushed ice.",
    price: 350,
    image: "/images/drinks2.jpg",
    category: "drinks",
    isAvailable: true,
    isPopular: true,
  },
  {
    id: "drink-3",
    name: "Blueberry Lemon Iced",
    description:
      "Crushed blueberries, zesty lemon slices, and sparkling iced soda.",
    price: 300,
    image: "/images/drinks3.jpg",
    category: "drinks",
    isAvailable: true,
  },
  {
    id: "drink-4",
    name: "Citrus Mint Spritz",
    description:
      "Fresh blood orange and lime infusion topped with garden mint leaves.",
    price: 260,
    image: "/images/drinks4.jpg",
    category: "drinks",
    isAvailable: true,
  },
  {
    id: "drink-5",
    name: "Tropical Sunrise",
    description:
      "Refreshing chilled orange and grenadine blend served over ice.",
    price: 290,
    image: "/images/drinks5.jpg",
    category: "drinks",
    isAvailable: true,
  },
  {
    id: "drink-6",
    name: "Fresh Mint Margarita",
    description:
      "Crushed ice, fresh lime juice, and muddled mint leaves.",
    price: 240,
    image: "/images/drinks6.jpg",
    category: "drinks",
    isAvailable: true,
    isPopular: true,
  },

  // DIPS
  {
    id: "dip-1",
    name: "Spicy Chipotle Dip",
    description:
      "Smoky roasted chili and creamy house mayo with a balanced kick.",
    price: 100,
    image: "/images/dips1.jpg",
    category: "dips",
    isAvailable: true,
    isPopular: true,
  },
  {
    id: "dip-2",
    name: "Garlic Herb Mayo",
    description:
      "Velvety roasted garlic mayonnaise finished with chopped herbs.",
    price: 100,
    image: "/images/dips2.jpg",
    category: "dips",
    isAvailable: true,
  },
];
