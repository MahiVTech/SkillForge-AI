const prisma = require("../config/db");
const { generateRoadmap } = require("../services/ai.service");

async function getRoadmap(req, res) {
  const { track } = req.params;
  const nodes = await prisma.roadmapNode.findMany({
    where: { userId: req.userId, track },
    orderBy: { order: "asc" },
  });
  res.json(nodes);
}

// Calls Claude to generate a personalized 6-step roadmap, then persists it,
// replacing any existing nodes for that track.
async function generate(req, res) {
  const { goal } = req.body;
  if (!goal) return res.status(400).json({ error: "goal is required." });

  const result = await generateRoadmap(goal);

  await prisma.roadmapNode.deleteMany({
    where: { userId: req.userId, track: result.track },
  });

  const created = await prisma.$transaction(
    result.nodes.map((n, i) =>
      prisma.roadmapNode.create({
        data: {
          userId: req.userId,
          track: result.track,
          order: i,
          title: n.title,
          description: n.description,
          status: n.status,
        },
      })
    )
  );

  res.status(201).json({ track: result.track, nodes: created });
}

async function updateNodeStatus(req, res) {
  const { id } = req.params;
  const { status } = req.body;
  if (!["locked", "active", "done"].includes(status)) {
    return res.status(400).json({ error: "status must be locked, active, or done." });
  }

  const node = await prisma.roadmapNode.findFirst({ where: { id, userId: req.userId } });
  if (!node) return res.status(404).json({ error: "Roadmap node not found." });

  const updated = await prisma.roadmapNode.update({ where: { id }, data: { status } });
  res.json(updated);
}

module.exports = { getRoadmap, generate, updateNodeStatus };
