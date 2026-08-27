import type { IncomingMessage, ServerResponse } from 'http';
import { db } from '../db/index';
import { questions } from '../db/schema';
import { eq } from 'drizzle-orm';
import { parse } from 'url';
import { CMMS_QUESTION_BANK, getRandomizedQuiz } from '../questions.js';

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');

  if (req.method === 'OPTIONS') {
    res.statusCode = 200;
    res.end();
    return;
  }

  const { query } = parse(req.url || '', true);
  const category = (query.category as string) || null;
  const count = parseInt((query.count as string) || '50', 10);
  const randomize = query.randomize !== 'false';

  try {
    let list = [];
    
    // Attempt to query PostgreSQL via Drizzle
    if (category && category !== 'ALL') {
      list = await db.select().from(questions).where(eq(questions.category, category));
    } else {
      list = await db.select().from(questions);
    }

    // Keep the API useful while an existing database is being reseeded: append
    // any newer local questions that are not present in PostgreSQL yet.
    const localQuestions = category && category !== 'ALL'
      ? CMMS_QUESTION_BANK.filter((q: any) => q.category === category)
      : CMMS_QUESTION_BANK;
    if (!list || list.length === 0) {
      list = localQuestions;
    } else {
      const databaseIds = new Set(list.map((q: any) => q.id));
      list = [...list, ...localQuestions.filter((q: any) => !databaseIds.has(q.id))];
    }

    // Apply Fisher-Yates shuffle if randomized
    let finalQuestions = JSON.parse(JSON.stringify(list));
    if (randomize) {
      for (let i = finalQuestions.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [finalQuestions[i], finalQuestions[j]] = [finalQuestions[j], finalQuestions[i]];
      }
    }

    const sample = finalQuestions.slice(0, Math.min(count, finalQuestions.length));

    // Shuffle options for each question
    const prepared = sample.map((q: any, idx: number) => {
      const originalCorrect = q.options[q.correct];
      const opts = q.options.map((text: string, i: number) => ({ text, isCorrect: i === q.correct }));
      
      for (let i = opts.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [opts[i], opts[j]] = [opts[j], opts[i]];
      }

      return {
        id: q.id,
        quizIndex: idx + 1,
        category: q.category,
        question: q.question,
        options: opts.map((o: any) => o.text),
        correct: opts.findIndex((o: any) => o.isCorrect),
        correctText: originalCorrect,
        explanation: q.explanation,
        reference: q.reference
      };
    });

    res.statusCode = 200;
    res.end(JSON.stringify({
      success: true,
      count: prepared.length,
      totalAvailable: list.length,
      questions: prepared
    }));
  } catch (error: any) {
    // Fallback gracefully to local dataset
    const fallbackQuiz = getRandomizedQuiz(count, category as any);
    res.statusCode = 200;
    res.end(JSON.stringify({
      success: true,
      source: 'local_fallback',
      count: fallbackQuiz.length,
      questions: fallbackQuiz,
      error: error.message
    }));
  }
}
