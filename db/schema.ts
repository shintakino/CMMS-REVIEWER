import { pgTable, text, serial, integer, boolean, timestamp, jsonb, varchar } from 'drizzle-orm/pg-core';

// Application accounts. Passwords are stored only as salted scrypt hashes.
export const users = pgTable('users', {
  id: varchar('id', { length: 36 }).primaryKey(),
  userName: varchar('user_name', { length: 64 }).unique().notNull(),
  passwordHash: varchar('password_hash', { length: 256 }).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

// Questions Table
export const questions = pgTable('questions', {
  id: varchar('id', { length: 32 }).primaryKey(),
  category: text('category').notNull(),
  question: text('question').notNull(),
  options: jsonb('options').$type<string[]>().notNull(),
  correct: integer('correct').notNull(),
  explanation: text('explanation').notNull(),
  reference: text('reference').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

// Exam Results History Table
export const examResults = pgTable('exam_results', {
  id: serial('id').primaryKey(),
  userName: varchar('user_name', { length: 64 }).default('Kate').notNull(),
  mode: varchar('mode', { length: 32 }).notNull(), // 'mock', 'daily', 'topic', 'quick10', 'quick25', 'missed', 'bookmarks'
  totalQuestions: integer('total_questions').notNull(),
  correctCount: integer('correct_count').notNull(),
  scorePercent: integer('score_percent').notNull(),
  passed: boolean('passed').notNull(),
  categoryBreakdown: jsonb('category_breakdown').$type<Record<string, { total: number; correct: number }>>(),
  // A browser-generated ID makes repeated online submissions idempotent.
  clientSyncId: varchar('client_sync_id', { length: 64 }).unique(),
  completedAt: timestamp('completed_at').defaultNow().notNull(),
});

// User Progress & Retention State Table
export const userProgress = pgTable('user_progress', {
  id: serial('id').primaryKey(),
  userName: varchar('user_name', { length: 64 }).default('Kate').unique().notNull(),
  streakCount: integer('streak_count').default(0).notNull(),
  lastDailyDate: varchar('last_daily_date', { length: 16 }),
  missedQuestionIds: jsonb('missed_question_ids').$type<string[]>().default([]).notNull(),
  bookmarkedQuestionIds: jsonb('bookmarked_question_ids').$type<string[]>().default([]).notNull(),
  readinessScore: integer('readiness_score').default(85).notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export type Question = typeof questions.$inferSelect;
export type User = typeof users.$inferSelect;
export type NewQuestion = typeof questions.$inferInsert;
export type ExamResult = typeof examResults.$inferSelect;
export type NewExamResult = typeof examResults.$inferInsert;
export type UserProgress = typeof userProgress.$inferSelect;
export type NewUserProgress = typeof userProgress.$inferInsert;
