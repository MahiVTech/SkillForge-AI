import { useEffect, useState } from "react";
import Topbar from "../components/Topbar";
import api from "../lib/api";

interface Achievement {
  id: string;
  name: string;
  icon: string;
  unlocked: boolean;
}

export default function Achievements() {
  const [badges, setBadges] = useState<Achievement[]>([]);

  useEffect(() => {
    api.get("/achievements").then((res) => setBadges(res.data));
  }, []);

  return (
    <div>
      <Topbar title="Achievements" subtitle="XP, badges, and streaks — the forge rewards consistency." />

      <div className="card">
        <div className="text-xs text-white/40 font-semibold mb-3">
          Badges — {badges.filter((b) => b.unlocked).length}/{badges.length} unlocked
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-3">
          {badges.map((b) => (
            <div key={b.id} className={`card text-center py-4 ${!b.unlocked ? "opacity-30" : ""}`}>
              <div className="w-11 h-11 mx-auto mb-2 rounded-xl bg-elevated flex items-center justify-center text-xl">
                {b.icon}
              </div>
              <div className="text-[11px] font-bold">{b.name}</div>
              <div className="text-[9.5px] text-white/30 mt-0.5">{b.unlocked ? "Unlocked" : "Locked"}</div>
            </div>
          ))}
          {badges.length === 0 && <div className="text-xs text-white/30 col-span-full">No achievements yet.</div>}
        </div>
      </div>
    </div>
  );
}
