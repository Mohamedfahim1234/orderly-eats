import { User } from "../entities/User";

export interface IUserRepository {
  findByEmail(email: string): Promise<User | null>;
  findById(id: number): Promise<User | null>;
  findCustomers(): Promise<User[]>;
  create(user: Omit<User, "id" | "createdAt">): Promise<User>;
  save(user: User): Promise<User>;
}
