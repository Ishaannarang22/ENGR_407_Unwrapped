"use client";

import { motion } from "framer-motion";

interface FloatingShapeProps {
  className?: string;
  size?: number;
  color?: string;
  shape?: "circle" | "square" | "triangle" | "blob" | "star";
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
}

export function FloatingShape({
  className = "",
  size = 100,
  color = "#FF10F0",
  shape = "circle",
  delay = 0,
  duration = 6,
  x = 0,
  y = 0,
}: FloatingShapeProps) {
  const getShape = () => {
    switch (shape) {
      case "circle":
        return (
          <div
            className="rounded-full"
            style={{
              width: size,
              height: size,
              background: `radial-gradient(circle, ${color}80, ${color}20)`,
              boxShadow: `0 0 ${size / 2}px ${color}40`,
            }}
          />
        );
      case "square":
        return (
          <div
            className="rounded-lg"
            style={{
              width: size,
              height: size,
              background: `linear-gradient(135deg, ${color}80, ${color}20)`,
              boxShadow: `0 0 ${size / 2}px ${color}40`,
            }}
          />
        );
      case "triangle":
        return (
          <div
            style={{
              width: 0,
              height: 0,
              borderLeft: `${size / 2}px solid transparent`,
              borderRight: `${size / 2}px solid transparent`,
              borderBottom: `${size}px solid ${color}60`,
              filter: `drop-shadow(0 0 ${size / 4}px ${color})`,
            }}
          />
        );
      case "blob":
        return (
          <svg viewBox="0 0 200 200" width={size} height={size}>
            <path
              fill={`${color}60`}
              d="M44.7,-76.4C58.8,-69.2,71.8,-59.1,79.6,-45.8C87.4,-32.6,90,-16.3,88.5,-0.9C87,14.6,81.4,29.2,73.1,42.2C64.8,55.2,53.8,66.7,40.5,74.1C27.2,81.6,11.6,85,-3.8,90.6C-19.2,96.2,-38.4,104,-52.9,98.2C-67.4,92.4,-77.2,73,-82.3,54.1C-87.4,35.2,-87.9,17.6,-85.6,1.3C-83.3,-15,-78.2,-30,-69.7,-42.7C-61.2,-55.4,-49.3,-65.8,-36,-73.1C-22.7,-80.4,-8,-84.6,4.8,-92.9C17.5,-101.2,30.6,-113.6,44.7,-76.4Z"
              transform="translate(100 100)"
              style={{ filter: `drop-shadow(0 0 ${size / 4}px ${color})` }}
            />
          </svg>
        );
      case "star":
        return (
          <svg viewBox="0 0 24 24" width={size} height={size}>
            <path
              fill={color}
              d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
              style={{ filter: `drop-shadow(0 0 ${size / 4}px ${color})` }}
            />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <motion.div
      className={`absolute pointer-events-none ${className}`}
      style={{ left: `${x}%`, top: `${y}%` }}
      animate={{
        y: [0, -20, 0],
        x: [0, 10, 0],
        rotate: [0, 10, -10, 0],
        scale: [1, 1.05, 1],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      {getShape()}
    </motion.div>
  );
}

export function Sparkle({
  x,
  y,
  size = 20,
  color = "#FFFF00",
  delay = 0,
}: {
  x: number;
  y: number;
  size?: number;
  color?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ left: `${x}%`, top: `${y}%` }}
      animate={{
        scale: [0, 1, 0],
        rotate: [0, 180, 360],
        opacity: [0, 1, 0],
      }}
      transition={{
        duration: 2,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      <svg viewBox="0 0 24 24" width={size} height={size}>
        <path
          fill={color}
          d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z"
          style={{ filter: `drop-shadow(0 0 ${size / 2}px ${color})` }}
        />
      </svg>
    </motion.div>
  );
}
