"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { KnowledgeGraph } from "@/components/ui/KnowledgeGraph";
import { LEARNING_GRAPHS } from "@/lib/data";
import type { Role } from "@/lib/data";

export default function GraphPage() {
  const [role, setRole] = useState<Role>("Data Analyst");
  const [matched, setMatched] = useState<string[]>([]);

  useEffect(() => {
    const storedRole = localStorage.getItem("lastRole") as Role;
    const stored = localStorage.getItem("lastAnalysis");
    if (storedRole) setRole(storedRole);
    if (stored) {
      const data = JSON.parse(stored);
      setMatched(data.matched || []);
    }
  }, []);

  const graphData = LEARNING_GRAPHS[role];

  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-semibold tracking-tight text-[#fafafa]">Knowledge Graph</h1>
        <p className="mt-1 text-sm text-[#a1a1aa]">
          Interactive skill dependency graph for <span className="text-[#10b981]">{role}</span>
        </p>
      </motion.div>

      {/* Legend */}
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded border border-[#10b981]/40 bg-[#10b981]/15" />
          <span className="text-xs text-[#a1a1aa]">Matched Skill</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded border border-[#27272a] bg-[#18181b]" />
          <span className="text-xs text-[#a1a1aa]">Missing Skill</span>
        </div>
        <div className="flex items-center gap-2">
          <svg className="h-4 w-8"><line x1="0" y1="8" x2="32" y2="8" stroke="#27272a" strokeWidth="2" markerEnd="url(#arrow)" /><defs><marker id="arrow" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" fill="#10b981" /></marker></defs></svg>
          <span className="text-xs text-[#a1a1aa]">Dependency</span>
        </div>
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        {graphData ? (
          <KnowledgeGraph nodes={graphData.nodes} edges={graphData.edges} matchedSkills={matched} />
        ) : (
          <div className="flex h-[400px] items-center justify-center rounded-xl border border-[#27272a] bg-[#18181b]">
            <p className="text-sm text-[#a1a1aa]">No graph data available for this role.</p>
          </div>
        )}
      </motion.div>
    </div>
  );
}
