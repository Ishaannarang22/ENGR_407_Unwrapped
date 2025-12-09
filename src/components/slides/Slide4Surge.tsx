"use client";

import { motion } from "framer-motion";
import { SlideWrapper } from "../ui/SlideWrapper";
import { GradientBackground } from "../backgrounds/GradientBackground";
import { HolographicFloatingElements } from "../backgrounds/FloatingElements";
import { GlassCard } from "../ui/GlassCard";
import { AnimatedText } from "../ui/AnimatedText";
import { NeonBadge } from "../ui/NeonBadge";
import { CountUpNumber } from "../ui/CountUpNumber";

interface SlideProps {
  audioSrc?: string;
}

export function Slide4Surge({ audioSrc }: SlideProps) {
  const stats = [
    { value: 22, label: "Meetings", suffix: "" },
    { value: 6, label: "Pitches", suffix: "" },
    { value: 6000, label: "Lines of Code", suffix: "+" },
    { value: 3, label: "Users", suffix: "" },
  ];

  const struggles = [
    "4 moments of 'bro idk if I can do this anymore'",
    "But I did anyway.",
  ];

  return (
    <SlideWrapper id="surge" audioSrc={audioSrc}>
      <GradientBackground variant="holographic" />
      <HolographicFloatingElements />

      <div className="relative z-10 text-center px-4 max-w-6xl mx-auto py-8">
        <AnimatedText variant="zoom" className="mb-4">
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black text-glow-blue">
            PROJECT 3: SURGE.EVENTS
          </h2>
        </AnimatedText>

        <AnimatedText delay={0.2} className="mb-8">
          <p className="text-xl md:text-2xl lg:text-3xl text-white/90">
            <span className="text-neon-blue font-bold">1,800 minutes</span> building a startup that
            refused to stay a class project.
          </p>
        </AnimatedText>

        {/* Main Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, i) => (
            <GlassCard key={stat.label} delay={0.3 + i * 0.1} glowColor="#00D4FF">
              <motion.div
                className="text-3xl md:text-4xl font-black text-neon-blue"
                style={{ textShadow: "0 0 20px #00D4FF" }}
              >
                <CountUpNumber value={stat.value} suffix={stat.suffix} delay={0.4 + i * 0.1} />
              </motion.div>
              <div className="text-sm text-white/70">{stat.label}</div>
            </GlassCard>
          ))}
        </div>

        {/* Struggle Text */}
        <div className="mb-8 space-y-2">
          {struggles.map((text, i) => (
            <AnimatedText key={i} delay={0.7 + i * 0.2}>
              <p
                className={`text-lg md:text-xl ${i === 1 ? "text-neon-green font-bold" : "text-white/80"}`}
              >
                {text}
              </p>
            </AnimatedText>
          ))}
        </div>

        {/* Key Achievement */}
        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6, delay: 1, type: "spring" }}
          className="mb-6"
        >
          <GlassCard glowColor="#39FF14" className="inline-block">
            <div className="flex items-center gap-4 text-lg md:text-xl">
              <span className="text-white/70">Only Startup Still Alive After the Class:</span>
              <span className="text-4xl text-neon-green">✔️</span>
            </div>
          </GlassCard>
        </motion.div>

        {/* Rankings */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          <AnimatedText delay={1.2}>
            <NeonBadge color="purple">Internal Rank: 4th of 16</NeonBadge>
          </AnimatedText>
          <AnimatedText delay={1.3}>
            <NeonBadge color="green">Real-Life Rank: #1 in &quot;actually existing&quot;</NeonBadge>
          </AnimatedText>
        </div>

        {/* Punchline */}
        <AnimatedText delay={1.4} variant="fadeIn">
          <p className="text-lg md:text-xl text-white/70 italic">
            &quot;Grades fade. Recurring revenue is forever.&quot;
          </p>
        </AnimatedText>
      </div>
    </SlideWrapper>
  );
}
