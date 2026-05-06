import { MenuItem } from "../../../domain/entities/MenuItem";
import { IMenuRepository } from "../../../domain/repositories/IMenuRepository";
import { AppError } from "../../../shared/errors/AppError";
import { optionalString, requiredBoolean, requiredNumber, requiredString } from "../../../shared/utils/validators";

export class MenuService {
  constructor(private menu: IMenuRepository) {}

  list(includeUnavailable = false) {
    return this.menu.findAll(includeUnavailable);
  }

  async get(id: string) {
    const item = await this.menu.findById(id);
    if (!item) throw new AppError("Menu item not found", 404);
    return item;
  }

  async upsert(input: Record<string, unknown>, id?: string) {
    const name = requiredString(input.name, "name");
    const item: MenuItem = {
      id: id ?? slugify(name),
      name,
      description: requiredString(input.description, "description"),
      price: requiredNumber(input.price, "price"),
      image: optionalString(input.image) ?? "",
      category: requiredString(input.category, "category"),
      rating: Number(input.rating ?? 4.8),
      prepTime: requiredNumber(input.prepTime, "prepTime"),
      veg: requiredBoolean(input.veg, "veg"),
      bestseller: Boolean(input.bestseller),
      available: input.available === undefined ? true : requiredBoolean(input.available, "available"),
    };
    return this.menu.save(item);
  }

  delete(id: string) {
    return this.menu.delete(id);
  }
}

function slugify(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}
