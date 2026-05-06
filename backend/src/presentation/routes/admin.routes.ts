import { Router } from "express";
import { AdminController } from "../controllers/admin.controller";
import { authMiddleware } from "../middleware/auth.middleware";
import { asyncHandler } from "../middleware/error.middleware";
import { roleMiddleware } from "../middleware/role.middleware";

const router = Router();

router.use(authMiddleware, roleMiddleware(["admin"]));
router.get("/dashboard", asyncHandler(AdminController.dashboard));
router.get("/customers", asyncHandler(AdminController.customers));
router.get("/analytics", asyncHandler(AdminController.analytics));

export default router;

