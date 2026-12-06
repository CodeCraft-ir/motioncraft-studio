import { useEffect, useState, type MouseEvent } from "react";
import { flushSync } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { Moon, Sun } from "lucide-react";

const INK_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><filter id="f" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed="7"/><feDisplacementMap in="SourceGraphic" scale="34"/></filter><g filter="url(#f)" fill="#000"><circle cx="100" cy="100" r="62"/><circle cx="150" cy="58" r="11"/><circle cx="48" cy="152" r="9"/><circle cx="160" cy="140" r="7"/><circle cx="42" cy="60" r="6"/></g></svg>`;
const INK_MASK = `url("data:image/svg+xml,${encodeURIComponent(INK_SVG)}")`;

type VTDocument = Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } };

export function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => setDark(document.documentElement.classList.contains("dark")), []);

  const toggle = (e: MouseEvent<HTMLButtonElement>) => {
    const next = !dark;
    const apply = () => {
      document.documentElement.classList.toggle("dark", next);
      localStorage.setItem("theme", next ? "dark" : "light");
      setDark(next);
    };
    const doc = document as VTDocument;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!doc.startViewTransition || reduce) return apply();
    const x = e.clientX;
    const y = e.clientY;
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const t = doc.startViewTransition(() => flushSync(apply));
    void t.ready.then(() => {
      // Ink blot: a turbulence-distorted circle used as a mask that grows from the click point.
      const steps = [0, 0.12, 0.3, 0.6, 1];
      const max = r * 4;
      document.documentElement.animate(
        steps.map((k) => {
          const size = Math.max(1, max * k * k * 0.6 + max * k * 0.4);
          return {
            maskImage: INK_MASK,
            maskRepeat: "no-repeat",
            maskSize: `${size}px ${size}px`,
            maskPosition: `${x - size / 2}px ${y - size / 2}px`,
          };
        }),
        { duration: 1100, easing: "cubic-bezier(0.55, 0, 0.25, 1)", pseudoElement: "::view-transition-new(root)", fill: "both" },
      );
    });
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "حالت روشن" : "حالت تیره"}
      className="relative grid size-10 place-items-center overflow-hidden rounded-full border bg-background text-foreground transition-colors hover:bg-muted"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={dark ? "moon" : "sun"}
          initial={{ y: 18, rotate: -90, opacity: 0 }}
          animate={{ y: 0, rotate: 0, opacity: 1 }}
          exit={{ y: -18, rotate: 90, opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {dark ? <Moon className="size-4" /> : <Sun className="size-4" />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
