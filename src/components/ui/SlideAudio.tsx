"use client";

import { useEffect } from "react";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { useAudio } from "../AudioProvider";

interface SlideAudioProps {
  trackId: string;
  src: string;
}

export function SlideAudio({ trackId, src }: SlideAudioProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.5 });
  const { playTrack, hasInteracted } = useAudio();

  useEffect(() => {
    if (isInView && hasInteracted) {
      playTrack(trackId, src);
    }
  }, [isInView, trackId, src, playTrack, hasInteracted]);

  return <div ref={ref} className="absolute inset-0 pointer-events-none" />;
}
