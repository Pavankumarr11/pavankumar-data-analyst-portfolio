"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import {
  AlertCircle,
  Database,
  LineChart,
  Lightbulb,
  Target,
} from "lucide-react"

const sections = [
  {
    icon: AlertCircle,
    title: "Business Problem",
    content:
      "A B2B SaaS company experienced a steady decline in user engagement. Monthly active users dropped by 22% over six months, putting approximately $3.5M in annual recurring revenue at risk.",
    accent: "from-red-500/20 to-red-500/5",
    iconColor: "text-red-400",
  },
  {
    icon: Database,
    title: "Data Collected",
    content:
      "Analyzed 250K+ user sessions including feature usage logs, onboarding events, NPS survey responses, and customer support tickets collected over a 12-month period.",
    accent: "from-sky-500/20 to-sky-500/5",
    iconColor: "text-sky-400",
  },
  {
    icon: LineChart,
    title: "Analytical Approach",
    content:
      "Conducted cohort analysis, feature adoption segmentation, and funnel analysis. Applied statistical testing to validate engagement drop-offs and identify critical friction points.",
    accent: "from-indigo-500/20 to-indigo-500/5",
    iconColor: "text-indigo-400",
  },
  {
    icon: Lightbulb,
    title: "Key Insight",
    content:
      "Found that 68% of churned users never adopted three core features. The onboarding flow showed a 45% drop-off rate, while power users spent 8× more time on collaboration features.",
    accent: "from-yellow-400/25 to-yellow-400/10",
    iconColor: "text-yellow-300",
  },
  {
    icon: Target,
    title: "Business Impact",
    content:
      "Redesigned onboarding to prioritize core feature adoption. User engagement increased by 41% within 8 weeks. Churn reduced by 34%, protecting $2.1M ARR. NPS improved from 32 to 58.",
    accent: "from-emerald-500/25 to-emerald-500/10",
    iconColor: "text-emerald-400",
  },
]

export function CaseStudy() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-120px" })

  return (
    <section
      ref={ref}
      className="relative py-32 px-6 overflow-hidden
      bg-[radial-gradient(ellipse_at_top,_#020617_0%,_#020617_45%,_#020617_100%)]"
    >
      {/* Ambient glow */}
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

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-24"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Case Study Deep Dive
          </h2>
          <p className="text-slate-300 text-lg max-w-3xl mx-auto">
            A real-world example of how structured data analysis protected
            millions in recurring revenue.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative space-y-10">
          {sections.map((section, index) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, x: -40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
              className="relative"
            >
              <div
                className={`relative rounded-2xl p-6 md:p-8
                bg-gradient-to-br ${section.accent}
                border border-slate-800
                backdrop-blur`}
              >
                <div className="flex items-start gap-5">
                  <div
                    className={`p-3 rounded-xl bg-slate-900 border border-slate-800 ${section.iconColor}`}
                  >
                    <section.icon className="w-6 h-6" />
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">
                      {section.title}
                    </h3>
                    <p className="text-slate-300 leading-relaxed">
                      {section.content}
                    </p>
                  </div>
                </div>
              </div>

              {/* Connector */}
              {index < sections.length - 1 && (
                <motion.div
                  className="absolute left-7 top-full h-10 w-px bg-gradient-to-b from-slate-700 to-transparent"
                  initial={{ scaleY: 0 }}
                  animate={isInView ? { scaleY: 1 } : {}}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.15 + 0.3,
                  }}
                  style={{ transformOrigin: "top" }}
                />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
