const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const prisma = require("../config/db");

function signToken(userId) {
  return jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: "30d" });
}

function publicUser(user) {
  const { password, ...rest } = user;
  return rest;
}

async function register(req, res) {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ error: "name, email, and password are required." });
  }
  if (password.length < 6) {
    return res.status(400).json({ error: "Password must be at least 6 characters." });
  }

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    return res.status(409).json({ error: "An account with this email already exists." });
  }

  const hashed = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({
    data: { name, email, password: hashed },
  });

  // Seed a starter resume profile and a default achievement set.
  await prisma.resumeProfile.create({ data: { userId: user.id } });
  await prisma.achievement.createMany({
    data: [
      { userId: user.id, name: "First Steps", icon: "🚀" },
      { userId: user.id, name: "7-Day Streak", icon: "🔥" },
      { userId: user.id, name: "1K XP Club", icon: "⚡" },
      { userId: user.id, name: "50 Problems", icon: "🧩" },
    ],
  });

  const token = signToken(user.id);
  res.status(201).json({ token, user: publicUser(user) });
}

async function login(req, res) {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: "email and password are required." });
  }

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) return res.status(401).json({ error: "Invalid email or password." });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(401).json({ error: "Invalid email or password." });

  const token = signToken(user.id);
  res.json({ token, user: publicUser(user) });
}

module.exports = { register, login, publicUser };
