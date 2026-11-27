import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const MASCOT_BITMAP = [
  "...XXXXXX...",
  "..XXXXXXXX..",
  ".XXXXXXXXXX.",
  ".XXXXXXXXXX.",
  ".XXXXXXXXXX.",
  ".XXXXXXXXXX.",
  ".XXXXXXXXXX.",
  ".XXXXXXXXXX.",
  ".XXXXXXXXXX.",
  ".XX.XXXX.XX.",
  "..X..XX..X..",
];

const QUIPS = [
  "404: snack not found",
  "psst, try the CLI tools",
  "I’m a pixel, not a bug",
  "git commit -m “boop”",
  "200 OK: still vibing",
  "ctrl+z won’t un-boop me",
  "running on 30MB RAM",
  "compiled in 1.8ms",
  "have you checked dark mode?",
  "no cookies, just pixels",
  "sudo make me a sandwich",
  "12 builds, zero regrets",
  "careful, I’m load-bearing",
  "ping... pong!",
  "hover the projects list",
  "cache warmed, brain empty",
];

const GRID_W = 14;
const GRID_H = 13;
const PIXEL_SIZE = 4; // 14*4 = 56px, 13*4 = 52px
const MIN_CLICKS_FOR_BLAST = 3;
const BLAST_PROBABILITY = 0.2;
const POKE_RESET_MS = 2000;
const RESPAWN_DELAY_MS = 800;

type MascotPhase = "idle" | "exploded" | "rising";

interface Particle {
  id: string;
  startX: number;
  startY: number;
  dx: number;
  dy: number;
  rotate: number;
  color: string;
}

const getRandomQuipIndex = (current: number): number => {
  if (QUIPS.length <= 1) return 0;
  const candidate = Math.floor(Math.random() * QUIPS.length);
  if (candidate !== current) return candidate;
  return (current + 1 + Math.floor(Math.random() * (QUIPS.length - 1))) % QUIPS.length;
};

