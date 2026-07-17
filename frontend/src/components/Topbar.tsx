import { useAuthStore } from "../store/useAuthStore";

export default function Topbar({ title, subtitle }: { title: string; subtitle?: string }) {
  const user = useAuthStore((s) => s.user);

  return (
    <div className="flex items-center justify-between mb-6 gap-4">
      <div>
        <div className="text-xl font-bold">{title}</div>
        {subtitle && <div className="text-xs text-white/40 mt-0.5">{subtitle}</div>}
      </div>
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1.5 bg-surface border border-border/60 px-3 py-1.5 rounded-full text-xs font-semibold">
          🔥 <span className="font-mono">{user?.streak ?? 0}</span> day streak
        </div>
        <div className="flex items-center gap-1.5 bg-surface border border-border/60 px-3 py-1.5 rounded-full text-xs font-semibold text-xp">
          ⚡ <span className="font-mono">{user?.xp ?? 0}</span> XP
        </div>
      </div>
    </div>
  );
}
