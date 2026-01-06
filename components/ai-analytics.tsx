"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Sparkles, Wand2, Zap, Brain, UserCheck } from "lucide-react"

/* ---------------- DATA ---------------- */

const aiFeatures = [
  {
    icon: Wand2,
    title: "AI-Assisted Data Cleaning",
    description:
      "AI is used to detect anomalies, missing values, schema mismatches, and transformation opportunities, while final validation decisions remain analyst-driven.",
    impact: "Reduced data preparation time by ~60%",
    example:
      "Automatically flagged 12K duplicate records and inconsistent address formats across 8 countries.",
    gradient: "from-sky-500/20 to-indigo-500/20",
  },
  {
    icon: Brain,
    title: "AI-Driven Insight Exploration",
    description:
      "AI helps surface patterns, correlations, and hypotheses from complex datasets, accelerating exploratory analysis without replacing analytical judgment.",
    impact: "Faster hypothesis generation & validation",
    example:
      "Identified strong correlation between early product engagement and renewal likelihood, shaping retention strategy.",
    gradient: "from-indigo-500/20 to-purple-500/20",
  },
  {
    icon: Zap,
    title: "Automated Reporting & Narratives",
    description:
      "AI-assisted scripts generate executive-ready summaries, charts, and narratives, enabling faster and more consistent stakeholder communication.",
    impact: "Saved ~8 hours/week in manual reporting",
    example:
      "Weekly automated reports delivered insights 3 days faster to leadership teams.",
    gradient: "from-emerald-500/20 to-sky-500/20",
  },
  {
    icon: Sparkles,
    title: "SQL Query Optimization with AI Review",
    description:
      "AI reviews complex SQL queries for performance, readability, and edge cases, while analysts control final logic and validation.",
    impact: "Improved dashboard performance by ~40%",
    example:
      "Optimized 15+ analytical queries, significantly reducing load times and compute costs.",
    gradient: "from-orange-500/20 to-red-500/20",
  },
  {
    icon: UserCheck,
    title: "Human-in-the-Loop Decision Making",
    description:
      "AI suggestions are always reviewed, tested, and contextualized by business understanding before implementation.",
    impact: "Reduced risk of false insights",
    example:
      "Prevented misinterpretation of churn drivers by validating AI-generated hypotheses with domain knowledge.",
    gradient: "from-teal-500/20 to-cyan-500/20",
  },
]

/* ---------------- COMPONENT ---------------- */

export function AIAnalytics() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-120px" })

  return (
    <section
      ref={ref}
      className="relative py-32 px-6 overflow-hidden
      bg-[radial-gradient(ellipse_at_top,_#020617_0%,_#020617_45%,_#020617_100%)]"
    >
      {/* Ambient AI glow */}
      <motion.div
        className="absolute inset-0 opacity-40"
        animate={{
          background: [
            "radial-gradient(circle at 20% 30%, rgba(56,189,248,0.18), transparent 45%)",
            "radial-gradient(circle at 80% 70%, rgba(99,102,241,0.18), transparent 45%)",
            "radial-gradient(circle at 20% 30%, rgba(56,189,248,0.18), transparent 45%)",
          ],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* HEADER */}
        <motion.div
          className="text-center mb-24"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="inline-flex items-center gap-2
            bg-gradient-to-r from-sky-500/20 to-indigo-500/20
            text-sky-300 px-4 py-2 rounded-full text-sm font-medium mb-4"
          >
            <Sparkles className="w-4 h-4" />
            AI-Enhanced Analytics
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            AI + Analytics
          </h2>

          <p className="text-slate-300 text-lg max-w-3xl mx-auto">
            Leveraging AI as an analytical accelerator — not a replacement —
            to deliver faster, deeper, and more reliable business insights.
          </p>
        </motion.div>

        {/* CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {aiFeatures.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.03 }}
              className={`relative rounded-2xl p-6
              bg-gradient-to-br ${feature.gradient}
              border border-slate-800
              backdrop-blur`}
            >
              {/* Icon */}
              <div className="flex items-start gap-4 mb-4">
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                  <feature.icon className="w-6 h-6 text-sky-400" />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-white mb-1">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>

              {/* Impact */}
              <div className="mb-4 text-sm font-medium text-emerald-300">
                Impact: {feature.impact}
              </div>

              {/* Example */}
              <div className="rounded-lg p-4
                bg-slate-900/70 border border-slate-800"
              >
                <p className="text-xs text-slate-400 uppercase tracking-wide mb-1">
                  Real Example
                </p>
                <p className="text-sm text-slate-200">
                  {feature.example}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
