const prisma = require("../config/db");

async function getLeaderboard(req, res) {
  const users = await prisma.user.findMany({
    orderBy: { xp: "desc" },
    take: 50,
    select: { id: true, name: true, xp: true, level: true },
  });
  res.json(users);
}

module.exports = { getLeaderboard };
