import { motion, useReducedMotion } from "motion/react";

export function Pendulum({ play }: { play: boolean }) {
  const reduceMotion = useReducedMotion();
  if (reduceMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 top-0 z-30 h-72 w-16 -translate-x-1/2 sm:h-96 lg:h-[28rem]"
    >
      <motion.div
        className="absolute inset-0 origin-top"
        initial={{ rotate: -24 }}
        animate={play ? { rotate: [-24, 24, -24] } : { rotate: -24 }}
        transition={play ? { duration: 4.8, repeat: Infinity, ease: "easeInOut" } : { duration: 0 }}
      >
        <span className="absolute left-1/2 top-0 h-[calc(100%-0.75rem)] w-px -translate-x-1/2 bg-foreground sm:h-[calc(100%-1rem)] sm:w-0.5" />
        <span className="absolute bottom-0 left-1/2 size-6 -translate-x-1/2 rounded-full bg-primary sm:size-8" />
      </motion.div>
    </div>
  );
}
