import { Repository } from "typeorm";
import { Coupon } from "../../../domain/entities/Coupon";
import { ICouponRepository } from "../../../domain/repositories/ICouponRepository";
import { AppDataSource } from "../../../config/data-source";
import { CouponOrmEntity } from "../entities/CouponOrmEntity";
import { couponMapper } from "../mappers/OrmMappers";

export class TypeOrmCouponRepository implements ICouponRepository {
  private repo: Repository<CouponOrmEntity> = AppDataSource.getRepository(CouponOrmEntity);

  async findByUserId(userId: number): Promise<Coupon[]> {
    const rows = await this.repo.find({ where: { userId } });
    return rows.map(couponMapper.toDomain);
  }

  async findActiveByCode(userId: number, code: string): Promise<Coupon | null> {
    const row = await this.repo.findOneBy({ userId, code: code.toUpperCase(), status: "active" });
    return row ? couponMapper.toDomain(row) : null;
  }

  async create(coupon: Omit<Coupon, "id">): Promise<Coupon> {
    const row = this.repo.create({ ...coupon, code: coupon.code.toUpperCase() });
    return couponMapper.toDomain(await this.repo.save(row));
  }

  async save(coupon: Coupon): Promise<Coupon> {
    return couponMapper.toDomain(await this.repo.save(couponMapper.toOrm(coupon)));
  }
}

