import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './schema';
import * as dotenv from 'dotenv';

dotenv.config();

const connectionString = process.env.DATABASE_URL!;

// Check if we are running in production (Vercel)
const isProduction = process.env.NODE_ENV === 'production';

const requiresSsl = isProduction || /sslmode=require|ssl=true/i.test(connectionString || '');

const client = postgres(connectionString, {
  prepare: false,

  // Enable SSL and accept the self-signed certificate in production/Vercel
  ssl: requiresSsl
    ? { rejectUnauthorized: false }
    : false
});

export const db = drizzle(client, { schema });
export { client };
