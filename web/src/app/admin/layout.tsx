"use client";

import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { 
  LayoutDashboard, 
  Users, 
  BarChart3, 
  ShieldAlert, 
  Activity, 
  Settings, 
  LogOut,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  Brain
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const SIDEBAR_ITEMS = [
  { name: "Overview", icon: LayoutDashboard, href: "/admin/dashboard" },
  { name: "User Management", icon: Users, href: "/admin/users" },
  { name: "Resume Analytics", icon: BarChart3, href: "/admin/analytics" },
  { name: "Fraud Detection", icon: ShieldAlert, href: "/admin/fraud" },
  { name: "Activity Log", icon: Activity, href: "/admin/activity" },
  { name: "Platform Settings", icon: Settings, href: "/admin/settings" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const checkAuth = () => {
      const is_admin = localStorage.getItem("isAdmin") === "true";
      const token = localStorage.getItem("token");
      
      if (!token || !is_admin) {
        if (pathname !== "/admin") {
          router.push("/admin");
        }
      } else {
        setIsAdmin(true);
      }
      setLoading(false);
    };

    checkAuth();
  }, [pathname, router]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("isAdmin");
    router.push("/admin");
  };

  if (loading) return null;

  // Don't show sidebar on login page
  if (pathname === "/admin") return <>{children}</>;

  return (
    <div className="flex min-h-screen bg-[#0a0a0a] text-[#fafafa]">
      {/* Mobile Backdrop */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex flex-col border-r border-[#27272a] bg-[#0a0a0a] transition-all duration-300 lg:static lg:block ${
          collapsed ? "w-20" : "w-64"
        } ${mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
      >
        <div className="flex h-16 items-center justify-between px-6">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="flex h-8 w-8 min-w-[32px] items-center justify-center rounded-lg bg-[#10b981]">
              <Brain className="h-5 w-5 text-white" />
            </div>
            {!collapsed && <span className="font-bold tracking-tight whitespace-nowrap">Admin Panel</span>}
          </div>
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="hidden rounded-md p-1 text-[#a1a1aa] transition-colors hover:bg-[#18181b] hover:text-[#fafafa] lg:block"
          >
            {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </button>
          <button
            onClick={() => setMobileOpen(false)}
            className="rounded-md p-1 text-[#a1a1aa] lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-4">
          {SIDEBAR_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`group flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all ${
                  active
                    ? "bg-[#10b981]/10 text-[#10b981]"
                    : "text-[#a1a1aa] hover:bg-[#18181b] hover:text-[#fafafa]"
                }`}
              >
                <item.icon size={20} className={active ? "text-[#10b981]" : "text-[#a1a1aa] group-hover:text-[#fafafa]"} />
                {!collapsed && <span>{item.name}</span>}
                {active && !collapsed && (
                  <motion.div
                    layoutId="active-nav"
                    className="ml-auto h-1.5 w-1.5 rounded-full bg-[#10b981]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-[#27272a] p-4">
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-[#a1a1aa] transition-colors hover:bg-red-500/10 hover:text-red-500"
          >
            <LogOut size={20} />
            {!collapsed && <span>Sign Out</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        <header className="flex h-16 items-center border-b border-[#27272a] bg-[#0a0a0a]/80 px-8 backdrop-blur-md lg:hidden">
          <button onClick={() => setMobileOpen(true)} className="text-[#a1a1aa]">
            <Menu size={24} />
          </button>
          <span className="ml-4 font-bold">Admin Panel</span>
        </header>

        <main className="flex-1 overflow-y-auto p-8">
          <div className="mx-auto max-w-7xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
