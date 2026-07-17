const prisma = require("../config/db");
const { publicUser } = require("./auth.controller");
const { levelForXp, xpToNextLevel, computeStreak } = require("../utils/gamification");

async function getMe(req, res) {
  const user = await prisma.user.findUnique({ where: { id: req.userId } });
  if (!user) return res.status(404).json({ error: "User not found." });
  res.json({
    ...publicUser(user),
    xpToNextLevel: xpToNextLevel(user.xp),
  });
}

// Adds XP, recalculates level, and updates the daily streak. Call this whenever
// the user completes a task, finishes a roadmap node, or solves a problem.
async function addXp(req, res) {
  const { amount } = req.body;
  if (!amount || amount <= 0) {
    return res.status(400).json({ error: "amount must be a positive number." });
  }

  const user = await prisma.user.findUnique({ where: { id: req.userId } });
  const newXp = user.xp + amount;
  const newStreak = computeStreak(user.lastActive, user.streak);

  const updated = await prisma.user.update({
    where: { id: req.userId },
    data: {
      xp: newXp,
      level: levelForXp(newXp),
      streak: newStreak,
      lastActive: new Date(),
    },
  });

  res.json({ ...publicUser(updated), xpToNextLevel: xpToNextLevel(updated.xp) });
}

module.exports = { getMe, addXp };
