"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  FileSearch,
  GraduationCap,
  BookOpen,
  MessageSquare,
  Beaker,
  GitCompare,
  BarChart3,
  FileDown,
  Shield,
  LogOut,
  Menu,
  X,
  Compass,
} from "lucide-react";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/dashboard/analysis", label: "Analysis", icon: FileSearch },
  { href: "/dashboard/skills", label: "Skills", icon: Beaker },
  { href: "/dashboard/graph", label: "Knowledge Graph", icon: Compass },
  { href: "/dashboard/learning", label: "Learning Path", icon: GraduationCap },
  { href: "/dashboard/interview", label: "Interview Prep", icon: MessageSquare },
  { href: "/dashboard/courses", label: "Courses", icon: BookOpen },
  { href: "/dashboard/simulation", label: "Simulation", icon: BarChart3 },
  { href: "/dashboard/compare", label: "Compare", icon: GitCompare },
  { href: "/dashboard/report", label: "PDF Report", icon: FileDown },
];

export function Sidebar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("token");
      localStorage.removeItem("username");
      window.location.href = "/login";
    }
  };

  const isAdmin = typeof window !== "undefined" && localStorage.getItem("role") === "admin";

  const sidebarContent = (
    <div className="flex h-full flex-col">
      {/* Logo */}
      <div className="flex h-16 items-center gap-3 border-b border-[#27272a] px-6">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#10b981]/10">
          <Compass className="h-4 w-4 text-[#10b981]" />
        </div>
        <span className="text-sm font-semibold text-[#fafafa] tracking-tight">SkillGap Navigator</span>
      </div>

      {/* Nav */}
      <nav className="flex-1 space-y-0.5 overflow-y-auto p-3">
        {navItems.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all",
                active
                  ? "bg-[#10b981]/10 text-[#10b981]"
                  : "text-[#a1a1aa] hover:bg-[#27272a]/50 hover:text-[#fafafa]"
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}

        {isAdmin && (
          <Link
            href="/admin"
            onClick={() => setMobileOpen(false)}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all",
              pathname === "/admin"
                ? "bg-[#10b981]/10 text-[#10b981]"
                : "text-[#a1a1aa] hover:bg-[#27272a]/50 hover:text-[#fafafa]"
            )}
          >
            <Shield className="h-4 w-4" />
            Admin Panel
          </Link>
        )}
      </nav>

      {/* Logout */}
      <div className="border-t border-[#27272a] p-3">
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-[#a1a1aa] transition-all hover:bg-red-500/10 hover:text-red-400"
        >
          <LogOut className="h-4 w-4" />
          Log Out
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 bg-[#111111] border-r border-[#27272a] z-40">
        {sidebarContent}
      </aside>

      {/* Mobile hamburger */}
      <div className="fixed top-0 left-0 right-0 z-50 flex h-14 items-center justify-between border-b border-[#27272a] bg-[#0a0a0a]/90 backdrop-blur-md px-4 lg:hidden">
        <div className="flex items-center gap-2">
          <Compass className="h-5 w-5 text-[#10b981]" />
          <span className="text-sm font-semibold text-[#fafafa]">SkillGap Navigator</span>
        </div>
        <button onClick={() => setMobileOpen(!mobileOpen)} className="rounded-lg p-2 text-[#a1a1aa] hover:bg-[#27272a]">
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile sidebar overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: "spring", damping: 25, stiffness: 250 }}
              className="fixed inset-y-0 left-0 z-50 w-64 bg-[#111111] border-r border-[#27272a] lg:hidden"
            >
              {sidebarContent}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
