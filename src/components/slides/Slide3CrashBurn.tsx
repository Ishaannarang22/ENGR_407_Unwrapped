"use client";

import { motion } from "framer-motion";
import { SlideWrapper } from "../ui/SlideWrapper";
import { GradientBackground } from "../backgrounds/GradientBackground";
import { FireFloatingElements } from "../backgrounds/FloatingElements";
import { GlassCard } from "../ui/GlassCard";
import { AnimatedText } from "../ui/AnimatedText";
import { CountUpNumber } from "../ui/CountUpNumber";
import { NeonBadge } from "../ui/NeonBadge";

interface SlideProps {
  audioSrc?: string;
  audioStartTime?: number;
}

export function Slide3CrashBurn({ audioSrc, audioStartTime }: SlideProps) {
  const stats = [
    { label: "Customers Interacted With", value: "65+", icon: "👥" },
    { label: "Assignments Skipped", value: "2", icon: "📝" },
    { label: "Late Nights", value: "1", icon: "🌙" },
  ];

  return (
    <SlideWrapper id="crash-burn" audioSrc={audioSrc} audioStartTime={audioStartTime}>
      <GradientBackground variant="fire" />
      <FireFloatingElements />

      <div className="relative z-10 text-center px-4 max-w-6xl mx-auto py-8">
        <AnimatedText variant="zoom" className="mb-6">
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black text-glow-orange">
            PROJECT 2: CRASH & BURN
          </h2>
        </AnimatedText>

        <AnimatedText delay={0.2} className="mb-6">
          <p className="text-xl md:text-2xl lg:text-3xl text-white/90">
            <span className="text-neon-yellow font-bold">480 minutes</span> of pure entrepreneurial
            chaos.
          </p>
        </AnimatedText>

        {/* Revenue Counter - Big Feature */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-8"
        >
          <GlassCard glowColor="#39FF14" className="inline-block px-8 py-6">
            <div className="text-lg text-white/70 mb-2">Revenue</div>
            <div className="flex items-center justify-center gap-4 text-4xl md:text-6xl font-black">
              <span className="text-neon-red">$0</span>
              <motion.span
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 0.5, repeat: Infinity }}
                className="text-white"
              >
                →
              </motion.span>
              <span className="text-neon-green">
                <CountUpNumber value={1300} prefix="$" duration={2.5} delay={0.5} />
              </span>
            </div>
          </GlassCard>
        </motion.div>

        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-4 mb-8 max-w-3xl mx-auto">
          {stats.map((stat, i) => (
            <GlassCard key={stat.label} delay={0.5 + i * 0.1}>
              <div className="text-3xl mb-2">{stat.icon}</div>
              <div className="text-2xl md:text-3xl font-bold text-white">{stat.value}</div>
              <div className="text-xs md:text-sm text-white/60">{stat.label}</div>
            </GlassCard>
          ))}
        </div>

        {/* The Reality Check */}
        <AnimatedText delay={0.8}>
          <GlassCard glowColor="#FF3131" className="inline-block mb-6">
            <p className="text-base md:text-lg">
              <span className="text-neon-red">Teams That Still Beat Us:</span>{" "}
              <span className="text-white">All the ones who made $2600+ 💀</span>
            </p>
          </GlassCard>
        </AnimatedText>

        {/* Lesson */}
        <AnimatedText delay={0.9}>
          <NeonBadge color="orange" className="mb-6 text-lg">
            ENGR 407 Lesson: Speed {">"} Perfection
          </NeonBadge>
        </AnimatedText>

        {/* Punchline */}
        <AnimatedText delay={1} variant="fadeIn">
          <p className="text-base md:text-lg text-white/70 italic max-w-2xl mx-auto">
            &quot;Running a startup is easy. Competing with psychopaths who pull $2600 in 3 weeks
            is not.&quot;
          </p>
        </AnimatedText>
      </div>
    </SlideWrapper>
  );
}
