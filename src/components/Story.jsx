"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Snowflake } from "./Icons";
import Reveal from "./Reveal";
import { withBase } from "../lib/img";

const BEATS = [
  {
    t: "20h00 — A chegada",
    d: "Levanta o capuz, atravessa a porta. O barman já conhece o teu nome e o champagne está frio como a rua lá fora.",
  },
  {
    t: "22h00 — O primeiro ato",
    d: "As luzes descem, a bola de espelhos gira e alguém no telhado liga os procedimentos de neve manual.",
  },
  {
    t: "00h00 — O brinde",
    d: "Quando o relógio virar, a cidade inteira sabe: vale tudo, menos sair sem deixar morada.",
  },
];

export default function Story() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const p = useTransform(scrollYProgress, (v) => (reduce ? 0 : v));
  const yA = useTransform(p, [0, 1], [60, -60]);
  const yB = useTransform(p, [0, 1], [110, -110]);
  const yC = useTransform(p, [0, 1], [20, -20]);

  return (
    <section id="historia" ref={ref} aria-labelledby="historia-titulo" className="section relative overflow-hidden bg-ink py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(28%_30%_at_12%_28%,rgba(255,46,136,.14),transparent_70%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(30%_28%_at_88%_78%,rgba(41,231,255,.09),transparent_70%)]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:gap-20">
        {/* colagem em camadas */}
        <div className="relative mx-auto h-[420px] w-full max-w-md sm:h-[520px]">
          <motion.div style={{ y: yA }} className="absolute left-0 top-0 w-[58%] -rotate-2 overflow-hidden rounded-lg border border-white/10 shadow-2xl">
            <Image
              src={withBase("/img/street-neon.jpg")}
              alt="Rua da cidade com luzes de neon"
              width={640}
              height={800}
              sizes="(max-width: 640px) 58vw, (max-width: 1024px) 45vw, 30vw"
              className="h-full w-full object-cover"
            />
          </motion.div>
          <motion.div style={{ y: yB }} className="absolute bottom-0 right-0 w-[52%] rotate-2 overflow-hidden rounded-lg border border-white/10 shadow-2xl">
            <Image
              src={withBase("/img/snowman-street.jpg")}
              alt="Boneco de neve na rua com luzes de Natal"
              width={640}
              height={800}
              sizes="(max-width: 640px) 52vw, (max-width: 1024px) 40vw, 26vw"
              className="h-full w-full object-cover"
            />
          </motion.div>
          <motion.div style={{ y: yC }} className="absolute bottom-[16%] left-[26%] w-[34%] rotate-1 overflow-hidden rounded-lg border-2 border-neon-gold/60 shadow-[0_0_40px_rgba(255,209,102,.25)]">
            <Image
              src={withBase("/img/neongift.jpg")}
              alt="Caixa de prenda em neon"
              width={480}
              height={480}
              sizes="(max-width: 640px) 34vw, (max-width: 1024px) 22vw, 14vw"
              className="h-full w-full object-cover"
            />
          </motion.div>
          <div className="absolute -bottom-6 left-1/2 hidden -translate-x-1/2 rounded-full border border-white/10 bg-ink/80 px-5 py-2 text-[10px] uppercase tracking-[0.35em] text-zinc-400 backdrop-blur sm:block">
            Vice, Dezembro
          </div>
        </div>

        {/* texto */}
        <div>
          <Reveal y={24}>
            <span className="flex items-center gap-2 text-[11px] uppercase tracking-[0.4em] text-neon-pink">
              <Snowflake className="h-4 w-4" /> A história
            </span>
            <h2 id="historia-titulo" className="mt-4 font-display text-4xl leading-tight tracking-wide sm:text-6xl">
              A CIDADE JÁ NÃO DORME <span className="text-outline-thin">EM DEZEMBRO</span>
            </h2>
            <p className="mt-6 text-sm leading-relaxed text-zinc-400 sm:text-base">
              Desta vez o velhinho não desce por chaminés — chega de helicóptero, estaciona no telhado e
              distribui prendas pela porta da frente. A Vice vestiu-se de neon, o glaciar derreteu e toda
              a gente sabe que a noite de 24 vai ser longa. Tu vens ou ficas em casa a ver os dois primeiros
              canais?
            </p>
          </Reveal>

          <div className="mt-10 space-y-6">
            {BEATS.map((b, i) => (
              <Reveal key={b.t} delay={i * 0.12} y={26}>
                <div className="group flex gap-4 border-l-2 border-neon-pink/60 pl-5 transition-colors hover:border-neon-cyan">
                  <div>
                    <h3 className="font-display text-lg tracking-wide text-white group-hover:text-neon-cyan sm:text-xl">{b.t}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-zinc-400">{b.d}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2}>
            <a href="#lista" className="group mt-10 inline-flex items-center gap-3 font-display text-lg tracking-wider text-white">
              <span className="border-b-2 border-neon-pink pb-1 transition group-hover:border-neon-cyan group-hover:text-neon-cyan">
                QUERO ENTRAR NISTO
              </span>
              <ArrowRight className="h-5 w-5 text-neon-pink transition group-hover:translate-x-1 group-hover:text-neon-cyan" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}