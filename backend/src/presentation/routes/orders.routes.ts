import { Router } from "express";
import { OrdersController } from "../controllers/orders.controller";
import { authMiddleware } from "../middleware/auth.middleware";
import { asyncHandler } from "../middleware/error.middleware";
import { roleMiddleware } from "../middleware/role.middleware";

const router = Router();

router.get("/mine", authMiddleware, asyncHandler(OrdersController.mine));
router.post("/", authMiddleware, asyncHandler(OrdersController.create));
router.get("/", authMiddleware, roleMiddleware(["admin"]), asyncHandler(OrdersController.all));
router.patch("/:id/status", authMiddleware, roleMiddleware(["admin"]), asyncHandler(OrdersController.updateStatus));

export default router;

