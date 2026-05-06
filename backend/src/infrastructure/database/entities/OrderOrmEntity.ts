import { Column, Entity, PrimaryColumn } from "typeorm";
import { OrderItem, OrderStatus, PaymentMethod } from "../../../domain/entities/Order";

@Entity("orders")
export class OrderOrmEntity {
  @PrimaryColumn()
  id!: string;

  @Column()
  userId!: number;

  @Column("simple-json")
  items!: OrderItem[];

  @Column("float")
  subtotal!: number;

  @Column("float")
  discount!: number;

  @Column("float")
  tax!: number;

  @Column("float")
  total!: number;

  @Column("varchar", { default: "received" })
  status!: OrderStatus;

  @Column("varchar", { default: "cash" })
  paymentMethod!: PaymentMethod;

  @Column("varchar", { nullable: true })
  couponCode!: string | null;

  @Column("text", { nullable: true })
  customerNotes!: string | null;

  @Column()
  placedAt!: string;

  @Column()
  pickupAt!: string;
}

