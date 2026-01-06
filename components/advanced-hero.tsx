"use client"

import { motion } from "framer-motion"
import { ArrowRight, Download, ChevronDown } from "lucide-react"
import Image from "next/image"

export function AdvancedHero() {
  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    })
  }

  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden
      bg-[radial-gradient(ellipse_at_top,_#0f172a_0%,_#020617_45%,_#020617_100%)]"
    >
      {/* 🌈 Animated background glow (NO click blocking) */}
      <motion.div
        className="absolute inset-0 opacity-40 pointer-events-none"
        animate={{
          background: [
            "radial-gradient(circle at 20% 40%, rgba(56,189,248,0.18), transparent 45%)",
            "radial-gradient(circle at 80% 60%, rgba(99,102,241,0.18), transparent 45%)",
            "radial-gradient(circle at 20% 40%, rgba(56,189,248,0.18), transparent 45%)",
          ],
        }}
        transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

        {/* LEFT CONTENT */}
        <div className="text-center md:text-left">

          <motion.p
            className="text-sm tracking-widest uppercase text-sky-400 mb-4"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Data Analyst · AI-Driven Insights
          </motion.p>

          <motion.h1
            className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            Pavankumar <br className="hidden md:block" />
            <span className="text-sky-400">Guntoju</span>
          </motion.h1>

          <motion.p
            className="text-lg md:text-xl text-slate-300 max-w-xl mb-10 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
          >
            I transform complex data into clear business decisions using analytics,
            dashboards, and AI-assisted insights.
          </motion.p>

          {/* CTA BUTTONS */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            {/* VIEW PROJECTS */}
            <motion.button
              onClick={scrollToProjects}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl
              bg-gradient-to-r from-sky-500 to-indigo-500
              text-white font-semibold shadow-lg shadow-sky-500/30"
            >
              View Projects
              <ArrowRight className="w-4 h-4" />
            </motion.button>

            {/* RESUME */}
            <motion.a
              href="https://drive.google.com/file/d/1ZIQ0yrlbQMVw8jQ22mq5G3bfjiCx1X6_/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl
              border border-slate-600 text-slate-200
              hover:bg-slate-800/60 transition"
            >
              <Download className="w-4 h-4" />
              Download Resume
            </motion.a>
          </motion.div>
        </div>

        {/* RIGHT IMAGE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative mx-auto"
        >
          <div
            className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden
            ring-4 ring-sky-500/30 shadow-xl shadow-indigo-500/30"
          >
            <Image
              src="/images/design-mode/WhatsApp_Image_2025-05-05_at_09.06.27_8493f4bb-Photoroom_ecorl1.png"
              alt="Pavankumar Guntoju"
              fill
              className="object-cover"
              priority
            />
          </div>
        </motion.div>
      </div>

      {/* SCROLL INDICATOR */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-400 pointer-events-none"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <ChevronDown className="w-6 h-6" />
      </motion.div>
    </section>
  )
}
