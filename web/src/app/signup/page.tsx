"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Eye, EyeOff, Compass, ArrowRight } from "lucide-react";

export default function SignupPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();

      if (res.ok) {
        router.push("/login");
      } else {
        setError(data.error || "Signup failed");
      }
    } catch {
      setError("Cannot connect to server");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="pointer-events-none fixed inset-0 bg-[linear-gradient(rgba(16,185,129,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.015)_1px,transparent_1px)] bg-[size:60px_60px]" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative w-full max-w-[400px]"
      >
        <div className="mb-8 flex flex-col items-center">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#10b981]/10 border border-[#10b981]/20">
            <Compass className="h-6 w-6 text-[#10b981]" />
          </div>
          <h1 className="text-xl font-semibold text-[#fafafa]">Create your account</h1>
          <p className="mt-1 text-sm text-[#a1a1aa]">Get started with SkillGap Navigator</p>
        </div>

        <div className="rounded-2xl border border-[#27272a] bg-[#18181b] p-8">
          <form onSubmit={handleSignup} className="space-y-5">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#a1a1aa]">Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="w-full rounded-lg border border-[#27272a] bg-[#111111] px-4 py-2.5 text-sm text-[#fafafa] outline-none transition-colors focus:border-[#10b981]/50 placeholder:text-[#a1a1aa]/50"
                placeholder="Choose a username"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#a1a1aa]">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full rounded-lg border border-[#27272a] bg-[#111111] px-4 py-2.5 pr-10 text-sm text-[#fafafa] outline-none transition-colors focus:border-[#10b981]/50 placeholder:text-[#a1a1aa]/50"
                  placeholder="Create a password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#a1a1aa] hover:text-[#fafafa]"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#a1a1aa]">Confirm Password</label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                className="w-full rounded-lg border border-[#27272a] bg-[#111111] px-4 py-2.5 text-sm text-[#fafafa] outline-none transition-colors focus:border-[#10b981]/50 placeholder:text-[#a1a1aa]/50"
                placeholder="Confirm your password"
              />
            </div>

            {error && (
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-xs text-red-400">
                {error}
              </motion.p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#10b981] px-4 py-2.5 text-sm font-medium text-white transition-all hover:bg-[#0d9668] disabled:opacity-50"
            >
              {loading ? (
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              ) : (
                <>
                  Create Account
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>
        </div>

        <p className="mt-6 text-center text-sm text-[#a1a1aa]">
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-[#10b981] hover:underline">
            Sign in
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
