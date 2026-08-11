import { createHmac, timingSafeEqual } from 'crypto';
import type { IncomingMessage } from 'http';

export type AuthenticatedUser = { userName: string };

const secret = process.env.AUTH_SECRET || process.env.DATABASE_URL || 'local-development-secret';
const TOKEN_TTL_SECONDS = 60 * 60 * 24 * 7;

function encode(value: string) {
  return Buffer.from(value).toString('base64url');
}

function sign(value: string) {
  return createHmac('sha256', secret).update(value).digest('base64url');
}

export function issueToken(userName: string) {
  const payload = encode(JSON.stringify({ userName, exp: Math.floor(Date.now() / 1000) + TOKEN_TTL_SECONDS }));
  return `${payload}.${sign(payload)}`;
}

export function getAuthenticatedUser(req: IncomingMessage): AuthenticatedUser | null {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : '';
  const [payload, signature] = token.split('.');
  if (!payload || !signature) return null;

  const expected = sign(payload);
  if (signature.length !== expected.length || !timingSafeEqual(Buffer.from(signature), Buffer.from(expected))) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (!data.userName || !data.exp || data.exp < Math.floor(Date.now() / 1000)) return null;
    return { userName: data.userName };
  } catch {
    return null;
  }
}

export function parseBody(req: IncomingMessage): Promise<any> {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => { body += chunk.toString(); });
    req.on('end', () => {
      try { resolve(body ? JSON.parse(body) : {}); } catch (error) { reject(error); }
    });
    req.on('error', reject);
  });
}
