"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Layers, Eye, Compass, Sparkles } from "lucide-react"
import { AnimatedWords } from "./animated-text"
import { AnimatedArch } from "./architectural-svgs"

const features = [
  {
    icon: Layers,
    title: "Control Visual",
    description: "Cada elemento posicionado para crear una narrativa visual coherente.",
  },
  {
    icon: Eye,
    title: "Coherencia",
    description: "Un sistema de diseño que refleja precisión y atención al detalle.",
  },
  {
    icon: Compass,
    title: "Navegación",
    description: "Experiencia fluida que guía al visitante de forma natural.",
  },
  {
    icon: Sparkles,
    title: "Impacto",
    description: "Formato digital que crea una impresión memorable y duradera.",
  },
]

export function WhyThisFormat() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="py-32 lg:py-40 px-6 lg:px-12 bg-card relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-warm/30 blob-shape-3 -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-warm/20 blob-shape-4 translate-y-1/2 -translate-x-1/2" />

      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 0.08 } : {}}
        transition={{ duration: 1.5 }}
        className="absolute left-10 top-1/2 -translate-y-1/2 pointer-events-none"
      >
        <AnimatedArch className="w-32 h-24 text-foreground/30" />
      </motion.div>

      <div className="mx-auto max-w-5xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-2xl mx-auto mb-20"
        >
          <span className="text-xs tracking-[0.4em] uppercase text-muted-foreground">Filosofía</span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light text-foreground mt-4 mb-8">
            <AnimatedWords text="¿Por qué este formato?" delay={0.2} />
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
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-muted-foreground leading-relaxed"
          >
            Elegí el formato digital para este portafolio porque ofrece una presentación clara, ordenada y profesional,
            permitiendo controlar de manera precisa la composición, la tipografía y la disposición del contenido.
          </motion.p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              whileHover={{ y: -8 }}
              className="group p-8 bg-background border border-border hover:border-accent/30 transition-all duration-500"
            >
              <motion.div whileHover={{ rotate: 10, scale: 1.1 }} transition={{ duration: 0.3 }}>
                <feature.icon size={24} className="text-accent mb-6" strokeWidth={1.5} />
              </motion.div>
              <h3 className="font-serif text-lg text-foreground mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
