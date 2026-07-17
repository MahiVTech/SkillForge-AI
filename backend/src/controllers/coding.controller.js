const prisma = require("../config/db");

async function listStats(req, res) {
  const stats = await prisma.codingStat.findMany({ where: { userId: req.userId } });
  res.json(stats);
}

// Upserts a single platform's stats, e.g. { platform: "leetcode", solved: 312 }.
async function upsertStat(req, res) {
  const { platform, solved, rating } = req.body;
  if (!platform) return res.status(400).json({ error: "platform is required." });

  const stat = await prisma.codingStat.upsert({
    where: { userId_platform: { userId: req.userId, platform } },
    update: { solved: solved ?? undefined, rating: rating ?? undefined },
    create: { userId: req.userId, platform, solved: solved || 0, rating: rating ?? null },
  });
  res.json(stat);
}

module.exports = { listStats, upsertStat };
