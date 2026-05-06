import express from "express";
import cors from "cors";
import authRoutes from "./presentation/routes/auth.routes";
import menuRoutes from "./presentation/routes/menu.routes";
import ordersRoutes from "./presentation/routes/orders.routes";
import couponsRoutes from "./presentation/routes/coupons.routes";
import adminRoutes from "./presentation/routes/admin.routes";
import { errorMiddleware } from "./presentation/middleware/error.middleware";
import { env } from "./shared/utils/env";

const app = express();

app.use(cors({
  origin(origin, callback) {
    const isLocalhost = origin ? /^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origin) : false;

    if (!origin || env.frontendOrigins.includes(origin) || (env.nodeEnv !== "production" && isLocalhost)) {
      callback(null, true);
      return;
    }
    callback(new Error(`CORS blocked origin: ${origin}`));
  },
  credentials: true,
}));
app.use(express.json());

app.get("/health", (_req, res) => res.json({ ok: true }));
app.use("/auth", authRoutes);
app.use("/menu", menuRoutes);
app.use("/orders", ordersRoutes);
app.use("/coupons", couponsRoutes);
app.use("/admin", adminRoutes);
app.use(errorMiddleware);

export default app;
