"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Mail, Phone, MapPin } from "lucide-react"
import { personalInfo, contactImages } from "@/lib/portfolio-data"
import { AnimatedWords } from "./animated-text"
import { ParallaxImage } from "./parallax-section"
import { AnimatedArch } from "./architectural-svgs"

const contactLinks = [
  { icon: Mail, label: "Email", value: personalInfo.email, href: `mailto:${personalInfo.email}` },
  { icon: Phone, label: "Teléfono", value: personalInfo.phone, href: `tel:${personalInfo.phone.replace(/\s/g, "")}` },
  { icon: MapPin, label: "Ubicación", value: personalInfo.location, href: "#" },
]

export function Contact() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} id="contacto" className="py-32 lg:py-40 px-6 lg:px-12 bg-card relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-warm/20 blob-shape-1 translate-x-1/3 translate-y-1/3" />

      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 0.06 } : {}}
        transition={{ duration: 1.5 }}
        className="absolute right-1/4 top-10 pointer-events-none"
      >
        <AnimatedArch className="w-40 h-28 text-foreground/30" />
      </motion.div>

      <div className="mx-auto max-w-5xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-8"
          >
            <div>
              <span className="text-xs tracking-[0.4em] uppercase text-muted-foreground">Conectemos</span>
              <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light text-foreground mt-4">
                <AnimatedWords text="Ponte en Contacto" delay={0.2} />
              </h2>
              <motion.div
                initial={{ scaleX: 0 }}
                animate={isInView ? { scaleX: 1 } : {}}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="w-16 h-px bg-accent mt-8 origin-left"
              />
            </div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-muted-foreground leading-relaxed max-w-md"
            >
              Estoy abierta a oportunidades de colaboración, prácticas profesionales y proyectos creativos.
            </motion.p>

            <div className="space-y-4 pt-4">
              {contactLinks.map((link, index) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  whileHover={{ x: 8 }}
                  className="flex items-center gap-4 group py-3"
                >
                  <motion.div
                    whileHover={{ rotate: 10, scale: 1.1 }}
                    className="w-10 h-10 flex items-center justify-center border border-border group-hover:border-accent group-hover:bg-accent/5 transition-all duration-300"
                  >
                    <link.icon
                      size={18}
                      className="text-muted-foreground group-hover:text-accent transition-colors duration-300"
                      strokeWidth={1.5}
                    />
                  </motion.div>
                  <div>
                    <p className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground mb-0.5">{link.label}</p>
                    <p className="text-foreground group-hover:text-accent transition-colors duration-300 text-sm">
                      {link.value}
                    </p>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="relative aspect-square max-w-md mx-auto">
              <motion.div
                className="absolute inset-0 bg-warm blob-shape-3"
                style={{ transform: "scale(1.05) rotate(5deg)" }}
              />
              <div className="relative w-full h-full blob-shape-3 overflow-hidden">
                <ParallaxImage
                  src={contactImages.main || "/placeholder.svg"}
                  alt="Arquitectura urbana"
                  className="w-full h-full"
                  speed={0.2}
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
