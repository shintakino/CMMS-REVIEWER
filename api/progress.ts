import type { IncomingMessage, ServerResponse } from 'http';
import { db } from '../db/index';
import { userProgress } from '../db/schema';
import { eq } from 'drizzle-orm';
import { getAuthenticatedUser, parseBody } from './auth-utils';

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, OPTIONS');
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
      res.end(JSON.stringify({ success: false, error: 'Please sign in to access synced progress.' }));
      return;
    }
    const userName = user.userName;

    if (req.method === 'GET') {
      const records = await db.select().from(userProgress).where(eq(userProgress.userName, userName));
      const profile = records[0] || null;
      res.statusCode = 200;
      res.end(JSON.stringify({ success: true, progress: profile }));
      return;
    }

    if (req.method === 'POST' || req.method === 'PUT') {
      const data = await parseBody(req);
      const updated = await db.insert(userProgress).values({
        userName: userName,
        streakCount: data.streakCount !== undefined ? data.streakCount : 0,
        lastDailyDate: data.lastDailyDate !== undefined ? data.lastDailyDate : null,
        missedQuestionIds: Array.isArray(data.missedQuestionIds) ? data.missedQuestionIds : [],
        bookmarkedQuestionIds: Array.isArray(data.bookmarkedQuestionIds) ? data.bookmarkedQuestionIds : [],
        readinessScore: data.readinessScore || 85,
        updatedAt: new Date()
      }).onConflictDoUpdate({
        target: userProgress.userName,
        set: {
          streakCount: data.streakCount !== undefined ? data.streakCount : userProgress.streakCount,
          lastDailyDate: data.lastDailyDate !== undefined ? data.lastDailyDate : userProgress.lastDailyDate,
          missedQuestionIds: Array.isArray(data.missedQuestionIds) ? data.missedQuestionIds : userProgress.missedQuestionIds,
          bookmarkedQuestionIds: Array.isArray(data.bookmarkedQuestionIds) ? data.bookmarkedQuestionIds : userProgress.bookmarkedQuestionIds,
          readinessScore: data.readinessScore !== undefined ? data.readinessScore : userProgress.readinessScore,
          updatedAt: new Date()
        }
      }).returning();

      res.statusCode = 200;
      res.end(JSON.stringify({ success: true, progress: updated[0] }));
      return;
    }

    res.statusCode = 405;
    res.end(JSON.stringify({ error: 'Method Not Allowed' }));
  } catch (error: any) {
    res.statusCode = 500;
    res.end(JSON.stringify({ success: false, error: error.message }));
  }
}
