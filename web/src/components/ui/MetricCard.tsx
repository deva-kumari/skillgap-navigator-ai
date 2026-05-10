"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { type LucideIcon } from "lucide-react";

interface MetricCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon?: LucideIcon;
  className?: string;
  delay?: number;
}

export function MetricCard({ title, value, subtitle, icon: Icon, className, delay = 0 }: MetricCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -2, boxShadow: "0 8px 30px rgba(0,0,0,0.3)" }}
      className={cn(
        "rounded-xl border border-[#27272a] bg-[#18181b] p-6 transition-colors",
        className
      )}
    >
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <p className="text-sm font-medium text-[#a1a1aa]">{title}</p>
          <p className="text-3xl font-semibold tracking-tight text-[#fafafa]">{value}</p>
          {subtitle && <p className="text-xs text-[#a1a1aa]">{subtitle}</p>}
        </div>
        {Icon && (
          <div className="rounded-lg bg-[#10b981]/10 p-2.5">
            <Icon className="h-5 w-5 text-[#10b981]" />
          </div>
        )}
      </div>
    </motion.div>
  );
}
