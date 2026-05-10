"use client";

import { motion } from "framer-motion";
import { 
  Settings as SettingsIcon, 
  Database, 
  Bell, 
  Lock, 
  Globe,
  Trash2,
  RefreshCw,
  Plus
} from "lucide-react";

export default function AdminSettings() {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-2xl font-bold tracking-tight text-[#fafafa]">Platform Settings</h1>
        <p className="mt-1 text-sm text-[#a1a1aa]">Configure system preferences and content database.</p>
      </header>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Core Configuration */}
        <div className="lg:col-span-2 space-y-6">
          <section className="rounded-2xl border border-[#27272a] bg-[#18181b] p-6">
            <h3 className="mb-6 flex items-center gap-2 text-sm font-semibold text-[#fafafa]">
              <Globe size={18} className="text-[#10b981]" />
              General Preferences
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-[#fafafa]">Maintenance Mode</p>
                  <p className="text-xs text-[#a1a1aa]">Temporarily disable user access for updates.</p>
                </div>
                <div className="h-5 w-10 rounded-full bg-[#27272a] p-1">
                  <div className="h-3 w-3 rounded-full bg-[#52525b]" />
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-[#fafafa]">Allow New Signups</p>
                  <p className="text-xs text-[#a1a1aa]">Enable or disable the public registration page.</p>
                </div>
                <div className="h-5 w-10 rounded-full bg-[#10b981]/20 p-1">
                  <div className="ml-auto h-3 w-3 rounded-full bg-[#10b981]" />
                </div>
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-[#27272a] bg-[#18181b] p-6">
            <h3 className="mb-6 flex items-center gap-2 text-sm font-semibold text-[#fafafa]">
              <Database size={18} className="text-[#10b981]" />
              Content Management
            </h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <button className="flex items-center justify-between rounded-xl border border-[#27272a] bg-[#0a0a0a] p-4 text-left transition-colors hover:border-[#10b981]/30">
                <div>
                  <p className="text-xs font-semibold text-[#fafafa]">Interview Questions</p>
                  <p className="text-[10px] text-[#a1a1aa]">Manage 240+ technical questions</p>
                </div>
                <Plus size={16} className="text-[#a1a1aa]" />
              </button>
              <button className="flex items-center justify-between rounded-xl border border-[#27272a] bg-[#0a0a0a] p-4 text-left transition-colors hover:border-[#10b981]/30">
                <div>
                  <p className="text-xs font-semibold text-[#fafafa]">Course Library</p>
                  <p className="text-[10px] text-[#a1a1aa]">Update recommendation links</p>
                </div>
                <Plus size={16} className="text-[#a1a1aa]" />
              </button>
            </div>
          </section>
        </div>

        {/* System Actions */}
        <div className="space-y-6">
          <section className="rounded-2xl border border-[#27272a] bg-[#18181b] p-6">
            <h3 className="mb-4 text-sm font-semibold text-[#fafafa]">System Actions</h3>
            <div className="space-y-3">
              <button className="flex w-full items-center gap-3 rounded-lg border border-[#27272a] px-4 py-2.5 text-sm font-medium text-[#fafafa] transition-colors hover:bg-[#27272a]">
                <RefreshCw size={16} className="text-[#10b981]" />
                Re-index Database
              </button>
              <button className="flex w-full items-center gap-3 rounded-lg border border-red-500/20 px-4 py-2.5 text-sm font-medium text-red-500 transition-colors hover:bg-red-500/5">
                <Trash2 size={16} />
                Flush Audit Logs
              </button>
            </div>
          </section>

          <section className="rounded-2xl border border-[#27272a] bg-[#18181b] p-6">
            <h3 className="mb-2 text-sm font-semibold text-[#fafafa]">Security</h3>
            <p className="text-xs text-[#a1a1aa] mb-4">Manage admin access and security tokens.</p>
            <button className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#27272a] py-2 text-xs font-medium text-[#fafafa] transition-colors hover:bg-[#3f3f46]">
              <Lock size={14} />
              Reset Admin Password
            </button>
          </section>
        </div>
      </div>
    </div>
  );
}
