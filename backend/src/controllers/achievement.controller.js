const prisma = require("../config/db");

async function listAchievements(req, res) {
  const achievements = await prisma.achievement.findMany({ where: { userId: req.userId } });
  res.json(achievements);
}

async function unlock(req, res) {
  const { id } = req.params;
  const achievement = await prisma.achievement.findFirst({ where: { id, userId: req.userId } });
  if (!achievement) return res.status(404).json({ error: "Achievement not found." });

  const updated = await prisma.achievement.update({
    where: { id },
    data: { unlocked: true, unlockedAt: new Date() },
  });
  res.json(updated);
}

module.exports = { listAchievements, unlock };
