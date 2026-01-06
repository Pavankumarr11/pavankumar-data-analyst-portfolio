"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowUpRight } from "lucide-react"

const projects = [
  {
    title: "Revenue Forecasting Model",
    description:
      "Developed a machine learning model that predicts quarterly revenue with 94% accuracy, enabling proactive resource allocation.",
    tags: ["Python", "scikit-learn", "XGBoost"],
    impact: "+$12M Revenue Optimization",
    year: "2024",
  },
  {
    title: "Customer Churn Analysis",
    description:
      "Built comprehensive churn prediction system identifying at-risk customers 60 days in advance, reducing churn by 23%.",
    tags: ["R", "SQL", "Tableau"],
    impact: "23% Churn Reduction",
    year: "2023",
  },
  {
    title: "Executive Dashboard Suite",
    description:
      "Created real-time analytics dashboard consolidating 15+ data sources into actionable KPIs for C-level executives.",
    tags: ["Power BI", "Azure", "Python"],
    impact: "70% Faster Reporting",
    year: "2023",
  },
  {
    title: "Market Segmentation Study",
    description:
      "Conducted in-depth analysis of customer segments across 5 markets, identifying $8M in untapped revenue opportunities.",
    tags: ["Python", "Pandas", "Plotly"],
    impact: "$8M New Opportunities",
    year: "2022",
  },
  {
    title: "Pricing Optimization Engine",
    description:
      "Designed dynamic pricing model using competitive analysis and demand forecasting, improving margins by 18%.",
    tags: ["Python", "SQL", "Airflow"],
    impact: "18% Margin Improvement",
    year: "2022",
  },
  {
    title: "Supply Chain Analytics",
    description: "Analyzed logistics data to identify bottlenecks and optimize routes, reducing delivery times by 15%.",
    tags: ["SQL", "Tableau", "Excel"],
    impact: "15% Faster Delivery",
    year: "2021",
  },
]

export function Projects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="projects" className="px-6 py-24 md:py-32" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="text-sm uppercase tracking-wider text-muted-foreground mb-12">Selected Projects</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <Card className="h-full transition-all duration-300 hover:scale-[1.02] hover:shadow-lg border-border/50">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-2">
                      <span className="text-xs text-muted-foreground">{project.year}</span>
                      <ArrowUpRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <CardTitle className="text-lg font-light text-balance">{project.title}</CardTitle>
                    <CardDescription className="text-sm leading-relaxed text-pretty">
                      {project.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <p className="text-sm font-medium text-accent">{project.impact}</p>
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <span key={tag} className="text-xs px-2.5 py-1 bg-muted text-muted-foreground rounded-md">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
