"use client";

import { Slide1Title } from "@/components/slides/Slide1Title";
import { Slide2Tailgate } from "@/components/slides/Slide2Tailgate";
import { Slide3CrashBurn } from "@/components/slides/Slide3CrashBurn";
import { Slide4Surge } from "@/components/slides/Slide4Surge";
import { Slide5Skills } from "@/components/slides/Slide5Skills";
import { Slide6Vibe } from "@/components/slides/Slide6Vibe";
import { Slide7Final } from "@/components/slides/Slide7Final";
import { AudioProvider } from "@/components/AudioProvider";
import { AudioControls } from "@/components/ui/AudioControls";

// Audio tracks
const music1 = "/audio/music_1.mp3";
const music2 = "/audio/music_2.mp3";
const music3 = "/audio/music.mp3";
const music4 = "/audio/music_4.mp3";
const music6 = "/audio/music_6.mp3";
const audioTrack = "/audio/music.mp3";

export default function Home() {
  return (
    <AudioProvider>
      <main className="relative bg-[#0A0A0A]">
        {/* Global animated background that fills any gaps */}
        <div
          className="fixed inset-0 z-0 animate-gradient"
          style={{
            background: "linear-gradient(135deg, #1a0a2e 0%, #0A0A0A 50%, #0a1628 100%)",
            backgroundSize: "400% 400%",
          }}
        />
        <div className="relative z-10">
          <Slide1Title audioSrc={music1} />
          <Slide2Tailgate audioSrc={music2} audioStartTime={23} />
          <Slide3CrashBurn audioSrc={music3} audioStartTime={39} />
          <Slide4Surge audioSrc={music4} />
          <Slide5Skills audioSrc={audioTrack} audioStartTime={39} />
          <Slide6Vibe audioSrc={music6} />
          <Slide7Final audioSrc={audioTrack} audioStartTime={39} />
        </div>
        <AudioControls />
      </main>
    </AudioProvider>
  );
}
