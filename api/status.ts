import type { IncomingMessage, ServerResponse } from 'http';
import { db } from '../db/index';
import { sql } from 'drizzle-orm';

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Access-Control-Allow-Origin', '*');

  try {
    const result = await db.execute(sql`SELECT NOW() as current_time, count(*) as question_count FROM questions`);
    res.statusCode = 200;
    res.end(JSON.stringify({
      status: 'healthy',
      database: 'connected',
      ssl: true,
      data: result[0] || null,
      message: 'PostgreSQL + Drizzle ORM is online and operational!'
    }));
  } catch (error: any) {
    res.statusCode = 500;
    res.end(JSON.stringify({
      status: 'error',
      database: 'disconnected',
      error: error.message || 'Database connection error'
    }));
  }
}
