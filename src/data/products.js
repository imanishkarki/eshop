export const categories = ["All", "Electronics", "Fashion", "Home", "Sports"];

export const products = [
  { id: 1, name: "Wireless Headphones", category: "Electronics", price: 89.99, rating: 4.5, emoji: "🎧", color: "#e0e7ff", description: "Over-ear Bluetooth headphones with active noise cancelling and 30 hours of battery life." },
  { id: 2, name: "Smart Watch", category: "Electronics", price: 149.0, rating: 4.3, emoji: "⌚", color: "#dbeafe", description: "Track your fitness, sleep and notifications with a bright always-on display." },
  { id: 3, name: "Mechanical Keyboard", category: "Electronics", price: 74.5, rating: 4.7, emoji: "⌨️", color: "#ede9fe", description: "Hot-swappable tactile switches with per-key RGB lighting and a sturdy aluminium frame." },
  { id: 4, name: "Portable Speaker", category: "Electronics", price: 39.99, rating: 4.1, emoji: "🔊", color: "#cffafe", description: "Waterproof pocket speaker that delivers loud, clear sound anywhere you go." },
  { id: 5, name: "Denim Jacket", category: "Fashion", price: 64.0, rating: 4.4, emoji: "🧥", color: "#fce7f3", description: "Classic fit denim jacket made from soft, durable organic cotton." },
  { id: 6, name: "Running Sneakers", category: "Fashion", price: 79.9, rating: 4.6, emoji: "👟", color: "#ffedd5", description: "Lightweight cushioned sneakers designed for daily runs and long walks." },
  { id: 7, name: "Leather Backpack", category: "Fashion", price: 109.0, rating: 4.8, emoji: "🎒", color: "#fef3c7", description: "Roomy leather backpack with a padded laptop sleeve and hidden zip pockets." },
  { id: 8, name: "Sunglasses", category: "Fashion", price: 24.99, rating: 4.0, emoji: "🕶️", color: "#fee2e2", description: "Polarized UV400 sunglasses with a lightweight, flexible frame." },
  { id: 9, name: "Ceramic Mug Set", category: "Home", price: 29.5, rating: 4.2, emoji: "☕", color: "#fef9c3", description: "Set of four hand-glazed ceramic mugs, dishwasher and microwave safe." },
  { id: 10, name: "Table Lamp", category: "Home", price: 45.0, rating: 4.5, emoji: "💡", color: "#ecfccb", description: "Minimal table lamp with a dimmable warm light and a touch-sensitive base." },
  { id: 11, name: "Indoor Plant Pot", category: "Home", price: 18.75, rating: 4.3, emoji: "🪴", color: "#dcfce7", description: "Self-watering planter that keeps your indoor plants healthy for weeks." },
  { id: 12, name: "Yoga Mat", category: "Sports", price: 27.0, rating: 4.6, emoji: "🧘", color: "#d1fae5", description: "Non-slip 6mm yoga mat with alignment lines and a carrying strap." },
  { id: 13, name: "Dumbbell Pair", category: "Sports", price: 59.0, rating: 4.7, emoji: "🏋️", color: "#e2e8f0", description: "Adjustable dumbbells from 2 to 12 kg, perfect for home workouts." },
  { id: 14, name: "Football", category: "Sports", price: 21.0, rating: 4.4, emoji: "⚽", color: "#f1f5f9", description: "Size 5 match football with a durable stitched surface." },
];

export function getProductById(id) {
  return products.find((p) => p.id === Number(id));
}

export function formatPrice(value) {
  return `$${value.toFixed(2)}`;
}
