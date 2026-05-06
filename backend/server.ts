import "reflect-metadata";
import app from "./src/app";
import { AppDataSource } from "./src/config/data-source";
import { seedAdmin } from "./src/infrastructure/database/seed/seedAdmin";
import { seedMenu } from "./src/infrastructure/database/seed/seedMenu";
import { describeDatabaseTarget, env } from "./src/shared/utils/env";

AppDataSource.initialize().then(async () => {
  await seedMenu();
  await seedAdmin();
  app.listen(env.port, () => {
    console.log(`Server running on port ${env.port}`);
  });
}).catch((error) => {
  if (error?.code === "28P01") {
    console.error(`Postgres authentication failed for ${describeDatabaseTarget()}. Check DB_USER and DB_PASSWORD in backend/.env.`);
  } else if (error?.code === "3D000") {
    console.error(`Postgres database not found: ${env.database.name}. Create it or change DB_NAME in backend/.env.`);
  }
  console.error("Failed to start server", error);
  process.exit(1);
});
