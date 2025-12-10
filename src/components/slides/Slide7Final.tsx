"use client";

import { motion } from "framer-motion";
import { SlideWrapper } from "../ui/SlideWrapper";
import { GradientBackground } from "../backgrounds/GradientBackground";
import { SpotlightParticles } from "../backgrounds/FloatingElements";
import { AnimatedText } from "../ui/AnimatedText";

interface SlideProps {
  audioSrc?: string;
  audioStartTime?: number;
}

export function Slide7Final({ audioSrc, audioStartTime }: SlideProps) {
  return (
    <SlideWrapper id="final" audioSrc={audioSrc} audioStartTime={audioStartTime}>
      <GradientBackground variant="spotlight" />
      <SpotlightParticles />

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        {/* Spotlight effect overlay */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: false }}
          transition={{ duration: 2 }}
          style={{
            background:
              "radial-gradient(ellipse at 50% 30%, rgba(255,16,240,0.2) 0%, transparent 60%)",
          }}
        />

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <h2
            className="text-3xl md:text-5xl lg:text-6xl font-black mb-8 leading-tight"
            style={{
              background: "linear-gradient(135deg, #fff 0%, #FF10F0 50%, #00D4FF 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            ENGR 407 didn&apos;t just give me projects.
          </h2>
        </motion.div>

        <AnimatedText delay={0.5} variant="fadeUp">
          <h2
            className="text-4xl md:text-6xl lg:text-7xl font-black mb-12"
            style={{
              background: "linear-gradient(135deg, #39FF14 0%, #00D4FF 50%, #BF40FF 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              textShadow: "0 0 60px rgba(57, 255, 20, 0.3)",
            }}
          >
            It gave me momentum.
          </h2>
        </AnimatedText>

        <AnimatedText delay={1}>
          <p className="text-xl md:text-2xl text-white/80 mb-8">
            See you next semester. I&apos;m still building.
          </p>
        </AnimatedText>

        {/* Animated rocket */}
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: false }}
          transition={{ duration: 1, delay: 1.3 }}
          className="mb-8"
        >
          <motion.div
            animate={{
              y: [0, -20, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="text-6xl md:text-8xl"
          >
            🚀
          </motion.div>
        </motion.div>

        {/* Punchline */}
        <AnimatedText delay={1.5} variant="fadeIn">
          <motion.p
            className="text-lg md:text-xl text-white/50 italic"
            animate={{
              opacity: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            &quot;Swipe up to subscribe to my TED Talk.&quot;
          </motion.p>
        </AnimatedText>

        {/* Closing decorative elements */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: false }}
          transition={{ delay: 2 }}
          className="mt-12 flex justify-center gap-4"
        >
          {["✨", "💫", "⭐", "💫", "✨"].map((star, i) => (
            <motion.span
              key={i}
              className="text-2xl md:text-3xl"
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.3,
              }}
            >
              {star}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </SlideWrapper>
  );
}
