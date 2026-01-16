"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import { ChevronDown } from "lucide-react"
import { heroImages, personalInfo } from "@/lib/portfolio-data"
import { AnimatedText } from "./animated-text"
import { AnimatedColumn, AnimatedArch } from "./architectural-svgs"

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2])
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "100%"])

  const firstName = personalInfo.name.split(" ").slice(0, 2).join(" ")
  const lastName = personalInfo.name.split(" ").slice(2).join(" ")

  return (
    <section ref={ref} id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <motion.div style={{ y, scale }} className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-foreground/50 z-10" />
        <img src={heroImages.main || "/placeholder.svg"} alt={heroImages.alt} className="w-full h-full object-cover" />
      </motion.div>

      <div className="absolute inset-0 z-10 overflow-hidden pointer-events-none">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.15 }}
          transition={{ duration: 2 }}
          className="absolute top-20 right-10 md:right-20"
        >
          <AnimatedColumn className="w-16 h-32 md:w-20 md:h-40 text-primary-foreground/50" />
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.12 }}
          transition={{ duration: 2, delay: 0.5 }}
          className="absolute bottom-32 left-10 md:left-20"
        >
          <AnimatedArch className="w-24 h-20 md:w-32 md:h-24 text-primary-foreground/50" />
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.1 }}
          transition={{ duration: 2 }}
          className="absolute top-40 left-10 w-64 h-64 bg-primary-foreground blob-shape-1 animate-float"
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.08 }}
          transition={{ duration: 2, delay: 0.5 }}
          className="absolute bottom-60 right-20 w-48 h-48 bg-primary-foreground blob-shape-2 animate-float-delayed"
        />
      </div>

      <motion.div style={{ opacity, y: textY }} className="relative z-20 text-center px-6 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8"
        >
          <span className="inline-block px-6 py-2 border border-primary-foreground/30 text-primary-foreground/80 text-xs tracking-[0.4em] uppercase">
            Portafolio
          </span>
        </motion.div>

        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-light text-primary-foreground mb-6 leading-[0.9] tracking-tight">
          <AnimatedText text={firstName} delay={0.3} staggerDelay={0.05} />
          <br />
          <span className="text-primary-foreground/60">
            <AnimatedText text={lastName} delay={0.8} staggerDelay={0.05} />
          </span>
        </h1>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 1.4 }}
          className="w-24 h-px bg-primary-foreground/40 mx-auto mb-6 origin-center"
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.6 }}
          className="text-primary-foreground/70 text-lg md:text-xl tracking-wide"
        >
          {personalInfo.title} · {personalInfo.university}
        </motion.p>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 2 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20"
      >
        <motion.a
          href="#biografia"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2.5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
          className="flex flex-col items-center gap-3 text-primary-foreground/50 hover:text-primary-foreground transition-colors duration-500"
        >
          <span className="text-[10px] tracking-[0.3em] uppercase">Explorar</span>
          <ChevronDown size={18} strokeWidth={1} />
        </motion.a>
      </motion.div>
    </section>
  )
}
