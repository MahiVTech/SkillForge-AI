import { useEffect, useState } from "react";
import Topbar from "../components/Topbar";
import api from "../lib/api";
import { useAuthStore } from "../store/useAuthStore";

interface Task {
  id: string;
  title: string;
  done: boolean;
  dueDate: string | null;
}

export default function Dashboard() {
  const user = useAuthStore((s) => s.user);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTask, setNewTask] = useState("");
  const [messages, setMessages] = useState<{ role: "ai" | "user"; text: string }[]>([
    { role: "ai", text: "Hey! I'm your AI Mentor — ask me to explain a concept, review an approach, or suggest what to learn next." },
  ]);
  const [question, setQuestion] = useState("");
  const [asking, setAsking] = useState(false);

  useEffect(() => {
    api.get("/tasks").then((res) => setTasks(res.data));
  }, []);

  async function addTask(e: React.FormEvent) {
    e.preventDefault();
    if (!newTask.trim()) return;
    const { data } = await api.post("/tasks", { title: newTask });
    setTasks((t) => [...t, data]);
    setNewTask("");
  }

  async function toggleTask(task: Task) {
    const { data } = await api.patch(`/tasks/${task.id}`, { done: !task.done });
    setTasks((t) => t.map((x) => (x.id === task.id ? data : x)));
    if (data.done) await api.post("/users/me/xp", { amount: 25 });
  }

  async function askMentor(e: React.FormEvent) {
    e.preventDefault();
    if (!question.trim()) return;
    setMessages((m) => [...m, { role: "user", text: question }]);
    const q = question;
    setQuestion("");
    setAsking(true);
    try {
      const { data } = await api.post("/mentor/ask", { question: q });
      setMessages((m) => [...m, { role: "ai", text: data.answer }]);
    } catch {
      setMessages((m) => [...m, { role: "ai", text: "Couldn't reach the mentor — check your ANTHROPIC_API_KEY on the backend." }]);
    } finally {
      setAsking(false);
    }
  }

  const doneCount = tasks.filter((t) => t.done).length;

  return (
    <div>
      <Topbar title={`Welcome back, ${user?.name?.split(" ")[0] || ""}`} subtitle="Here's where the forge is at today." />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <div className="card">
          <div className="text-xs text-white/40 font-semibold">Daily Goal</div>
          <div className="font-display text-2xl font-bold mt-1">
            {doneCount}
            <span className="text-white/30 text-base">/{tasks.length || 4}</span>
          </div>
        </div>
        <div className="card">
          <div className="text-xs text-white/40 font-semibold">Level</div>
          <div className="font-display text-2xl font-bold mt-1">{user?.level ?? 1}</div>
          <div className="text-xs text-xp mt-1">{user?.xpToNextLevel ?? 500} XP to next level</div>
        </div>
        <div className="card">
          <div className="text-xs text-white/40 font-semibold">Streak</div>
          <div className="font-display text-2xl font-bold mt-1">{user?.streak ?? 0} days 🔥</div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="card">
          <div className="text-xs text-white/40 font-semibold mb-3">Today's Tasks</div>
          <form onSubmit={addTask} className="flex gap-2 mb-3">
            <input className="input" placeholder="Add a task…" value={newTask} onChange={(e) => setNewTask(e.target.value)} />
            <button className="btn btn-primary">Add</button>
          </form>
          <div className="flex flex-col gap-2">
            {tasks.map((t) => (
              <label key={t.id} className="flex items-center gap-2 text-sm py-1.5 border-b border-border/40 last:border-0">
                <input type="checkbox" checked={t.done} onChange={() => toggleTask(t)} />
                <span className={t.done ? "line-through text-white/30" : ""}>{t.title}</span>
              </label>
            ))}
            {tasks.length === 0 && <div className="text-xs text-white/30">No tasks yet — add your first one above.</div>}
          </div>
        </div>

        <div className="card flex flex-col h-full">
          <div className="text-xs text-white/40 font-semibold mb-3">AI Mentor</div>
          <div className="flex-1 flex flex-col gap-2 overflow-y-auto max-h-64 mb-3">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`text-xs px-3 py-2 rounded-xl max-w-[85%] ${
                  m.role === "ai" ? "bg-elevated self-start rounded-bl-sm" : "bg-ember/20 self-end rounded-br-sm"
                }`}
              >
                {m.text}
              </div>
            ))}
            {asking && <div className="text-xs text-white/30">Mentor is thinking…</div>}
          </div>
          <form onSubmit={askMentor} className="flex gap-2">
            <input className="input" placeholder="Ask about DP, resume gaps…" value={question} onChange={(e) => setQuestion(e.target.value)} />
            <button className="btn btn-primary" disabled={asking}>
              ➤
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
