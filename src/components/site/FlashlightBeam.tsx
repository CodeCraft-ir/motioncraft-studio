import { useEffect, type RefObject } from "react";
import { Flashlight } from "lucide-react";
import {
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";

export function FlashlightBeam({ targetRef }: { targetRef: RefObject<HTMLElement | null> }) {
  const reduceMotion = useReducedMotion();
  const angle = useMotionValue(142);
  const smoothAngle = useSpring(angle, { stiffness: 180, damping: 24, mass: 0.35 });
  const torchRotate = useTransform(smoothAngle, (value) => value - 172);
  const maskImage = useMotionTemplate`conic-gradient(from ${smoothAngle}deg at 12% 4%, black 0deg, black 27deg, transparent 30deg, transparent 360deg)`;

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
    const target = targetRef.current;
    if (!target) return () => controls.stop();

    const followPointer = (event: PointerEvent) => {
      controls.stop();
      const rect = target.getBoundingClientRect();
      const sourceX = rect.left + rect.width * 0.12;
      const sourceY = rect.top + rect.height * 0.04;
      const dx = event.clientX - sourceX;
      const dy = event.clientY - sourceY;
      let direction = Math.atan2(dx, -dy) * 180 / Math.PI;
      if (direction < 0) direction += 360;
      const centered = Math.min(228, Math.max(132, direction));
      angle.set(centered - 13.5);
    };

    target.addEventListener("pointerdown", followPointer, { passive: true });
    target.addEventListener("pointermove", followPointer, { passive: true });
    return () => {
      controls.stop();
      target.removeEventListener("pointerdown", followPointer);
      target.removeEventListener("pointermove", followPointer);
    };
  }, [angle, reduceMotion, targetRef]);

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
        style={{ rotate: torchRotate }}
      >
        <Flashlight className="size-7 -translate-x-1/2 -translate-y-1/2 sm:size-8" strokeWidth={1.8} />
      </motion.div>
    </>
  );
}
