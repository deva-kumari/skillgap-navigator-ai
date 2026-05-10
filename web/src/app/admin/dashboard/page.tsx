"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  Users, 
  FileText, 
  Zap, 
  Target, 
  TrendingUp, 
  ShieldAlert,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from "recharts";

const MOCK_CHART_DATA = [
  { name: "Mon", users: 400, analyses: 240 },
  { name: "Tue", users: 300, analyses: 139 },
  { name: "Wed", users: 200, analyses: 980 },
  { name: "Thu", users: 278, analyses: 390 },
  { name: "Fri", users: 189, analyses: 480 },
  { name: "Sat", users: 239, analyses: 380 },
  { name: "Sun", users: 349, analyses: 430 },
];

export default function AdminDashboard() {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/admin/stats`, {
          headers: { Authorization: token || "" }
        });
        const data = await res.json();
        if (res.ok) setStats(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const cards = [
    { title: "Total Users", value: stats?.totalUsers || 0, icon: Users, trend: "+12%", up: true },
    { title: "Resumes Uploaded", value: stats?.totalAnalyses || 0, icon: FileText, trend: "+8%", up: true },
    { title: "Avg. Match Score", value: `${stats?.avgScore || 0}%`, icon: Target, trend: "-2%", up: false },
    { title: "Active Today", value: stats?.activeToday || 0, icon: Zap, trend: "+24%", up: true },
    { title: "Most Popular Role", value: stats?.topRole || "N/A", icon: TrendingUp, trend: "Stable", up: true },
    { title: "Fraud Alerts", value: stats?.fraudAlerts || 0, icon: ShieldAlert, trend: "Critical", up: false },
  ];

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-2xl font-bold tracking-tight text-[#fafafa]">Dashboard Overview</h1>
        <p className="mt-1 text-sm text-[#a1a1aa]">Real-time platform metrics and analytics.</p>
      </header>

      {/* KPI Cards */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {cards.map((card, i) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="group relative rounded-2xl border border-[#27272a] bg-[#18181b] p-5 transition-all hover:border-[#10b981]/50"
          >
            <div className="flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0a0a0a] group-hover:bg-[#10b981]/10">
                <card.icon className="h-5 w-5 text-[#a1a1aa] group-hover:text-[#10b981]" />
              </div>
              <div className={`flex items-center gap-1 text-[10px] font-medium ${
                card.up ? "text-[#10b981]" : "text-red-500"
              }`}>
                {card.up ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />}
                {card.trend}
              </div>
            </div>
            <div className="mt-4">
              <p className="text-xs font-medium text-[#a1a1aa] uppercase tracking-wider">{card.title}</p>
              <h3 className="mt-1 text-xl font-bold text-[#fafafa] truncate">{card.value}</h3>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="rounded-2xl border border-[#27272a] bg-[#18181b] p-6"
        >
          <h3 className="mb-6 text-sm font-medium text-[#a1a1aa]">Usage Trends (Weekly)</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MOCK_CHART_DATA}>
                <defs>
                  <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                <XAxis dataKey="name" stroke="#52525b" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#52525b" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{ background: "#18181b", border: "1px solid #27272a", borderRadius: "8px", fontSize: "12px" }}
                  labelStyle={{ color: "#fafafa" }}
                />
                <Area type="monotone" dataKey="users" stroke="#10b981" fillOpacity={1} fill="url(#colorUsers)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className="rounded-2xl border border-[#27272a] bg-[#18181b] p-6"
        >
          <h3 className="mb-6 text-sm font-medium text-[#a1a1aa]">Analysis Performance</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MOCK_CHART_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                <XAxis dataKey="name" stroke="#52525b" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#52525b" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{ background: "#18181b", border: "1px solid #27272a", borderRadius: "8px", fontSize: "12px" }}
                  labelStyle={{ color: "#fafafa" }}
                />
                <Bar dataKey="analyses" fill="#10b981" radius={[4, 4, 0, 0]} barSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
