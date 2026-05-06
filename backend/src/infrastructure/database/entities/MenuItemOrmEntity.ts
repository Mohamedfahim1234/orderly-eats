import { Column, CreateDateColumn, Entity, PrimaryColumn, UpdateDateColumn } from "typeorm";

@Entity("menu_items")
export class MenuItemOrmEntity {
  @PrimaryColumn()
  id!: string;

  @Column()
  name!: string;

  @Column("text")
  description!: string;

  @Column("float")
  price!: number;

  @Column({ default: "" })
  image!: string;

  @Column()
  category!: string;

  @Column("float", { default: 4.8 })
  rating!: number;

  @Column()
  prepTime!: number;

  @Column()
  veg!: boolean;

  @Column({ default: false })
  bestseller!: boolean;

  @Column({ default: true })
  available!: boolean;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}

