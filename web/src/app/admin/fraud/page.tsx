"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  ShieldAlert, 
  AlertTriangle, 
  Fingerprint, 
  ScanSearch,
  CheckCircle2,
  XCircle
} from "lucide-react";

export default function FraudDetection() {
  const [alerts, setAlerts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // In a real app, this would be a specific endpoint
    // For now, we'll fetch general stats or mock alerts
    setAlerts([
      { id: 1, user: "john_doe", reason: "Potential Keyword Stuffing", severity: "High", time: "10 mins ago", type: "Pattern" },
      { id: 2, user: "jane_smith", reason: "Duplicate Resume Upload", severity: "Medium", time: "1 hour ago", type: "Duplicate" },
      { id: 3, user: "dev_test", reason: "AI-Generated Content Detected", severity: "Low", time: "3 hours ago", type: "AI" },
    ]);
    setLoading(false);
  }, []);

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-2xl font-bold tracking-tight text-[#fafafa]">Fraud & Authenticity</h1>
        <p className="mt-1 text-sm text-[#a1a1aa]">Automated monitoring for resume manipulation and suspicious activity.</p>
      </header>

      {/* Overview Cards */}
      <div className="grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-[#27272a] bg-[#18181b] p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-500/10 text-red-500">
              <ShieldAlert size={20} />
            </div>
            <div>
              <p className="text-xs font-medium text-[#a1a1aa] uppercase tracking-wider">High Risk Alerts</p>
              <h3 className="text-2xl font-bold text-[#fafafa]">12</h3>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2 text-[10px] text-red-500">
            <AlertTriangle size={12} />
            Requires immediate review
          </div>
        </div>

        <div className="rounded-2xl border border-[#27272a] bg-[#18181b] p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#10b981]/10 text-[#10b981]">
              <CheckCircle2 size={20} />
            </div>
            <div>
              <p className="text-xs font-medium text-[#a1a1aa] uppercase tracking-wider">Avg. Authenticity</p>
              <h3 className="text-2xl font-bold text-[#fafafa]">94.2%</h3>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2 text-[10px] text-[#10b981]">
            <Fingerprint size={12} />
            Standard industry baseline
          </div>
        </div>

        <div className="rounded-2xl border border-[#27272a] bg-[#18181b] p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500/10 text-orange-500">
              <ScanSearch size={20} />
            </div>
            <div>
              <p className="text-xs font-medium text-[#a1a1aa] uppercase tracking-wider">Flagged Resumes</p>
              <h3 className="text-2xl font-bold text-[#fafafa]">48</h3>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2 text-[10px] text-orange-500">
            <AlertTriangle size={12} />
            +5% from last week
          </div>
        </div>
      </div>

      {/* Alerts Table */}
      <div className="rounded-2xl border border-[#27272a] bg-[#18181b] overflow-hidden">
        <div className="border-b border-[#27272a] bg-[#0a0a0a]/50 px-6 py-4">
          <h3 className="text-sm font-semibold text-[#fafafa]">Recent Security Alerts</h3>
        </div>
        <div className="divide-y divide-[#27272a]">
          {alerts.map((alert) => (
            <div key={alert.id} className="flex items-center justify-between p-6 transition-colors hover:bg-[#fafafa]/[0.02]">
              <div className="flex items-center gap-4">
                <div className={`flex h-10 w-10 items-center justify-center rounded-full ${
                  alert.severity === "High" ? "bg-red-500/10 text-red-500" : 
                  alert.severity === "Medium" ? "bg-orange-500/10 text-orange-500" : 
                  "bg-blue-500/10 text-blue-500"
                }`}>
                  <AlertTriangle size={20} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-medium text-[#fafafa]">{alert.reason}</p>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full border ${
                      alert.severity === "High" ? "border-red-500/30 text-red-500 bg-red-500/5" :
                      "border-[#27272a] text-[#a1a1aa]"
                    }`}>
                      {alert.severity}
                    </span>
                  </div>
                  <p className="text-xs text-[#52525b]">User: {alert.user} • {alert.type} detection • {alert.time}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="rounded-lg border border-[#27272a] px-3 py-1.5 text-xs font-medium text-[#fafafa] transition-colors hover:bg-[#27272a]">
                  Review
                </button>
                <button className="rounded-lg bg-red-500/10 px-3 py-1.5 text-xs font-medium text-red-500 transition-colors hover:bg-red-500/20">
                  Dismiss
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
