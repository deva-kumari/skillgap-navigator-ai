"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface RecommendationCardProps {
  skill: string;
  title: string;
  platform: string;
  duration: string;
  level: string;
  url: string;
  delay?: number;
}

const platformColors: Record<string, string> = {
  Coursera: "bg-blue-500/10 text-blue-400",
  Udemy: "bg-purple-500/10 text-purple-400",
  YouTube: "bg-red-500/10 text-red-400",
};

export function RecommendationCard({ skill, title, platform, duration, level, url, delay = 0 }: RecommendationCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      whileHover={{ y: -2 }}
      className="rounded-xl border border-[#27272a] bg-[#18181b] p-5 transition-all"
    >
      <div className="mb-3 flex items-center justify-between">
        <span className="text-xs font-medium text-[#a1a1aa]">{skill}</span>
        <span className={cn("rounded-full px-2.5 py-0.5 text-[10px] font-medium", platformColors[platform] || "bg-[#27272a] text-[#a1a1aa]")}>
          {platform}
        </span>
      </div>
      <h4 className="mb-3 text-sm font-semibold text-[#fafafa] leading-tight">{title}</h4>
      <div className="mb-4 flex items-center gap-3 text-xs text-[#a1a1aa]">
        <span>{duration}</span>
        <span className="h-1 w-1 rounded-full bg-[#27272a]" />
        <span>{level}</span>
      </div>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center rounded-lg bg-[#10b981]/10 px-4 py-2 text-xs font-medium text-[#10b981] transition-colors hover:bg-[#10b981]/20"
      >
        View Course
      </a>
    </motion.div>
  );
}
