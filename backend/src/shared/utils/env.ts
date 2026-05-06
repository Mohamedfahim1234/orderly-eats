import dotenv from "dotenv";

dotenv.config();

export const env = {
  nodeEnv: process.env.NODE_ENV ?? "development",
  port: Number(process.env.PORT ?? 5000),
  frontendOrigins: (process.env.FRONTEND_ORIGIN ?? "http://localhost:5173,http://localhost:8080")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean),
  jwtSecret: process.env.JWT_SECRET ?? "dev-only-change-me",
  jwtExpiresIn: process.env.JWT_EXPIRES_IN ?? "7d",
  database: {
    host: process.env.DB_HOST ?? "localhost",
    port: Number(process.env.DB_PORT ?? 5432),
    username: process.env.DB_USER ?? "postgres",
    password: process.env.DB_PASSWORD ?? "yourpassword",
    name: process.env.DB_NAME ?? "forkful",
    synchronize: process.env.DB_SYNC === "true" || process.env.NODE_ENV !== "production",
  },
  admin: {
    email: process.env.ADMIN_EMAIL ?? "admin@forkful.com",
    password: process.env.ADMIN_PASSWORD ?? "admin123",
    name: process.env.ADMIN_NAME ?? "Forkful Admin",
  },
};

export function describeDatabaseTarget() {
  return `${env.database.username}@${env.database.host}:${env.database.port}/${env.database.name}`;
}
