import { useEffect, useState } from "react";
import Topbar from "../components/Topbar";
import api from "../lib/api";

interface Stat {
  id: string;
  platform: string;
  solved: number;
  rating: number | null;
}

const PLATFORM_LABELS: Record<string, string> = {
  leetcode: "LeetCode",
  codeforces: "Codeforces",
  hackerrank: "HackerRank",
  github: "GitHub",
};

export default function Coding() {
  const [stats, setStats] = useState<Stat[]>([]);
  const [platform, setPlatform] = useState("leetcode");
  const [solved, setSolved] = useState("");

  useEffect(() => {
    api.get("/coding-stats").then((res) => setStats(res.data));
  }, []);

  async function saveStat(e: React.FormEvent) {
    e.preventDefault();
    const { data } = await api.post("/coding-stats", { platform, solved: Number(solved) });
    setStats((s) => {
      const others = s.filter((x) => x.platform !== platform);
      return [...others, data];
    });
    setSolved("");
  }

  return (
    <div>
      <Topbar title="Coding Practice" subtitle="Track your progress across every platform." />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-5">
        {Object.entries(PLATFORM_LABELS).map(([key, label]) => {
          const stat = stats.find((s) => s.platform === key);
          return (
            <div key={key} className="card">
              <div className="text-xs text-white/40 font-semibold">{label}</div>
              <div className="font-display text-2xl font-bold mt-1">{stat?.solved ?? 0}</div>
              <div className="text-[11px] text-white/40 mt-1">solved{stat?.rating ? ` · rating ${stat.rating}` : ""}</div>
            </div>
          );
        })}
      </div>

      <div className="card max-w-md">
        <div className="text-xs text-white/40 font-semibold mb-3">Update a platform's stats</div>
        <form onSubmit={saveStat} className="flex gap-2">
          <select className="input" value={platform} onChange={(e) => setPlatform(e.target.value)}>
            {Object.entries(PLATFORM_LABELS).map(([key, label]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>
          <input
            className="input"
            type="number"
            placeholder="Solved count"
            value={solved}
            onChange={(e) => setSolved(e.target.value)}
            required
          />
          <button className="btn btn-primary whitespace-nowrap">Save</button>
        </form>
      </div>
    </div>
  );
}
