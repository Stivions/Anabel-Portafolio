"use client"

import { motion } from "framer-motion"

export function AnimatedColumn({ className = "" }: { className?: string }) {
  return (
    <motion.svg
      viewBox="0 0 60 120"
      className={className}
      initial={{ opacity: 0, pathLength: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
    >
      {/* Capital */}
      <motion.path
        d="M10 10 L50 10 L55 20 L5 20 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.5"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
      />
      {/* Volutes */}
      <motion.path
        d="M5 15 Q0 15 0 10 Q0 5 5 5"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.5"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.5 }}
      />
      <motion.path
        d="M55 15 Q60 15 60 10 Q60 5 55 5"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.5"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.5 }}
      />
      {/* Shaft */}
      <motion.rect
        x="15"
        y="20"
        width="30"
        height="85"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.5"
        initial={{ pathLength: 0, scaleY: 0 }}
        whileInView={{ pathLength: 1, scaleY: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, delay: 0.8 }}
        style={{ transformOrigin: "center top" }}
      />
      {/* Fluting lines */}
      {[20, 25, 30, 35, 40].map((x, i) => (
        <motion.line
          key={i}
          x1={x}
          y1="25"
          x2={x}
          y2="100"
          stroke="currentColor"
          strokeWidth="0.3"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 1 + i * 0.1 }}
        />
      ))}
      {/* Base */}
      <motion.path
        d="M10 105 L50 105 L55 115 L5 115 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.5"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 1.5 }}
      />
    </motion.svg>
  )
}

export function AnimatedArch({ className = "" }: { className?: string }) {
  return (
    <motion.svg viewBox="0 0 100 80" className={className}>
      {/* Main arch */}
      <motion.path
        d="M10 80 L10 35 Q10 10 50 10 Q90 10 90 35 L90 80"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.8"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 2, ease: "easeInOut" }}
      />
      {/* Inner arch */}
      <motion.path
        d="M20 80 L20 40 Q20 20 50 20 Q80 20 80 40 L80 80"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.5"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, delay: 0.5 }}
      />
      {/* Keystone */}
      <motion.path
        d="M45 10 L50 5 L55 10 L55 20 L45 20 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.5"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 1.5 }}
      />
      {/* Stone blocks */}
      {[25, 35, 45, 55, 65, 75].map((angle, i) => (
        <motion.rect
          key={i}
          x={15 + i * 12}
          y="70"
          width="10"
          height="8"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.3"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.5 }}
          viewport={{ once: true }}
          transition={{ delay: 2 + i * 0.1 }}
        />
      ))}
    </motion.svg>
  )
}

export function AnimatedBuilding({ className = "" }: { className?: string }) {
  return (
    <motion.svg viewBox="0 0 80 100" className={className}>
      {/* Main building structure */}
      <motion.rect
        x="15"
        y="20"
        width="50"
        height="80"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.5"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5 }}
      />
      {/* Roof/top */}
      <motion.path
        d="M15 20 L40 5 L65 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.5"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.5 }}
      />
      {/* Windows - animated grid */}
      {[30, 45, 60, 75, 90].map((y, yi) =>
        [22, 37, 52].map((x, xi) => (
          <motion.rect
            key={`${yi}-${xi}`}
            x={x}
            y={y}
            width="8"
            height="10"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.3"
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 0.6, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 1 + yi * 0.1 + xi * 0.05 }}
          />
        )),
      )}
      {/* Door */}
      <motion.path
        d="M35 100 L35 85 Q40 80 45 85 L45 100"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.5"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 1.8 }}
      />
    </motion.svg>
  )
}

export function AnimatedBridge({ className = "" }: { className?: string }) {
  return (
    <motion.svg viewBox="0 0 150 60" className={className}>
      {/* Main cables */}
      <motion.path
        d="M0 50 Q37.5 10 75 50 Q112.5 10 150 50"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.8"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 2, ease: "easeInOut" }}
      />
      {/* Road */}
      <motion.line
        x1="0"
        y1="50"
        x2="150"
        y2="50"
        stroke="currentColor"
        strokeWidth="1"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, delay: 0.5 }}
      />
      {/* Towers */}
      <motion.line
        x1="37.5"
        y1="10"
        x2="37.5"
        y2="55"
        stroke="currentColor"
        strokeWidth="1.5"
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 1 }}
        style={{ transformOrigin: "bottom" }}
      />
      <motion.line
        x1="112.5"
        y1="10"
        x2="112.5"
        y2="55"
        stroke="currentColor"
        strokeWidth="1.5"
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 1.2 }}
        style={{ transformOrigin: "bottom" }}
      />
      {/* Vertical cables */}
      {[15, 25, 50, 60, 90, 100, 125, 135].map((x, i) => (
        <motion.line
          key={i}
          x1={x}
          y1={x < 75 ? 50 - Math.abs(37.5 - x) * 0.8 : 50 - Math.abs(112.5 - x) * 0.8}
          x2={x}
          y2="50"
          stroke="currentColor"
          strokeWidth="0.3"
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1.5 + i * 0.1 }}
          style={{ transformOrigin: "bottom" }}
        />
      ))}
    </motion.svg>
  )
}
