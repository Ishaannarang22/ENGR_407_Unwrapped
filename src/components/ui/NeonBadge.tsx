"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface NeonBadgeProps {
  children: ReactNode;
  color?: "pink" | "blue" | "green" | "yellow" | "orange" | "purple";
  className?: string;
  delay?: number;
  animate?: boolean;
}

const colorMap = {
  pink: { bg: "#FF10F0", shadow: "#FF10F0" },
  blue: { bg: "#00D4FF", shadow: "#00D4FF" },
  green: { bg: "#39FF14", shadow: "#39FF14" },
  yellow: { bg: "#FFFF00", shadow: "#FFFF00" },
  orange: { bg: "#FF6B35", shadow: "#FF6B35" },
  purple: { bg: "#BF40FF", shadow: "#BF40FF" },
};

export function NeonBadge({
  children,
  color = "pink",
  className = "",
  delay = 0,
  animate = true,
}: NeonBadgeProps) {
  const { bg, shadow } = colorMap[color];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: false }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ scale: 1.05 }}
      className={`inline-flex items-center px-4 py-2 rounded-full font-bold text-black ${className}`}
      style={{
        background: bg,
        boxShadow: animate
          ? `0 0 10px ${shadow}, 0 0 20px ${shadow}40, 0 0 30px ${shadow}20`
          : `0 0 10px ${shadow}40`,
      }}
    >
      {children}
    </motion.div>
  );
}
