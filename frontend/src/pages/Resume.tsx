import { useEffect, useState } from "react";
import Topbar from "../components/Topbar";
import api from "../lib/api";

export default function Resume() {
  const [role, setRole] = useState("");
  const [summary, setSummary] = useState("");
  const [projects, setProjects] = useState("");
  const [skills, setSkills] = useState("");
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<string[]>([]);
  const [scoring, setScoring] = useState(false);

  useEffect(() => {
    api.get("/resume").then((res) => {
      const r = res.data;
      if (!r) return;
      setRole(r.role || "");
      setSummary(r.summary || "");
      setProjects(r.projects || "");
      setSkills(r.skills || "");
      setScore(r.score || 0);
    });
  }, []);

  async function save() {
    await api.put("/resume", { role, summary, projects, skills });
  }

  async function runScore() {
    setScoring(true);
    await save();
    try {
      const { data } = await api.post("/resume/score");
      setScore(data.score);
      setFeedback(data.feedback);
    } finally {
      setScoring(false);
    }
  }

  return (
    <div>
      <Topbar title="Resume Builder" subtitle="AI-scored, ATS-friendly, exportable." />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="card flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div className="text-xs text-white/40 font-semibold">Resume Details</div>
            <div className="w-14 h-14 rounded-full flex items-center justify-center bg-elevated font-display font-bold text-sm">
              {score}
            </div>
          </div>
          <div>
            <label className="text-xs text-white/50 mb-1 block">Target role</label>
            <input className="input" value={role} onChange={(e) => setRole(e.target.value)} onBlur={save} />
          </div>
          <div>
            <label className="text-xs text-white/50 mb-1 block">Summary</label>
            <textarea className="input min-h-[70px]" value={summary} onChange={(e) => setSummary(e.target.value)} onBlur={save} />
          </div>
          <div>
            <label className="text-xs text-white/50 mb-1 block">Projects (one per line)</label>
            <textarea className="input min-h-[90px]" value={projects} onChange={(e) => setProjects(e.target.value)} onBlur={save} />
          </div>
          <div>
            <label className="text-xs text-white/50 mb-1 block">Skills (comma separated)</label>
            <input className="input" value={skills} onChange={(e) => setSkills(e.target.value)} onBlur={save} />
          </div>
          <button className="btn btn-primary mt-1" onClick={runScore} disabled={scoring}>
            {scoring ? "Scoring with AI…" : "Get AI Score & Feedback"}
          </button>
          {feedback.length > 0 && (
            <ul className="text-xs text-white/60 list-disc pl-4 flex flex-col gap-1 mt-1">
              {feedback.map((f, i) => (
                <li key={i}>{f}</li>
              ))}
            </ul>
          )}
        </div>

        <div className="bg-white text-black rounded-2xl p-7 min-h-[500px]">
          <div className="font-display text-xl font-bold">Mahii</div>
          <div className="text-xs text-black/60 mt-1">{role}</div>
          <div className="text-[10px] font-bold uppercase tracking-wide text-ember mt-5 border-b pb-1">Summary</div>
          <div className="text-xs text-black/80 mt-2 leading-relaxed">{summary}</div>
          <div className="text-[10px] font-bold uppercase tracking-wide text-ember mt-5 border-b pb-1">Projects</div>
          <div className="text-xs text-black/80 mt-2 leading-relaxed whitespace-pre-line">
            {projects
              .split("\n")
              .filter(Boolean)
              .map((p) => `• ${p}`)
              .join("\n")}
          </div>
          <div className="text-[10px] font-bold uppercase tracking-wide text-ember mt-5 border-b pb-1">Skills</div>
          <div className="text-xs text-black/80 mt-2">{skills}</div>
        </div>
      </div>
    </div>
  );
}
