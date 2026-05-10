"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ScoreRing } from "@/components/ui/ScoreRing";
import { SkillChip } from "@/components/ui/SkillChip";

export default function AnalysisPage() {
  const [result, setResult] = useState<any>(null);
  const [role, setRole] = useState("");

  useEffect(() => {
    const stored = localStorage.getItem("lastAnalysis");
    const storedRole = localStorage.getItem("lastRole");
    if (stored) setResult(JSON.parse(stored));
    if (storedRole) setRole(storedRole);
  }, []);

  if (!result) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <div className="text-center">
          <p className="text-lg font-medium text-[#fafafa]">No analysis available</p>
          <p className="mt-1 text-sm text-[#a1a1aa]">Upload a resume from the Dashboard first.</p>
        </div>
      </div>
    );
  }

  const strengths = (result.matched || []).length;
  const weaknesses = (result.missing || []).length;

  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-semibold tracking-tight text-[#fafafa]">Resume Analysis</h1>
        <p className="mt-1 text-sm text-[#a1a1aa]">Deep analysis for <span className="text-[#10b981]">{role}</span></p>
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Score */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-col items-center justify-center rounded-2xl border border-[#27272a] bg-[#18181b] p-8"
        >
          <ScoreRing score={result.score} size={200} />
          <p className="mt-4 text-sm text-[#a1a1aa]">Resume Match Score</p>
        </motion.div>

        {/* Strength analysis */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-2xl border border-[#27272a] bg-[#18181b] p-6"
        >
          <h3 className="text-sm font-medium text-[#a1a1aa] mb-4">Strength Analysis</h3>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="text-[#fafafa]">Matched Skills</span>
                <span className="text-[#10b981]">{strengths}</span>
              </div>
              <div className="h-2 rounded-full bg-[#27272a] overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(strengths / (strengths + weaknesses)) * 100}%` }}
                  transition={{ duration: 1, delay: 0.5 }}
                  className="h-full rounded-full bg-[#10b981]"
                />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="text-[#fafafa]">Missing Skills</span>
                <span className="text-red-400">{weaknesses}</span>
              </div>
              <div className="h-2 rounded-full bg-[#27272a] overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(weaknesses / (strengths + weaknesses)) * 100}%` }}
                  transition={{ duration: 1, delay: 0.6 }}
                  className="h-full rounded-full bg-red-400"
                />
              </div>
            </div>
          </div>
          <div className="mt-6 rounded-lg bg-[#111111] p-4">
            <p className="text-xs text-[#a1a1aa] leading-relaxed">
              Your resume covers <span className="text-[#10b981] font-medium">{strengths}</span> of the required skills.
              {weaknesses > 0 && <> You need to work on <span className="text-red-400 font-medium">{weaknesses}</span> more skills to improve your match.</>}
            </p>
          </div>
        </motion.div>

        {/* Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="rounded-2xl border border-[#27272a] bg-[#18181b] p-6"
        >
          <h3 className="text-sm font-medium text-[#a1a1aa] mb-4">Resume Insights</h3>
          <div className="space-y-3">
            <div className="rounded-lg bg-[#111111] p-3">
              <p className="text-[10px] font-medium text-[#a1a1aa] uppercase tracking-wider">Overall Rating</p>
              <p className="mt-1 text-lg font-semibold text-[#fafafa]">
                {result.score >= 80 ? "Excellent" : result.score >= 60 ? "Good" : result.score >= 40 ? "Fair" : "Needs Work"}
              </p>
            </div>
            <div className="rounded-lg bg-[#111111] p-3">
              <p className="text-[10px] font-medium text-[#a1a1aa] uppercase tracking-wider">Best Action</p>
              <p className="mt-1 text-sm text-[#fafafa]">
                {result.missing?.[0] ? `Focus on learning ${result.missing[0]}` : "Keep refining your skills"}
              </p>
            </div>
            <div className="rounded-lg bg-[#111111] p-3">
              <p className="text-[10px] font-medium text-[#a1a1aa] uppercase tracking-wider">Similarity</p>
              <p className="mt-1 text-lg font-semibold text-[#fafafa]">{result.similarity || 0}%</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Skills identified / missing */}
      <div className="grid gap-6 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="rounded-2xl border border-[#27272a] bg-[#18181b] p-6"
        >
          <h3 className="text-sm font-medium text-[#a1a1aa] mb-4">Skills Identified</h3>
          <div className="flex flex-wrap gap-2">
            {(result.matched || []).map((s: string) => (
              <SkillChip key={s} name={s} variant="matched" />
            ))}
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="rounded-2xl border border-[#27272a] bg-[#18181b] p-6"
        >
          <h3 className="text-sm font-medium text-[#a1a1aa] mb-4">Missing Skills</h3>
          <div className="flex flex-wrap gap-2">
            {(result.missing || []).map((s: string) => (
              <SkillChip key={s} name={s} variant="missing" />
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
