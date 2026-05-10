"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { LearningTimeline } from "@/components/ui/LearningTimeline";

export default function LearningPage() {
  const [result, setResult] = useState<any>(null);
  const [role, setRole] = useState("");

  useEffect(() => {
    const stored = localStorage.getItem("lastAnalysis");
    const storedRole = localStorage.getItem("lastRole");
    if (stored) setResult(JSON.parse(stored));
    if (storedRole) setRole(storedRole);
  }, []);

  const missing = result?.missing || [];
  const difficulties = ["Beginner", "Intermediate", "Advanced"];
  const durations = ["1–2 weeks", "2–4 weeks", "4–6 weeks"];
  const reasons: Record<string, string> = {
    SQL: "Foundation for data querying and database management across all tech roles.",
    Python: "Most versatile language for automation, data science, and backend development.",
    React: "Industry-standard library for building modern user interfaces.",
    TensorFlow: "Leading deep learning framework for ML model development and deployment.",
    Docker: "Essential for containerization, deployment, and DevOps workflows.",
    AWS: "Dominant cloud platform powering most enterprise infrastructure.",
    Figma: "Industry-standard tool for UI/UX design and prototyping.",
    Kubernetes: "Container orchestration platform for scaling production workloads.",
  };

  const steps = missing.map((skill: string, i: number) => ({
    skill,
    reason: reasons[skill] || `Critical skill for ${role}. Learning this will significantly boost your resume score.`,
    difficulty: difficulties[Math.min(i, difficulties.length - 1)],
    duration: durations[Math.min(i, durations.length - 1)],
  }));

  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-semibold tracking-tight text-[#fafafa]">Learning Path</h1>
        <p className="mt-1 text-sm text-[#a1a1aa]">Personalized roadmap for <span className="text-[#10b981]">{role}</span></p>
      </motion.div>

      {steps.length > 0 ? (
        <LearningTimeline steps={steps} />
      ) : (
        <div className="flex h-[40vh] items-center justify-center rounded-xl border border-[#27272a] bg-[#18181b]">
          <p className="text-sm text-[#a1a1aa]">No learning path available. Upload a resume first.</p>
        </div>
      )}
    </div>
  );
}
