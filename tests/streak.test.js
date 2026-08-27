const assert = require('node:assert/strict');
const {
  recordDailyCompletion,
  getActiveStreakCount,
  daysBetween
} = require('../streak.js');

const checks = [
  ['first daily completion starts a one-day streak', () => {
  assert.deepEqual(recordDailyCompletion(0, null, '2026-08-27'), {
    streakCount: 1,
    lastDailyDate: '2026-08-27'
  });
  }],

  ['a second completion on the same day does not double-count', () => {
  assert.deepEqual(recordDailyCompletion(1, '2026-08-27', '2026-08-27'), {
    streakCount: 1,
    lastDailyDate: '2026-08-27'
  });
  }],

  ['a completion on the next calendar day continues the streak', () => {
  assert.deepEqual(recordDailyCompletion(3, '2026-08-27', '2026-08-28'), {
    streakCount: 4,
    lastDailyDate: '2026-08-28'
  });
  }],

  ['a missed calendar day resets the streak on the next completion', () => {
  assert.deepEqual(recordDailyCompletion(8, '2026-08-25', '2026-08-27'), {
    streakCount: 1,
    lastDailyDate: '2026-08-27'
  });
  assert.equal(getActiveStreakCount(8, '2026-08-25', '2026-08-27'), 0);
  }],

  ['date differences are calendar-based and timezone independent', () => {
  assert.equal(daysBetween('2026-08-27', '2026-08-28'), 1);
  assert.equal(daysBetween('2026-08-28', '2026-08-27'), -1);
  }]
];

checks.forEach(([name, check]) => {
  check();
  console.log(`✔ ${name}`);
});
