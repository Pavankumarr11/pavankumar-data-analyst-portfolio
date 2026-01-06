"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Users, UserMinus, TrendingDown, Clock } from "lucide-react"

/* ---------------- DATA ---------------- */

const churnSplit = [
  { label: "Retained", value: 73, color: "#38bdf8" },
  { label: "Churned", value: 27, color: "#f87171" },
]

const churnByContract = [
  { label: "Month-to-Month", value: 58, color: "#fb7185" },
  { label: "One Year", value: 27, color: "#60a5fa" },
  { label: "Two Year", value: 15, color: "#34d399" },
]

const churnDrivers = [
  { label: "Low Tenure", value: 90 },
  { label: "No Tech Support", value: 78 },
  { label: "Month-to-Month Contract", value: 72 },
  { label: "High Monthly Charges", value: 55 },
]

const tenureCurve = [80, 60, 42, 30, 22, 18, 15, 12]
const churnTrend = [32, 30, 28, 27, 25, 24, 23, 22]

/* ---------------- KPI DATA ---------------- */

const kpis = [
  { label: "Total Customers", value: "7,043", icon: Users, color: "text-sky-400" },
  { label: "Churned Customers", value: "1,869", icon: UserMinus, color: "text-red-400" },
  { label: "Churn Rate", value: "27%", icon: TrendingDown, color: "text-orange-400" },
  { label: "Avg Tenure", value: "32.3 mo", icon: Clock, color: "text-emerald-400" },
]

/* ---------------- DONUT ---------------- */

function Donut({ data }: { data: any[] }) {
  const radius = 42
  const circumference = 2 * Math.PI * radius
  let offset = 0

  return (
    <svg viewBox="0 0 100 100" className="w-52 h-52 mx-auto">
      {data.map((d, i) => {
        const dash = (d.value / 100) * circumference
        const el = (
          <motion.circle
            key={d.label}
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke={d.color}
            strokeWidth="10"
            strokeDasharray={`${dash} ${circumference}`}
            strokeDashoffset={-offset}
            initial={{ strokeDasharray: `0 ${circumference}` }}
            animate={{ strokeDasharray: `${dash} ${circumference}` }}
            transition={{ duration: 1.2, delay: i * 0.15 }}
          />
        )
        offset += dash
        return el
      })}
    </svg>
  )
}

/* ---------------- MAIN COMPONENT ---------------- */

export function DashboardShowcase() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-120px" })

  return (
    <section
      ref={ref}
      className="relative py-32 px-6
      bg-[radial-gradient(ellipse_at_top,_#020617_0%,_#020617_45%,_#020617_100%)]"
    >
      <div className="max-w-7xl mx-auto space-y-20">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
        >
          <h2 className="text-4xl font-bold text-white mb-4">
            Customer Churn – Visual Intelligence
          </h2>
          <p className="text-slate-300 max-w-3xl text-lg">
            Executive-level churn analysis combining KPIs, distribution visuals,
            behavioral trends, and root-cause drivers.
          </p>
        </motion.div>

        {/* KPI CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {kpis.map((kpi, i) => (
            <motion.div
              key={kpi.label}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.03 }}
              className="rounded-2xl p-6 bg-slate-900/80 border border-slate-800"
            >
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-slate-800">
                  <kpi.icon className={`w-5 h-5 ${kpi.color}`} />
                </div>
                <div>
                  <p className="text-sm text-slate-400">{kpi.label}</p>
                  <p className="text-2xl font-bold text-white">{kpi.value}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* DONUTS */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="rounded-2xl p-8 bg-slate-900/80 border border-slate-800">
            <h3 className="text-lg font-semibold text-white mb-6">Overall Churn</h3>
            <Donut data={churnSplit} />
            <p className="text-center mt-4 text-slate-300">
              <span className="text-red-400 font-semibold">27%</span> customers churned
            </p>
          </div>

          <div className="rounded-2xl p-8 bg-slate-900/80 border border-slate-800">
            <h3 className="text-lg font-semibold text-white mb-6">Churn by Contract</h3>
            <Donut data={churnByContract} />
            <p className="text-center mt-4 text-slate-300">
              Month-to-Month customers dominate churn
            </p>
          </div>
        </div>

        {/* TENURE + LINE GRAPH */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

          {/* TENURE CURVE */}
          <div className="rounded-2xl p-8 bg-slate-900/80 border border-slate-800">
            <h3 className="text-lg font-semibold text-white mb-6">
              Churn by Customer Tenure
            </h3>

            <svg viewBox="0 0 400 200" className="w-full h-52">
              <motion.path
                d={`M0,${tenureCurve[0]} ${tenureCurve
                  .map((v, i) => `L${i * 55},${v}`)
                  .join(" ")}`}
                fill="none"
                stroke="#38bdf8"
                strokeWidth="3"
                initial={{ pathLength: 0 }}
                animate={isInView ? { pathLength: 1 } : {}}
                transition={{ duration: 1.4 }}
              />
            </svg>

            <p className="text-slate-300 mt-4">
              Highest churn appears within the first 3 months.
            </p>
          </div>

          {/* LINE GRAPH WITH NUMBER REVEAL */}
          <div className="rounded-2xl p-8 bg-slate-900/80 border border-slate-800">
            <h3 className="text-lg font-semibold text-white mb-6">
              Monthly Churn Rate Trend
            </h3>

            <svg viewBox="0 0 400 200" className="w-full h-52">
              <defs>
                <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#fb7185" />
                  <stop offset="100%" stopColor="#38bdf8" />
                </linearGradient>
              </defs>

              <motion.path
                d={`M0,${200 - churnTrend[0] * 4} ${churnTrend
                  .map((v, i) => `L${i * 55},${200 - v * 4}`)
                  .join(" ")}`}
                fill="none"
                stroke="url(#lineGrad)"
                strokeWidth="3"
                initial={{ pathLength: 0 }}
                animate={isInView ? { pathLength: 1 } : {}}
                transition={{ duration: 1.6 }}
              />

              {churnTrend.map((v, i) => (
                <motion.g
                  key={i}
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : {}}
                  transition={{ delay: 0.8 + i * 0.08 }}
                >
                  <circle cx={i * 55} cy={200 - v * 4} r="4" fill="#38bdf8" />
                  <text
                    x={i * 55}
                    y={200 - v * 4 - 10}
                    textAnchor="middle"
                    className="fill-slate-300 text-xs"
                  >
                    {v}%
                  </text>
                </motion.g>
              ))}
            </svg>

            <p className="text-slate-300 mt-4">
              Churn rate shows a steady decline over time.
            </p>
          </div>
        </div>

        {/* DRIVERS */}
        <div className="rounded-2xl p-8 bg-slate-900/80 border border-slate-800">
          <h3 className="text-lg font-semibold text-white mb-6">
            Churn Driver Impact
          </h3>

          <div className="space-y-4">
            {churnDrivers.map((d, i) => (
              <div key={d.label}>
                <div className="flex justify-between text-sm text-slate-300 mb-1">
                  <span>{d.label}</span>
                  <span>{d.value}%</span>
                </div>
                <div className="h-2 bg-slate-800 rounded-full">
                  <motion.div
                    className="h-full bg-gradient-to-r from-sky-400 to-indigo-500"
                    initial={{ width: 0 }}
                    animate={isInView ? { width: `${d.value}%` } : {}}
                    transition={{ duration: 0.9, delay: i * 0.12 }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
