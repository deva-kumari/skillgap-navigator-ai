"use client";

import { cn } from "@/lib/utils";

interface SkillChipProps {
  name: string;
  variant?: "matched" | "missing" | "strong" | "moderate" | "weak";
  className?: string;
}

const variantStyles: Record<string, string> = {
  matched: "bg-[#10b981]/10 text-[#10b981] border-[#10b981]/20",
  missing: "bg-red-500/10 text-red-400 border-red-500/20",
  strong: "bg-[#10b981]/10 text-[#10b981] border-[#10b981]/20",
  moderate: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
  weak: "bg-red-500/10 text-red-400 border-red-500/20",
};

export function SkillChip({ name, variant = "matched", className }: SkillChipProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-all hover:scale-105",
        variantStyles[variant],
        className
      )}
    >
      <span
        className={cn("h-1.5 w-1.5 rounded-full", {
          "bg-[#10b981]": variant === "matched" || variant === "strong",
          "bg-yellow-400": variant === "moderate",
          "bg-red-400": variant === "missing" || variant === "weak",
        })}
      />
      {name}
    </span>
  );
}
