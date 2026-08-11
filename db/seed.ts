import { db, client } from './index';
import { questions, userProgress } from './schema';
import { CMMS_QUESTION_BANK } from '../questions.js';

async function seedDatabase() {
  console.log('🌱 Starting CMMS Database Seeding...');

  try {
    // 1. Insert Questions with ON CONFLICT DO NOTHING / UPDATE
    console.log(`📦 Seeding ${CMMS_QUESTION_BANK.length} exam questions into PostgreSQL...`);
    
    for (const q of CMMS_QUESTION_BANK) {
      await db.insert(questions).values({
        id: q.id,
        category: q.category,
        question: q.question,
        options: q.options,
        correct: q.correct,
        explanation: q.explanation,
        reference: q.reference
      }).onConflictDoUpdate({
        target: questions.id,
        set: {
          category: q.category,
          question: q.question,
          options: q.options,
          correct: q.correct,
          explanation: q.explanation,
          reference: q.reference
        }
      });
    }
    console.log(`✅ Successfully seeded ${CMMS_QUESTION_BANK.length} questions.`);

    // 2. Initialize Kate's user progress record if not present
    console.log("👤 Ensuring Kate's user progress profile exists...");
    await db.insert(userProgress).values({
      userName: 'Kate',
      streakCount: 1,
      lastDailyDate: new Date().toISOString().split('T')[0],
      missedQuestionIds: [],
      bookmarkedQuestionIds: [],
      readinessScore: 88
    }).onConflictDoNothing({
      target: userProgress.userName
    });

    console.log("🎉 Seeding complete! Database is fully populated and ready for Kate's prep.");
  } catch (error) {
    console.error('❌ Error seeding database:', error);
  } finally {
    await client.end();
  }
}

seedDatabase();
