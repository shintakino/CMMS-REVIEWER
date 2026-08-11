import type { IncomingMessage, ServerResponse } from 'http';
import { randomBytes, scrypt as scryptCallback, timingSafeEqual } from 'crypto';
import { promisify } from 'util';
import { db } from '../db/index';
import { users } from '../db/schema';
import { eq } from 'drizzle-orm';
import { issueToken, parseBody } from './auth-utils';

const scrypt = promisify(scryptCallback);
const USERNAME = /^[a-zA-Z0-9_.-]{3,64}$/;

export async function hashPassword(password: string) {
  const salt = randomBytes(16).toString('hex');
  const hash = (await scrypt(password, salt, 64)) as Buffer;
  return `${salt}:${hash.toString('hex')}`;
}

async function passwordMatches(password: string, stored: string) {
  const [salt, savedHash] = stored.split(':');
  if (!salt || !savedHash) return false;
  const calculated = (await scrypt(password, salt, 64)) as Buffer;
  const saved = Buffer.from(savedHash, 'hex');
  return saved.length === calculated.length && timingSafeEqual(saved, calculated);
}

function send(res: ServerResponse, statusCode: number, data: unknown) {
  res.statusCode = statusCode;
  res.end(JSON.stringify(data));
}

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return send(res, 200, {});
  if (req.method !== 'POST') return send(res, 405, { error: 'Method Not Allowed' });

  try {
    const data = await parseBody(req);
    const action = data.action === 'register' ? 'register' : 'login';
    const userName = String(data.userName || '').trim();
    const password = String(data.password || '');
    if (!USERNAME.test(userName) || password.length < 8) {
      return send(res, 400, { success: false, error: 'Use a 3–64 character username and a password of at least 8 characters.' });
    }

    const found = await db.select().from(users).where(eq(users.userName, userName));
    const account = found[0];
    if (action === 'register') {
      if (account) return send(res, 409, { success: false, error: 'That username is already registered.' });
      await db.insert(users).values({ id: randomBytes(16).toString('hex'), userName, passwordHash: await hashPassword(password) });
    } else {
      if (!account || !(await passwordMatches(password, account.passwordHash))) {
        return send(res, 401, { success: false, error: 'Incorrect username or password.' });
      }
    }
    return send(res, 200, { success: true, token: issueToken(userName), user: { userName } });
  } catch (error: any) {
    return send(res, 500, { success: false, error: error.message || 'Authentication is temporarily unavailable.' });
  }
}
