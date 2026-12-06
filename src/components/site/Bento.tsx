import { useState, type PointerEvent, type ReactNode } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { ArrowUpLeft } from "lucide-react";
import { LogoMark } from "./Logo";
import { IconCareer, IconCode, IconGear, IconLayers, IconPin, ScrambleText } from "./AnimatedIcons";
import { EXPERIENCE, FA_DIGITS, PHONES, PROJECTS, STACK, STEPS } from "./site-data";

const EASE = [0.22, 1, 0.36, 1] as const;

function Tag({ children, icon }: { children: ReactNode; icon?: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-background py-1 pe-3 ps-1.5 text-xs text-foreground shadow-sm">
      {icon && <span className="grid size-5 place-items-center rounded-full bg-muted">{icon}</span>}
      {children}
    </span>
  );
}

function Card({
  children,
  className = "",
  id,
  index = 0,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  index?: number;
}) {
  const rx = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 });
  const ry = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 });
  const onMove = (e: PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    if (e.pointerType === "mouse") {
      ry.set(((e.clientX - r.left) / r.width - 0.5) * 6);
      rx.set(-((e.clientY - r.top) / r.height - 0.5) * 6);
    }
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
    e.currentTarget.style.setProperty("--spot", "1");
  };
  return (
    <motion.article
      id={id}
      onPointerMove={onMove}
      onPointerLeave={(e) => {
        e.currentTarget.style.setProperty("--spot", "0");
        rx.set(0);
        ry.set(0);
      }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      initial={{ opacity: 0, y: 60, scale: 0.96, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, ease: EASE, delay: (index % 3) * 0.1 }}
      whileHover={{ y: -4 }}
      className={`spotlight scroll-mt-28 overflow-hidden rounded-3xl border p-5 ${className}`}
    >
      {children}
    </motion.article>
  );
}

function ExperienceCard() {
  return (
    <Card id="experience" index={0} className="bg-card">
      <div className="flex items-center justify-between">
        <Tag icon={<IconCareer className="size-3.5" />}>سوابق و تخصص‌ها</Tag>
        <span dir="ltr" className="font-mono text-[11px] text-muted-foreground">12+ YRS</span>
      </div>
      <div className="relative mt-6 ps-6">
        <motion.span
          className="absolute right-[5px] top-2 bottom-2 w-px origin-top bg-border"
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: EASE, delay: 0.3 }}
        />
        <ul className="flex flex-col gap-5">
          {EXPERIENCE.map((e, i) => (
            <motion.li
              key={e.title}
              className="relative"
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 + i * 0.12, duration: 0.6, ease: EASE }}
            >
              <span className={`absolute -right-6 top-1.5 size-2.5 rounded-full ${i === 0 ? "bg-foreground" : "bg-foreground/70"}`} />
              <h3 className="text-sm font-semibold">{e.title}</h3>
              <p className="mt-1 text-xs leading-6 text-muted-foreground">{e.desc}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </Card>
  );
}

function ProjectsCard() {
  const [hover, setHover] = useState<string | null>(null);
  return (
    <Card id="projects" index={1} className="border-transparent bg-matcha text-matcha-foreground">
      <div className="flex items-center justify-between">
        <Tag icon={<IconLayers className="size-3.5" />}>پروژه‌های منتخب</Tag>
        <span className="text-[11px] opacity-70">{FA_DIGITS(PROJECTS.length)} محصول</span>
      </div>
      <div className="relative my-5 grid h-28 place-items-center">
        <motion.div
          className="absolute size-28 rounded-full border border-current opacity-20"
          animate={{ rotate: 360 }}
          transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
          style={{ borderStyle: "dashed" }}
        />
        <motion.div
          className="absolute size-20 rounded-full border border-current opacity-30"
          animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.1, 0.3] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
        <LogoMark animated className="relative h-12 w-16" />
      </div>
      <ul className="flex flex-col">
        {PROJECTS.map((p) => (
          <li key={p.name}>
            <a
              href={p.url}
              target="_blank"
              rel="noreferrer"
              onPointerEnter={() => setHover(p.name)}
              onPointerLeave={() => setHover(null)}
              className="group flex items-center justify-between gap-3 border-t border-current/15 py-2.5"
            >
              <span className="min-w-0">
                <span dir="ltr" className="block text-sm font-semibold transition-transform duration-300 group-hover:-translate-x-1"><ScrambleText text={p.name} active={hover === p.name} /></span>
                <span className="block truncate text-xs opacity-70">{p.desc}</span>
              </span>
              <ArrowUpLeft className="size-4 shrink-0 opacity-50 transition-all duration-300 group-hover:-translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100" />
            </a>
          </li>
        ))}
      </ul>
    </Card>
  );
}

