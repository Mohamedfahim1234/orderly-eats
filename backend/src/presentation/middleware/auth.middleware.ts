import { Request, Response, NextFunction } from "express";
import { JwtService } from "../../infrastructure/services/JwtService";

export type AuthenticatedRequest = Request & { user: { id: number; role: "user" | "admin" } };

export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "No token provided" });
  }

  const token = authHeader.split(" ")[1];
  const decoded = JwtService.verify(token);

  if (!decoded) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }

  (req as AuthenticatedRequest).user = decoded;
  next();
};
