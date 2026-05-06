import jwt from "jsonwebtoken";
import { env } from "../../shared/utils/env";

export class JwtService {
  static sign(payload: object): string {
    return jwt.sign(payload, env.jwtSecret, { expiresIn: env.jwtExpiresIn as jwt.SignOptions["expiresIn"] });
  }

  static verify(token: string): any {
    try {
      return jwt.verify(token, env.jwtSecret);
    } catch (error) {
      return null;
    }
  }
}
