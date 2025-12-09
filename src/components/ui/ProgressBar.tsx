"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface ProgressBarProps {
  value: number;
  max?: number;
  color?: "pink" | "blue" | "green" | "yellow" | "orange" | "purple";
  label?: string;
  className?: string;
  delay?: number;
}

const colorMap = {
  pink: "linear-gradient(90deg, #FF10F0, #FF69B4)",
  blue: "linear-gradient(90deg, #00D4FF, #0099FF)",
  green: "linear-gradient(90deg, #39FF14, #00FF00)",
  yellow: "linear-gradient(90deg, #FFFF00, #FFD700)",
  orange: "linear-gradient(90deg, #FF6B35, #FF8C00)",
  purple: "linear-gradient(90deg, #BF40FF, #9400D3)",
};

const glowMap = {
  pink: "#FF10F0",
  blue: "#00D4FF",
  green: "#39FF14",
  yellow: "#FFFF00",
  orange: "#FF6B35",
  purple: "#BF40FF",
};

export function ProgressBar({
  value,
  max = 100,
  color = "pink",
  label,
  className = "",
  delay = 0,
}: ProgressBarProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.5 });
  const percentage = Math.min((value / max) * 100, 100);

  return (
    <div ref={ref} className={`w-full ${className}`}>
      {label && (
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
          transition={{ duration: 0.4, delay }}
          className="text-sm font-medium mb-2 text-white/80"
        >
          {label}
        </motion.div>
      )}
      <div className="h-4 bg-white/10 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{
            background: colorMap[color],
            boxShadow: `0 0 20px ${glowMap[color]}80`,
          }}
          initial={{ width: 0 }}
          animate={isInView ? { width: `${percentage}%` } : { width: 0 }}
          transition={{ duration: 1, delay: delay + 0.2, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}
