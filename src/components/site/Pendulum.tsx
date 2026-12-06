import { motion, useReducedMotion } from "motion/react";

export function Pendulum({ play }: { play: boolean }) {
  const reduceMotion = useReducedMotion();
  const swinging = play && !reduceMotion;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute left-0 top-16 z-0 h-16 w-16 sm:top-0 sm:h-28 lg:h-[25rem]"
    >
      <motion.div
        className="absolute inset-0 origin-top"
        initial={{ rotate: -16 }}
        animate={swinging ? { rotate: [-16, 16, -16] } : { rotate: reduceMotion ? 0 : -16 }}
        transition={
          swinging
            ? { duration: 4.8, repeat: Infinity, ease: "easeInOut" }
            : { duration: 0 }
        }
      >
        <span className="absolute left-1/2 top-0 h-[calc(100%-1rem)] w-px -translate-x-1/2 bg-foreground/80 sm:h-[calc(100%-1.25rem)] lg:h-[calc(100%-1.5rem)]" />
        <span className="absolute bottom-0 left-1/2 size-8 -translate-x-1/2 rounded-full bg-primary shadow-lg sm:size-10 lg:size-12">
          <span className="absolute inset-[38%] rounded-full bg-primary-foreground/35" />
        </span>
      </motion.div>
    </div>
  );
}
