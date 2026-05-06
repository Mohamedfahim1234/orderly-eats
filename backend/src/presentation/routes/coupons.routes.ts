import { Router } from "express";
import { CouponsController } from "../controllers/coupons.controller";
import { authMiddleware } from "../middleware/auth.middleware";
import { asyncHandler } from "../middleware/error.middleware";

const router = Router();

router.get("/mine", authMiddleware, asyncHandler(CouponsController.mine));

export default router;

