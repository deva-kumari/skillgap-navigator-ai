"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Upload, ChevronDown, Zap, Target, Brain, TrendingUp, Award, BarChart3 } from "lucide-react";
import { MetricCard } from "@/components/ui/MetricCard";
import { ScoreRing } from "@/components/ui/ScoreRing";
import { ROLES } from "@/lib/data";

export default function DashboardPage() {
  const [username, setUsername] = useState("");
  const [role, setRole] = useState(ROLES[0]);
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    const stored = typeof window !== "undefined" ? localStorage.getItem("username") : null;
    if (stored) setUsername(stored);
  }, []);

  const handleAnalyze = async () => {
    if (!file) return;
    setLoading(true);

    try {
      const token = localStorage.getItem("token");
      const formData = new FormData();
      formData.append("resume", file);
      formData.append("role", role);

      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/analyze`, {
        method: "POST",
        headers: { Authorization: token || "" },
        body: formData,
      });
      const data = await res.json();
      if (res.ok) {
        setResult(data);
        localStorage.setItem("lastAnalysis", JSON.stringify(data));
        localStorage.setItem("lastRole", role);
      }
    } catch {
      // silent fail
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <h1 className="text-2xl font-semibold tracking-tight text-[#fafafa]">
          Welcome back{username ? `, ${username}` : ""}
        </h1>
        <p className="mt-1 text-sm text-[#a1a1aa]">Upload your resume and select a target role to begin analysis.</p>
      </motion.div>

      {/* Upload section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="rounded-2xl border border-[#27272a] bg-[#18181b] p-6"
      >
        <div className="grid gap-6 md:grid-cols-3">
          {/* File upload */}
          <div>
            <label className="mb-1.5 block text-xs font-medium text-[#a1a1aa]">Resume (PDF)</label>
            <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-dashed border-[#27272a] bg-[#111111] px-4 py-3 transition-colors hover:border-[#10b981]/30">
              <Upload className="h-4 w-4 text-[#a1a1aa]" />
              <span className="text-sm text-[#a1a1aa] truncate">
                {file ? file.name : "Choose file..."}
              </span>
              <input type="file" accept=".pdf" className="hidden" onChange={(e) => setFile(e.target.files?.[0] || null)} />
            </label>
          </div>

          {/* Role selector */}
          <div>
            <label className="mb-1.5 block text-xs font-medium text-[#a1a1aa]">Target Role</label>
            <div className="relative">
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as any)}
                className="w-full appearance-none rounded-lg border border-[#27272a] bg-[#111111] px-4 py-3 pr-10 text-sm text-[#fafafa] outline-none transition-colors focus:border-[#10b981]/50"
              >
                {ROLES.map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#a1a1aa]" />
            </div>
          </div>

          {/* Analyze button */}
          <div className="flex items-end">
            <button
              onClick={handleAnalyze}
              disabled={!file || loading}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#10b981] px-6 py-3 text-sm font-medium text-white transition-all hover:bg-[#0d9668] disabled:opacity-40"
            >
              {loading ? (
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              ) : (
                <>
                  <Zap className="h-4 w-4" />
                  Analyze Resume
                </>
              )}
            </button>
          </div>
        </div>
      </motion.div>

      {/* Loading skeleton */}
      {loading && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="animate-pulse rounded-xl border border-[#27272a] bg-[#18181b] p-6">
              <div className="h-3 w-20 rounded bg-[#27272a]" />
              <div className="mt-3 h-8 w-16 rounded bg-[#27272a]" />
            </div>
          ))}
        </div>
      )}

      {/* Results */}
      {result && !loading && (
        <>
          {/* Score ring + metrics */}
          <div className="grid gap-6 lg:grid-cols-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="flex items-center justify-center rounded-2xl border border-[#27272a] bg-[#18181b] p-8 lg:row-span-2"
            >
              <ScoreRing score={result.score} size={180} />
            </motion.div>

            <MetricCard title="Skills Identified" value={result.matched?.length || 0} icon={Brain} delay={0.1} />
            <MetricCard title="Missing Skills" value={result.missing?.length || 0} icon={Target} delay={0.2} />
            <MetricCard title="Resume Strength" value={result.score >= 70 ? "Strong" : result.score >= 50 ? "Moderate" : "Weak"} icon={Award} delay={0.3} />
            <MetricCard title="Similarity Score" value={`${result.similarity || 0}%`} icon={BarChart3} delay={0.4} />
            <MetricCard title="Improvement Potential" value={`+${100 - (result.score || 0)}%`} icon={TrendingUp} delay={0.5} />
          </div>
        </>
      )}
    </div>
  );
}
