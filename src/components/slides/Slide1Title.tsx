"use client";

import { motion } from "framer-motion";
import { SlideWrapper } from "../ui/SlideWrapper";
import { GradientBackground } from "../backgrounds/GradientBackground";
import { TitleFloatingElements } from "../backgrounds/FloatingElements";

interface SlideProps {
  audioSrc?: string;
}

export function Slide1Title({ audioSrc }: SlideProps) {
  return (
    <SlideWrapper id="title" audioSrc={audioSrc}>
      <GradientBackground variant="title" />
      <TitleFloatingElements />

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: false }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="animate-slow-zoom"
        >
          <motion.h1
            className="text-5xl md:text-7xl lg:text-9xl font-black mb-8 text-glow-pink"
            style={{
              background: "linear-gradient(135deg, #fff 0%, #FF10F0 50%, #00D4FF 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            My ENGR 407 Unwrapped Is Here.
          </motion.h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-xl md:text-3xl lg:text-4xl text-white/90 font-medium"
        >
          Let&apos;s see what I built this semester...
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-16"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="text-4xl"
          >
            ↓
          </motion.div>
          <p className="text-white/50 text-sm mt-2">Scroll to begin</p>
        </motion.div>
      </div>
    </SlideWrapper>
  );
}
