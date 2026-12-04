"use client";

import { useRef } from "react";
import Image from "next/image";
import { Snowflake, Star } from "./Icons";
import Reveal from "./Reveal";
import { withBase } from "../lib/img";

const CREW = [
  {
    name: "DJ Santa",
    role: "O patrão do Polo Norte",
    img: "/img/char-santa.jpg",
    alt: "Silhueta urbana com óculos de sol sob luz de neon",
    bio: "Desce do trenó, sobe à cabine e ninguém sai antes das 05h. Não aceita pedidos de música depois da meia-noite.",
    stats: [
      { k: "Estilo", v: 92 },
      { k: "Frio", v: 40 },
      { k: "Audácia", v: 98 },
    ],
    color: "#ff2e88",
  },
  {
    name: "Elfy V.",
    role: "A voz que derrete o gelo",
    img: "/img/char-elf.jpg",
    alt: "Retrato com luz verde de neon",
    bio: "Voz do álbum de Natal mais ouvido da cidade. Abre o palco às 22h em ponto e o resto é connosco.",
    stats: [
      { k: "Estilo", v: 88 },
      { k: "Frio", v: 74 },
      { k: "Audácia", v: 81 },
    ],
    color: "#48ff9a",
  },
  {
    name: "O Grinch",
    role: "Mão de ferro, coração de...",
    img: "/img/char-grinch.jpg",
    alt: "Retrato sombrio com fato e óculos",
    bio: "Dono do bar e da pista. Se a fila andar devagar, ele pessoalmente trata do resto. Não o provoques.",
    stats: [
      { k: "Estilo", v: 70 },
      { k: "Frio", v: 95 },
      { k: "Audácia", v: 90 },
    ],
    color: "#29e7ff",
  },
  {
    name: "Frosty",
    role: "Segurança pessoal do velhinho",
    img: "/img/char-frosty.jpg",
    alt: "Retrato com luzes amarelas e vermelhas de neon",
    bio: "Frio por fora, fofo por dentro. Guarda a lista VIP e sabe sempre quem entrou sem bilhete.",
    stats: [
      { k: "Estilo", v: 65 },
      { k: "Frio", v: 100 },
      { k: "Audácia", v: 60 },
    ],
    color: "#ffd166",
  },
];

function StatBar({ label, value, color }) {
  return (
    <div className="flex items-center gap-3">
      <span className="w-16 shrink-0 text-[9px] uppercase tracking-[0.2em] text-zinc-400">{label}</span>
      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full"
          style={{ width: `${value}%`, background: color, boxShadow: `0 0 10px ${color}` }}
        />
      </div>
      <span className="w-7 shrink-0 text-right text-[10px] font-bold tabular-nums text-zinc-400">{value}</span>
    </div>
  );
}

function Card({ c, i }) {
  /* a caixa do cartão só muda quando a janela muda — medir no enter em vez
     de a cada pixel evita leituras de layout em cada mousemove */
  const box = useRef({ top: 0, left: 0, width: 1, height: 1 });

  const measure = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    box.current = { top: r.top, left: r.left, width: r.width, height: r.height };
  };

  const tilt = (e) => {
    const { top, left, width, height } = box.current;
    const rx = ((e.clientY - top) / height - 0.5) * -8;
    const ry = ((e.clientX - left) / width - 0.5) * 8;
    e.currentTarget.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
  };

  const reset = (e) => {
    e.currentTarget.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg)";
  };

  return (
    <Reveal delay={i * 0.12} y={60}>
      <article
        onMouseEnter={measure}
        onMouseMove={tilt}
        onMouseLeave={reset}
        className="group relative overflow-hidden rounded-xl border border-white/10 bg-ink-2"
        style={{ transform: "perspective(900px)", transition: "transform .25s ease-out" }}
      >
        <div className="relative aspect-[3/4] overflow-hidden">
          <Image
            src={withBase(c.img)}
            alt={c.alt}
            fill
            sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 24vw"
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
          <div className="absolute left-3 top-3 rotate-2 rounded px-2 py-1 text-[9px] font-black uppercase tracking-[0.2em] text-black" style={{ background: c.color }}>
            {String(i + 1).padStart(2, "0")}
          </div>
          <span
            className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full border border-white/20 bg-black/50 backdrop-blur"
            style={{ color: c.color }}
          >
            <Snowflake className="h-3.5 w-3.5" />
          </span>
        </div>

        <div className="relative p-5">
          <h3 className="font-display text-2xl leading-none tracking-wide text-white">{c.name}</h3>
          <p className="mt-1 text-[11px] uppercase tracking-[0.2em]" style={{ color: c.color }}>{c.role}</p>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">{c.bio}</p>
          <div className="mt-4 space-y-2">
            {c.stats.map((s) => (
              <StatBar key={s.k} label={s.k} value={s.v} color={c.color} />
            ))}
          </div>
        </div>

        <div className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ boxShadow: `inset 0 0 40px ${c.color}33` }} />
      </article>
    </Reveal>
  );
}

export default function Lineup() {
  return (
    <section id="lineup" aria-labelledby="lineup-titulo" className="section relative overflow-hidden bg-ink-2 py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-neon-pink/50 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 top-24 select-none text-center font-display text-[22vw] leading-none text-white/[0.03]">
        LINEUP
      </div>

      <div className="relative mx-auto max-w-7xl px-5">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="flex items-center justify-center gap-2 text-[11px] uppercase tracking-[0.4em] text-neon-cyan">
            <Star className="h-3.5 w-3.5" /> Quem entra no jogo <Star className="h-3.5 w-3.5" />
          </span>
          <h2 id="lineup-titulo" className="mt-4 font-display text-4xl leading-tight tracking-wide sm:text-6xl">
            O <span className="text-neon-pink glow-pink">QUARTETO</span> DO POLO NORTE
          </h2>
          <p className="mt-4 text-sm text-zinc-400 sm:text-base">
            Quatro elementos, uma missão: fazer desta a última noite em que ficaste em casa no Natal.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CREW.map((c, i) => (
            <Card key={c.name} c={c} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}