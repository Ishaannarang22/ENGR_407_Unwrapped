"use client";

import { createContext, useContext, useState, useRef, useCallback, useEffect } from "react";

interface AudioContextType {
  playTrack: (trackId: string, src: string) => void;
  stopTrack: () => void;
  currentTrack: string | null;
  isPlaying: boolean;
  isMuted: boolean;
  toggleMute: () => void;
  hasInteracted: boolean;
  setHasInteracted: () => void;
}

const AudioContext = createContext<AudioContextType | null>(null);

export function useAudio() {
  const context = useContext(AudioContext);
  if (!context) {
    throw new Error("useAudio must be used within an AudioProvider");
  }
  return context;
}

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [currentTrack, setCurrentTrack] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [hasInteracted, setHasInteractedState] = useState(false);

  useEffect(() => {
    // Create audio element once
    audioRef.current = new Audio();
    audioRef.current.loop = true;
    audioRef.current.volume = 0.5;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const setHasInteracted = useCallback(() => {
    setHasInteractedState(true);
  }, []);

  const playTrack = useCallback(
    (trackId: string, src: string) => {
      if (!audioRef.current || !hasInteracted) return;

      // If same track, don't restart
      if (currentTrack === trackId && isPlaying) return;

      // Fade out current track then switch
      const audio = audioRef.current;

      const fadeOutAndSwitch = () => {
        // Quick fade out
        let volume = audio.volume;
        const fadeOut = setInterval(() => {
          if (volume > 0.05) {
            volume -= 0.05;
            audio.volume = Math.max(0, volume);
          } else {
            clearInterval(fadeOut);
            audio.pause();
            audio.src = src;
            audio.volume = 0;
            audio
              .play()
              .then(() => {
                setCurrentTrack(trackId);
                setIsPlaying(true);
                // Fade in
                let fadeInVol = 0;
                const fadeIn = setInterval(() => {
                  if (fadeInVol < 0.5) {
                    fadeInVol += 0.05;
                    audio.volume = Math.min(0.5, fadeInVol);
                  } else {
                    clearInterval(fadeIn);
                  }
                }, 50);
              })
              .catch((e) => console.log("Audio play failed:", e));
          }
        }, 30);
      };

      if (isPlaying) {
        fadeOutAndSwitch();
      } else {
        audio.src = src;
        audio.currentTime = 39; // Start at 39 seconds
        audio.volume = 0;
        audio
          .play()
          .then(() => {
            setCurrentTrack(trackId);
            setIsPlaying(true);
            // Fade in
            let fadeInVol = 0;
            const fadeIn = setInterval(() => {
              if (fadeInVol < 0.5) {
                fadeInVol += 0.05;
                audio.volume = Math.min(0.5, fadeInVol);
              } else {
                clearInterval(fadeIn);
              }
            }, 50);
          })
          .catch((e) => console.log("Audio play failed:", e));
      }
    },
    [currentTrack, isPlaying, hasInteracted]
  );

  const stopTrack = useCallback(() => {
    if (!audioRef.current) return;
    audioRef.current.pause();
    setIsPlaying(false);
  }, []);

  const toggleMute = useCallback(() => {
    if (!audioRef.current) return;
    audioRef.current.muted = !audioRef.current.muted;
    setIsMuted(!isMuted);
  }, [isMuted]);

  return (
    <AudioContext.Provider
      value={{
        playTrack,
        stopTrack,
        currentTrack,
        isPlaying,
        isMuted,
        toggleMute,
        hasInteracted,
        setHasInteracted,
      }}
    >
      {children}
    </AudioContext.Provider>
  );
}
