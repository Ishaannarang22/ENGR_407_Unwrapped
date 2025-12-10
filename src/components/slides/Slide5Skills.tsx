"use client";

import { motion } from "framer-motion";
import { SlideWrapper } from "../ui/SlideWrapper";
import { GradientBackground } from "../backgrounds/GradientBackground";
import { BubblesFloatingElements } from "../backgrounds/FloatingElements";
import { GlassCard } from "../ui/GlassCard";
import { AnimatedText } from "../ui/AnimatedText";
import { ProgressBar } from "../ui/ProgressBar";
import { NeonBadge } from "../ui/NeonBadge";

interface SlideProps {
  audioSrc?: string;
  audioStartTime?: number;
}

export function Slide5Skills({ audioSrc, audioStartTime }: SlideProps) {
  const skills = [
    { name: "Rapid Prototyping", value: 95, color: "pink" as const, rank: "#1" },
    { name: "Talking to Strangers Like a Salesman", value: 88, color: "blue" as const, rank: "#2" },
    { name: "Building Fast, Breaking Faster", value: 92, color: "green" as const, rank: "#3" },
    { name: "Pitching in 4K While Dying Inside", value: 85, color: "yellow" as const, rank: "#4" },
  ];

  return (
    <SlideWrapper id="skills" audioSrc={audioSrc} audioStartTime={audioStartTime}>
      <GradientBackground variant="bubbles" />
      <BubblesFloatingElements />

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto py-8">
        <AnimatedText variant="zoom" className="mb-8">
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black">
            <span className="text-glow-yellow">My Top Skills</span>
          </h2>
          <p className="text-xl md:text-2xl text-white/70 mt-2">(Founder Mix 2025)</p>
        </AnimatedText>

        {/* Skills List */}
        <div className="space-y-6 mb-8">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ x: -100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: false }}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.15 }}
            >
              <GlassCard className="text-left" glowColor={`var(--color-neon-${skill.color})`}>
                <div className="flex items-center gap-4 mb-3">
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    viewport={{ once: false }}
                    transition={{ duration: 0.5, delay: 0.3 + i * 0.15, type: "spring" }}
                  >
                    <NeonBadge color={skill.color} className="text-lg font-black">
                      {skill.rank}
                    </NeonBadge>
                  </motion.div>
                  <span className="text-lg md:text-xl font-bold text-white">{skill.name}</span>
                </div>
                <ProgressBar value={skill.value} color={skill.color} delay={0.4 + i * 0.15} />
              </GlassCard>
            </motion.div>
          ))}
        </div>

        {/* Genre */}
        <AnimatedText delay={1}>
          <GlassCard className="inline-block mb-6" glowColor="#BF40FF">
            <div className="text-lg md:text-xl">
              <span className="text-white/70">Genre:</span>{" "}
              <span className="text-neon-purple font-bold">Work Hard Play Hard</span>
            </div>
          </GlassCard>
        </AnimatedText>

        {/* Punchline */}
        <AnimatedText delay={1.2} variant="fadeIn">
          <p className="text-base md:text-lg text-white/70 italic">
            &quot;This stat is sponsored by 22 meetings and 6000 lines of code.&quot;
          </p>
        </AnimatedText>
      </div>
    </SlideWrapper>
  );
}
