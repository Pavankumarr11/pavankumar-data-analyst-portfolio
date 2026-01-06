"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import {
  Mail,
  Linkedin,
  Github,
  ArrowRight,
} from "lucide-react"

export function Contact() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-120px" })

  return (
    <section
      id="contact"
      ref={ref}
      className="relative py-32 px-6 overflow-hidden
      bg-[radial-gradient(ellipse_at_top,_#020617_0%,_#020617_45%,_#020617_100%)]"
    >
      {/* 🌈 Ambient animated glow */}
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

      <div className="relative z-10 max-w-5xl mx-auto text-center">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Let’s Connect
          </h2>

          <p className="text-slate-300 text-lg max-w-3xl mx-auto leading-relaxed">
            I’m a fresher data analyst actively seeking entry-level or internship
            opportunities where I can work on real datasets, learn from experienced teams,
            and contribute meaningful business insights.
          </p>
        </motion.div>

        {/* CONTACT CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">

          {/* EMAIL */}
          <motion.a
            href="mailto:guntojupavankumar@gmail.com"
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            whileHover={{ scale: 1.05, y: -6 }}
            className="group rounded-2xl p-6
            bg-slate-900/80 border border-slate-800
            hover:border-sky-500 transition-all"
          >
            <div className="flex flex-col items-center gap-4">
              <div className="p-4 rounded-xl bg-gradient-to-br from-sky-500 to-indigo-500">
                <Mail className="w-6 h-6 text-white" />
              </div>
              <p className="text-white font-medium">Email</p>
              <p className="text-slate-400 text-sm">
                guntojupavankumar@gmail.com
              </p>
            </div>
          </motion.a>

          {/* LINKEDIN */}
          <motion.a
            href="https://www.linkedin.com/in/pavankumar-guntoju/"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            whileHover={{ scale: 1.05, y: -6 }}
            className="group rounded-2xl p-6
            bg-slate-900/80 border border-slate-800
            hover:border-blue-500 transition-all"
          >
            <div className="flex flex-col items-center gap-4">
              <div className="p-4 rounded-xl bg-gradient-to-br from-blue-500 to-sky-600">
                <Linkedin className="w-6 h-6 text-white" />
              </div>
              <p className="text-white font-medium">LinkedIn</p>
              <p className="text-slate-400 text-sm">
                pavankumar-guntoju
              </p>
            </div>
          </motion.a>

          {/* GITHUB */}
          <motion.a
            href="https://github.com/Pavankumarr11"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
            whileHover={{ scale: 1.05, y: -6 }}
            className="group rounded-2xl p-6
            bg-slate-900/80 border border-slate-800
            hover:border-slate-500 transition-all"
          >
            <div className="flex flex-col items-center gap-4">
              <div className="p-4 rounded-xl bg-gradient-to-br from-slate-600 to-slate-800">
                <Github className="w-6 h-6 text-white" />
              </div>
              <p className="text-white font-medium">GitHub</p>
              <p className="text-slate-400 text-sm">
                Pavankumarr11
              </p>
            </div>
          </motion.a>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="max-w-3xl mx-auto rounded-3xl p-10
          bg-gradient-to-br from-sky-500/10 to-indigo-500/10
          border border-slate-800"
        >
          <h3 className="text-2xl font-semibold text-white mb-4">
            Open to Opportunities
          </h3>

          <p className="text-slate-300 mb-8 leading-relaxed">
            If you’re looking for a motivated fresher who understands analytics,
            business context, and modern tools — I’d love to connect.
          </p>

          <motion.a
            href="mailto:guntojupavankumar@gmail.com"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-2
            px-8 py-4 rounded-xl font-medium
            bg-gradient-to-r from-sky-500 to-indigo-500
            text-white shadow-lg"
          >
            Start a Conversation
            <ArrowRight className="w-5 h-5" />
          </motion.a>
        </motion.div>

        {/* FOOTER */}
        <motion.p
          className="mt-20 text-sm text-slate-400"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.9 }}
        >
          © 2026 Pavankumar Guntoju · Built with Next.js, Tailwind & Framer Motion
        </motion.p>
      </div>
    </section>
  )
}
