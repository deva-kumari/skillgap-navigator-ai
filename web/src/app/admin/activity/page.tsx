"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  History, 
  UserPlus, 
  LogIn, 
  Zap, 
  FileUp, 
  ShieldCheck,
  Search
} from "lucide-react";

export default function ActivityLog() {
  const [logs, setLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/admin/activity`, {
          headers: { Authorization: token || "" }
        });
        const data = await res.json();
        if (res.ok) setLogs(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchLogs();
  }, []);

  const getIcon = (action: string) => {
    switch (action) {
      case "Login": return <LogIn size={16} />;
      case "Signup": return <UserPlus size={16} />;
      case "Analysis": return <Zap size={16} />;
      case "Upload": return <FileUp size={16} />;
      default: return <History size={16} />;
    }
  };

  return (
    <div className="space-y-8">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#fafafa]">Activity Stream</h1>
          <p className="mt-1 text-sm text-[#a1a1aa]">Real-time audit log of all system and user actions.</p>
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#27272a] bg-[#18181b] text-[#10b981]">
          <Activity className="h-5 w-5" />
        </div>
      </header>

      {/* Search & Filter */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#52525b]" />
        <input
          type="text"
          placeholder="Filter activity..."
          className="w-full rounded-lg border border-[#27272a] bg-[#18181b] py-2 pl-10 pr-4 text-sm text-[#fafafa] outline-none transition-all focus:border-[#10b981]/50"
        />
      </div>

      {/* Timeline */}
      <div className="relative space-y-6 before:absolute before:left-5 before:top-2 before:h-[calc(100%-16px)] before:w-px before:bg-[#27272a]">
        {logs.map((log, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.03 }}
            className="relative flex gap-6 pl-12"
          >
            <div className="absolute left-0 flex h-10 w-10 items-center justify-center rounded-xl border border-[#27272a] bg-[#111111] text-[#a1a1aa] shadow-lg">
              {getIcon(log.action)}
            </div>
            <div className="flex-1 rounded-2xl border border-[#27272a] bg-[#18181b] p-4 transition-all hover:border-[#27272a]/80">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-[#fafafa]">{log.user}</span>
                  <span className="text-[#a1a1aa]">{log.details}</span>
                </div>
                <span className="text-[10px] font-medium text-[#52525b] uppercase tracking-wider">{log.time}</span>
              </div>
            </div>
          </motion.div>
        ))}
        
        {logs.length === 0 && !loading && (
          <div className="flex h-32 items-center justify-center rounded-2xl border border-dashed border-[#27272a] text-sm text-[#52525b]">
            No recent activity recorded.
          </div>
        )}
      </div>
    </div>
  );
}

// Fixed import for Activity icon
import { Activity } from "lucide-react";
