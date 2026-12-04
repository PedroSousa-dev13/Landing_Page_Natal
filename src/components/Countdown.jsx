"use client";

import { useEffect, useState } from "react";
import { Snowflake, Star } from "./Icons";
import Reveal from "./Reveal";

/* Porto em Dezembro é UTC+0 — escrever o fuso explicitamente evita que o
   evento mude de hora consoante o fuso de cada visitante. */
const TARGET = new Date("2026-12-24T20:00:00Z");
const TARGET_ISO = "2026-12-24T20:00:00Z";

const BLOCKS = [
  { key: "d", label: "Dias" },
  { key: "h", label: "Horas" },
  { key: "m", label: "Min" },
  { key: "s", label: "Seg" },
];

function calc() {
  const diff = TARGET.getTime() - Date.now();
  if (diff <= 0) return { d: 0, h: 0, m: 0, s: 0, over: true };
  return {
    d: Math.floor(diff / 86400000),
    h: Math.floor(diff / 3600000) % 24,
    m: Math.floor(diff / 60000) % 60,
    s: Math.floor(diff / 1000) % 60,
    over: false,
  };
}

export default function Countdown() {
  const [mounted, setMounted] = useState(false);
  const [t, setT] = useState({ d: 0, h: 0, m: 0, s: 0, over: false });

  useEffect(() => {
    setMounted(true);
    setT(calc());
    // quando o evento passa, o relógio não tem nada para contar — para
    const id = setInterval(() => {
      const next = calc();
      setT(next);
      if (next.over) clearInterval(id);
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const over = mounted && t.over;

  return (
    <section id="countdown" aria-labelledby="countdown-titulo" className="section relative overflow-hidden bg-ink-2 py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_50%,rgba(255,46,136,.12),transparent_70%)]" />
      <div className="relative mx-auto max-w-5xl px-5 text-center">
        <Reveal>
          <span className="mb-4 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.4em] text-neon-cyan">
            <Snowflake className="h-4 w-4 animate-spin-slow" />
            Contagem decrescente
            <Snowflake className="h-4 w-4 animate-spin-slow" />
          </span>
          <h2 id="countdown-titulo" className="font-display text-4xl leading-tight tracking-wide sm:text-6xl">
            FALTA POUCO PARA <span className="text-neon-pink glow-pink">O GOLPE</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-zinc-400 sm:text-base">
            O relógio não espera por ninguém. Quando os sinos tocarem, a cidade é tua.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-4 gap-3 sm:gap-6">
          {BLOCKS.map((b, i) => (
            <Reveal key={b.key} delay={i * 0.12} y={30}>
              <div
                className="relative border border-white/10 bg-gradient-to-b from-ink-3 to-ink p-4 sm:p-7"
                style={{ clipPath: "polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px)" }}
              >
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-neon-pink/10 to-transparent" />
                <div className="relative font-display text-4xl leading-none tabular-nums text-white sm:text-6xl lg:text-7xl">
                  {over ? "00" : mounted ? String(t[b.key]).padStart(2, "0") : "--"}
                </div>
                <div className="relative mt-2 text-[9px] uppercase tracking-[0.3em] text-zinc-400 sm:text-[11px]">{b.label}</div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <time dateTime={TARGET_ISO} className="mt-8 block text-[10px] uppercase tracking-[0.3em] text-zinc-400 sm:text-[11px]">
            24 · 12 · 2026 · 20h00
          </time>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[10px] uppercase tracking-[0.3em] text-zinc-400 sm:text-[11px]">
            <span className="flex items-center gap-2 text-neon-green">
              <Star className="h-3.5 w-3.5" /> Bar aberto até às 04h
            </span>
            <span className="flex items-center gap-2 text-neon-gold">
              <Star className="h-3.5 w-3.5" /> DJ set contínuo
            </span>
            <span className="flex items-center gap-2 text-neon-pink">
              <Star className="h-3.5 w-3.5" /> Neve artificial
            </span>
          </div>
          {over && (
            <p role="status" className="fx-in mt-6 font-display text-2xl tracking-wide text-neon-gold">
              O evento já começou — vê as fotografias da última edição.
            </p>
          )}
        </Reveal>
      </div>
    </section>
  );
}