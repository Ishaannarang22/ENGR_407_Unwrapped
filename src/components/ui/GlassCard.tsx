"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  hoverScale?: boolean;
  glowColor?: string;
}

export function GlassCard({
  children,
  className = "",
  delay = 0,
  hoverScale = true,
  glowColor,
}: GlassCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.3 }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      whileHover={hoverScale ? { scale: 1.02 } : undefined}
      className={`glass-card p-6 ${className}`}
      style={
        glowColor
          ? {
              boxShadow: `0 0 30px ${glowColor}30, inset 0 0 30px ${glowColor}10`,
            }
          : undefined
      }
    >
      {children}
    </motion.div>
  );
}
