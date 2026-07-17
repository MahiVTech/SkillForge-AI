const prisma = require("../config/db");
const { reviewResume } = require("../services/ai.service");

async function getResume(req, res) {
  const resume = await prisma.resumeProfile.findUnique({ where: { userId: req.userId } });
  res.json(resume);
}

async function updateResume(req, res) {
  const { role, summary, projects, skills } = req.body;

  const resume = await prisma.resumeProfile.upsert({
    where: { userId: req.userId },
    update: { role, summary, projects, skills },
    create: { userId: req.userId, role, summary, projects, skills },
  });
  res.json(resume);
}

// Sends the current resume content to Claude for an ATS-style score + tips,
// then persists the score.
async function score(req, res) {
  const resume = await prisma.resumeProfile.findUnique({ where: { userId: req.userId } });
  if (!resume) return res.status(404).json({ error: "Resume not found — save one first." });

  const result = await reviewResume(resume);

  const updated = await prisma.resumeProfile.update({
    where: { userId: req.userId },
    data: { score: result.score },
  });

  res.json({ score: updated.score, feedback: result.feedback });
}

module.exports = { getResume, updateResume, score };
