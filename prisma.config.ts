import { defineConfig } from "prisma/config";
import "dotenv/config";
import { EnvConfig } from "./src/utils/env-config";


const config = EnvConfig.getInstance()

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx prisma/seed.ts",
  },
  datasource: {
    url: config.DATABASE_URL,
  },
});
