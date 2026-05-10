"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Zap, Target, Brain, TrendingUp, ChevronRight, Globe } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#fafafa] selection:bg-[#10b981]/30">
      {/* Navbar */}
      <nav className="fixed top-0 z-50 w-full border-b border-[#27272a]/50 bg-[#0a0a0a]/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#10b981]">
              <Brain className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight">SkillGap AI</span>
          </div>
          <div className="flex items-center gap-6">
            <Link href="/login" className="text-sm font-medium text-[#a1a1aa] transition-colors hover:text-[#fafafa]">
              Login
            </Link>
            <Link
              href="/signup"
              className="rounded-full bg-[#10b981] px-5 py-2 text-sm font-medium text-white transition-all hover:bg-[#0d9668] hover:shadow-[0_0_20px_rgba(16,185,129,0.3)]"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative flex min-h-screen flex-col items-center justify-center px-4 pt-20">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-[40%] left-[20%] h-[70%] w-[60%] rounded-full bg-[#10b981]/10 blur-[120px]" />
          <div className="absolute -bottom-[20%] right-[10%] h-[50%] w-[40%] rounded-full bg-[#3b82f6]/10 blur-[120px]" />
        </div>

        <div className="relative z-10 max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block rounded-full border border-[#10b981]/30 bg-[#10b981]/10 px-4 py-1.5 text-xs font-medium text-[#10b981] mb-6">
              Empowering Careers with AI
            </span>
            <h1 className="text-5xl font-extrabold tracking-tight sm:text-7xl">
              Bridge the Gap Between <br />
              <span className="bg-gradient-to-r from-[#10b981] to-[#3b82f6] bg-clip-text text-transparent">
                Where You Are
              </span>{" "}
              and Where <br />
              You Want to Be.
            </h1>
            <p className="mx-auto mt-8 max-w-2xl text-lg text-[#a1a1aa] leading-relaxed">
              SkillGap AI is a professional SaaS platform that analyzes your resume against industry-standard roles to instantly identify missing skills, build your learning path, and recommend top-tier courses.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-4"
          >
            <Link
              href="/signup"
              className="flex items-center gap-2 rounded-xl bg-[#10b981] px-8 py-4 text-lg font-semibold text-white transition-all hover:scale-105 hover:bg-[#0d9668]"
            >
              Get Started for Free
              <ChevronRight className="h-5 w-5" />
            </Link>
            <Link
              href="/login"
              className="rounded-xl border border-[#27272a] bg-[#18181b] px-8 py-4 text-lg font-semibold text-[#fafafa] transition-all hover:bg-[#27272a]"
            >
              Sign In
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative border-t border-[#27272a] bg-[#111111] py-24 px-4">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-[#fafafa] sm:text-4xl">Precision Career Engineering</h2>
            <p className="mt-4 text-[#a1a1aa]">Everything you need to land your dream role, powered by AI.</p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                title: "Precision Matching",
                desc: "Advanced AI mapping between your PDF resume and industry-standard job descriptions.",
                icon: Target,
                color: "text-[#10b981]",
                bg: "bg-[#10b981]/10",
              },
              {
                title: "Analytics Dashboard",
                desc: "Visualize your capabilities with dynamic donut charts and interactive network graphs.",
                icon: TrendingUp,
                color: "text-[#3b82f6]",
                bg: "bg-[#3b82f6]/10",
              },
              {
                title: "Actionable Growth",
                desc: "Automatically generated timelines and verified educational resources to close your gaps.",
                icon: Zap,
                color: "text-purple-500",
                bg: "bg-purple-500/10",
              },
            ].map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="group relative rounded-2xl border border-[#27272a] bg-[#18181b] p-8 transition-all hover:border-[#10b981]/50 hover:shadow-[0_0_30px_rgba(16,185,129,0.05)]"
              >
                <div className={`mb-6 flex h-12 w-12 items-center justify-center rounded-xl ${feature.bg}`}>
                  <feature.icon className={`h-6 w-6 ${feature.color}`} />
                </div>
                <h3 className="text-xl font-bold text-[#fafafa] mb-3">{feature.title}</h3>
                <p className="text-[#a1a1aa] leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#27272a] py-12 px-4">
        <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <Brain className="h-5 w-5 text-[#10b981]" />
            <span className="font-bold">SkillGap AI</span>
          </div>
          <p className="text-sm text-[#a1a1aa]">
            © {new Date().getFullYear()} SkillGap AI. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="text-[#a1a1aa] hover:text-[#fafafa]">
              <Globe className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
