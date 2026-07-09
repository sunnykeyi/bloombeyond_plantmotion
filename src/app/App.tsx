import { motion } from "motion/react";
import Plant0 from "../imports/植物-6/index";
import Plant1 from "../imports/植物-7/index";
import Plant2 from "../imports/植物-8/index";
import Plant3 from "../imports/植物-9/index";
import Plant4 from "../imports/植物-10/index";
import Plant5 from "../imports/植物-11/index";

// ─────────────────────────────────────────────────────────────────────────────
// Unified wind animation language
//
// Derived from the Figma motion context for Group 1312318091 (State 0):
//   rotate: [0, -3, 0, 1.771, 2.305] @ easeInOut, 2s, repeat Infinity
//
// All 6 stages share this keyframe shape. The plant swings left with a gust,
// recovers through center, then springs slightly right — a naturalistic pendulum.
// Amplitude scales with growth (more top-mass = more sway).
// Duration slows at tender stages (sprout resists less but oscillates slower).
// Delays are offset so adjacent plants don't move in lockstep.
// ─────────────────────────────────────────────────────────────────────────────

const WIND_EASE = [0.42, 0, 0.58, 1] as [number, number, number, number];

// Keyframe shape (normalized). Multiply by amplitude per stage.
// [start, peak-left, center, slight-right, return]
// times derived from motion context: 0, 0.375, 0.72, 0.88, 1
const WIND_TIMES = [0, 0.375, 0.72, 0.88, 1];

interface StageConfig {
  Component: React.ComponentType;
  label: string;
  subtitle: string;
  amplitude: number; // degrees
  duration: number;  // seconds
  delay: number;     // seconds, staggers adjacent plants
  seeds?: boolean;   // stage 5 gets floating seeds
}

const STAGES: StageConfig[] = [
  // Tender sprout — barely moves, slow oscillation
  { Component: Plant0, label: "萌芽", subtitle: "Sprout",      amplitude: 1.2, duration: 4.2, delay: 0.0 },
  // Young stems — picks up wind more, still gentle
  { Component: Plant1, label: "幼苗", subtitle: "Seedling",    amplitude: 2.0, duration: 3.7, delay: 0.5 },
  // Growing — more height means more leverage from wind
  { Component: Plant2, label: "生长", subtitle: "Growing",     amplitude: 2.5, duration: 3.2, delay: 0.9 },
  // First bloom — top-heavy, responsive
  { Component: Plant3, label: "初开", subtitle: "Blooming",    amplitude: 3.0, duration: 2.9, delay: 0.3 },
  // Full dandelion — maximum crown mass, full sway
  { Component: Plant4, label: "盛放", subtitle: "Full Bloom",  amplitude: 3.2, duration: 2.7, delay: 0.7 },
  // Dispersing — slightly lighter as seeds release, floating extras
  { Component: Plant5, label: "飞散", subtitle: "Dispersing",  amplitude: 2.8, duration: 3.1, delay: 1.1, seeds: true },
];

// ─────────────────────────────────────────────────────────────────────────────
// Floating seed — a "Y" character (Koulen) drifting away on the breeze.
// Staggered repeat delays give organic randomness without Math.random().
// ─────────────────────────────────────────────────────────────────────────────

interface SeedProps {
  x: number; y: number; delay: number; dx: number; repeatDelay: number;
}

const SEEDS: SeedProps[] = [
  { x: 72,  y: 105, delay: 0.0, dx: -38, repeatDelay: 2.0 },
  { x: 218, y:  88, delay: 1.3, dx:  42, repeatDelay: 1.6 },
  { x: 248, y: 145, delay: 0.6, dx:  35, repeatDelay: 2.4 },
  { x: 48,  y:  68, delay: 2.2, dx: -44, repeatDelay: 1.8 },
  { x: 200, y:  32, delay: 1.8, dx:  30, repeatDelay: 2.8 },
  { x: 112, y:  18, delay: 0.9, dx: -28, repeatDelay: 2.2 },
];

function FloatingSeed({ x, y, delay, dx, repeatDelay }: SeedProps) {
  return (
    <motion.span
      className="absolute pointer-events-none select-none"
      style={{
        left: x, top: y,
        fontFamily: "'Koulen', sans-serif",
        fontSize: 15,
        color: "#9ee3ff",
        lineHeight: 1,
        zIndex: 20,
      }}
      animate={{
        opacity: [0, 0.9, 0.65, 0],
        y: [0, -22, -52, -90],
        x: [0, dx * 0.28, dx * 0.65, dx],
        rotate: [0, dx > 0 ? 22 : -22, dx > 0 ? 55 : -55, dx > 0 ? 80 : -80],
      }}
      transition={{
        duration: 3.6,
        delay,
        ease: "easeOut",
        repeat: Infinity,
        repeatDelay,
      }}
    >
      Y
    </motion.span>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Sparkle — small twinkling star for the dispersal state
// ─────────────────────────────────────────────────────────────────────────────

interface SparkleProps { x: number; y: number; delay: number; size: number; repeatDelay: number; }

const SPARKLES: SparkleProps[] = [
  { x: 65,  y: 18,  delay: 0.0, size: 10, repeatDelay: 1.8 },
  { x: 216, y: 122, delay: 1.2, size: 8,  repeatDelay: 2.2 },
  { x: 238, y: 35,  delay: 2.4, size: 11, repeatDelay: 1.5 },
];

function Sparkle({ x, y, delay, size, repeatDelay }: SparkleProps) {
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ left: x, top: y, fontSize: size, color: "#FFE88C", lineHeight: 1 }}
      animate={{ opacity: [0, 1, 0], scale: [0.3, 1.4, 0.3] }}
      transition={{
        duration: 2.1, delay,
        ease: "easeInOut",
        repeat: Infinity,
        repeatDelay,
      }}
    >
      ✦
    </motion.div>
  );
}

