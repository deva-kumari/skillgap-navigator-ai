"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Lock, User, Brain, ArrowRight } from "lucide-react";

export default function AdminLoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();

      if (res.ok) {
        if (data.is_admin) {
          localStorage.setItem("token", data.token);
          localStorage.setItem("isAdmin", "true");
          router.push("/admin/dashboard");
        } else {
          setError("Access denied. Admin privileges required.");
        }
      } else {
        setError(data.error || "Login failed");
      }
    } catch (err) {
      setError("Server connection error");
    } finally {
      setLoading(false);
    }
  };

  const seedAdmin = async () => {
    try {
      await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/admin/seed`);
      alert("Admin user seeded: admin / admin123");
    } catch (err) {
      alert("Seeding failed");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0a0a0a] px-4">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-[40%] left-[20%] h-[70%] w-[60%] rounded-full bg-[#10b981]/5 blur-[120px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative w-full max-w-md"
      >
        <div className="mb-8 flex flex-col items-center text-center">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#10b981]">
            <Brain className="h-7 w-7 text-white" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-[#fafafa]">Admin Login</h1>
          <p className="mt-2 text-sm text-[#a1a1aa]">Enter your credentials to access the console</p>
        </div>

        <div className="rounded-2xl border border-[#27272a] bg-[#18181b] p-8 shadow-xl">
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="mb-2 block text-xs font-medium text-[#a1a1aa] uppercase tracking-wider">Username</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#52525b]" />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full rounded-lg border border-[#27272a] bg-[#0a0a0a] py-2.5 pl-10 pr-4 text-sm text-[#fafafa] outline-none transition-all focus:border-[#10b981]/50 focus:ring-1 focus:ring-[#10b981]/50"
                  placeholder="admin_username"
                  required
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-xs font-medium text-[#a1a1aa] uppercase tracking-wider">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#52525b]" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-lg border border-[#27272a] bg-[#0a0a0a] py-2.5 pl-10 pr-4 text-sm text-[#fafafa] outline-none transition-all focus:border-[#10b981]/50 focus:ring-1 focus:ring-[#10b981]/50"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            {error && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="rounded-lg bg-red-500/10 p-3 text-xs text-red-500"
              >
                {error}
              </motion.div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#10b981] py-3 text-sm font-semibold text-white transition-all hover:bg-[#0d9668] disabled:opacity-50"
            >
              {loading ? (
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              ) : (
                <>
                  Access Console
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          </form>

          <div className="mt-8 border-t border-[#27272a] pt-6 text-center">
            <button
              onClick={seedAdmin}
              className="text-xs text-[#52525b] hover:text-[#a1a1aa] transition-colors"
            >
              System Initialization (First Run)
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