export const PixelMascot: React.FC = () => {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const pokeCountRef = useRef(0);
  const pokeResetTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const respawnTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const shouldReduceMotion = useReducedMotion();

  const [pupilOffset, setPupilOffset] = useState({ dx: 1, dy: 1 });
  const [isBlinking, setIsBlinking] = useState(false);
  const [isHopping, setIsHopping] = useState(false);
  const [quipIndex, setQuipIndex] = useState(-1);
  const [bubbleVisible, setBubbleVisible] = useState(false);
  const [phase, setPhase] = useState<MascotPhase>("idle");
  const [particles, setParticles] = useState<Particle[]>([]);

  const bodyPixels = useMemo(() => {
    const grid: number[][] = Array.from({ length: GRID_H }, (_, y) =>
      Array.from({ length: GRID_W }, (_, x) =>
        MASCOT_BITMAP[y - 1]?.[x - 1] === "X" ? 1 : 0,
      ),
    );

    const rects: { x: number; y: number; fill: string }[] = [];
    for (let y = 0; y < GRID_H; y++) {
      for (let x = 0; x < GRID_W; x++) {
        if (grid[y][x]) {
          rects.push({ x, y, fill: "var(--lime)" });
        } else if (
          grid[y - 1]?.[x] ||
          grid[y + 1]?.[x] ||
          grid[y][x - 1] ||
          grid[y][x + 1]
        ) {
          rects.push({ x, y, fill: "currentColor" });
        }
      }
    }
    return rects;
  }, []);

  // Track cursor position for pupil direction
  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      const btn = buttonRef.current;
      if (!btn) return;
      const rect = btn.getBoundingClientRect();
      const dx = e.clientX > rect.left + rect.width / 2 ? 1 : 0;
      const dy = e.clientY > rect.top + rect.height / 2 ? 1 : 0;
      setPupilOffset({ dx, dy });
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, []);

  // Periodic blink
  useEffect(() => {
    if (shouldReduceMotion) return;

    let blinkTimeout: ReturnType<typeof setTimeout> | undefined;
    const interval = setInterval(() => {
      setIsBlinking(true);
      blinkTimeout = setTimeout(() => setIsBlinking(false), 130);
    }, 4200);

    return () => {
      clearInterval(interval);
      if (blinkTimeout) clearTimeout(blinkTimeout);
    };
  }, [shouldReduceMotion]);

  // Auto-hide speech bubble
  useEffect(() => {
    if (!bubbleVisible) return;
    const timer = setTimeout(() => setBubbleVisible(false), 2200);
    return () => clearTimeout(timer);
  }, [bubbleVisible, quipIndex]);

  // Cleanup explosion/poke timers on unmount
  useEffect(() => {
    return () => {
      if (pokeResetTimerRef.current) clearTimeout(pokeResetTimerRef.current);
      if (respawnTimerRef.current) clearTimeout(respawnTimerRef.current);
    };
  }, []);

  const triggerExplosion = () => {
    pokeCountRef.current = 0;
    if (pokeResetTimerRef.current) clearTimeout(pokeResetTimerRef.current);
    if (respawnTimerRef.current) clearTimeout(respawnTimerRef.current);

    setBubbleVisible(false);
    setIsHopping(false);

    // Sample pixels from the mascot bitmap for a crisp radial burst
    const cx = (GRID_W * PIXEL_SIZE) / 2;
    const cy = (GRID_H * PIXEL_SIZE) / 2;
    const burst: Particle[] = bodyPixels
      .filter((_, idx) => idx % 2 === 0)
      .map((pixel, idx) => {
        const startX = pixel.x * PIXEL_SIZE;
        const startY = pixel.y * PIXEL_SIZE;
        const angle =
          Math.atan2(startY - cy, startX - cx) + (Math.random() - 0.5) * 0.7;
        const speed = 52 + Math.random() * 78;
        const accentRoll = Math.random();
        const color =
          accentRoll > 0.82
            ? "var(--pink)"
            : pixel.fill === "currentColor"
              ? "var(--ink)"
              : "var(--lime)";

        return {
          id: `${Date.now()}-${idx}`,
          startX,
          startY,
          dx: Math.cos(angle) * speed,
          dy: Math.sin(angle) * speed - 14,
          rotate: (Math.random() - 0.5) * 260,
          color,
        };
      });

    setParticles(burst);
    setPhase("exploded");

    respawnTimerRef.current = setTimeout(() => {
      setParticles([]);
      setPhase("rising");
    }, RESPAWN_DELAY_MS);
  };

  const handlePoke = () => {
    if (phase !== "idle") return;

    pokeCountRef.current += 1;
    if (pokeResetTimerRef.current) clearTimeout(pokeResetTimerRef.current);
    pokeResetTimerRef.current = setTimeout(() => {
      pokeCountRef.current = 0;
    }, POKE_RESET_MS);

    if (
      !shouldReduceMotion &&
      pokeCountRef.current >= MIN_CLICKS_FOR_BLAST &&
      Math.random() < BLAST_PROBABILITY
    ) {
      triggerExplosion();
      return;
    }

    setIsHopping(false);
    requestAnimationFrame(() => {
      setIsHopping(true);
    });
    setQuipIndex((prev) => getRandomQuipIndex(prev));
    setBubbleVisible(true);
  };

  const bubbleText = quipIndex >= 0 ? QUIPS[quipIndex] : "";

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        onClick={handlePoke}
        onAnimationEnd={() => setIsHopping(false)}
        aria-label="Poke the pixel mascot"
        disabled={phase !== "idle"}
        className={`absolute -top-[3.15rem] right-6 bg-transparent border-0 p-0 text-[var(--ink)] leading-none z-10 focus-visible:outline-2 ${
          phase === "idle" ? "cursor-pointer" : "pointer-events-none"
        } ${phase === "idle" ? (isHopping ? "mascot-hop" : "mascot-bob") : ""}`}
      >
        <motion.div
          initial={false}
          animate={
            phase === "exploded"
              ? { y: 54, opacity: 0 }
              : phase === "rising"
                ? { y: [54, 0], opacity: [1, 1] }
                : { y: 0, opacity: 1 }
          }
          transition={
            phase === "rising"
              ? {
                  y: { type: "spring", stiffness: 320, damping: 22 },
                  opacity: { duration: 0.05 },
                }
              : { duration: 0 }
          }
          onAnimationComplete={() => {
            if (phase === "rising") {
              setPhase("idle");
            }
          }}
        >
          <svg
            viewBox="0 0 14 13"
            width="56"
            height="52"
            shapeRendering="crispEdges"
            aria-hidden="true"
            className="block"
          >
            {bodyPixels.map((pixel) => (
              <rect
                key={`${pixel.x}-${pixel.y}`}
                x={pixel.x}
                y={pixel.y}
                width="1"
                height="1"
                fill={pixel.fill}
              />
            ))}
            <g className={`mascot-eye ${isBlinking ? "blink" : ""}`}>
              <rect x="4" y="4" width="2" height="2" fill="#ffffff" />
              <rect
                x={4 + pupilOffset.dx}
                y={4 + pupilOffset.dy}
                width="1"
                height="1"
                fill="#17122E"
              />
              <rect x="8" y="4" width="2" height="2" fill="#ffffff" />
              <rect
                x={8 + pupilOffset.dx}
                y={4 + pupilOffset.dy}
                width="1"
                height="1"
                fill="#17122E"
              />
            </g>
          </svg>
        </motion.div>
      </button>

      {/* Outward pixel explosion burst */}
      {particles.length > 0 && (
        <div
          aria-hidden="true"
          className="absolute -top-[3.15rem] right-6 w-[56px] h-[52px] pointer-events-none z-30"
        >
          {particles.map((particle) => (
            <motion.span
              key={particle.id}
              initial={{
                x: particle.startX,
                y: particle.startY,
                scale: 1,
                opacity: 1,
                rotate: 0,
              }}
              animate={{
                x: particle.startX + particle.dx,
                y: particle.startY + particle.dy,
                scale: [1, 1.15, 0.35],
                opacity: [1, 1, 0],
                rotate: particle.rotate,
              }}
              transition={{
                duration: 0.6,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{ backgroundColor: particle.color }}
              className="absolute top-0 left-0 w-1.5 h-1.5"
            />
          ))}
        </div>
      )}

      <span
        role="status"
        className={`absolute -top-[3.6rem] right-[5.2rem] sm:right-[5.6rem] max-w-[calc(100vw-7.5rem)] truncate bg-[var(--panel)] text-[var(--ink)] border-2 border-[var(--ink)] rounded-[10px] px-2.5 py-0.5 font-body font-semibold text-[0.75rem] sm:text-[0.8rem] whitespace-nowrap pointer-events-none z-30 transition-all duration-150 ${
          bubbleVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1"
        }`}
      >
        {bubbleText}
      </span>
    </>
  );
};
