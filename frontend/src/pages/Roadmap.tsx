import { useState } from "react";
import Topbar from "../components/Topbar";
import api from "../lib/api";

interface Node {
  id?: string;
  title: string;
  description: string;
  status: "locked" | "active" | "done";
}

export default function Roadmap() {
  const [goal, setGoal] = useState("");
  const [track, setTrack] = useState("");
  const [nodes, setNodes] = useState<Node[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function generate(e: React.FormEvent) {
    e.preventDefault();
    if (!goal.trim()) return;
    setLoading(true);
    setError("");
    try {
      const { data } = await api.post("/roadmap/generate", { goal });
      setTrack(data.track);
      setNodes(data.nodes);
    } catch (err: any) {
      setError(err?.response?.data?.error || "Couldn't generate a roadmap. Try rephrasing your goal.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <Topbar title="Forge Map" subtitle="AI-generated skill trees, adapted to your progress." />

      <div className="card mb-5">
        <div className="text-xs text-white/40 font-semibold mb-2">AI Roadmap Generator</div>
        <form onSubmit={generate} className="flex gap-2">
          <input
            className="input"
            placeholder="e.g. I know basic Python, want to be job-ready in AI/ML in 4 months"
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
          />
          <button className="btn btn-primary whitespace-nowrap" disabled={loading}>
            {loading ? "Forging…" : "Forge my roadmap"}
          </button>
        </form>
        {error && <div className="text-xs text-red-400 mt-2">{error}</div>}
      </div>

      {track && <div className="text-sm font-semibold mb-3">{track}</div>}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {nodes.map((n, i) => (
          <div
            key={i}
            className={`card ${n.status === "locked" ? "opacity-40" : ""} ${n.status === "done" ? "border-xp/60" : ""}`}
          >
            <div className="text-[10px] font-mono text-white/30">STEP {i + 1}</div>
            <div className="font-semibold text-sm mt-1">{n.title}</div>
            <div className="text-xs text-white/50 mt-1.5 leading-relaxed">{n.description}</div>
          </div>
        ))}
        {nodes.length === 0 && (
          <div className="text-sm text-white/30 col-span-full">
            Describe your goal above and generate a personalized roadmap.
          </div>
        )}
      </div>
    </div>
  );
}
