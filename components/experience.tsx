"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"

const experiences = [
  {
    title: "End-to-End Analytics Projects",
    description:
      "Executed complete analytics workflows including data cleaning, exploratory analysis, KPI definition, visualization, and insight storytelling.",
    tags: ["SQL", "Python", "Power BI", "Excel"],
    gradient: "from-sky-500/20 to-indigo-500/20",
  },
  {
    title: "Decision-Focused Dashboard Design",
    description:
      "Designed dashboards that prioritize business decisions over visuals, highlighting churn, performance drivers, and revenue trends.",
    tags: ["Power BI", "DAX", "KPI Design"],
    gradient: "from-emerald-500/20 to-sky-500/20",
  },
  {
    title: "AI-Assisted Analytics Workflow",
    description:
      "Used AI tools to accelerate analysis, validate hypotheses, and automate repetitive tasks with full human oversight.",
    tags: ["AI Tools", "Automation", "Analytics Thinking"],
    gradient: "from-indigo-500/20 to-purple-500/20",
  },
]

export function Experience() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-120px" })

  return (
    <section
      ref={ref}
      className="relative py-32 px-6 overflow-hidden
      bg-[linear-gradient(to_bottom,_#020617,_#020617)]"
    >
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="mb-20"
        >
          <h2 className="text-4xl font-bold text-white mb-4">
            Practical Experience & Exposure
          </h2>
          <p className="text-slate-300 text-lg max-w-2xl">
            Hands-on analytics experience gained through projects, dashboards, and real-world problem solving
          </p>
        </motion.div>

        <div className="space-y-10">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.15 }}
              whileHover={{ scale: 1.02 }}
              className={`rounded-2xl p-6
              bg-gradient-to-br ${exp.gradient}
              border border-slate-800`}
            >
              <h3 className="text-xl font-semibold text-white mb-2">
                {exp.title}
              </h3>
              <p className="text-slate-300 mb-4 leading-relaxed">
                {exp.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {exp.tags.map(tag => (
                  <span
                    key={tag}
                    className="text-xs px-3 py-1 bg-slate-900/70 text-slate-200 rounded-md"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
