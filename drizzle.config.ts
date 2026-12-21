import "dotenv/config";
import { defineConfig } from "drizzle-kit";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error("DATABASE_URL is required to run drizzle commands");
}

const dbType = process.env.DB_TYPE || "mysql";
const isPg = dbType === "postgresql" || dbType === "pg";

export default defineConfig({
  schema: "./db/schema.ts",
  out: "./db/migrations",
  dialect: isPg ? "postgresql" : "mysql",
  dbCredentials: {
    url: connectionString,
  },
});
