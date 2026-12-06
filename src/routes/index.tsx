import { useCallback, useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence } from "motion/react";
import { Loader } from "@/components/site/Loader";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { VelocityMarquee } from "@/components/site/VelocityMarquee";
import { Bento } from "@/components/site/Bento";
import { Contact } from "@/components/site/Contact";
import { Cursor, ScrollProgress, WhatsAppFab } from "@/components/site/Extras";
import { initLenis, lockScroll } from "@/components/site/smooth-scroll";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "مرتضی نوری مجد — مهندس نرم‌افزار و توسعه‌دهنده فول‌استک" },
      { name: "description", content: "پورتفولیو مرتضی نوری مجد؛ بیش از ۱۲ سال تجربه در بک‌اند، فرانت‌اند، داده و OSINT. CodeCraft.ir" },
      { property: "og:title", content: "مرتضی نوری مجد — CodeCraft.ir" },
      { property: "og:description", content: "مهندس نرم‌افزار و توسعه‌دهنده فول‌استک با بیش از ۱۲ سال تجربه." },
    ],
  }),
  component: Index,
});

function Index() {
  const [ready, setReady] = useState(false);
  const done = useCallback(() => setReady(true), []);

  useEffect(() => {
    initLenis();
    lockScroll(!ready);
  }, [ready]);

  return (
    <>
      <AnimatePresence>{!ready && <Loader onDone={done} />}</AnimatePresence>
      <ScrollProgress />
      <Cursor />
      <Navbar show={ready} />
      <main className="mx-auto flex max-w-5xl flex-col gap-12 overflow-x-clip px-4 sm:px-6">
        <Hero play={ready} />
        <div className="-mx-4 sm:-mx-6">
          <VelocityMarquee text="SOFTWARE ENGINEERING • FULL STACK • DATA •" />
        </div>
        <Bento />
        <Contact />
      </main>
      <WhatsAppFab />
    </>
  );
}
