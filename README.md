# 🚀 SkillForge AI

<div align="center">

<h1>SkillForge AI</h1>

<p>
<b>Your Personal Learning & Career Operating System</b>
</p>

<p>
Plan your learning, track progress, build your resume, stay consistent, and grow your skills—all from one intelligent dashboard.
</p>

![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![NodeJS](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express)
![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=for-the-badge&logo=prisma)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-336791?style=for-the-badge&logo=postgresql)
![JWT](https://img.shields.io/badge/Auth-JWT-orange?style=for-the-badge)
![MIT](https://img.shields.io/badge/License-MIT-success?style=for-the-badge)

</div>

---

# 📖 About

SkillForge AI is a full-stack career and learning platform built for students and developers.

Instead of using multiple websites for learning roadmaps, coding progress, resume building, and productivity, SkillForge AI combines everything into one modern dashboard.

The project is lightweight, fast, and deployable without any paid AI services.

---

# ✨ Features

## 📚 Smart Learning Roadmaps

Generate structured learning paths for:

- Frontend Development
- Backend Development
- AI & Machine Learning
- Data Science
- Cybersecurity
- DevOps

Features include:

- Beginner → Advanced Roadmaps
- Progress Tracking
- Milestones
- Learning Dashboard

---

## 🤖 AI Mentor

A built-in mentor that helps with:

- DSA
- React
- Node.js
- Resume Guidance
- Interview Preparation
- System Design
- Career Advice

The mentor currently uses a lightweight rule-based engine which can later be replaced with any LLM (Gemini/OpenAI/Claude) without changing the frontend.

---

## 📄 Resume Builder

Create resumes directly inside the application.

Resume Analysis includes:

- Resume Score
- Missing Sections
- Improvement Suggestions
- Career Tips

---

## 💻 Coding Progress Tracker

Track:

- Problems Solved
- Daily Progress
- Coding Statistics
- Difficulty Distribution

---

## 🏆 Gamification

Stay motivated with:

- XP System
- Levels
- Daily Streaks
- Achievements
- Goal Tracking

---

## 🔐 Authentication

- User Registration
- Secure Login
- JWT Authentication
- Password Hashing
- Protected APIs

---

# 🛠 Tech Stack

| Layer | Technology |
|--------|------------|
| Frontend | React 19 + Vite + TypeScript + Tailwind CSS |
| Backend | Node.js + Express |
| Database | PostgreSQL |
| ORM | Prisma |
| Authentication | JWT + bcrypt |
| Deployment | Vercel |

---

# 📂 Project Structure

```text
SkillForge-AI
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── api/
│   ├── prisma/
│   ├── src/
│   └── package.json
│
├── demo/
│
├── vercel.json
│
├── DEPLOY.md
│
└── README.md
```

---

# ⚙ Local Setup

## Clone Repository

```bash
git clone https://github.com/MahiVTech/SkillForge-AI.git
cd SkillForge-AI
```

---

## Backend

```bash
cd backend

npm install

cp .env.example .env

npm run dev
```

Backend runs on

```
http://localhost:5000
```

---

## Frontend

```bash
cd frontend

npm install

cp .env.example .env

npm run dev
```

Frontend runs on

```
http://localhost:5173
```

---

# 🌍 Environment Variables

Backend

```env
DATABASE_URL=<YOUR_POSTGRES_DATABASE_URL>

JWT_SECRET=<YOUR_SECRET>

PORT=5000

CORS_ORIGIN=http://localhost:5173
```

Frontend

```env
VITE_API_URL=http://localhost:5000/api
```

---

# 🚀 Deployment

The project is configured for **Vercel** deployment.

Deployment includes:

- Frontend
- Backend Serverless Functions
- PostgreSQL Database
- Environment Variables

For detailed deployment instructions:

```
DEPLOY.md
```

---

# 📸 Screenshots

<img width="1846" height="839" alt="Screenshot 2026-07-18 002528" src="https://github.com/user-attachments/assets/1cb30b76-60be-4baf-8ecd-b1cddb97c50e" />

<img width="1849" height="852" alt="Screenshot 2026-07-18 002035" src="https://github.com/user-attachments/assets/54ea54d8-498d-4f6c-a516-8b20d47a6ad3" />


<img width="1847" height="857" alt="Screenshot 2026-07-18 001933" src="https://github.com/user-attachments/assets/413eeba9-afba-4396-83af-5e72f6d8dbd8" />

<img width="1849" height="843" alt="Screenshot 2026-07-18 001910" src="https://github.com/user-attachments/assets/7963e68d-b1ae-4d49-bfee-be05644f899c" />

<img width="1847" height="848" alt="Screenshot 2026-07-18 001818" src="https://github.com/user-attachments/assets/e3197ec0-0775-4733-ad75-d26ff4673d4f" />


---

# 🔮 Future Improvements

- Google Login
- GitHub Login
- Gemini Integration
- OpenAI Integration
- Claude Integration
- LeetCode Sync
- GitHub Activity Sync
- Portfolio Generator
- Mobile Application
- Team Collaboration

---

# 🤝 Contributing

Contributions are welcome.

1. Fork the repository

2. Create a new branch

3. Commit changes

4. Push the branch

5. Create a Pull Request

---

# 📜 License

This project is licensed under the **MIT License**.

---

<div align="center">

### ⭐ Star the repository if you found it useful.

Made with ❤️ by **Mahi Varshney**

</div>
