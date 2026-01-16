"use client"

import { motion } from "framer-motion"
import { personalInfo } from "@/lib/portfolio-data"
import { AnimatedBridge } from "./architectural-svgs"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="py-12 px-6 lg:px-12 border-t border-border relative overflow-hidden">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.05 }}
        transition={{ duration: 1.5 }}
        className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 pointer-events-none"
      >
        <AnimatedBridge className="w-80 h-20 text-foreground/30" />
      </motion.div>

      <div className="mx-auto max-w-6xl relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-serif text-lg text-foreground"
          >
            {personalInfo.name}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-xs tracking-[0.2em] uppercase text-muted-foreground"
          >
            © {currentYear} — Todos los derechos reservados
          </motion.p>

          <motion.a
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            whileHover={{ y: -3 }}
            href="#hero"
            className="text-xs tracking-[0.2em] uppercase text-muted-foreground hover:text-accent transition-colors duration-300"
          >
            Volver arriba
          </motion.a>
        </div>
      </div>
    </footer>
  )
}
