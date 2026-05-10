"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface Question {
  question: string;
  type: string;
}

interface InterviewAccordionProps {
  skill: string;
  questions: Question[];
}

const typeBadge: Record<string, string> = {
  Technical: "bg-blue-500/10 text-blue-400",
  Coding: "bg-purple-500/10 text-purple-400",
  Scenario: "bg-yellow-500/10 text-yellow-400",
  MCQ: "bg-[#10b981]/10 text-[#10b981]",
};

export function InterviewAccordion({ skill, questions }: InterviewAccordionProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-xl border border-[#27272a] bg-[#18181b] overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between px-5 py-4 text-left transition-colors hover:bg-[#111111]"
      >
        <div className="flex items-center gap-3">
          <span className="text-sm font-semibold text-[#fafafa]">{skill}</span>
          <span className="rounded-full bg-[#27272a] px-2 py-0.5 text-[10px] text-[#a1a1aa]">
            {questions.length} questions
          </span>
        </div>
        <ChevronDown className={cn("h-4 w-4 text-[#a1a1aa] transition-transform", open && "rotate-180")} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="border-t border-[#27272a] px-5 py-4 space-y-3">
              {questions.map((q, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#27272a] text-[10px] font-medium text-[#a1a1aa]">
                    {i + 1}
                  </span>
                  <div className="flex-1">
                    <p className="text-sm text-[#fafafa] leading-relaxed">{q.question}</p>
                    <span className={cn("mt-1 inline-block rounded-full px-2 py-0.5 text-[10px] font-medium", typeBadge[q.type] || "bg-[#27272a] text-[#a1a1aa]")}>
                      {q.type}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
