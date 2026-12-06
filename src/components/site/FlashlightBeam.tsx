import { useEffect } from "react";
import { Flashlight } from "lucide-react";
import {
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
} from "motion/react";

export function FlashlightBeam() {
  const reduceMotion = useReducedMotion();
  const angle = useMotionValue(142);
  const maskImage = useMotionTemplate`conic-gradient(from ${angle}deg at 12% 4%, black 0deg, black 27deg, transparent 30deg, transparent 360deg)`;

  useEffect(() => {
    if (reduceMotion) {
      angle.set(166);
      return;
    }
    const controls = animate(angle, [142, 215, 142], {
      duration: 10,
      repeat: Infinity,
      ease: "easeInOut",
    });
    return () => controls.stop();
  }, [angle, reduceMotion]);

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 bg-flashlight-foreground mix-blend-difference"
        style={{ maskImage, WebkitMaskImage: maskImage }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-[12%] top-[4%] z-30 text-flashlight-foreground mix-blend-difference"
        animate={reduceMotion ? { rotate: -8 } : { rotate: [-30, 65, -30] }}
        transition={{ duration: 10, repeat: reduceMotion ? 0 : Infinity, ease: "easeInOut" }}
      >
        <Flashlight className="size-7 -translate-x-1/2 -translate-y-1/2 sm:size-8" strokeWidth={1.8} />
      </motion.div>
    </>
  );
}
