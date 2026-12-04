"use client";

import Image from "next/image";
import { Snowflake } from "./Icons";
import Reveal from "./Reveal";
import { withBase } from "../lib/img";

/* A altura de cada peça vem da linha da grelha — nunca de um aspect-ratio.
   Com auto-rows-[120px] e aspect-square os cartões ficavam com 204px de
   altura, transbordavam para a linha seguinte e as sobreposições (e as
   legendas) colidiam umas com as outras. */
const SHOTS = [
  { img: "/img/rooftop.jpg", alt: "Festa na cobertura com vista para a cidade", tag: "Cobertura", span: "sm:col-span-2 sm:row-span-2" },
  { img: "/img/fireworks.jpg", alt: "Fogo de artifício sobre a cidade", tag: "00h00", span: "" },
  { img: "/img/gifts.jpg", alt: "Prendas de Natal com luzes de neon", tag: "Prendas", span: "" },
  { img: "/img/street-xmas.jpg", alt: "Rua movimentada com luzes de Natal", tag: "A Vice", span: "sm:col-span-2" },
  { img: "/img/main-street.jpg", alt: "Rua com neve e decorações", tag: "Neve", span: "" },
  { img: "/img/palm-city.jpg", alt: "Palmeiras e cidade à noite", tag: "Vibe Vice", span: "" },
  { img: "/img/storefront.jpg", alt: "Montra decorada com luzes", tag: "Montras", span: "sm:col-span-2" },
  { img: "/img/snowy-street.jpg", alt: "Rua nevada à noite", tag: "Lá fora", span: "" },
  { img: "/img/snowflake-street.jpg", alt: "Rua decorada com flocos de neve", tag: "Flocos", span: "" },
];

export default function Gallery() {
  return (
    <section id="galeria" aria-labelledby="galeria-titulo" className="section relative overflow-hidden bg-ink py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_50%_at_20%_0%,rgba(41,231,255,.08),transparent)]" />

      <div className="relative mx-auto max-w-7xl px-5">
        <div className="flex flex-col items-end justify-between gap-6 md:flex-row">
          <Reveal y={26}>
            <span className="flex items-center gap-2 text-[11px] uppercase tracking-[0.4em] text-neon-pink">
              <Snowflake className="h-4 w-4" /> Momentos
            </span>
            <h2 id="galeria-titulo" className="mt-4 font-display text-4xl leading-tight tracking-wide sm:text-6xl">
              O ANO PASSADO, <span className="text-outline-thin">EM IMAGENS</span>
            </h2>
          </Reveal>
          <Reveal delay={0.12} y={20}>
            <p className="max-w-xs text-sm text-zinc-400 md:text-right">
              O que se passa atrás da porta. Se viste, viste. Se não viste, aparece este ano.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid auto-rows-[clamp(150px,20vw,240px)] grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {SHOTS.map((s, i) => (
            <Reveal key={s.img} as="figure" delay={(i % 4) * 0.08} y={30} className={`group relative overflow-hidden rounded-lg border border-white/10 ${s.span}`}>
              <Image
                src={withBase(s.img)}
                alt={s.alt}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 26vw, 25vw"
                className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-90" />
              <figcaption className="absolute bottom-3 left-4 flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-neon-pink shadow-[0_0_8px_rgba(255,46,136,.9)]" />
                <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/90">{s.tag}</span>
              </figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}