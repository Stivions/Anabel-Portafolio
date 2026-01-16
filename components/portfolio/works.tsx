"use client"

import type React from "react"

import { motion, useInView, AnimatePresence } from "framer-motion"
import { useRef, useState, useCallback } from "react"
import { X, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react"
import { worksData } from "@/lib/portfolio-data"
import { AnimatedWords } from "./animated-text"
import { ParallaxSection } from "./parallax-section"
import { AnimatedBridge } from "./architectural-svgs"

export function Works() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const [hoveredId, setHoveredId] = useState<number | null>(null)

  const selectedWork = selectedIndex !== null ? worksData[selectedIndex] : null

  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) => (prev !== null ? (prev - 1 + worksData.length) % worksData.length : null))
  }, [])

  const handleNext = useCallback(() => {
    setSelectedIndex((prev) => (prev !== null ? (prev + 1) % worksData.length : null))
  }, [])

  // Keyboard navigation
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "ArrowLeft") handlePrev()
      if (e.key === "ArrowRight") handleNext()
      if (e.key === "Escape") setSelectedIndex(null)
    },
    [handlePrev, handleNext],
  )

  return (
    <>
      <section ref={ref} id="trabajos" className="py-32 lg:py-40 px-6 lg:px-12 relative overflow-hidden">
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 0.06 } : {}}
          transition={{ duration: 1.5 }}
          className="absolute left-1/2 -translate-x-1/2 bottom-10 pointer-events-none"
        >
          <AnimatedBridge className="w-96 h-32 text-foreground/30" />
        </motion.div>

        <div className="mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="mb-16"
          >
            <span className="text-xs tracking-[0.4em] uppercase text-muted-foreground">Galería</span>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light text-foreground mt-4">
              <AnimatedWords text="Trabajos Realizados" delay={0.2} />
            </h2>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="w-16 h-px bg-accent mt-8 origin-left"
            />
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {worksData.map((work, index) => (
              <ParallaxSection key={work.id} speed={0.1 * (index % 3)} direction={index % 2 === 0 ? "up" : "down"}>
                <motion.article
                  initial={{ opacity: 0, y: 40 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.1 + index * 0.1 }}
                  onMouseEnter={() => setHoveredId(work.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onClick={() => setSelectedIndex(index)}
                  className="group cursor-pointer"
                >
                  <div className="relative">
                    <motion.div
                      className={`relative aspect-square overflow-hidden ${
                        index % 4 === 0
                          ? "blob-shape-1"
                          : index % 4 === 1
                            ? "blob-shape-2"
                            : index % 4 === 2
                              ? "blob-shape-3"
                              : "blob-shape-4"
                      }`}
                      whileHover={{ scale: 1.02 }}
                      transition={{ duration: 0.4 }}
                    >
                      <motion.img
                        src={work.image}
                        alt={work.title}
                        className="w-full h-full object-cover"
                        animate={{ scale: hoveredId === work.id ? 1.1 : 1 }}
                        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                      />
                      <motion.div
                        className="absolute inset-0 bg-foreground/0"
                        animate={{ backgroundColor: hoveredId === work.id ? "rgba(0,0,0,0.3)" : "rgba(0,0,0,0)" }}
                        transition={{ duration: 0.4 }}
                      />

                      <motion.div
                        className="absolute inset-0 flex items-center justify-center"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: hoveredId === work.id ? 1 : 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="w-12 h-12 rounded-full bg-background/90 flex items-center justify-center">
                          <ArrowUpRight size={20} className="text-foreground" />
                        </div>
                      </motion.div>
                    </motion.div>
                  </div>

                  <div className="mt-4 text-center">
                    <span className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground">
                      {work.category}
                    </span>
                    <h3 className="font-serif text-lg text-foreground mt-1 group-hover:text-accent transition-colors duration-300">
                      {work.title}
                    </h3>
                  </div>
                </motion.article>
              </ParallaxSection>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {selectedWork && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setSelectedIndex(null)}
            onKeyDown={handleKeyDown}
            tabIndex={0}
            className="fixed inset-0 z-50 bg-background/98 backdrop-blur-md flex items-center justify-center p-6 cursor-pointer focus:outline-none"
          >
            {/* Close button */}
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={() => setSelectedIndex(null)}
              className="absolute top-6 right-6 w-12 h-12 flex items-center justify-center border border-border hover:border-accent hover:text-accent transition-colors duration-300 z-10"
              aria-label="Cerrar"
            >
              <X size={20} strokeWidth={1.5} />
            </motion.button>

            {/* Navigation arrows */}
            <motion.button
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              onClick={(e) => {
                e.stopPropagation()
                handlePrev()
              }}
              className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center border border-border hover:border-accent hover:text-accent transition-colors duration-300 bg-background/80"
              aria-label="Anterior"
            >
              <ChevronLeft size={24} strokeWidth={1.5} />
            </motion.button>

            <motion.button
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              onClick={(e) => {
                e.stopPropagation()
                handleNext()
              }}
              className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center border border-border hover:border-accent hover:text-accent transition-colors duration-300 bg-background/80"
              aria-label="Siguiente"
            >
              <ChevronRight size={24} strokeWidth={1.5} />
            </motion.button>

            {/* Content */}
            <motion.div
              key={selectedWork.id}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-5xl w-full flex flex-col lg:flex-row gap-8 items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <motion.div
                className="flex-1 aspect-square max-h-[70vh] overflow-hidden blob-shape-1"
                layoutId={`work-image-${selectedWork.id}`}
              >
                <img
                  src={selectedWork.image || "/placeholder.svg"}
                  alt={selectedWork.title}
                  className="w-full h-full object-cover"
                />
              </motion.div>
              <div className="lg:w-80 space-y-4">
                <span className="text-xs tracking-[0.3em] uppercase text-muted-foreground">
                  {selectedWork.category}
                </span>
                <h3 className="font-serif text-3xl md:text-4xl text-foreground">{selectedWork.title}</h3>
                <div className="w-12 h-px bg-accent" />
                <p className="text-muted-foreground leading-relaxed">{selectedWork.description}</p>
                <div className="pt-4 text-sm text-muted-foreground">
                  {selectedIndex !== null && selectedIndex + 1} / {worksData.length}
                </div>
              </div>
            </motion.div>

            {/* Thumbnail navigation */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
              {worksData.map((work, index) => (
                <button
                  key={work.id}
                  onClick={(e) => {
                    e.stopPropagation()
                    setSelectedIndex(index)
                  }}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    selectedIndex === index ? "bg-accent w-6" : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                  }`}
                  aria-label={`Ver trabajo ${index + 1}`}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
