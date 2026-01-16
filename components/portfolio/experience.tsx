"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { experienceData } from "@/lib/portfolio-data"
import { AnimatedWords } from "./animated-text"
import { AnimatedColumn } from "./architectural-svgs"

export function Experience() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} id="experiencia" className="py-32 lg:py-40 px-6 lg:px-12 bg-card relative overflow-hidden">
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 0.06 } : {}}
        transition={{ duration: 1.5 }}
        className="absolute right-10 top-20 pointer-events-none"
      >
        <AnimatedColumn className="w-16 h-32 text-foreground/30" />
      </motion.div>

      <div className="mx-auto max-w-4xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-xs tracking-[0.4em] uppercase text-muted-foreground">Trayectoria</span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light text-foreground mt-4">
            <AnimatedWords text="Experiencia" delay={0.2} />
          </h2>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="w-16 h-px bg-accent mx-auto mt-8"
          />
        </motion.div>

        <div className="space-y-8">
          {experienceData.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.15 }}
              className="relative"
            >
              {index < experienceData.length - 1 && (
                <motion.div
                  initial={{ scaleY: 0 }}
                  animate={isInView ? { scaleY: 1 } : {}}
                  transition={{ duration: 0.8, delay: 0.5 + index * 0.15 }}
                  className="absolute left-8 top-full w-px h-8 bg-accent/30 origin-top hidden md:block"
                />
              )}

              <motion.div
                whileHover={{ x: 8, boxShadow: "0 10px 40px -10px rgba(0,0,0,0.1)" }}
                transition={{ duration: 0.3 }}
                className="p-8 border border-border hover:border-accent/30 bg-background transition-all duration-500"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
                  <div>
                    <h3 className="font-serif text-xl text-foreground">{exp.title}</h3>
                    <p className="text-sm text-muted-foreground">{exp.organization}</p>
                  </div>
                  <motion.span
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.4, delay: 0.4 + index * 0.15 }}
                    className="text-xs tracking-[0.2em] uppercase text-accent px-3 py-1 border border-accent/30"
                  >
                    {exp.period}
                  </motion.span>
                </div>
                <p className="text-muted-foreground leading-relaxed">{exp.description}</p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
