"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"
import { ExternalLink, TrendingUp } from "lucide-react"

const projects = [
  {
    title: "E-Commerce Revenue Analysis",
    problem: "Company losing $2M annually due to cart abandonment",
    dataset: "500K+ transactions, user behavior logs, product catalog",
    approach: "Cohort analysis, funnel optimization, A/B testing",
    insight: "62% of abandonments occurred at shipping cost reveal",
    impact: "Recovered $560K in Q1 by reducing abandonment by 28%",
    tags: ["SQL", "Python", "Power BI"],
  },
  {
    title: "Customer Churn Prediction",
    problem: "Subscription churn reached 24% annually",
    dataset: "100K customers, usage metrics, billing & support data",
    approach: "Feature engineering, logistic regression, risk scoring",
    insight: "Users inactive in first 30 days are 5× more likely to churn",
    impact: "Reduced churn by 18% through proactive retention",
    tags: ["Python", "SQL", "ML"],
  },
  {
    title: "Supply Chain Optimization",
    problem: "Frequent stockouts & overstock losses",
    dataset: "3 years sales, warehouse & supplier data",
    approach: "Demand forecasting & inventory simulation",
    insight: "40% of SKUs had incorrect reorder points",
    impact: "Saved $1.2M in inventory cost",
    tags: ["Excel", "Python", "DAX"],
  },
  {
    title: "Marketing Attribution Model",
    problem: "Unclear ROI across 8 marketing channels",
    dataset: "Multi-touch customer journey data",
    approach: "Markov chain attribution",
    insight: "Email retargeting had 3× higher ROI",
    impact: "34% conversion lift after budget reallocation",
    tags: ["SQL", "Python", "Power BI"],
  },
]

export function FeaturedProjects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-120px" })
  const [hovered, setHovered] = useState<number | null>(null)

  return (
    <section
      id="projects"
      ref={ref}
      className="relative py-32 px-6 overflow-hidden
      bg-[radial-gradient(ellipse_at_top,_#020617_0%,_#020617_45%,_#020617_100%)]"
    >
      {/* 🌈 ambient glow */}
      <motion.div
        className="absolute inset-0 opacity-40 pointer-events-none"
        animate={{
          background: [
            "radial-gradient(circle at 20% 30%, rgba(56,189,248,0.15), transparent 45%)",
            "radial-gradient(circle at 80% 70%, rgba(99,102,241,0.15), transparent 45%)",
            "radial-gradient(circle at 20% 30%, rgba(56,189,248,0.15), transparent 45%)",
          ],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* HEADER */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Featured Projects
          </h2>
          <p className="text-slate-300 max-w-3xl mx-auto text-lg">
            Industry-style analytics projects focused on business impact,
            decision-making, and measurable outcomes.
          </p>
        </motion.div>

        {/* PROJECT CARDS */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onHoverStart={() => setHovered(index)}
              onHoverEnd={() => setHovered(null)}
              className="relative group"
            >
              <div
                className="relative h-full rounded-2xl p-8
                bg-slate-900/80 border border-slate-800
                hover:border-sky-500/50 transition-all"
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-semibold text-white">
                    {project.title}
                  </h3>
                  <ExternalLink className="w-5 h-5 text-slate-400 group-hover:text-sky-400 transition" />
                </div>

                <div className="space-y-3 mb-6 text-slate-300 text-sm">
                  <p><span className="text-sky-400">Problem:</span> {project.problem}</p>
                  <p><span className="text-sky-400">Approach:</span> {project.approach}</p>
                  <p><span className="text-sky-400">Key Insight:</span> {project.insight}</p>
                </div>

                {/* Impact */}
                <div className="flex items-start gap-2 mb-6">
                  <TrendingUp className="w-5 h-5 text-emerald-400 mt-0.5" />
                  <p className="text-emerald-400 font-semibold">
                    {project.impact}
                  </p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map(tag => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs rounded-md
                      bg-slate-800 text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Hover glow */}
                {hovered === index && (
                  <motion.div
                    className="absolute inset-0 rounded-2xl
                    bg-gradient-to-br from-sky-500/10 to-indigo-500/10"
                    layoutId="hoverGlow"
                  />
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