function StackCard() {
  return (
    <Card id="stack" index={2} className="bg-card">
      <div className="flex items-center justify-between">
        <Tag icon={<IconCode className="size-3.5" />}>پشته فنی</Tag>
        <span dir="ltr" className="font-mono text-[11px] text-muted-foreground">{"</>"}</span>
      </div>
      <div className="mt-6 flex flex-col gap-6">
        {STACK.map((g, gi) => (
          <div key={g.group}>
            <span className="text-xs text-muted-foreground">{g.group}</span>
            <div dir="ltr" className="mt-2 flex flex-wrap justify-end gap-1.5">
              {g.items.map((it, i) => (
                <motion.span
                  key={it}
                  initial={{ opacity: 0, scale: 0.6, y: 10 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.3 + gi * 0.15 + i * 0.05 }}
                  whileHover={{ y: -3, rotate: -2 }}
                  className="cursor-default rounded-full border bg-background px-3 py-1 font-mono text-[11px]"
                >
                  {it}
                </motion.span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

function LocationCard() {
  return (
    <Card id="contact-card" index={0} className="flex flex-col border-transparent bg-sand text-sand-foreground">
      <div className="flex items-center justify-between">
        <Tag icon={<IconPin className="size-3.5" />}>موقعیت و تماس</Tag>
        <span dir="ltr" className="font-mono text-[11px] opacity-70">IR • REMOTE</span>
      </div>
      <div className="dot-grid relative my-5 grid h-36 place-items-center rounded-2xl">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="absolute size-10 rounded-full border border-current"
            animate={{ scale: [0.4, 3.2], opacity: [0.7, 0] }}
            transition={{ duration: 3, repeat: Infinity, delay: i, ease: "easeOut" }}
          />
        ))}
        <span className="relative size-3 rounded-full bg-current" />
        <span dir="ltr" className="absolute bottom-2 font-mono text-[10px] tracking-[0.4em] opacity-70">IRAN · UTC+3:30</span>
      </div>
      <p className="text-sm font-semibold">همکاری ریموت و پروژه‌ای</p>
      <div dir="ltr" className="mt-2 flex flex-col items-end gap-1 font-mono text-xs">
        {PHONES.map((p) => (
          <a key={p.tel} href={`tel:${p.tel}`} className="underline-offset-4 hover:underline">{p.label}</a>
        ))}
      </div>
    </Card>
  );
}

function ProcessCard() {
  const [step, setStep] = useState(0);
  const current = STEPS[step] ?? STEPS[0];
  return (
    <Card id="process" index={1} className="flex flex-col bg-card md:col-span-2">
      <div className="flex items-center justify-between">
        <Tag icon={<IconGear className="size-3.5" />}>روش کار</Tag>
        <span className="text-[11px] text-muted-foreground">مهندسی انتها به انتها</span>
      </div>
      <div className="relative flex min-h-44 flex-1 items-end py-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            role="tabpanel"
            initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -16, filter: "blur(6px)" }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <h3 className="font-display text-xl sm:text-2xl">
              <span className="text-accent">{FA_DIGITS(`0${step + 1}`)}.</span> {current.title}
            </h3>
            <p className="mt-3 max-w-xl text-sm leading-7 text-muted-foreground">{current.desc}</p>
          </motion.div>
        </AnimatePresence>
      </div>
      <div role="tablist" aria-label="مراحل کار" className="flex gap-1 overflow-x-auto rounded-full border bg-background p-1 [scrollbar-width:none]">
        {STEPS.map((s, i) => (
          <button
            key={s.title}
            role="tab"
            type="button"
            aria-selected={step === i}
            onClick={() => setStep(i)}
            className={`relative flex-1 shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-xs transition-colors ${step === i ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
          >
            {step === i && (
              <motion.span layoutId="step-pill" className="absolute inset-0 rounded-full bg-primary" transition={{ type: "spring", stiffness: 400, damping: 32 }} />
            )}
            <span className="relative">گام {FA_DIGITS(`0${i + 1}`)}</span>
          </button>
        ))}
      </div>
    </Card>
  );
}

export function Bento() {
  return (
    <div className="flex flex-col gap-4">
      <section aria-label="سوابق، پروژه‌ها و پشته فنی" className="grid gap-4 md:grid-cols-3">
        <ExperienceCard />
        <ProjectsCard />
        <StackCard />
      </section>
      <section aria-label="تماس و روش کار" className="grid gap-4 md:grid-cols-3">
        <LocationCard />
        <ProcessCard />
      </section>
    </div>
  );
}
