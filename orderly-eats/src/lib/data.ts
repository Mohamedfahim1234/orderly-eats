import pizza from "@/assets/dish-pizza.jpg";
import ramen from "@/assets/dish-ramen.jpg";
import poke from "@/assets/dish-poke.jpg";
import pancakes from "@/assets/dish-pancakes.jpg";
import dessert from "@/assets/dish-dessert.jpg";
import salad from "@/assets/dish-salad.jpg";
import tacos from "@/assets/dish-tacos.jpg";
import coffee from "@/assets/dish-coffee.jpg";

export type Dish = {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  rating: number;
  prepTime: number; // minutes
  veg: boolean;
  bestseller?: boolean;
};

export const categories = [
  { id: "all", name: "All", emoji: "🍽️" },
  { id: "mains", name: "Mains", emoji: "🍕" },
  { id: "bowls", name: "Bowls", emoji: "🥗" },
  { id: "breakfast", name: "Breakfast", emoji: "🥞" },
  { id: "desserts", name: "Desserts", emoji: "🍰" },
  { id: "drinks", name: "Drinks", emoji: "🥤" },
];

export const fallbackImages: Record<string, string> = {
  "pizza-margherita": pizza,
  "ramen-tonkotsu": ramen,
  "poke-salmon": poke,
  "pancakes-stack": pancakes,
  "dessert-lava": dessert,
  "salad-power": salad,
  "tacos-carnitas": tacos,
  "coffee-cold-brew": coffee,
};

export type OrderStatus = "received" | "preparing" | "ready" | "picked-up" | "completed" | "cancelled";

export interface OrderItem {
  dishId: string;
  name: string;
  price: number;
  qty: number;
}

export type Order = {
  id: string;
  userId: number;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  tax: number;
  total: number;
  status: OrderStatus;
  paymentMethod: "cash" | "online";
  couponCode?: string | null;
  customerNotes?: string | null;
  placedAt: string;
  pickupAt: string;
};

export const reviews = [
  {
    name: "Amelia C.",
    role: "Verified Customer",
    quote:
      "Actually arrived exactly at my pickup slot. The Tonkotsu broth was still super hot—major win.",
    rating: 5,
  },
  {
    name: "Marcus Lee",
    role: "Regular",
    quote:
      "Best molten cocoa in the city. The app is actually easy to use compared to most local places.",
    rating: 5,
  },
  {
    name: "Priya S.",
    role: "Local Guide",
    quote: "Slot picker is a lifesaver for office lunch orders. No more 20 people waiting in the lobby.",
    rating: 5,
  },
];
