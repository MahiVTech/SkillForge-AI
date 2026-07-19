// Local development entry point only. Runs a persistent Express server.
// On Vercel, backend/api/index.js is used instead (serverless, no listen()).
const app = require("./app");

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`SkillForge AI backend running on http://localhost:${PORT}`));
