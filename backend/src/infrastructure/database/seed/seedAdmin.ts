import { AppDataSource } from "../../../config/data-source";
import { env } from "../../../shared/utils/env";
import { PasswordService } from "../../services/PasswordService";
import { UserOrmEntity } from "../entities/UserOrmEntity";

export async function seedAdmin() {
  const repo = AppDataSource.getRepository(UserOrmEntity);
  const email = env.admin.email.toLowerCase();
  const existing = await repo.findOneBy({ email });
  if (existing) return;

  await repo.save(repo.create({
    name: env.admin.name,
    email,
    phone: null,
    passwordHash: await PasswordService.hash(env.admin.password),
    role: "admin",
    totalOrders: 0,
    rewardProgress: 100,
    loyaltyTier: "VIP",
  }));
}

