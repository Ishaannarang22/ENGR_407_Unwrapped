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

// Audio track for all slides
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
          <Slide1Title audioSrc={audioTrack} />
          <Slide2Tailgate audioSrc={audioTrack} />
          <Slide3CrashBurn audioSrc={audioTrack} />
          <Slide4Surge audioSrc={audioTrack} />
          <Slide5Skills audioSrc={audioTrack} />
          <Slide6Vibe audioSrc={audioTrack} />
          <Slide7Final audioSrc={audioTrack} />
        </div>
        <AudioControls />
      </main>
    </AudioProvider>
  );
}
