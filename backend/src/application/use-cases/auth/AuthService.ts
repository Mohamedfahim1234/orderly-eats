import { ICouponRepository } from "../../../domain/repositories/ICouponRepository";
import { IUserRepository } from "../../../domain/repositories/IUserRepository";
import { AppError } from "../../../shared/errors/AppError";
import { requiredEmail, requiredPassword, requiredString } from "../../../shared/utils/validators";
import { JwtService } from "../../../infrastructure/services/JwtService";
import { PasswordService } from "../../../infrastructure/services/PasswordService";
import { toPublicUser } from "../../mappers/UserPresenter";

export class AuthService {
  constructor(
    private users: IUserRepository,
    private coupons: ICouponRepository,
  ) {}

  async register(input: Record<string, unknown>) {
    const name = requiredString(input.name ?? input.fullName, "name");
    const email = requiredEmail(input.email);
    const phone = requiredString(input.phone, "phone");
    const password = requiredPassword(input.password);

    if (await this.users.findByEmail(email)) {
      throw new AppError("Email already exists", 409);
    }

    const user = await this.users.create({
      name,
      email,
      phone,
      passwordHash: await PasswordService.hash(password),
      role: "user",
      totalOrders: 0,
      rewardProgress: 0,
      loyaltyTier: "Bronze",
    });

    const welcomeCoupon = await this.coupons.create({
      userId: user.id,
      code: "WELCOME15",
      discountType: "percentage",
      discountValue: 15,
      expiryDate: "2026-12-31",
      status: "active",
      minOrder: null,
    });

    return {
      user: toPublicUser(user, [welcomeCoupon]),
      token: JwtService.sign({ id: user.id, role: user.role }),
    };
  }

  async login(input: Record<string, unknown>, role?: "admin" | "user") {
    const email = requiredEmail(input.email);
    const password = requiredPassword(input.password);
    const user = await this.users.findByEmail(email);

    if (!user || !(await PasswordService.compare(password, user.passwordHash))) {
      throw new AppError("Invalid email or password", 401);
    }
    if (role && user.role !== role) {
      throw new AppError(role === "admin" ? "Admin access denied" : "Access denied", 403);
    }

    const coupons = await this.coupons.findByUserId(user.id);
    return {
      user: toPublicUser(user, coupons),
      token: JwtService.sign({ id: user.id, role: user.role }),
    };
  }

  async currentUser(userId: number) {
    const user = await this.users.findById(userId);
    if (!user) throw new AppError("User not found", 404);
    return toPublicUser(user, await this.coupons.findByUserId(user.id));
  }
}
