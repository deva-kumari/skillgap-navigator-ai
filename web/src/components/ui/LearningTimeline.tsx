"use client";

import { motion } from "framer-motion";

interface Step {
  skill: string;
  reason: string;
  difficulty: string;
  duration: string;
}

interface LearningTimelineProps {
  steps: Step[];
}

const difficultyColors: Record<string, string> = {
  Beginner: "text-[#10b981]",
  Intermediate: "text-yellow-400",
  Advanced: "text-red-400",
};

export function LearningTimeline({ steps }: LearningTimelineProps) {
  return (
    <div className="relative space-y-0">
      {steps.map((step, i) => (
        <motion.div
          key={step.skill}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: i * 0.1 }}
          className="relative flex gap-4 pb-8 last:pb-0"
        >
          {/* Timeline line */}
          {i < steps.length - 1 && (
            <div className="absolute left-[15px] top-[36px] h-[calc(100%-20px)] w-px bg-[#27272a]" />
          )}
          {/* Step number */}
          <div className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#10b981]/30 bg-[#10b981]/10 text-xs font-semibold text-[#10b981]">
            {i + 1}
          </div>
          {/* Content */}
          <div className="rounded-xl border border-[#27272a] bg-[#18181b] p-4 flex-1">
            <h4 className="text-sm font-semibold text-[#fafafa]">{step.skill}</h4>
            <p className="mt-1 text-xs text-[#a1a1aa] leading-relaxed">{step.reason}</p>
            <div className="mt-3 flex items-center gap-3 text-[10px]">
              <span className={difficultyColors[step.difficulty] || "text-[#a1a1aa]"}>{step.difficulty}</span>
              <span className="h-1 w-1 rounded-full bg-[#27272a]" />
              <span className="text-[#a1a1aa]">{step.duration}</span>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
