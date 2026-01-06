"use client"

import { motion } from "framer-motion"
import { ReactNode } from "react"

type ScrollRevealProps = {
  children: ReactNode
  delay?: number
  y?: number
}

export function ScrollReveal({
  children,
  delay = 0,
  y = 40,
}: ScrollRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-120px" }}
      transition={{
        duration: 0.8,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  )
}
