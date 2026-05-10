"use client";

import { motion } from "framer-motion";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, LineChart, Line, AreaChart, Area
} from "recharts";
import { TrendingUp, Target, Users, BookOpen } from "lucide-react";

const SCORE_DISTRIBUTION = [
  { range: "0-20", count: 45 },
  { range: "21-40", count: 120 },
  { range: "41-60", count: 280 },
  { range: "61-80", count: 150 },
  { range: "81-100", count: 65 },
];

const TOP_MISSING_SKILLS = [
  { skill: "Kubernetes", count: 420 },
  { skill: "TypeScript", count: 380 },
  { skill: "AWS", count: 310 },
  { skill: "Docker", count: 290 },
  { skill: "GraphQL", count: 240 },
];

const ROLE_POPULARITY = [
  { name: "Data Analyst", value: 35 },
  { name: "Software Dev", value: 25 },
  { name: "UI/UX", value: 20 },
  { name: "Cloud Eng", value: 15 },
  { name: "Cybersecurity", value: 5 },
];

const COLORS = ["#10b981", "#3b82f6", "#8b5cf6", "#f59e0b", "#ef4444"];

export default function AnalyticsSuite() {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-2xl font-bold tracking-tight text-[#fafafa]">Enterprise Analytics</h1>
        <p className="mt-1 text-sm text-[#a1a1aa]">In-depth performance insights and skill gap trends.</p>
      </header>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Score Distribution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border border-[#27272a] bg-[#18181b] p-6"
        >
          <div className="mb-6 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-[#fafafa]">Resume Score Distribution</h3>
            <div className="rounded-md bg-[#10b981]/10 px-2 py-1 text-[10px] font-bold text-[#10b981]">
              LIVE DATA
            </div>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={SCORE_DISTRIBUTION}>
                <XAxis dataKey="range" stroke="#52525b" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#52525b" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{ background: "#18181b", border: "1px solid #27272a", borderRadius: "8px", fontSize: "12px" }}
                  labelStyle={{ color: "#fafafa" }}
                />
                <Bar dataKey="count" fill="#10b981" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Missing Skills Ranking */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-2xl border border-[#27272a] bg-[#18181b] p-6"
        >
          <h3 className="mb-6 text-sm font-semibold text-[#fafafa]">Top Missing Skills (High Demand)</h3>
          <div className="space-y-4">
            {TOP_MISSING_SKILLS.map((item, i) => (
              <div key={item.skill} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#fafafa]">{item.skill}</span>
                  <span className="text-[#a1a1aa]">{item.count} users missing</span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-[#27272a]">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(item.count / 420) * 100}%` }}
                    transition={{ duration: 1, delay: i * 0.1 }}
                    className="h-full rounded-full bg-gradient-to-r from-[#10b981] to-[#3b82f6]"
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Role Popularity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-2xl border border-[#27272a] bg-[#18181b] p-6"
        >
          <h3 className="mb-6 text-sm font-semibold text-[#fafafa]">Target Role Distribution</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={ROLE_POPULARITY}
                  innerRadius={80}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {ROLE_POPULARITY.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ background: "#18181b", border: "1px solid #27272a", borderRadius: "8px", fontSize: "12px" }}
                  labelStyle={{ color: "#fafafa" }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2">
            {ROLE_POPULARITY.map((item, i) => (
              <div key={item.name} className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                <span className="text-[10px] text-[#a1a1aa]">{item.name}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Skill Gap Trend */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="rounded-2xl border border-[#27272a] bg-[#18181b] p-6"
        >
          <h3 className="mb-6 text-sm font-semibold text-[#fafafa]">Skill Improvement Curve</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={SCORE_DISTRIBUTION}>
                <XAxis dataKey="range" stroke="#52525b" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#52525b" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{ background: "#18181b", border: "1px solid #27272a", borderRadius: "8px", fontSize: "12px" }}
                  labelStyle={{ color: "#fafafa" }}
                />
                <Line type="monotone" dataKey="count" stroke="#10b981" strokeWidth={2} dot={{ fill: "#10b981" }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
