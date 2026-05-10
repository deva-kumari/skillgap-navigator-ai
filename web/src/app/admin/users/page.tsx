"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Search, 
  MoreVertical, 
  ShieldCheck, 
  ShieldBan, 
  Mail, 
  Calendar,
  Filter,
  Download
} from "lucide-react";

export default function UserManagement() {
  const [users, setUsers] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/admin/users`, {
        headers: { Authorization: token || "" }
      });
      const data = await res.json();
      if (res.ok) setUsers(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleBlock = async (userId: number) => {
    try {
      const token = localStorage.getItem("token");
      await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/admin/users/block`, {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          Authorization: token || "" 
        },
        body: JSON.stringify({ userId })
      });
      fetchUsers();
    } catch (err) {
      console.error(err);
    }
  };

  const filteredUsers = users.filter(u => 
    u.username.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#fafafa]">User Management</h1>
          <p className="mt-1 text-sm text-[#a1a1aa]">View and manage platform users and their access.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 rounded-lg border border-[#27272a] bg-[#18181b] px-4 py-2 text-sm font-medium text-[#fafafa] transition-colors hover:bg-[#27272a]">
            <Download size={16} />
            Export CSV
          </button>
        </div>
      </header>

      {/* Controls */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#52525b]" />
          <input
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-[#27272a] bg-[#18181b] py-2.5 pl-10 pr-4 text-sm text-[#fafafa] outline-none transition-all focus:border-[#10b981]/50"
          />
        </div>
        <button className="flex items-center gap-2 rounded-lg border border-[#27272a] bg-[#18181b] px-4 py-2.5 text-sm font-medium text-[#a1a1aa] transition-colors hover:bg-[#27272a] hover:text-[#fafafa]">
          <Filter size={16} />
          Filters
        </button>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-[#27272a] bg-[#18181b]">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#27272a] bg-[#0a0a0a]/50 text-xs font-medium uppercase tracking-wider text-[#52525b]">
              <tr>
                <th className="px-6 py-4">User</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Last Analysis</th>
                <th className="px-6 py-4">Score</th>
                <th className="px-6 py-4">Joined</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#27272a]">
              <AnimatePresence>
                {filteredUsers.map((user) => (
                  <motion.tr
                    key={user.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="group transition-colors hover:bg-[#fafafa]/[0.02]"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#10b981]/20 to-[#3b82f6]/20 font-semibold text-[#10b981]">
                          {user.username[0].toUpperCase()}
                        </div>
                        <div>
                          <p className="font-medium text-[#fafafa]">{user.username}</p>
                          <p className="text-xs text-[#52525b]">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[10px] font-medium ${
                        user.is_blocked 
                        ? "bg-red-500/10 text-red-500" 
                        : "bg-[#10b981]/10 text-[#10b981]"
                      }`}>
                        <div className={`h-1 w-1 rounded-full ${user.is_blocked ? "bg-red-500" : "bg-[#10b981]"}`} />
                        {user.is_blocked ? "Blocked" : "Active"}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-[#a1a1aa]">{user.last_role}</td>
                    <td className="px-6 py-4">
                      {user.last_score !== null ? (
                        <div className="flex items-center gap-2">
                          <div className="h-1.5 w-16 rounded-full bg-[#27272a] overflow-hidden">
                            <div 
                              className="h-full bg-[#10b981]" 
                              style={{ width: `${user.last_score}%` }}
                            />
                          </div>
                          <span className="text-xs text-[#fafafa]">{user.last_score}%</span>
                        </div>
                      ) : (
                        <span className="text-xs text-[#52525b]">No data</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-[#a1a1aa]">{user.created_at}</td>
                    <td className="px-6 py-4 text-right">
                      <button 
                        onClick={() => handleBlock(user.id)}
                        className={`rounded-md p-1.5 transition-colors ${
                          user.is_blocked ? "text-[#10b981] hover:bg-[#10b981]/10" : "text-red-500 hover:bg-red-500/10"
                        }`}
                        title={user.is_blocked ? "Unblock User" : "Block User"}
                      >
                        {user.is_blocked ? <ShieldCheck size={18} /> : <ShieldBan size={18} />}
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
