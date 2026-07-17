import { useEffect, useState } from "react";
import Topbar from "../components/Topbar";
import api from "../lib/api";
import { useAuthStore } from "../store/useAuthStore";

interface Entry {
  id: string;
  name: string;
  xp: number;
  level: number;
}

export default function Community() {
  const [leaders, setLeaders] = useState<Entry[]>([]);
  const user = useAuthStore((s) => s.user);

  useEffect(() => {
    api.get("/leaderboard").then((res) => setLeaders(res.data));
  }, []);

  return (
    <div>
      <Topbar title="Community" subtitle="Leaderboards, study groups, and weekly challenges." />

      <div className="card max-w-lg">
        <div className="text-xs text-white/40 font-semibold mb-3">Weekly Leaderboard</div>
        <div className="flex flex-col">
          {leaders.map((l, i) => (
            <div key={l.id} className="flex items-center gap-3 py-2 border-b border-border/40 last:border-0 text-sm">
              <div className={`w-6 text-center font-mono ${i < 3 ? "text-ember" : "text-white/30"}`}>{i + 1}</div>
              <div className="flex-1 font-semibold">
                {l.name}
                {l.id === user?.id && " (you)"}
              </div>
              <div className="font-mono text-xs text-xp">{l.xp.toLocaleString()} XP</div>
            </div>
          ))}
          {leaders.length === 0 && <div className="text-xs text-white/30">No one on the board yet — be the first!</div>}
        </div>
      </div>
    </div>
  );
}
