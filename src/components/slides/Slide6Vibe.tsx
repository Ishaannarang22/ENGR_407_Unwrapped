"use client";

import { motion } from "framer-motion";
import { SlideWrapper } from "../ui/SlideWrapper";
import { GradientBackground } from "../backgrounds/GradientBackground";
import { VibeFloatingElements } from "../backgrounds/FloatingElements";
import { GlassCard } from "../ui/GlassCard";
import { AnimatedText } from "../ui/AnimatedText";
import { NeonBadge } from "../ui/NeonBadge";

interface SlideProps {
  audioSrc?: string;
}

export function Slide6Vibe({ audioSrc }: SlideProps) {
  return (
    <SlideWrapper id="vibe" audioSrc={audioSrc}>
      <GradientBackground variant="vibe" />
      <VibeFloatingElements />

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto py-8">
        <AnimatedText variant="zoom" className="mb-4">
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black text-glow-green">
            VIBE CHECK
          </h2>
        </AnimatedText>

        {/* Main Vibe */}
        <motion.div
          initial={{ scale: 0.5, opacity: 0, rotate: -10 }}
          whileInView={{ scale: 1, opacity: 1, rotate: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8, delay: 0.3, type: "spring" }}
          className="mb-8"
        >
          <GlassCard className="inline-block px-8 py-8" glowColor="#39FF14">
            <h3 className="text-2xl md:text-4xl lg:text-5xl font-black mb-4">
              <span className="text-white">My Founder Vibe 2025:</span>
            </h3>
            <motion.div
              animate={{
                textShadow: [
                  "0 0 20px #39FF14, 0 0 40px #39FF14",
                  "0 0 40px #00D4FF, 0 0 80px #00D4FF",
                  "0 0 20px #FF10F0, 0 0 40px #FF10F0",
                  "0 0 20px #39FF14, 0 0 40px #39FF14",
                ],
              }}
              transition={{ duration: 4, repeat: Infinity }}
              className="text-4xl md:text-6xl lg:text-7xl font-black"
              style={{
                background: "linear-gradient(135deg, #39FF14, #00D4FF, #FF10F0)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              &quot;Work Hard Play Hard&quot;
            </motion.div>
            <p className="text-lg md:text-xl text-white/70 mt-4">(ft. The Last 3 Weeks)</p>
          </GlassCard>
        </motion.div>

        {/* Genre Badge */}
        <AnimatedText delay={0.8} className="mb-8">
          <div className="flex flex-wrap justify-center gap-4">
            <NeonBadge color="purple" className="text-lg md:text-xl">
              Entrepreneurial Genre:
            </NeonBadge>
            <NeonBadge color="blue" className="text-lg md:text-xl">
              Chaotic Good Tech Startup Energy
            </NeonBadge>
          </div>
        </AnimatedText>

        {/* Powered By */}
        <AnimatedText delay={1}>
          <GlassCard className="inline-block" glowColor="#FFFF00">
            <div className="text-lg md:text-xl">
              <span className="text-neon-yellow font-bold">Powered by:</span>
            </div>
            <div className="text-base md:text-lg text-white/80 mt-2">
              too many skipped assignments + too much caffeine ☕
            </div>
          </GlassCard>
        </AnimatedText>

        {/* Animated Icons */}
        <motion.div
          className="flex justify-center gap-8 mt-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: false }}
          transition={{ delay: 1.2 }}
        >
          {["⚡", "🚀", "💪", "🔥", "⚡"].map((emoji, i) => (
            <motion.span
              key={i}
              className="text-4xl md:text-5xl"
              animate={{
                y: [0, -20, 0],
                rotate: [0, 10, -10, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                delay: i * 0.2,
              }}
            >
              {emoji}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </SlideWrapper>
  );
}
