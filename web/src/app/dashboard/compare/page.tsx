"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ROLES, ROLE_SKILLS } from "@/lib/data";
import type { Role } from "@/lib/data";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";

export default function ComparePage() {
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    const stored = localStorage.getItem("lastAnalysis");
    if (stored) setResult(JSON.parse(stored));
  }, []);

  const matched = result?.matched || [];
  const matchedLower = matched.map((s: string) => s.trim().toLowerCase());

  // Role comparison
  const roleData = ROLES.map((r) => {
    const required = ROLE_SKILLS[r] || [];
    const overlap = required.filter((s) => matchedLower.includes(s.trim().toLowerCase())).length;
    const pct = required.length > 0 ? Math.round((overlap / required.length) * 100) : 0;
    return { role: r, score: pct, matched: overlap, total: required.length };
  }).sort((a, b) => b.score - a.score);

  const bestRole = roleData[0];

  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-semibold tracking-tight text-[#fafafa]">Role Comparison</h1>
        <p className="mt-1 text-sm text-[#a1a1aa]">See how your skills match across all roles</p>
      </motion.div>

      {matched.length > 0 ? (
        <>
          {/* Best fit */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="rounded-2xl border border-[#10b981]/20 bg-[#10b981]/5 p-6">
            <p className="text-xs font-medium text-[#10b981] uppercase tracking-wider">Best Role Match</p>
            <p className="mt-2 text-2xl font-semibold text-[#fafafa]">{bestRole.role}</p>
            <p className="mt-1 text-sm text-[#a1a1aa]">{bestRole.score}% match — {bestRole.matched}/{bestRole.total} skills</p>
          </motion.div>

          {/* Chart */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="rounded-2xl border border-[#27272a] bg-[#18181b] p-6">
            <h3 className="text-sm font-medium text-[#a1a1aa] mb-6">Role Match Comparison</h3>
            <div className="h-[350px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={roleData} layout="vertical" margin={{ left: 100 }}>
                  <XAxis type="number" domain={[0, 100]} tick={{ fill: "#a1a1aa", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis type="category" dataKey="role" tick={{ fill: "#fafafa", fontSize: 12 }} axisLine={false} tickLine={false} width={100} />
                  <Tooltip
                    contentStyle={{ background: "#18181b", border: "1px solid #27272a", borderRadius: 8, fontSize: 12 }}
                    labelStyle={{ color: "#fafafa" }}
                    itemStyle={{ color: "#a1a1aa" }}
                  />
                  <Bar dataKey="score" radius={[0, 6, 6, 0]} barSize={24}>
                    {roleData.map((entry, i) => (
                      <Cell key={i} fill={i === 0 ? "#10b981" : "#27272a"} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Detail cards */}
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {roleData.map((r, i) => (
              <motion.div
                key={r.role}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.04 }}
                className={`rounded-xl border p-4 ${i === 0 ? "border-[#10b981]/20 bg-[#10b981]/5" : "border-[#27272a] bg-[#18181b]"}`}
              >
                <p className="text-xs text-[#a1a1aa]">{r.role}</p>
                <p className="mt-1 text-xl font-semibold text-[#fafafa]">{r.score}%</p>
                <p className="text-[10px] text-[#a1a1aa]">{r.matched}/{r.total} skills</p>
              </motion.div>
            ))}
          </div>
        </>
      ) : (
        <div className="flex h-[40vh] items-center justify-center rounded-xl border border-[#27272a] bg-[#18181b]">
          <p className="text-sm text-[#a1a1aa]">Upload a resume first to compare roles.</p>
        </div>
      )}
    </div>
  );
}
