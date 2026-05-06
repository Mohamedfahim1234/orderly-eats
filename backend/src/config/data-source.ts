import "reflect-metadata";
import { DataSource } from "typeorm";
import { env } from "../shared/utils/env";
import { CouponOrmEntity } from "../infrastructure/database/entities/CouponOrmEntity";
import { MenuItemOrmEntity } from "../infrastructure/database/entities/MenuItemOrmEntity";
import { OrderOrmEntity } from "../infrastructure/database/entities/OrderOrmEntity";
import { UserOrmEntity } from "../infrastructure/database/entities/UserOrmEntity";

export const AppDataSource = new DataSource({
  type: "postgres",
  host: env.database.host,
  port: env.database.port,
  username: env.database.username,
  password: env.database.password,
  database: env.database.name,
  synchronize: env.database.synchronize,
  logging: false,
  entities: [UserOrmEntity, CouponOrmEntity, MenuItemOrmEntity, OrderOrmEntity],
});
