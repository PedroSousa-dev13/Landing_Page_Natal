"use client";

import { useEffect, useRef, useState } from "react";

/* ─────────────────────────────────────────────────────────────
   Revelação ao entrar no viewport.

   Um único listener de scroll/resize, coalescido por rAF, é partilhado por
   todas as instâncias e só corre enquanto houver algo por revelar.

   Porque não um IntersectionObserver: ele só observa o estado no fim de cada
   frame, por isso um salto instantâneo — tecla End, arrastar a barra de scroll,
   um link de âncora — faz um elemento passar de "abaixo do viewport" a "acima
   dele" sem nunca registar intersecção, e a secção fica invisível para sempre.
   Ler a posição actual em cada frame vê esse caso.
   ───────────────────────────────────────────────────────────── */

const pending = new Set();
const subs = new Map();
let raf = 0;
let listening = false;

/** true se o elemento já entrou no viewport ou já passou por ele */
function shouldShow(el) {
  const vh = window.innerHeight || 0;
  const r = el.getBoundingClientRect();
  if (r.bottom <= 0) return true; // já passou sem ser visto
  return r.top < vh * 0.92; // entrou (8% de margem em baixo, como no desenho)
}

function sweep() {
  raf = 0;
  for (const el of Array.from(pending)) {
    const reveal = subs.get(el);
    if (!reveal) {
      pending.delete(el);
      continue;
    }
    if (!shouldShow(el)) continue;
    reveal();
    subs.delete(el);
    pending.delete(el);
  }
  if (pending.size === 0) stop();
}

function schedule() {
  if (!raf) raf = requestAnimationFrame(sweep);
}

function stop() {
  listening = false;
  window.removeEventListener("scroll", schedule);
  window.removeEventListener("resize", schedule);
  document.removeEventListener("visibilitychange", schedule);
  if (raf) {
    cancelAnimationFrame(raf);
    raf = 0;
  }
}

function start() {
  if (listening) return;
  listening = true;
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  // um tab escondido não recebe scroll; ao voltar, revalidar
  document.addEventListener("visibilitychange", schedule);
  schedule();
}

export default function Reveal({ children, delay = 0, y = 42, className = "", as: Tag = "div" }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // respeito explícito por prefers-reduced-motion: mostra já, sem transição
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(true);
      return;
    }

    subs.set(el, () => setShown(true));
    pending.add(el);

    // verificação imediata: já está no viewport, ou já passou por ele
    if (shouldShow(el)) {
      subs.delete(el);
      pending.delete(el);
      setShown(true);
      return;
    }

    start();

    return () => {
      subs.delete(el);
      pending.delete(el);
      if (pending.size === 0) stop();
    };
  }, []);

  return (
    <Tag
      ref={ref}
      className={className}
      data-reveal={shown ? "shown" : "hidden"}
      style={{ "--reveal-delay": `${delay}s`, "--reveal-y": `${y}px` }}
    >
      {children}
    </Tag>
  );
}