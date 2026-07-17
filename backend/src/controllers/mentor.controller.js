const { askMentor } = require("../services/ai.service");

async function ask(req, res) {
  const { question } = req.body;
  if (!question) return res.status(400).json({ error: "question is required." });

  const answer = await askMentor(question);
  res.json({ answer });
}

module.exports = { ask };
