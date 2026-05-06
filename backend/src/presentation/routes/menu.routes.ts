import { Router } from "express";
import { MenuController } from "../controllers/menu.controller";
import { authMiddleware } from "../middleware/auth.middleware";
import { asyncHandler } from "../middleware/error.middleware";
import { roleMiddleware } from "../middleware/role.middleware";

const router = Router();

router.get("/", asyncHandler(MenuController.list));
router.get("/:id", asyncHandler(MenuController.get));
router.post("/", authMiddleware, roleMiddleware(["admin"]), asyncHandler(MenuController.create));
router.put("/:id", authMiddleware, roleMiddleware(["admin"]), asyncHandler(MenuController.update));
router.delete("/:id", authMiddleware, roleMiddleware(["admin"]), asyncHandler(MenuController.delete));

export default router;

