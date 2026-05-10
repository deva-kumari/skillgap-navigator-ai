"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { InterviewAccordion } from "@/components/ui/InterviewAccordion";
import { ROLE_INTERVIEW_QUESTIONS } from "@/lib/data";
import type { Role } from "@/lib/data";

export default function InterviewPage() {
  const [role, setRole] = useState<Role>("Data Analyst");
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    const storedRole = localStorage.getItem("lastRole") as Role;
    const stored = localStorage.getItem("lastAnalysis");
    if (storedRole) setRole(storedRole);
    if (stored) setResult(JSON.parse(stored));
  }, []);

  // Merge backend questions + local data
  const backendQuestionsRaw = result?.interview_questions || [];
  const localQuestions = ROLE_INTERVIEW_QUESTIONS[role] || {};

  // Group backend questions by skill
  const backendQuestionsGrouped: Record<string, string[]> = {};
  if (Array.isArray(backendQuestionsRaw)) {
    backendQuestionsRaw.forEach((q: any) => {
      const s = q.skill || "General";
      if (!backendQuestionsGrouped[s]) backendQuestionsGrouped[s] = [];
      backendQuestionsGrouped[s].push(q.question);
    });
  }

  // Combine both sources
  const allSkills = new Set([...Object.keys(backendQuestionsGrouped), ...Object.keys(localQuestions)]);
  const combinedQuestions: Record<string, { question: string; type: string }[]> = {};

  allSkills.forEach((skill) => {
    const fromBackend = (backendQuestionsGrouped[skill] || []).map((q: string) => ({
      question: q,
      type: "Technical",
    }));
    const fromLocal = localQuestions[skill] || [];
    combinedQuestions[skill] = [...fromLocal, ...fromBackend];
  });

  const skills = Object.keys(combinedQuestions);

  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-semibold tracking-tight text-[#fafafa]">Interview Preparation</h1>
        <p className="mt-1 text-sm text-[#a1a1aa]">Practice questions for <span className="text-[#10b981]">{role}</span></p>
      </motion.div>

      {skills.length > 0 ? (
        <div className="space-y-3">
          {skills.map((skill, i) => (
            <motion.div key={skill} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
              <InterviewAccordion skill={skill} questions={combinedQuestions[skill]} />
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="flex h-[40vh] items-center justify-center rounded-xl border border-[#27272a] bg-[#18181b]">
          <p className="text-sm text-[#a1a1aa]">Upload a resume to see interview questions.</p>
        </div>
      )}
    </div>
  );
}
