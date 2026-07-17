import { NavLink } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";

const links = [
  { to: "/", label: "Dashboard", icon: "🏠" },
  { to: "/roadmap", label: "Forge Map", icon: "🧭" },
  { to: "/coding", label: "Coding Practice", icon: "🧩" },
  { to: "/resume", label: "Resume Builder", icon: "📄" },
  { to: "/community", label: "Community", icon: "🤝" },
  { to: "/achievements", label: "Achievements", icon: "🏆" },
];

export default function Sidebar() {
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);

  return (
    <aside className="w-60 bg-surface border-r border-border/60 min-h-screen p-4 flex flex-col gap-1 sticky top-0">
      <div className="flex items-center gap-2 px-2 pb-5">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-ember to-emberdim flex items-center justify-center font-display font-bold text-black text-sm">
          SF
        </div>
        <div>
          <div className="font-display font-bold text-sm">SkillForge AI</div>
          <div className="text-[10px] text-white/40 font-mono">v1.0</div>
        </div>
      </div>

      {links.map((l) => (
        <NavLink
          key={l.to}
          to={l.to}
          end={l.to === "/"}
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              isActive ? "bg-elevated text-white" : "text-white/60 hover:bg-elevated hover:text-white"
            }`
          }
        >
          <span>{l.icon}</span>
          {l.label}
        </NavLink>
      ))}

      <div className="mt-auto pt-4 border-t border-border/60">
        <div className="flex items-center gap-2 px-2 py-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-steel to-blue-700 flex items-center justify-center text-xs font-bold">
            {user?.name?.[0]?.toUpperCase() || "U"}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-xs font-semibold truncate">{user?.name}</div>
            <div className="text-[10px] text-white/40">Level {user?.level ?? 1}</div>
          </div>
          <button onClick={logout} className="text-white/40 hover:text-ember text-xs" title="Log out">
            ⎋
          </button>
        </div>
      </div>
    </aside>
  );
}
