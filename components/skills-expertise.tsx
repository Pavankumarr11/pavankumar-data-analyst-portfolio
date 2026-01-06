"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"
import {
  Database,
  BarChart3,
  Code,
  FileSpreadsheet,
  Sparkles,
  TrendingUp,
  GitBranch,
  Brain,
  Layers,
  Sigma,
  Filter,
  Presentation,
} from "lucide-react"

const skills = [
  {
    icon: Database,
    name: "SQL",
    proficiency: 95,
    description: "Complex joins, window functions, query optimization, and analytical SQL.",
  },
  {
    icon: Code,
    name: "Python",
    proficiency: 90,
    description: "pandas, NumPy, matplotlib, scikit-learn for analysis and automation.",
  },
  {
    icon: BarChart3,
    name: "Power BI",
    proficiency: 92,
    description: "Interactive dashboards, DAX measures, KPI design, and storytelling.",
  },
  {
    icon: Filter,
    name: "Power Query",
    proficiency: 90,
    description: "ETL, data cleaning, transformations, and shaping raw datasets.",
  },
  {
    icon: FileSpreadsheet,
    name: "Excel",
    proficiency: 95,
    description: "Advanced formulas, pivot tables, financial & business analysis.",
  },
  {
    icon: TrendingUp,
    name: "DAX",
    proficiency: 88,
    description: "Time intelligence, CALCULATE logic, performance-optimized measures.",
  },
  {
    icon: Sigma,
    name: "Statistics",
    proficiency: 85,
    description: "Hypothesis testing, distributions, correlation, regression basics.",
  },
  {
    icon: Layers,
    name: "Data Modeling",
    proficiency: 87,
    description: "Star schema, relationships, normalization for analytics systems.",
  },
  {
    icon: Brain,
    name: "Machine Learning",
    proficiency: 80,
    description: "Supervised models, feature engineering, model evaluation basics.",
  },
  {
    icon: Sparkles,
    name: "AI Tools",
    proficiency: 85,
    description: "ChatGPT & AI tools for automation, insight discovery, productivity.",
  },
  {
    icon: Presentation,
    name: "Data Storytelling",
    proficiency: 90,
    description: "Turning insights into clear, business-focused narratives.",
  },
  {
    icon: GitBranch,
    name: "Git & Version Control",
    proficiency: 82,
    description: "GitHub workflows, versioning analytics & dashboard projects.",
  },
]

export function SkillsExpertise() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-120px" })
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <section
      ref={ref}
      className="relative py-28 px-6 overflow-hidden
      bg-[radial-gradient(ellipse_at_top,_#020617_0%,_#020617_40%,_#020617_100%)]"
    >
      {/* Ambient gradient glow */}
      <motion.div
        className="absolute inset-0 opacity-40"
        animate={{
          background: [
            "radial-gradient(circle at 15% 30%, rgba(56,189,248,0.18), transparent 45%)",
            "radial-gradient(circle at 85% 70%, rgba(99,102,241,0.18), transparent 45%)",
            "radial-gradient(circle at 15% 30%, rgba(56,189,248,0.18), transparent 45%)",
          ],
        }}
        transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Skills & Expertise
          </h2>
          <p className="text-slate-300 text-lg max-w-3xl mx-auto">
            A balanced mix of analytics, engineering, and AI skills applied to real-world problems.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              onHoverStart={() => setHoveredIndex(index)}
              onHoverEnd={() => setHoveredIndex(null)}
              className="group relative"
            >
              <motion.div
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.25 }}
                className="relative h-full rounded-2xl p-6
                bg-gradient-to-br from-slate-900/80 to-slate-950/80
                border border-slate-800
                shadow-lg shadow-black/30"
              >
                {/* Icon */}
                <div className="flex items-center gap-4 mb-5">
                  <div className="p-3 rounded-xl bg-gradient-to-br from-sky-500/20 to-indigo-500/20">
                    <skill.icon className="w-6 h-6 text-sky-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-white">
                    {skill.name}
                  </h3>
                </div>

                {/* Progress bar */}
                <div className="mb-4">
                  <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-sky-400 to-indigo-500"
                      initial={{ width: 0 }}
                      animate={isInView ? { width: `${skill.proficiency}%` } : {}}
                      transition={{
                        duration: 1.1,
                        delay: index * 0.08 + 0.3,
                      }}
                    />
                  </div>
                  <span className="text-xs text-slate-400 mt-1 inline-block">
                    {skill.proficiency}% proficiency
                  </span>
                </div>

                {/* Description */}
                <motion.p
                  className="text-sm text-slate-300 leading-relaxed"
                  animate={{
                    opacity: hoveredIndex === index ? 1 : 0.7,
                  }}
                  transition={{ duration: 0.25 }}
                >
                  {skill.description}
                </motion.p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
