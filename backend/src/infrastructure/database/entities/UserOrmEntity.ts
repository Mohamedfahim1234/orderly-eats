import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from "typeorm";
import { LoyaltyTier, UserRole } from "../../../domain/entities/User";

@Entity("users")
export class UserOrmEntity {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column({ unique: true })
  email!: string;

  @Column("varchar", { nullable: true })
  phone!: string | null;

  @Column()
  passwordHash!: string;

  @Column("varchar", { default: "user" })
  role!: UserRole;

  @Column({ default: 0 })
  totalOrders!: number;

  @Column({ default: 0 })
  rewardProgress!: number;

  @Column("varchar", { default: "Bronze" })
  loyaltyTier!: LoyaltyTier;

  @CreateDateColumn()
  createdAt!: Date;
}

