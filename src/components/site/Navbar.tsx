import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { ArrowUpLeft } from "lucide-react";
import { LogoMark } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";
import { EMAIL, NAV, PHONES, WHATSAPP_URL } from "./site-data";
import { lockScroll, scrollToId } from "./smooth-scroll";
import { WhatsAppIcon } from "./icons";

const EASE = [0.76, 0, 0.24, 1] as const;

export function Navbar({ show }: { show: boolean }) {
  const [active, setActive] = useState("about");
  const [hovered, setHovered] = useState<string | null>(null);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(v > prev && v > 240);
    setScrolled(v > 24);
  });

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((en) => en.isIntersecting && setActive(en.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    NAV.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    lockScroll(open);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    setTimeout(() => scrollToId(id), open ? 450 : 0);
  };

  const pill = hovered ?? active;

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6"
        initial={{ y: -120 }}
        animate={{ y: show && (!hidden || open) ? 0 : -120 }}
        transition={{ duration: 0.6, ease: EASE }}
      >
        <div
          className={`mx-auto flex max-w-5xl items-center justify-between gap-4 rounded-full border px-3 py-2 transition-[background-color,box-shadow] duration-500 sm:px-4 ${
            scrolled || open ? "bg-card/80 shadow-[0_10px_40px_-20px_color-mix(in_oklab,var(--foreground)_40%,transparent)] backdrop-blur-xl" : "bg-card"
          }`}
        >
          <a href="#about" onClick={(e) => { e.preventDefault(); go("about"); }} className="flex shrink-0 items-center gap-2 ps-1" aria-label="CodeCraft.ir">
            <LogoMark animated className="h-7 w-10 text-foreground" />
            <span dir="ltr" className="hidden font-mono text-xs sm:inline">codecraft.ir</span>
          </a>

          <nav className="hidden items-center md:flex" aria-label="منوی اصلی" onPointerLeave={() => setHovered(null)}>
            {NAV.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                onClick={(e) => { e.preventDefault(); go(n.id); }}
                onPointerEnter={() => setHovered(n.id)}
                className={`relative rounded-full px-3 py-1.5 text-sm transition-colors ${pill === n.id ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
              >
                {pill === n.id && (
                  <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-primary" transition={{ type: "spring", stiffness: 380, damping: 30 }} />
                )}
                <span className="relative">{n.label}</span>
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm text-primary-foreground transition-transform hover:scale-[1.03] sm:inline-flex"
            >
              شروع همکاری
              <ArrowUpLeft className="size-4" />
            </a>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              className="relative grid size-10 place-items-center rounded-full border bg-background md:hidden"
              aria-label={open ? "بستن منو" : "باز کردن منو"}
              aria-expanded={open}
            >
              <span className="relative block h-3 w-4">
                <motion.span className="absolute right-0 top-1/2 -mt-px h-0.5 w-4 rounded-full bg-foreground" animate={open ? { rotate: 45, y: 0 } : { rotate: 0, y: -4 }} transition={{ duration: 0.35, ease: EASE }} />
                <motion.span className="absolute right-0 top-1/2 -mt-px h-0.5 rounded-full bg-foreground" animate={open ? { rotate: -45, y: 0, width: 16 } : { rotate: 0, y: 4, width: 10 }} transition={{ duration: 0.35, ease: EASE }} />
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col bg-background px-6 pb-8 pt-28 md:hidden"
            initial={{ clipPath: "circle(0px at 44px 44px)" }}
            animate={{ clipPath: "circle(150% at 44px 44px)" }}
            exit={{ clipPath: "circle(0px at 44px 44px)", transition: { duration: 0.5, ease: EASE, delay: 0.15 } }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <nav className="flex flex-col" aria-label="منوی موبایل">
              {NAV.map((n, i) => (
                <div key={n.id} className="overflow-hidden border-b">
                  <motion.a
                    href={`#${n.id}`}
                    onClick={(e) => { e.preventDefault(); go(n.id); }}
                    className="flex items-baseline justify-between py-4"
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "100%", transition: { duration: 0.3, delay: (NAV.length - i) * 0.02 } }}
                    transition={{ delay: 0.2 + i * 0.06, duration: 0.6, ease: EASE }}
                  >
                    <span className={`font-display text-4xl ${active === n.id ? "text-foreground" : "text-muted-foreground"}`}>{n.label}</span>
                    <span dir="ltr" className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
                  </motion.a>
                </div>
              ))}
            </nav>
            <motion.div
              className="mt-auto flex flex-col gap-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.6 }}
            >
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 rounded-full bg-primary py-4 text-primary-foreground">
                <WhatsAppIcon className="size-5" /> پیام در واتس‌اپ
              </a>
              <div dir="ltr" className="flex justify-between font-mono text-xs text-muted-foreground">
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                <a href={`tel:${PHONES[0].tel}`}>{PHONES[0].label}</a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
