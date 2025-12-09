"use client";

import { motion } from "framer-motion";

// Floating confetti/shapes for title slide
export function TitleFloatingElements() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Floating blobs */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: Math.random() * 150 + 50,
            height: Math.random() * 150 + 50,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            background: `radial-gradient(circle, ${
              ["#FF10F0", "#00D4FF", "#39FF14", "#FFFF00", "#BF40FF"][i % 5]
            }60, transparent)`,
          }}
          animate={{
            x: [0, Math.random() * 40 - 20, 0],
            y: [0, Math.random() * 40 - 20, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: Math.random() * 4 + 4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.3,
          }}
        />
      ))}
      {/* Sparkles */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={`sparkle-${i}`}
          className="absolute"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            scale: [0, 1, 0],
            rotate: [0, 180, 360],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.2,
          }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24">
            <path
              fill="#FFFF00"
              d="M12 0L14 9L24 12L14 14L12 24L10 14L0 12L10 9L12 0Z"
              style={{ filter: "drop-shadow(0 0 10px #FFFF00)" }}
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}

// Floating tools for tailgate slide
export function TailgateFloatingElements() {
  const tools = ["🔨", "🔩", "🪚", "🪛", "🔧", "📏"];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {tools.map((tool, i) => (
        <motion.div
          key={i}
          className="absolute text-4xl md:text-6xl"
          style={{
            left: `${(i * 16) + Math.random() * 10}%`,
            top: `${Math.random() * 80 + 10}%`,
            filter: "drop-shadow(0 0 10px #FF10F0)",
          }}
          animate={{
            y: [0, -30, 0],
            rotate: [0, 15, -15, 0],
          }}
          transition={{
            duration: 4 + i,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.5,
          }}
        >
          {tool}
        </motion.div>
      ))}
      {/* Trophy sparkles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={`trophy-sparkle-${i}`}
          className="absolute"
          style={{
            left: `${50 + Math.random() * 30 - 15}%`,
            top: `${30 + Math.random() * 20}%`,
          }}
          animate={{
            scale: [0, 1.2, 0],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            delay: i * 0.3,
          }}
        >
          <span className="text-2xl">✨</span>
        </motion.div>
      ))}
    </div>
  );
}

// Floating flames and money for crash & burn slide
export function FireFloatingElements() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Flames */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-4xl md:text-6xl animate-flame"
          style={{
            left: `${i * 12 + 5}%`,
            bottom: "5%",
            filter: "drop-shadow(0 0 20px #FF6B35)",
          }}
          animate={{
            y: [0, -20, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 0.5 + Math.random() * 0.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.1,
          }}
        >
          🔥
        </motion.div>
      ))}
      {/* Flying money */}
      {[...Array(10)].map((_, i) => (
        <motion.div
          key={`money-${i}`}
          className="absolute text-3xl md:text-4xl"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -100, -200],
            x: [0, Math.random() * 100 - 50],
            rotate: [0, 360],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeOut",
            delay: i * 0.4,
          }}
        >
          💵
        </motion.div>
      ))}
      {/* Chaotic arrows */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={`arrow-${i}`}
          className="absolute text-3xl"
          style={{
            left: `${Math.random() * 80 + 10}%`,
            top: `${Math.random() * 80 + 10}%`,
            color: i % 2 === 0 ? "#39FF14" : "#FF3131",
            textShadow: `0 0 10px ${i % 2 === 0 ? "#39FF14" : "#FF3131"}`,
          }}
          animate={{
            y: i % 2 === 0 ? [0, -30, 0] : [0, 30, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 1,
            repeat: Infinity,
            delay: i * 0.2,
          }}
        >
          {i % 2 === 0 ? "↑" : "↓"}
        </motion.div>
      ))}
    </div>
  );
}

// Floating UI elements for Surge slide
export function HolographicFloatingElements() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Floating charts */}
      {[...Array(4)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute opacity-30"
          style={{
            left: `${i * 25 + 5}%`,
            top: `${Math.random() * 60 + 20}%`,
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            delay: i * 0.5,
          }}
        >
          <svg width="80" height="60" viewBox="0 0 80 60">
            <rect x="5" y="30" width="10" height="25" fill="#00D4FF" opacity="0.6" />
            <rect x="20" y="20" width="10" height="35" fill="#BF40FF" opacity="0.6" />
            <rect x="35" y="10" width="10" height="45" fill="#FF10F0" opacity="0.6" />
            <rect x="50" y="25" width="10" height="30" fill="#00D4FF" opacity="0.6" />
            <rect x="65" y="15" width="10" height="40" fill="#39FF14" opacity="0.6" />
          </svg>
        </motion.div>
      ))}
      {/* Triangle light rays */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={`ray-${i}`}
          className="absolute"
          style={{
            left: `${i * 18}%`,
            top: 0,
            width: 0,
            height: 0,
            borderLeft: "20px solid transparent",
            borderRight: "20px solid transparent",
            borderTop: `150px solid ${["#00D4FF", "#BF40FF", "#FF10F0"][i % 3]}20`,
          }}
          animate={{
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: i * 0.4,
          }}
        />
      ))}
    </div>
  );
}

// Floating bubbles and badges for skills slide
export function BubblesFloatingElements() {
  const colors = ["#FF10F0", "#00D4FF", "#39FF14", "#FFFF00", "#BF40FF"];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Bubbles */}
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: Math.random() * 80 + 20,
            height: Math.random() * 80 + 20,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            background: `radial-gradient(circle at 30% 30%, ${colors[i % 5]}80, ${colors[i % 5]}20)`,
            border: `2px solid ${colors[i % 5]}60`,
          }}
          animate={{
            y: [0, -30, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.2,
          }}
        />
      ))}
    </div>
  );
}

// Lightning and caffeine for vibe slide
export function VibeFloatingElements() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Lightning bolts */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-6xl md:text-8xl animate-lightning"
          style={{
            left: `${i * 18 + 5}%`,
            top: `${Math.random() * 60 + 10}%`,
            filter: "drop-shadow(0 0 20px #FFFF00)",
            animationDelay: `${i * 0.5}s`,
          }}
        >
          ⚡
        </motion.div>
      ))}
      {/* Caffeine molecules (coffee cups) */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={`coffee-${i}`}
          className="absolute text-3xl md:text-4xl"
          style={{
            left: `${Math.random() * 80 + 10}%`,
            top: `${Math.random() * 80 + 10}%`,
          }}
          animate={{
            rotate: [0, 10, -10, 0],
            y: [0, -15, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: i * 0.3,
          }}
        >
          ☕
        </motion.div>
      ))}
    </div>
  );
}

// Particles for final slide
export function SpotlightParticles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(30)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: Math.random() * 4 + 2,
            height: Math.random() * 4 + 2,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            background: ["#FF10F0", "#00D4FF", "#39FF14", "#FFFF00"][i % 4],
            boxShadow: `0 0 ${Math.random() * 10 + 5}px ${
              ["#FF10F0", "#00D4FF", "#39FF14", "#FFFF00"][i % 4]
            }`,
          }}
          animate={{
            y: [0, -50, 0],
            x: [0, Math.random() * 30 - 15, 0],
            opacity: [0.2, 0.8, 0.2],
          }}
          transition={{
            duration: Math.random() * 5 + 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.2,
          }}
        />
      ))}
    </div>
  );
}
