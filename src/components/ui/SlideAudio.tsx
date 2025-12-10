"use client";

import { useEffect } from "react";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { useAudio } from "../AudioProvider";

interface SlideAudioProps {
  trackId: string;
  src: string;
  startTime?: number;
}

export function SlideAudio({ trackId, src, startTime }: SlideAudioProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.5 });
  const { playTrack, hasInteracted } = useAudio();

  useEffect(() => {
    if (isInView && hasInteracted) {
      playTrack(trackId, src, startTime);
    }
  }, [isInView, trackId, src, startTime, playTrack, hasInteracted]);

  return <div ref={ref} className="absolute inset-0 pointer-events-none" />;
}
