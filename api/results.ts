import type { IncomingMessage, ServerResponse } from 'http';
import { db } from '../db/index';
import { examResults } from '../db/schema';
import { and, desc, eq } from 'drizzle-orm';
import { getAuthenticatedUser, parseBody } from './auth-utils';

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    res.statusCode = 200;
    res.end();
    return;
  }

  try {
    const user = getAuthenticatedUser(req);
    if (!user) {
      res.statusCode = 401;
      res.end(JSON.stringify({ success: false, error: 'Please sign in to access synced results.' }));
      return;
    }

    if (req.method === 'POST') {
      const data = await parseBody(req);
      const clientSyncId = typeof data.clientSyncId === 'string' ? data.clientSyncId.slice(0, 64) : null;
      if (clientSyncId) {
        const existing = await db.select().from(examResults).where(and(
          eq(examResults.userName, user.userName),
          eq(examResults.clientSyncId, clientSyncId)
        ));
        if (existing[0]) {
          res.statusCode = 200;
          res.end(JSON.stringify({ success: true, result: existing[0], duplicate: true }));
          return;
        }
      }
      const inserted = await db.insert(examResults).values({
        userName: user.userName,
        mode: data.mode || 'mock',
        totalQuestions: data.total || data.totalQuestions || 0,
        correctCount: data.correct || data.correctCount || 0,
        scorePercent: data.scorePercent || Math.round((data.correct / data.total) * 100) || 0,
        passed: Boolean(data.passed),
        categoryBreakdown: data.categoryBreakdown || null,
        clientSyncId,
        completedAt: new Date()
      }).returning();

      res.statusCode = 201;
      res.end(JSON.stringify({ success: true, result: inserted[0] }));
      return;
    }

    if (req.method === 'GET') {
      const history = await db.select().from(examResults)
        .where(eq(examResults.userName, user.userName))
        .orderBy(desc(examResults.completedAt)).limit(100);
      res.statusCode = 200;
      res.end(JSON.stringify({ success: true, history }));
      return;
    }

    res.statusCode = 405;
    res.end(JSON.stringify({ error: 'Method Not Allowed' }));
  } catch (error: any) {
    res.statusCode = 500;
    res.end(JSON.stringify({ success: false, error: error.message }));
  }
}
