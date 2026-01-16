"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { GraduationCap, Code, Building2 } from "lucide-react"
import { educationData } from "@/lib/portfolio-data"
import { AnimatedWords } from "./animated-text"
import { ParallaxSection } from "./parallax-section"
import { AnimatedBuilding } from "./architectural-svgs"

const iconMap: Record<string, typeof GraduationCap> = {
  "Técnico en Desarrollo Web y Ciberseguridad": Code,
  Medicina: GraduationCap,
  Arquitectura: Building2,
}

export function Education() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} id="educacion" className="py-32 lg:py-40 px-6 lg:px-12 relative overflow-hidden">
      <div className="absolute top-20 right-0 w-80 h-80 bg-warm/20 blob-shape-2 translate-x-1/2" />

      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 0.08 } : {}}
        transition={{ duration: 1.5 }}
        className="absolute left-10 bottom-20 pointer-events-none"
      >
        <AnimatedBuilding className="w-24 h-32 text-foreground/30" />
      </motion.div>

      <div className="mx-auto max-w-5xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-xs tracking-[0.4em] uppercase text-muted-foreground">Formación</span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light text-foreground mt-4 mb-8">
            <AnimatedWords text="Educación" delay={0.2} />
          </h2>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="w-16 h-px bg-accent mx-auto mb-8"
          />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-muted-foreground leading-relaxed"
          >
            Una trayectoria interdisciplinar que combina tecnología, ciencias de la salud y arquitectura.
          </motion.p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {educationData.map((edu, index) => {
            const Icon = iconMap[edu.field] || GraduationCap
            return (
              <ParallaxSection key={edu.field} speed={0.05 * (index + 1)} direction={index % 2 === 0 ? "up" : "down"}>
                <motion.article
                  initial={{ opacity: 0, y: 40 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.2 + index * 0.15 }}
                  whileHover={{ y: -8, boxShadow: "0 20px 40px -15px rgba(0,0,0,0.1)" }}
                  className="group relative p-8 border border-border hover:border-accent/30 bg-card transition-all duration-500 h-full"
                >
                  <motion.div whileHover={{ rotate: -10, scale: 1.1 }} transition={{ duration: 0.3 }}>
                    <Icon size={24} className="text-accent mb-6" strokeWidth={1.5} />
                  </motion.div>

                  <h3 className="font-serif text-lg text-foreground mb-2">{edu.field}</h3>
                  <p className="text-sm text-muted-foreground mb-1">{edu.institution}</p>
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                    className="text-xs tracking-[0.2em] uppercase text-accent"
                  >
                    {edu.period}
                  </motion.span>

                  <motion.div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-accent/0 group-hover:border-accent/30 transition-all duration-500" />
                </motion.article>
              </ParallaxSection>
            )
          })}
        </div>
      </div>
    </section>
  )
}
