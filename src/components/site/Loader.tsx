import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { LOGO_PATHS, LOGO_VIEWBOX } from "./logo-paths";
import { FA_DIGITS } from "./site-data";

const EASE = [0.76, 0, 0.24, 1] as const;
const WORD = "codecraft.ir".split("");

export function Loader({ onDone }: { onDone: () => void }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const total = reduce ? 300 : 2400;
    const start = performance.now();
    let raf = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / total);
      setCount(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else timer = setTimeout(onDone, reduce ? 0 : 350);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      if (timer) clearTimeout(timer);
    };
  }, [onDone]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-primary text-primary-foreground"
      initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
      exit={{ clipPath: "inset(0% 0% 100% 0%)", transition: { duration: 0.9, ease: EASE } }}
      aria-label="در حال بارگذاری"
      role="status"
    >
      <motion.div
        className="flex flex-col items-center gap-6"
        exit={{ y: -80, opacity: 0, transition: { duration: 0.6, ease: EASE } }}
      >
        <svg viewBox={LOGO_VIEWBOX} className="h-24 w-36 overflow-visible sm:h-28 sm:w-44" aria-hidden="true">
          {LOGO_PATHS.map((d, i) => (
            <motion.path
              key={i}
              d={d}
              stroke="currentColor"
              strokeWidth={2.2}
              fill="currentColor"
              initial={{ pathLength: 0, fillOpacity: 0, x: i === 0 ? 70 : -70, rotate: i === 0 ? 12 : -12 }}
              animate={{ pathLength: 1, fillOpacity: 1, x: 0, rotate: 0 }}
              transition={{
                pathLength: { duration: 1.3, ease: "easeInOut", delay: 0.1 },
                fillOpacity: { duration: 0.5, delay: 1.25 },
                x: { duration: 0.9, delay: 1.1, ease: EASE },
                rotate: { duration: 0.9, delay: 1.1, ease: EASE },
              }}
              style={{ transformOrigin: "center", transformBox: "fill-box" }}
            />
          ))}
        </svg>
        <div dir="ltr" className="flex overflow-hidden font-mono text-sm tracking-[0.35em]">
          {WORD.map((c, i) => (
            <motion.span
              key={i}
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ delay: 1.4 + i * 0.04, duration: 0.6, ease: EASE }}
            >
              {c}
            </motion.span>
          ))}
        </div>
      </motion.div>

      <div className="absolute inset-x-6 bottom-8 flex items-end justify-between sm:inset-x-10">
        <span className="text-xs opacity-60">مهندس نرم‌افزار • فول‌استک</span>
        <span className="font-display text-5xl tabular-nums sm:text-7xl">{FA_DIGITS(count)}</span>
      </div>
      <motion.div
        className="absolute bottom-0 right-0 h-0.5 bg-accent"
        style={{ width: `${count}%` }}
      />
    </motion.div>
  );
}
