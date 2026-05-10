"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ScoreRing } from "@/components/ui/ScoreRing";
import { ROLE_SKILLS } from "@/lib/data";
import type { Role } from "@/lib/data";

export default function SimulationPage() {
  const [role, setRole] = useState<Role>("Data Analyst");
  const [result, setResult] = useState<any>(null);
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);

  useEffect(() => {
    const storedRole = localStorage.getItem("lastRole") as Role;
    const stored = localStorage.getItem("lastAnalysis");
    if (storedRole) setRole(storedRole);
    if (stored) setResult(JSON.parse(stored));
  }, []);

  const missing = result?.missing || [];
  const matched = result?.matched || [];
  const required = ROLE_SKILLS[role] || [];
  const currentScore = result?.score || 0;

  const toggleSkill = (skill: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const newMatched = matched.length + selectedSkills.length;
  const predictedScore = required.length > 0 ? Math.round((newMatched / required.length) * 100) : 0;
  const improvement = predictedScore - currentScore;

  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-semibold tracking-tight text-[#fafafa]">Skill Simulation</h1>
        <p className="mt-1 text-sm text-[#a1a1aa]">Predict your score after learning new skills</p>
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Skill selection */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="rounded-2xl border border-[#27272a] bg-[#18181b] p-6">
          <h3 className="text-sm font-medium text-[#a1a1aa] mb-4">Select skills to simulate</h3>
          {missing.length > 0 ? (
            <div className="space-y-2">
              {missing.map((skill: string) => (
                <button
                  key={skill}
                  onClick={() => toggleSkill(skill)}
                  className={`flex w-full items-center gap-3 rounded-lg border px-4 py-3 text-sm transition-all ${
                    selectedSkills.includes(skill)
                      ? "border-[#10b981]/30 bg-[#10b981]/10 text-[#10b981]"
                      : "border-[#27272a] bg-[#111111] text-[#a1a1aa] hover:border-[#10b981]/20"
                  }`}
                >
                  <div className={`h-4 w-4 rounded border-2 flex items-center justify-center transition-colors ${
                    selectedSkills.includes(skill) ? "border-[#10b981] bg-[#10b981]" : "border-[#27272a]"
                  }`}>
                    {selectedSkills.includes(skill) && (
                      <svg className="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                  {skill}
                </button>
              ))}
            </div>
          ) : (
            <p className="text-sm text-[#a1a1aa]">No missing skills. Upload a resume first.</p>
          )}
        </motion.div>

        {/* Prediction */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="rounded-2xl border border-[#27272a] bg-[#18181b] p-6">
          <h3 className="text-sm font-medium text-[#a1a1aa] mb-6">Predicted Result</h3>
          <div className="flex flex-col items-center gap-6">
            <div className="flex items-center gap-8">
              <div className="text-center">
                <p className="text-[10px] font-medium text-[#a1a1aa] uppercase tracking-wider mb-2">Current</p>
                <ScoreRing score={currentScore} size={120} />
              </div>
              <div className="text-2xl text-[#a1a1aa]">→</div>
              <div className="text-center">
                <p className="text-[10px] font-medium text-[#a1a1aa] uppercase tracking-wider mb-2">Predicted</p>
                <ScoreRing score={predictedScore} size={120} />
              </div>
            </div>
            {selectedSkills.length > 0 && (
              <div className="rounded-lg bg-[#111111] p-4 w-full text-center">
                <p className="text-sm text-[#a1a1aa]">
                  Learning <span className="text-[#10b981] font-medium">{selectedSkills.join(", ")}</span> would increase your score by{" "}
                  <span className="text-[#10b981] font-semibold">+{improvement}%</span>
                </p>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
