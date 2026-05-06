export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  rating: number;
  prepTime: number;
  veg: boolean;
  bestseller: boolean;
  available: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

