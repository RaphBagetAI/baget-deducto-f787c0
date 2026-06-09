import { betterAuth } from "better-auth";
import { Pool } from "pg";

export const auth = process.env.DATABASE_URL
  ? betterAuth({
      database: new Pool({ connectionString: process.env.DATABASE_URL }),
      emailAndPassword: { enabled: true },
      secret: process.env.BETTER_AUTH_SECRET || "fallback-secret-for-build",
      baseURL: process.env.BETTER_AUTH_URL,
    })
  : (null as any);
