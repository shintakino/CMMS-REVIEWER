/**
 * Pure daily-streak calculations shared by the browser and Node tests.
 * Date-only keys are intentionally interpreted in the user's local timezone.
 */
(function (root, factory) {
    if (typeof module !== 'undefined' && module.exports) {
        module.exports = factory();
    } else {
        root.CMMSStreak = factory();
    }
})(typeof self !== 'undefined' ? self : globalThis, function () {
    const DAY_MS = 24 * 60 * 60 * 1000;

    function getLocalDateKey(date = new Date()) {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    }

    function parseDateKey(key) {
        if (typeof key !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(key)) return null;
        const [year, month, day] = key.split('-').map(Number);
        const date = new Date(year, month - 1, day);
        if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) return null;
        return date;
    }

    function daysBetween(startKey, endKey) {
        const start = parseDateKey(startKey);
        const end = parseDateKey(endKey);
        if (!start || !end) return null;
        return Math.round((end - start) / DAY_MS);
    }

    function normalizeCount(value) {
        const count = Number(value);
        return Number.isFinite(count) ? Math.max(0, Math.floor(count)) : 0;
    }

    function recordDailyCompletion(streakCount, lastDailyDate, today = new Date()) {
        const todayKey = typeof today === 'string' ? today : getLocalDateKey(today);
        const currentCount = normalizeCount(streakCount);
        const difference = lastDailyDate ? daysBetween(lastDailyDate, todayKey) : null;

        if (difference === 0) {
            return { streakCount: Math.max(1, currentCount), lastDailyDate: todayKey };
        }

        if (difference === 1) {
            return { streakCount: Math.max(1, currentCount) + 1, lastDailyDate: todayKey };
        }

        return { streakCount: 1, lastDailyDate: todayKey };
    }

    function getActiveStreakCount(streakCount, lastDailyDate, today = new Date()) {
        if (!lastDailyDate) return 0;
        const todayKey = typeof today === 'string' ? today : getLocalDateKey(today);
        const difference = daysBetween(lastDailyDate, todayKey);
        return difference === 0 || difference === 1 ? normalizeCount(streakCount) : 0;
    }

    return { getLocalDateKey, daysBetween, recordDailyCompletion, getActiveStreakCount };
});
