"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { biographyData, personalInfo } from "@/lib/portfolio-data"
import { AnimatedWords } from "./animated-text"
import { ParallaxSection } from "./parallax-section"
import { AnimatedBuilding } from "./architectural-svgs"

export function Biography() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} id="biografia" className="py-32 lg:py-40 px-6 lg:px-12 relative overflow-hidden">
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 0.08 } : {}}
        transition={{ duration: 1.5 }}
        className="absolute right-0 top-20 pointer-events-none"
      >
        <AnimatedBuilding className="w-40 h-52 text-foreground/30" />
      </motion.div>

      <div className="mx-auto max-w-6xl">
        <div className="grid lg:grid-cols-5 gap-16 lg:gap-20 items-center">
          <ParallaxSection speed={0.2} className="lg:col-span-2 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="relative aspect-square max-w-sm mx-auto">
                <motion.div className="absolute inset-0 bg-warm blob-animate" style={{ transform: "scale(1.05)" }} />
                <div className="relative w-full h-full blob-animate overflow-hidden">
                  <img
                    src={biographyData.image || "/placeholder.svg"}
                    alt={personalInfo.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </motion.div>
          </ParallaxSection>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-3 space-y-8"
          >
            <div className="space-y-4">
              <motion.span
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="text-xs tracking-[0.4em] uppercase text-muted-foreground"
              >
                Sobre mí
              </motion.span>
              <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light text-foreground">
                <AnimatedWords text="Biografía" delay={0.5} />
              </h2>
            </div>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="w-16 h-px bg-accent origin-left"
            />

            <div className="space-y-5 text-muted-foreground leading-relaxed">
              {biographyData.paragraphs.map((paragraph, index) => (
                <motion.p
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.6 + index * 0.15 }}
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 1 }}
              className="flex flex-wrap gap-2 pt-4"
            >
              {biographyData.tags.map((tag, index) => (
                <motion.span
                  key={tag}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: 1.1 + index * 0.1 }}
                  whileHover={{ scale: 1.05, backgroundColor: "var(--accent)", color: "var(--accent-foreground)" }}
                  className="px-4 py-2 text-xs tracking-wider border border-border text-muted-foreground transition-all duration-300 cursor-default"
                >
                  {tag}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
