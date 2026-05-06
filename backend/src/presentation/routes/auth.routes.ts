import { Router } from "express";
import { AuthController } from "../controllers/auth.controller";
import { authMiddleware } from "../middleware/auth.middleware";
import { asyncHandler } from "../middleware/error.middleware";

const router = Router();

router.post("/register", asyncHandler(AuthController.register));
router.post("/login", asyncHandler(AuthController.login));
router.post("/admin-login", asyncHandler(AuthController.adminLogin));
router.get("/me", authMiddleware, asyncHandler(AuthController.me));

export default router;
