"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { RecommendationCard } from "@/components/ui/RecommendationCard";
import { ROLE_COURSES } from "@/lib/data";
import type { Role } from "@/lib/data";

export default function CoursesPage() {
  const [role, setRole] = useState<Role>("Data Analyst");
  const [missing, setMissing] = useState<string[]>([]);
  const [hasAnalysis, setHasAnalysis] = useState(false);

  useEffect(() => {
    const storedRole = localStorage.getItem("lastRole") as Role;
    const stored = localStorage.getItem("lastAnalysis");
    if (storedRole) setRole(storedRole);
    if (stored) {
      setMissing(JSON.parse(stored).missing || []);
      setHasAnalysis(true);
    }
  }, []);

  const courses = ROLE_COURSES[role] || [];
  const missingLower = (missing || []).map(s => s.trim().toLowerCase());
  
  // Find courses for missing skills
  const relevantCourses = missingLower.length > 0
    ? courses.filter((c) => missingLower.includes(c.skill.toLowerCase()))
    : [];

  // If we have an analysis but no specific missing-skill courses, show all role courses
  const displayCourses = relevantCourses.length > 0 ? relevantCourses : courses;

  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-semibold tracking-tight text-[#fafafa]">Course Recommendations</h1>
        <p className="mt-1 text-sm text-[#a1a1aa]">Curated learning resources for <span className="text-[#10b981]">{role}</span></p>
      </motion.div>

      {displayCourses.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {displayCourses.map((c, i) => (
            <RecommendationCard key={`${c.skill}-${c.title}`} {...c} delay={i * 0.05} />
          ))}
        </div>
      ) : (
        <div className="flex h-[40vh] items-center justify-center rounded-xl border border-[#27272a] bg-[#18181b]">
          <p className="text-sm text-[#a1a1aa]">No courses available for this role.</p>
        </div>
      )}

      {/* All courses fallback */}
      {missing.length > 0 && courses.length > relevantCourses.length && (
        <div>
          <h3 className="mb-4 text-sm font-medium text-[#a1a1aa]">All Courses for {role}</h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {courses.filter((c) => !missing.includes(c.skill)).map((c, i) => (
              <RecommendationCard key={`${c.skill}-${c.title}`} {...c} delay={i * 0.05} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
