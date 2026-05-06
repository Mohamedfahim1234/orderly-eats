import { AppDataSource } from "../../../config/data-source";
import { MenuItemOrmEntity } from "../entities/MenuItemOrmEntity";

const menu = [
  ["pizza-margherita", "Wood-Fired Margherita", "Hand-stretched dough, San Marzano tomato, fior di latte, fresh basil.", 18, "mains", 18, true, true],
  ["ramen-tonkotsu", "Tonkotsu Ramen", "12-hour pork bone broth, soft egg, chashu, scallions, fresh noodles.", 16, "mains", 14, false, true],
  ["poke-salmon", "Wild Salmon Poke", "Sashimi-grade salmon, edamame, avocado, sushi rice, sesame.", 17, "bowls", 8, false, false],
  ["pancakes-stack", "Buttermilk Stack", "Fluffy stacked pancakes, wild berries, maple syrup, brown butter.", 14, "breakfast", 12, true, true],
  ["dessert-lava", "Molten Cocoa", "Warm dark chocolate cake, vanilla bean gelato, raspberry coulis.", 11, "desserts", 10, true, true],
  ["salad-power", "Power Bowl", "Grilled chicken, quinoa, avocado, cherry tomato, herb dressing.", 15, "bowls", 9, false, false],
  ["tacos-carnitas", "Carnitas Tacos", "Slow-braised pork, pico de gallo, cilantro, lime, soft tortillas.", 13, "mains", 11, false, false],
  ["coffee-cold-brew", "Vanilla Cold Brew", "24-hour cold brew, single origin, house vanilla cream swirl.", 6, "drinks", 3, true, false],
] as const;

export async function seedMenu() {
  const repo = AppDataSource.getRepository(MenuItemOrmEntity);
  if ((await repo.count()) > 0) return;
  await repo.save(menu.map(([id, name, description, price, category, prepTime, veg, bestseller]) => repo.create({
    id,
    name,
    description,
    price,
    image: "",
    category,
    rating: bestseller ? 4.9 : 4.7,
    prepTime,
    veg,
    bestseller,
    available: true,
  })));
}

