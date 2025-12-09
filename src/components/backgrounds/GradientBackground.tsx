"use client";

import { motion } from "framer-motion";

interface GradientBackgroundProps {
  variant:
    | "title"
    | "tailgate"
    | "fire"
    | "holographic"
    | "bubbles"
    | "vibe"
    | "spotlight";
  className?: string;
}

export function GradientBackground({
  variant,
  className = "",
}: GradientBackgroundProps) {
  const backgrounds = {
    title: (
      <div className="absolute inset-0">
        {/* Main gradient */}
        <div
          className="absolute inset-0 animate-gradient"
          style={{
            background:
              "linear-gradient(135deg, #FF10F0 0%, #00D4FF 25%, #39FF14 50%, #FF6B35 75%, #FF10F0 100%)",
            backgroundSize: "400% 400%",
          }}
        />
        {/* Diagonal stripes overlay */}
        <div
          className="absolute inset-0 opacity-20 animate-diagonal-stripes"
          style={{
            background: `repeating-linear-gradient(
              45deg,
              transparent,
              transparent 20px,
              rgba(255,255,255,0.1) 20px,
              rgba(255,255,255,0.1) 40px
            )`,
          }}
        />
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-black/30" />
      </div>
    ),
    tailgate: (
      <div className="absolute inset-0">
        {/* Wood-ish gradient base */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, #8B4513 0%, #D2691E 30%, #FF6B35 60%, #FF10F0 100%)",
          }}
        />
        {/* Neon overlay */}
        <div
          className="absolute inset-0 animate-gradient opacity-60"
          style={{
            background:
              "linear-gradient(45deg, #FF10F0 0%, transparent 50%, #39FF14 100%)",
            backgroundSize: "200% 200%",
          }}
        />
        {/* Grainy texture */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          }}
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>
    ),
    fire: (
      <div className="absolute inset-0">
        {/* Fire gradient */}
        <div
          className="absolute inset-0 animate-gradient"
          style={{
            background:
              "linear-gradient(180deg, #FF3131 0%, #FF6B35 30%, #FFFF00 60%, #FF6B35 80%, #FF3131 100%)",
            backgroundSize: "100% 200%",
          }}
        />
        {/* Flame glow overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 50% 100%, #FFFF0080 0%, transparent 50%)",
          }}
        />
        <div className="absolute inset-0 bg-black/30" />
      </div>
    ),
    holographic: (
      <div className="absolute inset-0">
        {/* Base dark */}
        <div className="absolute inset-0 bg-[#0a0a20]" />
        {/* Holographic gradients */}
        <div
          className="absolute inset-0 animate-gradient opacity-80"
          style={{
            background:
              "linear-gradient(135deg, #00D4FF 0%, #BF40FF 50%, #FF10F0 100%)",
            backgroundSize: "200% 200%",
          }}
        />
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0,212,255,0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0,212,255,0.3) 1px, transparent 1px)
            `,
            backgroundSize: "50px 50px",
          }}
        />
        {/* Shimmer effect */}
        <div
          className="absolute inset-0 animate-shimmer opacity-30"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.4) 50%, transparent 100%)",
            backgroundSize: "200% 100%",
          }}
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>
    ),
    bubbles: (
      <div className="absolute inset-0">
        {/* Colorful base */}
        <div
          className="absolute inset-0 animate-gradient"
          style={{
            background:
              "linear-gradient(135deg, #FFFF00 0%, #FF10F0 25%, #39FF14 50%, #00D4FF 75%, #FFFF00 100%)",
            backgroundSize: "400% 400%",
          }}
        />
        {/* Bubble overlays */}
        <div
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(circle at 20% 30%, #FF10F080 0%, transparent 20%),
              radial-gradient(circle at 80% 20%, #00D4FF80 0%, transparent 25%),
              radial-gradient(circle at 50% 70%, #39FF1480 0%, transparent 30%),
              radial-gradient(circle at 30% 80%, #FFFF0080 0%, transparent 15%),
              radial-gradient(circle at 70% 60%, #BF40FF80 0%, transparent 20%)
            `,
          }}
        />
        <div className="absolute inset-0 bg-black/30" />
      </div>
    ),
    vibe: (
      <div className="absolute inset-0">
        {/* Diagonal stripes base */}
        <div
          className="absolute inset-0 animate-diagonal-stripes"
          style={{
            background: `repeating-linear-gradient(
              45deg,
              #FF10F0,
              #FF10F0 20px,
              #00D4FF 20px,
              #00D4FF 40px,
              #39FF14 40px,
              #39FF14 60px,
              #FFFF00 60px,
              #FFFF00 80px
            )`,
          }}
        />
        {/* Gradient overlay */}
        <div
          className="absolute inset-0 animate-gradient opacity-70"
          style={{
            background:
              "linear-gradient(180deg, transparent 0%, #0a0a0a 50%, transparent 100%)",
            backgroundSize: "100% 200%",
          }}
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>
    ),
    spotlight: (
      <div className="absolute inset-0">
        {/* Dark base */}
        <div className="absolute inset-0 bg-[#0a0a0a]" />
        {/* Spotlight beam */}
        <div
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse at 50% 0%, rgba(255,16,240,0.3) 0%, transparent 50%),
              radial-gradient(ellipse at 50% 100%, rgba(0,212,255,0.2) 0%, transparent 40%)
            `,
          }}
        />
        {/* Subtle grid */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
            `,
            backgroundSize: "100px 100px",
          }}
        />
      </div>
    ),
  };

  return <div className={`absolute inset-0 ${className}`}>{backgrounds[variant]}</div>;
}
