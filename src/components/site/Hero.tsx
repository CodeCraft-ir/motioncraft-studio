import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, animate, motion, useInView, useReducedMotion, useScroll, useTransform, type Variants } from "motion/react";
const portrait = { url: `${import.meta.env.BASE_URL}images/morteza-portrait.jpg` };
import { Magnetic } from "./Magnetic";
import { Pendulum } from "./Pendulum";
import { WhatsAppIcon } from "./icons";
import { FA_DIGITS, WHATSAPP_URL } from "./site-data";

const EASE = [0.22, 1, 0.36, 1] as const;
const COPY_INTERVAL = 2400;

const word: Variants = {
  hidden: { y: "115%", rotate: 4 },
  show: (i: number) => ({ y: 0, rotate: 0, transition: { duration: 0.65, ease: EASE, delay: 0.08 + i * 0.045 } }),
};

function W({ children, i, className = "" }: { children: ReactNode; i: number; className?: string }) {
  return (
    <span className="inline-block overflow-hidden pb-[0.12em] align-bottom">
      <motion.span className={`inline-block ${className}`} variants={word} custom={i}>
        {children}
      </motion.span>
    </span>
  );
}

function AvailabilityBadge() {
  return (
    <motion.span
      className="inline-flex translate-y-[-0.3em] items-center gap-2 rounded-full border bg-card px-3 py-1.5 align-middle font-sans text-xs sm:text-sm"
      variants={{ hidden: { opacity: 0, x: -20 }, show: { opacity: 1, x: 0, transition: { delay: 0.55, duration: 0.45 } } }}
    >
      <span className="relative flex size-2.5">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-online opacity-70" />
        <span className="relative inline-flex size-2.5 rounded-full bg-online" />
      </span>
      آماده همکاری
    </motion.span>
  );
}

function HeroMessage({ kind, play }: { kind: 0 | 1; play: boolean }) {
  return (
    <motion.span className="block" initial="hidden" animate={play ? "show" : "hidden"} exit="hidden">
      {kind === 0 ? (
        <>
          <W i={0}>سلام، من</W>{" "}
          <span className="inline-block align-middle">
            <motion.span
              className="mx-1 inline-block size-14 overflow-hidden rounded-2xl border-4 border-card shadow-lg sm:size-20"
              variants={{
                hidden: { scale: 0, rotate: -25 },
                show: { scale: 1, rotate: -6, transition: { type: "spring", stiffness: 200, damping: 14, delay: 0.25 } },
              }}
              whileHover={{ rotate: 6, scale: 1.12 }}
            >
              <img src={portrait.url} alt="" className="size-full object-cover" />
            </motion.span>
          </span>{" "}
          <W i={2}>مرتضی نوری مجد</W> <W i={3}>هستم!</W>
          <br />
          <W i={4} className="text-muted-foreground/60">مهندس نرم‌افزار و</W>{" "}
          <W i={5}>فول‌استک</W> <W i={6} className="text-muted-foreground/60">در</W>
          <br />
          <W i={7} className="text-accent"><span dir="ltr">CodeCraft.ir</span></W>{" "}
          <AvailabilityBadge />
        </>
      ) : (
        <>
          <W i={0}>ایده‌ی تو رو</W> <W i={1} className="text-muted-foreground/60">به محصولی</W>
          <br />
          <W i={2}>سریع، مقیاس‌پذیر</W> <W i={3} className="text-muted-foreground/60">و کاربرپسند</W>
          <br />
          <W i={4} className="text-accent">تبدیل می‌کنم.</W>{" "}
          <AvailabilityBadge />
        </>
      )}
    </motion.span>
  );
}

function CountUp({ to, play }: { to: number; play: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!play || !inView) return;
    const c = animate(0, to, { duration: 1.8, ease: EASE, delay: 0.9, onUpdate: (x) => setV(Math.round(x)) });
    return () => c.stop();
  }, [play, inView, to]);
  return <span ref={ref}>{FA_DIGITS(v)}+</span>;
}

export function Hero({ play }: { play: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const [copy, setCopy] = useState<0 | 1>(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.2]);

  useEffect(() => {
    if (!play || reduceMotion) return;
    const timer = window.setInterval(() => setCopy((current) => current === 0 ? 1 : 0), COPY_INTERVAL);
    return () => window.clearInterval(timer);
  }, [play, reduceMotion]);

  return (
    <motion.section
      id="about"
      ref={ref}
      initial="hidden"
      animate={play ? "show" : "hidden"}
      style={{ y, opacity }}
      className="relative pt-32 sm:pt-40"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-visible">
        <motion.div
          className="absolute right-[10%] top-24 size-64 rounded-full bg-matcha/25 blur-3xl sm:size-96"
          animate={{ x: [0, -60, 20, 0], y: [0, 40, -20, 0], scale: [1, 1.15, 0.95, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute left-[5%] top-56 size-56 rounded-full bg-sand/30 blur-3xl sm:size-80"
          animate={{ x: [0, 50, -30, 0], y: [0, -30, 30, 0], scale: [1, 0.9, 1.1, 1] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
      <Pendulum play={play} />
      <h1 className="relative z-10 font-display text-[2.1rem] leading-[1.35] tracking-tight sm:text-5xl sm:leading-[1.3] lg:text-[3.6rem]">
        <span className="sr-only">مرتضی نوری مجد؛ مهندس نرم‌افزار و توسعه‌دهنده فول‌استک در CodeCraft.ir</span>
        <span aria-hidden="true" className="relative block min-h-[15.5rem] sm:min-h-[15rem] lg:min-h-[16rem]">
          <AnimatePresence mode="wait">
            <HeroMessage key={copy} kind={copy} play={play} />
          </AnimatePresence>
        </span>
      </h1>

      <motion.div
        className="mt-10 flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between"
        variants={{ hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { delay: 0.85, duration: 0.8, ease: EASE } } }}
      >
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          <Magnetic>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-3 rounded-full bg-primary px-7 py-4 text-primary-foreground"
            >
              <WhatsAppIcon className="size-5 transition-transform duration-500 group-hover:rotate-[360deg]" />
              <span className="font-medium">گفتگو در واتس‌اپ</span>
            </a>
          </Magnetic>
          <p className="max-w-sm text-sm leading-7 text-muted-foreground">
            بیش از ۱۲ سال طراحی و پیاده‌سازی راهکارهای نرم‌افزاری؛ از رابط کاربری تا سرور، داده و هوش مصنوعی.
          </p>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex flex-col">
            <span className="font-display text-4xl"><CountUp to={12} play={play} /></span>
            <span className="text-xs text-muted-foreground">سال تجربه</span>
          </div>
          <span className="h-10 w-px bg-border" />
          <div className="flex flex-col">
            <span className="font-display text-4xl"><CountUp to={5} play={play} /></span>
            <span className="text-xs text-muted-foreground">سال React</span>
          </div>
        </div>
      </motion.div>
    </motion.section>
  );
}
