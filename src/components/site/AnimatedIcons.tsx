import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";

const draw = (delay = 0) => ({
  initial: { pathLength: 0, opacity: 0 },
  whileInView: { pathLength: 1, opacity: 1 },
  viewport: { once: true },
  transition: { pathLength: { duration: 1.1, delay, ease: "easeInOut" as const }, opacity: { duration: 0.2, delay } },
});

const base = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

/** Timeline / career: a rising path with nodes that pulse. */
export function IconCareer({ className = "size-4" }: { className?: string }) {
  return (
    <svg {...base} className={className} aria-hidden="true">
      <motion.path d="M3 19 L9 13 L13 16 L21 6" {...draw()} />
      <motion.path d="M16 6 H21 V11" {...draw(0.6)} />
      <motion.circle cx="9" cy="13" r="1.4" fill="currentColor" animate={{ scale: [1, 1.6, 1] }} transition={{ duration: 2, repeat: Infinity }} />
    </svg>
  );
}

/** Projects: stacked layers that float apart. */
export function IconLayers({ className = "size-4" }: { className?: string }) {
  return (
    <svg {...base} className={className} aria-hidden="true">
      <motion.path d="M12 3 L21 8 L12 13 L3 8 Z" animate={{ y: [0, -1.5, 0] }} transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }} />
      <motion.path d="M3 12.5 L12 17.5 L21 12.5" animate={{ y: [0, 0.5, 0] }} transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut", delay: 0.15 }} />
      <motion.path d="M3 16.5 L12 21.5 L21 16.5" animate={{ y: [0, 1.5, 0] }} transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut", delay: 0.3 }} />
    </svg>
  );
}

/** Code: brackets with a blinking caret. */
export function IconCode({ className = "size-4" }: { className?: string }) {
  return (
    <svg {...base} className={className} aria-hidden="true">
      <motion.path d="M8 6 L2 12 L8 18" {...draw()} />
      <motion.path d="M16 6 L22 12 L16 18" {...draw(0.3)} />
      <motion.path d="M12 8 V16" animate={{ opacity: [1, 0, 1] }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }} />
    </svg>
  );
}

/** Location: pin that bounces with a ground ring. */
export function IconPin({ className = "size-4" }: { className?: string }) {
  return (
    <svg {...base} className={className} aria-hidden="true">
      <motion.g animate={{ y: [0, -2, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}>
        <path d="M12 20 C7 14 6 12 6 9.5 A6 6 0 0 1 18 9.5 C18 12 17 14 12 20 Z" />
        <circle cx="12" cy="9.5" r="2" />
      </motion.g>
      <motion.ellipse cx="12" cy="21.5" rx="3" ry="0.8" animate={{ scaleX: [1, 0.6, 1], opacity: [0.6, 0.3, 0.6] }} transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }} />
    </svg>
  );
}

/** Process: a gear that turns. */
export function IconGear({ className = "size-4" }: { className?: string }) {
  return (
    <motion.svg {...base} className={className} aria-hidden="true" animate={{ rotate: 360 }} transition={{ duration: 8, repeat: Infinity, ease: "linear" }}>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2 V5 M12 19 V22 M2 12 H5 M19 12 H22 M4.9 4.9 L7 7 M17 17 L19.1 19.1 M4.9 19.1 L7 17 M17 7 L19.1 4.9" />
    </motion.svg>
  );
}

const GLYPHS = "<>/{}[]#$%&*01";

/** Scrambles text into code glyphs and resolves it back, on hover. */
export function ScrambleText({ text, active }: { text: string; active: boolean }) {
  const [out, setOut] = useState(text);
  const raf = useRef(0);
  useEffect(() => {
    if (!active) {
      setOut(text);
      return;
    }
    let frame = 0;
    const tick = () => {
      frame++;
      const resolved = Math.floor(frame / 2);
      setOut(
        text
          .split("")
          .map((c, i) => (i < resolved || c === "." ? c : GLYPHS[(i * 7 + frame) % GLYPHS.length] ?? c))
          .join(""),
      );
      if (resolved < text.length) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [active, text]);
  return <>{out}</>;
}
