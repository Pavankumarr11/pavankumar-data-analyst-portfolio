"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

export function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="about" className="px-6 py-24 md:py-32" ref={ref}>
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="text-sm uppercase tracking-wider text-muted-foreground mb-8">About</h2>

          <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
            <p className="text-pretty">
              {"I'm a data analyst with over 8 years of experience turning raw data into strategic business insights. "}
              My expertise spans statistical analysis, machine learning, and creating compelling data visualizations
              that drive executive decision-making.
            </p>

            <p className="text-pretty">
              Currently, {"I'm"} a Senior Data Analyst at a Fortune 500 consulting firm, where I lead analytics
              initiatives for enterprise clients across finance, healthcare, and technology sectors. My work focuses on
              predictive modeling, revenue optimization, and building scalable data pipelines.
            </p>

            <p className="text-pretty">
              I believe great data analysis combines technical rigor with storytelling—making complex insights
              accessible and actionable for stakeholders at every level.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
