"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Close, LogoMark, Menu, Snowflake, Ticket } from "./Icons";

/* ── nota: entrada do header é CSS puro (mais fiável que variants aqui) ── */

const LINKS = [
  { label: "Início", href: "#hero" },
  { label: "Lineup", href: "#lineup" },
  { label: "História", href: "#historia" },
  { label: "Galeria", href: "#galeria" },
];

const MOBILE_LINKS = [
  { label: "Início", href: "#hero" },
  ...LINKS,
  { label: "Lista VIP", href: "#lista" },
].filter((l, i, a) => a.findIndex((x) => x.href === l.href) === i);

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("hero");
  const { scrollY } = useScroll();
  const burgerRef = useRef(null);
  const panelRef = useRef(null);

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 60));

  /* secção activa — dá à nav um estado que ela não tinha */
  useEffect(() => {
    const ids = LINKS.map((l) => l.href.slice(1));
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (sections.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.25, 0.5, 1] }
    );

    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  /* bloqueia o scroll do fundo enquanto o menu está aberto */
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  /* Escape fecha e devolve o foco ao botão; Tab fica preso dentro do painel */
  useEffect(() => {
    if (!open) return;

    const onKey = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
        burgerRef.current?.focus();
        return;
      }
      if (e.key !== "Tab") return;

      const focusables = panelRef.current?.querySelectorAll("a[href], button");
      if (!focusables || focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <motion.header
        className={`animate-nav-in fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? "border-b border-white/10 bg-ink/80 py-3 backdrop-blur-xl" : "py-5"
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 md:px-8" aria-label="Navegação principal">
          <a href="#hero" className="group flex items-center gap-3">
            <LogoMark className="h-8 w-8 transition-transform duration-500 group-hover:rotate-180" />
            <span className="font-display text-lg leading-none tracking-wide md:text-xl">
              NATAL <span className="text-neon-pink">NA</span> VICE
            </span>
          </a>

          <div className="hidden items-center gap-8 md:flex">
            {LINKS.map((l) => {
              const on = active === l.href.slice(1);
              return (
                <a
                  key={l.href}
                  href={l.href}
                  aria-current={on ? "page" : undefined}
                  className={`group relative text-xs font-bold uppercase tracking-[0.25em] transition hover:text-white ${on ? "text-white" : "text-zinc-300"}`}
                >
                  {l.label}
                  <span className={`absolute -bottom-1.5 left-0 h-[2px] bg-neon-pink shadow-[0_0_8px_rgba(255,46,136,.8)] transition-all duration-300 group-hover:w-full ${on ? "w-full" : "w-0"}`} />
                </a>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            <a href="#lista" className="hidden items-center gap-2 rounded-full bg-neon-pink px-5 py-2.5 text-xs font-bold uppercase tracking-[0.2em] text-black transition hover:scale-105 hover:bg-neon-gold md:flex">
              <Ticket className="h-4 w-4" />
              Bilhetes
            </a>
            <button
              ref={burgerRef}
              onClick={() => setOpen(true)}
              className="rounded-full border border-white/20 p-2.5 text-white md:hidden"
              aria-label="Abrir menu"
              aria-expanded={open}
              aria-controls="menu-mobile"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={panelRef}
            id="menu-mobile"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex flex-col bg-ink/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex items-center justify-between px-5 py-5">
              <span className="font-display text-lg tracking-wide">
                NATAL <span className="text-neon-pink">NA</span> VICE
              </span>
              <button
                onClick={() => {
                  setOpen(false);
                  burgerRef.current?.focus();
                }}
                className="rounded-full border border-white/20 p-2.5"
                aria-label="Fechar menu"
              >
                <Close className="h-5 w-5" />
              </button>
            </div>
            <div className="flex flex-1 flex-col items-center justify-center gap-8">
              {MOBILE_LINKS.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.07 }}
                  className="font-display text-4xl tracking-wide text-white transition hover:text-neon-pink"
                >
                  {l.label}
                </motion.a>
              ))}
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="flex items-center gap-2 text-neon-cyan">
                <Snowflake className="h-5 w-5 animate-spin-slow" />
                <span className="text-xs uppercase tracking-[0.3em]">24 . 12 . 2026</span>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}