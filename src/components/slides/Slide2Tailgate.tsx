"use client";

import { motion } from "framer-motion";
import { SlideWrapper } from "../ui/SlideWrapper";
import { GradientBackground } from "../backgrounds/GradientBackground";
import { TailgateFloatingElements } from "../backgrounds/FloatingElements";
import { GlassCard } from "../ui/GlassCard";
import { AnimatedText } from "../ui/AnimatedText";
import { NeonBadge } from "../ui/NeonBadge";

interface SlideProps {
  audioSrc?: string;
  audioStartTime?: number;
}

export function Slide2Tailgate({ audioSrc, audioStartTime }: SlideProps) {
  const stats = [
    { label: "Minutes Spent", value: "1,014", color: "pink" as const },
    { label: "Play-Testers", value: "88", color: "blue" as const },
    { label: "Redesigns", value: "6", color: "green" as const },
    { label: "Nails Used", value: "4", color: "yellow" as const },
  ];

  return (
    <SlideWrapper id="tailgate" audioSrc={audioSrc} audioStartTime={audioStartTime}>
      <GradientBackground variant="tailgate" />
      <TailgateFloatingElements />

      <div className="relative z-10 text-center px-4 max-w-6xl mx-auto py-8">
        <AnimatedText variant="zoom" className="mb-6">
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black text-glow-orange">
            PROJECT 1: TAILGATE GAME
          </h2>
        </AnimatedText>

        <AnimatedText delay={0.2} className="mb-8">
          <p className="text-xl md:text-2xl lg:text-3xl text-white/90 max-w-4xl mx-auto">
            <span className="text-neon-yellow font-bold">1,014 minutes</span> spent crafting a
            tailgate game nobody expected to win.
          </p>
        </AnimatedText>

        {/* Trophy and Result */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          whileInView={{ scale: 1, rotate: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8, delay: 0.3, type: "spring" }}
          className="mb-8"
        >
          <div className="text-7xl md:text-9xl mb-4">🏆</div>
          <NeonBadge color="green" className="text-xl md:text-2xl">
            1st Place in My Section 🥇
          </NeonBadge>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, i) => (
            <GlassCard key={stat.label} delay={0.4 + i * 0.1} className="text-center">
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: false }}
                transition={{ duration: 0.5, delay: 0.5 + i * 0.1, type: "spring" }}
                className={`text-3xl md:text-4xl font-black text-neon-${stat.color}`}
                style={{
                  textShadow: `0 0 20px var(--color-neon-${stat.color})`,
                }}
              >
                {stat.value}
              </motion.div>
              <div className="text-sm md:text-base text-white/70 mt-1">{stat.label}</div>
            </GlassCard>
          ))}
        </div>

        {/* Lesson */}
        <AnimatedText delay={0.8}>
          <GlassCard glowColor="#FF6B35" className="inline-block mb-6">
            <p className="text-lg md:text-xl font-bold">
              <span className="text-neon-orange">ENGR 407 Lesson:</span>{" "}
              <span className="text-white">Jank ≠ Failure.</span>
            </p>
          </GlassCard>
        </AnimatedText>

        {/* Punchline */}
        <AnimatedText delay={1} variant="fadeIn">
          <p className="text-lg md:text-xl text-white/70 italic">
            &quot;The committee was more surprised than I was.&quot;
          </p>
        </AnimatedText>
      </div>
    </SlideWrapper>
  );
}
