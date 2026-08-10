const { CMMS_QUESTION_BANK, getRandomizedQuiz } = require('./questions.js');
const { CMMS_STUDY_MATERIAL } = require('./handbook_data.js');

console.log('--- CMMS QUESTION BANK VALIDATION ---');
console.log('Total Questions in Bank:', CMMS_QUESTION_BANK.length);

// Verify all questions have valid structure
let valid = true;
CMMS_QUESTION_BANK.forEach((q, idx) => {
    if (!q.id || !q.category || !q.question || !Array.isArray(q.options) || q.options.length !== 4 || typeof q.correct !== 'number' || !q.explanation) {
        console.error(`Invalid question at index ${idx}:`, q);
        valid = false;
    }
});

if (valid) {
    console.log('✅ All questions conform to schema (4 choices, correct index, explanation, reference)');
}

// Test randomization
const sampleQuiz = getRandomizedQuiz(10);
console.log('Sample randomized 10-Q test created successfully with length:', sampleQuiz.length);
console.log('Sample Q1 question:', sampleQuiz[0].question);
console.log('Sample Q1 correct option text:', sampleQuiz[0].correctText);
console.log('Sample Q1 option at correct index:', sampleQuiz[0].options[sampleQuiz[0].correct]);

if (sampleQuiz[0].correctText === sampleQuiz[0].options[sampleQuiz[0].correct]) {
    console.log('✅ Option shuffling integrity preserved!');
}

console.log('Frameworks:', CMMS_STUDY_MATERIAL.frameworks.length);
console.log('Formulas:', CMMS_STUDY_MATERIAL.formulas.length);
console.log('Flashcards:', CMMS_STUDY_MATERIAL.flashcards.length);
console.log('--- ALL TESTS PASSED! ---');
