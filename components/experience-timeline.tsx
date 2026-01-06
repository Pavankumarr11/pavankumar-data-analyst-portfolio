"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { GraduationCap, Code, BarChart3, Sparkles } from "lucide-react"

const timeline = [
  {
    icon: GraduationCap,
    year: "2021",
    title: "Foundations in Data Analytics",
    description:
      "Built strong fundamentals in SQL, Excel, statistics, and analytical thinking through structured learning and continuous practice.",
    highlight: "SQL • Excel • Statistics",
    gradient: "from-sky-500/20 to-indigo-500/20",
  },
  {
    icon: Code,
    year: "2022",
    title: "Hands-On Projects",
    description:
      "Executed multiple end-to-end analytics projects using real datasets, focusing on data cleaning, EDA, and insight generation.",
    highlight: "E-commerce • Churn • Sales",
    gradient: "from-indigo-500/20 to-purple-500/20",
  },
  {
    icon: BarChart3,
    year: "2023",
    title: "Dashboard & Business Thinking",
    description:
      "Designed decision-driven dashboards with KPIs, trends, and storytelling aligned to business objectives.",
    highlight: "Power BI • DAX • KPIs",
    gradient: "from-emerald-500/20 to-sky-500/20",
  },
  {
    icon: Sparkles,
    year: "2024 – Present",
    title: "AI-Assisted Analytics",
    description:
      "Integrated AI tools into analytics workflows to accelerate insights while retaining human validation and business context.",
    highlight: "AI + Analytics",
    gradient: "from-orange-500/20 to-red-500/20",
  },
]

export function ExperienceTimeline() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-120px" })

  return (
    <section
      ref={ref}
      className="relative py-32 px-6 overflow-hidden
      bg-[radial-gradient(ellipse_at_top,_#020617_0%,_#020617_45%,_#020617_100%)]"
    >
      {/* ambient glow */}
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
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
        >
          <h2 className="text-4xl font-bold text-white mb-4">
            Learning & Growth Journey
          </h2>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto">
            A clear progression from analytics fundamentals to real-world, business-focused thinking
          </p>
        </motion.div>

        <div className="relative">
          {/* vertical line */}
          <motion.div
            className="absolute left-8 top-0 bottom-0 w-px bg-slate-700"
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : {}}
            transition={{ duration: 1 }}
            style={{ transformOrigin: "top" }}
          />

          <div className="space-y-16">
            {timeline.map((item, index) => (
              <motion.div
                key={item.year}
                className="relative pl-20"
                initial={{ opacity: 0, x: -50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: index * 0.15 }}
              >
                {/* icon */}
                <motion.div
                  className={`absolute left-0 top-0 w-16 h-16 rounded-full
                  bg-gradient-to-br ${item.gradient}
                  border border-slate-800 flex items-center justify-center`}
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : {}}
                  transition={{ delay: index * 0.15 + 0.2 }}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <item.icon className="w-7 h-7 text-white" />
                </motion.div>

                {/* card */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="bg-slate-900/80 border border-slate-800 rounded-xl p-6"
                >
                  <p className="text-sky-400 text-sm font-semibold mb-1">
                    {item.year}
                  </p>
                  <h3 className="text-xl font-semibold text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-slate-300 mb-4 leading-relaxed">
                    {item.description}
                  </p>

                  <span className="inline-flex items-center gap-2
                    bg-sky-500/10 text-sky-300 px-3 py-1.5 rounded-md text-sm font-medium">
                    {item.highlight}
                  </span>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
