import type { Meal } from "./InfoModal";

export const fakeMeal: Meal = {
  id: 1,
  name: "Grilled Chicken with Herbs",
  description:
    "Tender grilled chicken marinated with fresh herbs and served with roasted vegetables.",
  price: 89,
  currency: "USD",
  image:
    "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=1200",
  rating: 4.7,
  reviews: 124,
  prepTime: "25 min",
  spicyLevel: 1,
  tags: ["Grilled", "Healthy", "Low-fat"],
  badges: ["Chef's Choice", "Best Seller"],
  ingredients: [
    "Chicken Breast",
    "Olive Oil",
    "Fresh Herbs",
    "Garlic",
    "Salt",
    "Pepper",
    "Roasted Vegetables",
  ],
  nutrition: {
    calories: 420,
    protein: 38,
    carbs: 25,
    fat: 14,
  },
  chef: {
    name: "Chef Michel Gomez",
  },
  allergens: ["Garlic"],
  isAvailable: true,
};
