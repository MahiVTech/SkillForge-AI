// XP required to reach a given level grows linearly: level N needs N*500 XP total.
function levelForXp(xp) {
  return Math.max(1, Math.floor(xp / 500) + 1);
}

function xpToNextLevel(xp) {
  const level = levelForXp(xp);
  const nextLevelXp = level * 500;
  return nextLevelXp - xp;
}

// Given the last-active timestamp, decide whether today's activity extends,
// resets, or starts the streak.
function computeStreak(lastActive, currentStreak) {
  if (!lastActive) return 1;
  const now = new Date();
  const last = new Date(lastActive);
  const msPerDay = 24 * 60 * 60 * 1000;
  const dayDiff = Math.floor((now.setHours(0, 0, 0, 0) - new Date(last).setHours(0, 0, 0, 0)) / msPerDay);

  if (dayDiff === 0) return currentStreak; // already logged today
  if (dayDiff === 1) return currentStreak + 1; // consecutive day
  return 1; // streak broken, restart
}

module.exports = { levelForXp, xpToNextLevel, computeStreak };
