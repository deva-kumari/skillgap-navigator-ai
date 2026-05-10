"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FileDown } from "lucide-react";

export default function ReportPage() {
  const [result, setResult] = useState<any>(null);
  const [role, setRole] = useState("");
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("lastAnalysis");
    const storedRole = localStorage.getItem("lastRole");
    if (stored) setResult(JSON.parse(stored));
    if (storedRole) setRole(storedRole);
  }, []);

  const generatePDF = async () => {
    if (!result) return;
    setGenerating(true);

    try {
      const { jsPDF } = await import("jspdf");
      const doc = new jsPDF();
      let y = 20;

      // Header
      doc.setFontSize(22);
      doc.setTextColor(16, 185, 129); // Emerald
      doc.text("SkillGap Navigator AI Report", 20, y);
      y += 15;

      doc.setFontSize(12);
      doc.setTextColor(100);
      doc.text(`Role: ${role}`, 20, y);
      y += 7;
      doc.text(`Date: ${new Date().toLocaleDateString()}`, 20, y);
      y += 15;

      // Score
      doc.setFontSize(16);
      doc.setTextColor(0);
      doc.text("Resume Score", 20, y);
      y += 10;
      doc.setFontSize(32);
      doc.setTextColor(16, 185, 129);
      doc.text(`${result.score}%`, 20, y);
      y += 20;

      // Matched Skills
      doc.setFontSize(14);
      doc.setTextColor(0);
      doc.text("Matched Skills", 20, y);
      y += 8;
      doc.setFontSize(10);
      doc.setTextColor(60);
      const matched = (result.matched || []).join(", ");
      doc.text(doc.splitTextToSize(matched, 170), 20, y);
      y += Math.ceil(matched.length / 80) * 5 + 10;

      // Missing Skills
      doc.setFontSize(14);
      doc.setTextColor(0);
      doc.text("Missing Skills", 20, y);
      y += 8;
      doc.setFontSize(10);
      doc.setTextColor(185, 28, 28); // Red
      const missing = (result.missing || []).join(", ");
      doc.text(doc.splitTextToSize(missing, 170), 20, y);
      y += Math.ceil(missing.length / 80) * 5 + 15;

      // Interview Questions
      doc.setFontSize(14);
      doc.setTextColor(0);
      doc.text("Interview Questions", 20, y);
      y += 10;
      
      const questions = result.interview_questions || [];
      if (Array.isArray(questions)) {
        questions.forEach((q: any) => {
          if (y > 270) {
            doc.addPage();
            y = 20;
          }
          doc.setFontSize(10);
          doc.setTextColor(0);
          doc.setFont("helvetica", "bold");
          doc.text(`${q.skill || "Skill"}:`, 20, y);
          y += 5;
          doc.setFont("helvetica", "normal");
          doc.setTextColor(60);
          const lines = doc.splitTextToSize(q.question || "", 170);
          doc.text(lines, 20, y);
          y += lines.length * 5 + 5;
        });
      }

      doc.save(`SkillGap_Report_${role.replace(/\s/g, "_")}.pdf`);
    } catch (err) {
      console.error("PDF generation failed:", err);
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-semibold tracking-tight text-[#fafafa]">PDF Report</h1>
        <p className="mt-1 text-sm text-[#a1a1aa]">Download a professional report of your analysis</p>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="rounded-2xl border border-[#27272a] bg-[#18181b] p-8">
        {result ? (
          <div className="flex flex-col items-center text-center">
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#10b981]/10">
              <FileDown className="h-8 w-8 text-[#10b981]" />
            </div>
            <h3 className="text-lg font-semibold text-[#fafafa]">Your report is ready</h3>
            <p className="mt-2 text-sm text-[#a1a1aa] max-w-sm">
              Download a comprehensive report including your score, skills, missing gaps, and interview questions.
            </p>
            <div className="mt-4 space-y-2 text-xs text-[#a1a1aa]">
              <p>Role: <span className="text-[#fafafa]">{role}</span></p>
              <p>Score: <span className="text-[#10b981]">{result.score}%</span></p>
              <p>Skills: <span className="text-[#fafafa]">{result.matched?.length || 0} matched, {result.missing?.length || 0} missing</span></p>
            </div>
            <button
              onClick={generatePDF}
              disabled={generating}
              className="mt-6 flex items-center gap-2 rounded-lg bg-[#10b981] px-6 py-2.5 text-sm font-medium text-white transition-all hover:bg-[#0d9668]"
            >
              <FileDown className="h-4 w-4" />
              {generating ? "Generating..." : "Download Report"}
            </button>
          </div>
        ) : (
          <div className="text-center">
            <p className="text-sm text-[#a1a1aa]">No analysis data available. Upload a resume first.</p>
          </div>
        )}
      </motion.div>
    </div>
  );
}
