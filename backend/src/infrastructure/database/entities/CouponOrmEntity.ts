import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";
import { CouponStatus, DiscountType } from "../../../domain/entities/Coupon";

@Entity("coupons")
export class CouponOrmEntity {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column()
  userId!: number;

  @Column()
  code!: string;

  @Column("varchar")
  discountType!: DiscountType;

  @Column("float")
  discountValue!: number;

  @Column()
  expiryDate!: string;

  @Column("varchar", { default: "active" })
  status!: CouponStatus;

  @Column("float", { nullable: true })
  minOrder!: number | null;
}

