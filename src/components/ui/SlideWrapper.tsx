"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { SlideAudio } from "./SlideAudio";

interface SlideWrapperProps {
  children: ReactNode;
  className?: string;
  id?: string;
  audioSrc?: string;
}

export function SlideWrapper({ children, className = "", id, audioSrc }: SlideWrapperProps) {
  return (
    <section
      id={id}
      className={`relative h-screen w-full flex items-center justify-center overflow-hidden snap-start snap-always ${className}`}
      style={{ minHeight: "100vh", height: "100vh" }}
    >
      {audioSrc && id && <SlideAudio trackId={id} src={audioSrc} />}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: false, amount: 0.3 }}
        className="relative z-10 w-full h-full flex items-center justify-center py-8"
      >
        {children}
      </motion.div>
    </section>
  );
}
