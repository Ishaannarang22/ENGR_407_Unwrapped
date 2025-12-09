"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useAudio } from "../AudioProvider";

export function AudioControls() {
  const { isMuted, toggleMute, isPlaying, hasInteracted, setHasInteracted } = useAudio();

  // Show start button if user hasn't interacted yet
  if (!hasInteracted) {
    return (
      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="fixed bottom-6 right-6 z-50 px-6 py-3 rounded-full font-bold text-black flex items-center gap-2"
        style={{
          background: "linear-gradient(135deg, #FF10F0, #00D4FF)",
          boxShadow: "0 0 30px rgba(255, 16, 240, 0.5)",
        }}
        onClick={setHasInteracted}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <span className="text-xl">🎵</span>
        <span>Enable Music</span>
      </motion.button>
    );
  }

  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center"
      style={{
        background: isMuted
          ? "rgba(255, 255, 255, 0.1)"
          : "linear-gradient(135deg, #FF10F0, #00D4FF)",
        boxShadow: isMuted ? "none" : "0 0 20px rgba(255, 16, 240, 0.4)",
        border: "2px solid rgba(255, 255, 255, 0.2)",
      }}
      onClick={toggleMute}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
    >
      <AnimatePresence mode="wait">
        {isMuted ? (
          <motion.span
            key="muted"
            initial={{ opacity: 0, rotate: -90 }}
            animate={{ opacity: 1, rotate: 0 }}
            exit={{ opacity: 0, rotate: 90 }}
            className="text-2xl"
          >
            🔇
          </motion.span>
        ) : (
          <motion.span
            key="playing"
            initial={{ opacity: 0, rotate: -90 }}
            animate={{ opacity: 1, rotate: 0 }}
            exit={{ opacity: 0, rotate: 90 }}
            className="text-2xl"
          >
            {isPlaying ? "🔊" : "🔈"}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}
