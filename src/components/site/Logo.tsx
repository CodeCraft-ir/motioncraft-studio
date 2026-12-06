import { motion } from "motion/react";
import { LOGO_PATHS, LOGO_VIEWBOX } from "./logo-paths";

export function LogoMark({ className, animated = false }: { className?: string; animated?: boolean }) {
  return (
    <svg viewBox={LOGO_VIEWBOX} className={className} aria-hidden="true" fill="currentColor">
      {LOGO_PATHS.map((d, i) =>
        animated ? (
          <motion.path
            key={i}
            d={d}
            whileHover={{ x: i === 0 ? 10 : -10 }}
            transition={{ type: "spring", stiffness: 300, damping: 15 }}
          />
        ) : (
          <path key={i} d={d} />
        ),
      )}
    </svg>
  );
}
