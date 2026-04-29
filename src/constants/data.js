export const C = {
  primary:      "#D85A30",
  primaryDark:  "#993C1D",
  primaryLight: "#FAECE7",
  bg:           "#FFFDF9",
  surface:      "#FFF8F2",
  text:         "#2C2C2A",
  muted:        "#888780",
  border:       "#D3D1C7",
  tagBg:        "#FAC775",
  tagText:      "#633806",
};

export const foods = [
  { id: 1,  name: "Margherita Pizza",      rest: "Pizza Palace",   emoji: "🍕", price: 299, time: "25 min", rating: "4.8", cat: "pizza"   },
  { id: 2,  name: "Double Smash Burger",   rest: "Burger Barn",    emoji: "🍔", price: 249, time: "20 min", rating: "4.7", cat: "burger"  },
  { id: 3,  name: "Salmon Sushi Roll",     rest: "Sakura Kitchen", emoji: "🍣", price: 399, time: "30 min", rating: "4.9", cat: "sushi"   },
  { id: 4,  name: "Spicy Ramen Bowl",      rest: "Noodle House",   emoji: "🍜", price: 229, time: "22 min", rating: "4.6", cat: "noodles" },
  { id: 5,  name: "Chocolate Lava Cake",   rest: "Sweet Dreams",   emoji: "🍫", price: 149, time: "18 min", rating: "4.8", cat: "dessert" },
  { id: 6,  name: "Garden Fresh Salad",    rest: "Green Bowl",     emoji: "🥗", price: 179, time: "15 min", rating: "4.5", cat: "salad"   },
  { id: 7,  name: "Crunchy Tacos 3pc",     rest: "Fiesta Grill",   emoji: "🌮", price: 199, time: "20 min", rating: "4.7", cat: "tacos"   },
  { id: 8,  name: "BBQ Chicken Pizza",     rest: "Pizza Palace",   emoji: "🍕", price: 349, time: "28 min", rating: "4.6", cat: "pizza"   },
  { id: 9,  name: "Crispy Chicken Burger", rest: "Burger Barn",    emoji: "🍔", price: 219, time: "18 min", rating: "4.5", cat: "burger"  },
  { id: 10, name: "Matcha Ice Cream",      rest: "Sweet Dreams",   emoji: "🍵", price: 129, time: "10 min", rating: "4.9", cat: "dessert" },
  { id: 11, name: "Dragon Roll",           rest: "Sakura Kitchen", emoji: "🍱", price: 449, time: "35 min", rating: "5.0", cat: "sushi"   },
  { id: 12, name: "Pad Thai Noodles",      rest: "Noodle House",   emoji: "🥡", price: 259, time: "25 min", rating: "4.7", cat: "noodles" },
];

export const categories = [
  { key: "all",     label: "All",      emoji: "🍽️" },
  { key: "pizza",   label: "Pizza",    emoji: "🍕" },
  { key: "burger",  label: "Burgers",  emoji: "🍔" },
  { key: "sushi",   label: "Sushi",    emoji: "🍣" },
  { key: "noodles", label: "Noodles",  emoji: "🍜" },
  { key: "dessert", label: "Desserts", emoji: "🍰" },
  { key: "salad",   label: "Healthy",  emoji: "🥗" },
  { key: "tacos",   label: "Tacos",    emoji: "🌮" },
];

export const restaurants = [
  { name: "Pizza Palace",   emoji: "🍕", cuisine: "Italian",  rating: "4.8", time: "25 min", min: 149 },
  { name: "Burger Barn",    emoji: "🍔", cuisine: "American", rating: "4.7", time: "20 min", min: 99  },
  { name: "Sakura Kitchen", emoji: "🍣", cuisine: "Japanese", rating: "4.9", time: "35 min", min: 199 },
  { name: "Noodle House",   emoji: "🍜", cuisine: "Asian",    rating: "4.6", time: "22 min", min: 129 },
  { name: "Sweet Dreams",   emoji: "🍰", cuisine: "Desserts", rating: "4.8", time: "15 min", min: 79  },
  { name: "Green Bowl",     emoji: "🥗", cuisine: "Healthy",  rating: "4.5", time: "18 min", min: 119 },
  { name: "Fiesta Grill",   emoji: "🌮", cuisine: "Mexican",  rating: "4.7", time: "25 min", min: 149 },
  { name: "Spice Garden",   emoji: "🍛", cuisine: "Indian",   rating: "4.9", time: "30 min", min: 199 },
];

export const offers = [
  { code: "FEAST20",      desc: "20% off on orders above ₹499",        emoji: "🔥", expiry: "30 Apr 2026" },
  { code: "FIRST50",      desc: "₹50 off on your first order",          emoji: "🎉", expiry: "31 Dec 2026" },
  { code: "SUSHI10",      desc: "10% off on all sushi items",           emoji: "🍣", expiry: "15 May 2026" },
  { code: "FREEDELIVERY", desc: "Free delivery on any order",           emoji: "🛵", expiry: "05 May 2026" },
  { code: "PIZZA30",      desc: "30% off on pizzas above ₹299",         emoji: "🍕", expiry: "20 May 2026" },
  { code: "WEEKEND",      desc: "Weekend special — 15% off everything", emoji: "🌶️", expiry: "Every Weekend" },
];