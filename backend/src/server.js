require("dotenv").config();
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

const { errorHandler } = require("./middleware/errorHandler");

const authRoutes = require("./routes/auth.routes");
const userRoutes = require("./routes/user.routes");
const taskRoutes = require("./routes/task.routes");
const roadmapRoutes = require("./routes/roadmap.routes");
const mentorRoutes = require("./routes/mentor.routes");
const codingRoutes = require("./routes/coding.routes");
const resumeRoutes = require("./routes/resume.routes");
const leaderboardRoutes = require("./routes/leaderboard.routes");
const achievementRoutes = require("./routes/achievement.routes");

const app = express();

app.use(cors({ origin: process.env.CORS_ORIGIN || "*" }));
app.use(express.json());
app.use(morgan("dev"));

app.get("/api/health", (req, res) => res.json({ status: "ok", service: "skillforge-ai-backend" }));

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/roadmap", roadmapRoutes);
app.use("/api/mentor", mentorRoutes);
app.use("/api/coding-stats", codingRoutes);
app.use("/api/resume", resumeRoutes);
app.use("/api/leaderboard", leaderboardRoutes);
app.use("/api/achievements", achievementRoutes);

app.use((req, res) => res.status(404).json({ error: "Route not found." }));
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`SkillForge AI backend running on http://localhost:${PORT}`));
