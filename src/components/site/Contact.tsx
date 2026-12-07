import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Mail, Phone } from "lucide-react";
import { FlashlightBeam } from "./FlashlightBeam";
import { LogoMark } from "./Logo";
import { Magnetic } from "./Magnetic";
import { WhatsAppIcon } from "./icons";
import { EMAIL, PHONES, WHATSAPP_URL } from "./site-data";

const EASE = [0.22, 1, 0.36, 1] as const;
const LINE = ["بیا", "با", "هم", "یه", "چیز", "خوب", "بسازیم."];

export function Contact() {
  const ref = useRef<HTMLElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.9, 1]);
  const radius = useTransform(scrollYProgress, [0, 1], [80, 28]);

  return (
    <section id="contact" ref={ref} className="scroll-mt-28 pb-6">
      <motion.div ref={sceneRef} style={{ scale, borderRadius: radius }} className="relative touch-pan-y overflow-hidden bg-flashlight px-6 py-14 text-flashlight-foreground sm:px-12 sm:py-20">
        <FlashlightBeam targetRef={sceneRef} />
        <motion.div
          className="pointer-events-none absolute -left-16 -top-10 opacity-[0.06]"
          animate={{ rotate: [0, 8, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        >
          <LogoMark className="h-72 w-96" />
        </motion.div>
        <span className="text-xs opacity-60">تماس</span>
        <motion.h2 className="mt-4 max-w-2xl font-display text-4xl leading-[1.35] sm:text-6xl" initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }}>
          {LINE.map((w, i) => (
            <span key={i} className="inline-block overflow-hidden pb-[0.1em] align-bottom">
              <motion.span
                className={`inline-block ${i >= 4 ? "text-accent" : ""}`}
                variants={{ hidden: { y: "110%" }, show: { y: 0, transition: { duration: 0.9, ease: EASE, delay: i * 0.06 } } }}
              >
                {w}&nbsp;
              </motion.span>
            </span>
          ))}
        </motion.h2>
        <div className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-center">
          <Magnetic>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-flashlight-foreground px-8 py-5 text-flashlight"
            >
              <span className="absolute inset-0 origin-bottom scale-y-0 rounded-full bg-whatsapp transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100" />
              <WhatsAppIcon className="relative size-6" />
              <span className="relative font-semibold">پیام در واتس‌اپ</span>
            </a>
          </Magnetic>
          <div dir="ltr" className="flex flex-col items-end gap-2 font-mono text-sm opacity-80 sm:items-start">
            <a href={`mailto:${EMAIL}`} className="inline-flex items-center gap-2 hover:opacity-100"><Mail className="size-4" />{EMAIL}</a>
            {PHONES.map((p) => (
              <a key={p.tel} href={`tel:${p.tel}`} className="inline-flex items-center gap-2"><Phone className="size-4" />{p.label}</a>
            ))}
          </div>
        </div>
      </motion.div>
      <footer className="flex flex-wrap items-center justify-between gap-3 px-2 pt-6 text-xs text-muted-foreground">
        <span>© مرتضی نوری مجد</span>
        <span dir="ltr" className="font-mono">SOFTWARE ENGINEERING • FULL STACK • DATA</span>
      </footer>
    </section>
  );
}