// Shared pot SVG path — identical across all 6 stages
const POT_PATH = "M0 0H9.63014H59.3014H74L72.4794 30.3226L64.3699 40H14.6986L2.53425 30.3226L0 0Z";

// ─────────────────────────────────────────────────────────────────────────────
// PlantStage — one growth state with its wind sway wrapper
// The pot is rendered statically outside the sway; only the plant above soil moves.
// ─────────────────────────────────────────────────────────────────────────────

function PlantStage({ Component, label, subtitle, amplitude, duration, delay, seeds, index, hideLabel }: StageConfig & { index: number; hideLabel?: boolean }) {
  const potId = `pot-${index}`;
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative" style={{ width: 300, height: 270 }}>

        {/* Static pot — outside the sway wrapper, never rotates */}
        <div className="absolute" style={{ left: "calc(50% - 39px)", top: 225, width: 74, height: 40 }}>
          <svg width="74" height="40" viewBox="0 0 74 40" fill="none">
            <path d={POT_PATH} fill={`url(#${potId})`} />
            <defs>
              <linearGradient id={potId} x1="38.5206" x2="38.5206" y1="0" y2="40" gradientUnits="userSpaceOnUse">
                <stop stopColor="#9BDCF7" />
                <stop offset="1" stopColor="#6EC9EF" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Wind sway — clipped to above-soil height, pivots at its own bottom edge (= soil surface) */}
        <motion.div
          className="absolute overflow-hidden"
          style={{ top: 0, left: 0, right: 0, height: 225, transformOrigin: "50% 100%" }}
          animate={{ rotate: [0, -amplitude, 0, amplitude * 0.58, 0] }}
          transition={{
            duration, delay,
            ease: WIND_EASE,
            times: WIND_TIMES,
            repeat: Infinity,
            repeatType: "loop",
          }}
        >
          {/* Full-height inner div so the component renders at its native 270px */}
          <div style={{ position: "relative", width: "100%", height: 270 }}>
            <Component />
          </div>
        </motion.div>

        {/* Stage 5 extras: seeds drift away, sparkles twinkle */}
        {seeds && (
          <>
            {SEEDS.map((s, i) => <FloatingSeed key={i} {...s} />)}
            {SPARKLES.map((s, i) => <Sparkle key={i} {...s} />)}
          </>
        )}
      </div>

      {/* Label — 录制模式下隐藏 */}
      {!hideLabel && (
        <div className="flex flex-col items-center gap-0.5">
          <span className="text-sm font-medium text-green-800/60 tracking-widest">{label}</span>
          <span className="text-[10px] text-green-600/30 tracking-[0.22em] uppercase">{subtitle}</span>
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// App
//
// 普通模式：显示 2×3 完整生命周期展示
//
// 录制模式：在 URL 加 ?record=N（0-5）单独显示某株植物
//   透明背景、300×270 固定尺寸，方便 Playwright 逐个录制导出 WebM
//   例：http://localhost:5173?record=0
// ─────────────────────────────────────────────────────────────────────────────

const recordParam = new URLSearchParams(window.location.search).get("record");
const recordIndex = recordParam !== null ? parseInt(recordParam, 10) : -1;
const isRecordMode = recordIndex >= 0 && recordIndex <= 5;

export default function App() {
  // ── 录制模式 ──────────────────────────────────────────────────────────────
  if (isRecordMode) {
    const stage = STAGES[recordIndex];
    return (
      <>
        {/* 强制页面背景透明 */}
        <style>{`
          html, body { background: transparent !important; }
          @media (prefers-reduced-motion: reduce) {
            * { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
          }
        `}</style>
        {/* 固定 300×270 容器，无任何背景色 */}
        <div style={{ width: 300, height: 270 }}>
          <PlantStage {...stage} index={recordIndex} hideLabel />
        </div>
      </>
    );
  }

  // ── 普通展示模式 ──────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-100 via-sky-50/60 to-emerald-50 flex flex-col items-center justify-center py-14 px-4">
      <header className="mb-10 text-center">
        <h1 className="text-xl font-medium text-green-800/40 tracking-[0.3em] mb-1.5">蒲公英</h1>
        <p className="text-[11px] text-green-600/25 tracking-[0.35em] uppercase">The Life of a Dandelion</p>
      </header>

      <div className="grid grid-cols-3 gap-x-0 gap-y-8">
        {STAGES.map((stage, i) => (
          <PlantStage key={i} {...stage} index={i} />
        ))}
      </div>

      <style>{`
        @media (prefers-reduced-motion: reduce) {
          * { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
        }
      `}</style>
    </div>
  );
}
