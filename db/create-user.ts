import { randomBytes } from 'crypto';
import * as dotenv from 'dotenv';
import { eq } from 'drizzle-orm';
import { db, client } from './index';
import { users } from './schema';
import { hashPassword } from '../api/auth';

dotenv.config();

async function createUser() {
  const userName = process.env.INITIAL_USER_NAME?.trim();
  const password = process.env.INITIAL_USER_PASSWORD;
  if (!userName || !password) {
    throw new Error('Set INITIAL_USER_NAME and INITIAL_USER_PASSWORD for this one-time command.');
  }
  if (password.length < 8) throw new Error('The initial password must be at least 8 characters.');

  const existing = await db.select().from(users).where(eq(users.userName, userName));
  if (existing[0]) {
    console.log(`Account '${userName}' already exists; no changes were made.`);
    return;
  }
  await db.insert(users).values({
    id: randomBytes(16).toString('hex'),
    userName,
    passwordHash: await hashPassword(password),
  });
  console.log(`Created account '${userName}'.`);
}

createUser()
  .catch(error => { console.error(error.message || error); process.exitCode = 1; })
  .finally(() => client.end());
