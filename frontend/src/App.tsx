import { useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useAuthStore } from "./store/useAuthStore";
import Sidebar from "./components/Sidebar";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Roadmap from "./pages/Roadmap";
import Coding from "./pages/Coding";
import Resume from "./pages/Resume";
import Community from "./pages/Community";
import Achievements from "./pages/Achievements";

function ProtectedLayout({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuthStore();

  if (loading) return <div className="min-h-screen flex items-center justify-center text-white/40 text-sm">Loading…</div>;
  if (!user) return <Navigate to="/login" replace />;

  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 p-7 max-w-6xl">{children}</main>
    </div>
  );
}

export default function App() {
  const fetchMe = useAuthStore((s) => s.fetchMe);

  useEffect(() => {
    fetchMe();
  }, [fetchMe]);

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route
        path="/"
        element={
          <ProtectedLayout>
            <Dashboard />
          </ProtectedLayout>
        }
      />
      <Route
        path="/roadmap"
        element={
          <ProtectedLayout>
            <Roadmap />
          </ProtectedLayout>
        }
      />
      <Route
        path="/coding"
        element={
          <ProtectedLayout>
            <Coding />
          </ProtectedLayout>
        }
      />
      <Route
        path="/resume"
        element={
          <ProtectedLayout>
            <Resume />
          </ProtectedLayout>
        }
      />
      <Route
        path="/community"
        element={
          <ProtectedLayout>
            <Community />
          </ProtectedLayout>
        }
      />
      <Route
        path="/achievements"
        element={
          <ProtectedLayout>
            <Achievements />
          </ProtectedLayout>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
