"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { SkillChip } from "@/components/ui/SkillChip";
import { ROLE_SKILLS } from "@/lib/data";
import type { Role } from "@/lib/data";

export default function SkillsPage() {
  const [result, setResult] = useState<any>(null);
  const [role, setRole] = useState<Role>("Data Analyst");

  useEffect(() => {
    const stored = localStorage.getItem("lastAnalysis");
    const storedRole = localStorage.getItem("lastRole") as Role;
    if (stored) setResult(JSON.parse(stored));
    if (storedRole) setRole(storedRole);
  }, []);

  const matched = result?.matched || [];
  const missing = result?.missing || [];
  const allRequired = ROLE_SKILLS[role] || [];

  const getConfidence = (skill: string): "strong" | "moderate" | "weak" => {
    if (!result) return "weak";
    const idx = matched.indexOf(skill);
    if (idx < matched.length * 0.4) return "strong";
    if (idx < matched.length * 0.7) return "moderate";
    return "weak";
  };

  // Simple keyword stuffing detection
  const duplicateCount = matched.length - new Set(matched.map((s: string) => s.toLowerCase())).size;
  const hasSuspicious = duplicateCount > 0;

  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-semibold tracking-tight text-[#fafafa]">Skill Validation</h1>
        <p className="mt-1 text-sm text-[#a1a1aa]">Confidence analysis and validation for <span className="text-[#10b981]">{role}</span></p>
      </motion.div>

      {/* Validation overview */}
      <div className="grid gap-4 sm:grid-cols-3">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="rounded-xl border border-[#27272a] bg-[#18181b] p-5">
          <p className="text-xs font-medium text-[#a1a1aa]">Validation Score</p>
          <p className="mt-2 text-3xl font-semibold text-[#10b981]">{matched.length}/{allRequired.length}</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="rounded-xl border border-[#27272a] bg-[#18181b] p-5">
          <p className="text-xs font-medium text-[#a1a1aa]">Coverage</p>
          <p className="mt-2 text-3xl font-semibold text-[#fafafa]">{allRequired.length > 0 ? Math.round((matched.length / allRequired.length) * 100) : 0}%</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="rounded-xl border border-[#27272a] bg-[#18181b] p-5">
          <p className="text-xs font-medium text-[#a1a1aa]">Fraud Detection</p>
          <p className={`mt-2 text-sm font-semibold ${hasSuspicious ? "text-red-400" : "text-[#10b981]"}`}>
            {hasSuspicious ? `${duplicateCount} duplicate(s) detected` : "No issues found"}
          </p>
        </motion.div>
      </div>

      {/* Skill confidence */}
      {matched.length > 0 && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="rounded-2xl border border-[#27272a] bg-[#18181b] p-6">
          <h3 className="text-sm font-medium text-[#a1a1aa] mb-5">Skill Confidence Levels</h3>
          <div className="space-y-3">
            {matched.map((skill: string, i: number) => {
              const conf = getConfidence(skill);
              const widths = { strong: 90, moderate: 60, weak: 30 };
              const colors = { strong: "bg-[#10b981]", moderate: "bg-yellow-500", weak: "bg-red-400" };
              return (
                <div key={`${skill}-${i}`} className="flex items-center gap-4">
                  <span className="w-28 shrink-0 text-sm text-[#fafafa] truncate">{skill}</span>
                  <div className="flex-1 h-2 rounded-full bg-[#27272a] overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${widths[conf]}%` }}
                      transition={{ duration: 0.8, delay: i * 0.05 }}
                      className={`h-full rounded-full ${colors[conf]}`}
                    />
                  </div>
                  <SkillChip name={conf} variant={conf} />
                </div>
              );
            })}
          </div>
        </motion.div>
      )}

      {/* Missing skills */}
      {missing.length > 0 && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="rounded-2xl border border-[#27272a] bg-[#18181b] p-6">
          <h3 className="text-sm font-medium text-[#a1a1aa] mb-4">Skills to Acquire</h3>
          <div className="flex flex-wrap gap-2">
            {missing.map((s: string) => <SkillChip key={s} name={s} variant="missing" />)}
          </div>
        </motion.div>
      )}
    </div>
  );
}
