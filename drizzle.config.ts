import { defineConfig } from 'drizzle-kit';
import * as dotenv from 'dotenv';
dotenv.config();

export default defineConfig({
  schema: './db/schema.ts',
  out: './drizzle',
  dialect: 'postgresql',
  dbCredentials: {
    url: process.env.DATABASE_URL || 'postgresql://postgres:kateprepforexam@160.187.220.40:5433/cmms?sslmode=require',
    ssl: { rejectUnauthorized: false }
  },
});
