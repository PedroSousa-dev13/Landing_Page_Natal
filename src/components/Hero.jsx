"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight, Star } from "./Icons";
import { Moon, SkylineFar, SkylineMid, SnowDrift, Stars, StreetProps } from "./Scenery";
import { withBase } from "../lib/img";

export default function Hero() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const mx = useSpring(0, { stiffness: 55, damping: 18 });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  /* progresso efectivo — a zeros quando o utilizador pede menos movimento */
  const p = useTransform(scrollYProgress, (v) => (reduce ? 0 : v));
  const m = useTransform(mx, (v) => (reduce ? 0 : v));

  /* parallax de scroll — cada camada desloca a ritmos diferentes */
  const yPhotoA = useTransform(p, [0, 1], [0, -70]);
  const yFar = useTransform(p, [0, 1], [0, -130]);
  const yPhotoB = useTransform(p, [0, 1], [0, -210]);
  const yMid = useTransform(p, [0, 1], [0, -300]);
  const yProps = useTransform(p, [0, 1], [0, -420]);
  const yGround = useTransform(p, [0, 1], [0, -520]);
  const yTitle = useTransform(p, [0, 1], [0, -90]);
  const yMoon = useTransform(p, [0, 1], [0, 90]);
  /* o conteúdo desaparece cedo: a partir de ~1/4 do hero já não se mistura
     com a rua nem com os edifícios que sobem por baixo */
  const fade = useTransform(p, [0, 0.28], [1, 0]);
  const scaleBg = useTransform(p, [0, 1], [1, 1.12]);

  /* parallax de rato */
  const xPhotoA = useTransform(m, (v) => v * -14);
  const xFar = useTransform(m, (v) => v * -26);
  const xPhotoB = useTransform(m, (v) => v * -42);
  const xMid = useTransform(m, (v) => v * -62);
  const xProps = useTransform(m, (v) => v * -95);
  const xMoon = useTransform(m, (v) => v * -18);
  const xTitle = useTransform(m, (v) => v * -12);

  /* A caixa do hero só muda com a janela, não com o scroll — medir uma vez
     por resize evita getBoundingClientRect a cada movimento do rato. */
  const box = useRef({ left: 0, width: 1 });

  useEffect(() => {
    const measure = () => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      box.current = { left: r.left, width: r.width };
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const onMove = (e) => {
    const { left, width } = box.current;
    mx.set(((e.clientX - left) / width - 0.5) * 2);
  };

  return (
    <section id="hero" ref={ref} aria-labelledby="hero-titulo" onMouseMove={onMove} className="relative h-[100svh] min-h-[640px] w-full overflow-hidden">
      {/* ── céu ── */}
      <motion.div style={{ scale: scaleBg }} className="absolute inset-0 bg-[radial-gradient(125%_95%_at_50%_-10%,#16224d_0%,#0a0f26_42%,#04050a_100%)]" />
      <Stars className="absolute inset-0 h-full w-full opacity-70" />

      {/* ── camada 1 · foto: palmeira a emoldurar os bordos ──
          Máscara radial com o centro transparente: a foto só se vê na
          periferia e deixa o céu limpo atrás do título — antes cobria tudo
          como um véu e a palmeira competia com o texto. */}
      <motion.div style={{ y: yPhotoA, x: xPhotoA }} className="absolute inset-x-0 top-0 h-[62%] opacity-[0.38]">
        <Image
          src={withBase("/img/palm-neon.jpg")}
          alt=""
          fill
          sizes="100vw"
          priority
          className="object-cover object-center [mask-image:radial-gradient(64%_58%_at_50%_44%,transparent_48%,black_88%)]"
        />
      </motion.div>

      {/* ── lua ──
          Depois da foto: antes vinha primeiro no DOM e a palmeira era
          pintada por cima dela, deixando a lua fantasma. */}
      <motion.div style={{ x: xMoon }} className="absolute right-[16%] top-[5%] w-[22vw] max-w-[290px] min-w-[150px]">
        <motion.div style={{ y: yMoon }} className="animate-floaty">
          <Moon className="h-full w-full" />
        </motion.div>
      </motion.div>

      {/* ── camada 2 · skyline vetorial distante ── */}
      <motion.div style={{ y: yFar, x: xFar }} className="absolute inset-x-0 bottom-0 h-[38%]">
        <SkylineFar className="h-full w-full" />
      </motion.div>

      {/* ── camada 3 · foto: rua nocturna ── */}
      <motion.div style={{ y: yPhotoB, x: xPhotoB }} className="absolute inset-x-0 bottom-0 h-[46%] opacity-95">
        <Image
          src={withBase("/img/hero.jpg")}
          alt=""
          fill
          sizes="100vw"
          priority
          className="object-cover object-bottom [mask-image:linear-gradient(to_bottom,transparent_2%,black_55%)]"
        />
      </motion.div>

      {/* ── camada 4 · skyline média com um sinal de neon ── */}
      <motion.div style={{ y: yMid, x: xMid }} className="absolute inset-x-0 bottom-0 h-[29%]">
        <SkylineMid className="h-full w-full" />
      </motion.div>

      {/* ── camada 5 · props da rua ── */}
      <motion.div style={{ y: yProps, x: xProps }} className="absolute inset-x-0 bottom-0 h-[16%]">
        <StreetProps className="h-full w-full" />
      </motion.div>

      {/* ── camada 6 · primeiro plano: neve ── */}
      <motion.div style={{ y: yGround, x: xProps }} className="absolute inset-x-0 bottom-0 h-[10%]">
        <SnowDrift className="h-full w-full" />
      </motion.div>

      {/* ── sombras ── */}
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-transparent" />
      <div className="absolute inset-0 vignette" />

      {/* ── conteúdo ──
          Ancorado ao topo: a rua, os edifícios e a palmeira ficam livres
          na metade inferior — o texto deixa de se sobrepor a eles. */}
      <motion.div style={{ y: yTitle, x: xTitle, opacity: fade }} className="absolute inset-x-0 top-0 z-10 flex flex-col items-center px-5 pt-[max(10svh,84px)] text-center">
        {/* mancha escura atrás do texto para leitura limpa — justa ao bloco,
            já não cobre a rua nem os edifícios */}
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(58%_52%_at_50%_40%,rgba(2,3,8,0.92)_0%,rgba(2,3,8,0.66)_55%,transparent_100%)]" />

        <div className="fx-in relative mb-3 flex items-center gap-3 rounded-full border border-neon-pink/60 bg-black/50 px-4 py-1.5 backdrop-blur-sm sm:mb-5" style={{ animationDelay: "0.15s" }}>
          <Star className="h-3 w-3 text-neon-gold" />
          <span className="text-[10px] font-bold uppercase tracking-[0.35em] text-neon-pink sm:text-[11px]">O assalto final de 2026</span>
          <Star className="h-3 w-3 text-neon-gold" />
        </div>

        {/* o espaço entre as duas linhas é o que dá o nome acessível correcto */}
        <h1 id="hero-titulo" className="fx-in font-display leading-[0.9] tracking-tight" style={{ animationDelay: "0.25s" }}>
          <span className="block bg-gradient-to-b from-white via-white to-neon-pink bg-clip-text text-[14vw] text-transparent drop-shadow-[0_0_26px_rgba(255,46,136,.4)] md:text-[clamp(56px,8.5vw,160px)]">
            NATAL
          </span>{" "}
          <span className="-mt-[1.2vw] block text-[14vw] text-outline md:-mt-[0.8vw] md:text-[clamp(56px,8.5vw,160px)]">NA VICE</span>
        </h1>

        <p className="fx-in relative mt-7 max-w-md text-sm leading-relaxed text-zinc-300/90 sm:text-base" style={{ animationDelay: "0.4s" }}>
          A cidade vestiu-se de neon e o velhinho voltou ao jogo. Uma noite, zero hipóteses de
          ficar em casa. <span className="whitespace-nowrap font-bold text-neon-gold">24 de Dezembro, 20h00</span> — aparece na Vice.
        </p>

        <div className="fx-in relative mt-6 flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row" style={{ animationDelay: "0.55s" }}>
          <a
            href="#lista"
            data-cursor
            className="group relative w-full overflow-hidden rounded-full bg-neon-pink px-8 py-4 text-center font-display text-lg tracking-wider text-black box-glow transition-transform hover:scale-105 sm:w-auto"
          >
            <span className="relative z-10">GARANTIR O MEU LUGAR</span>
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/70 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
          </a>
          <a
            href="#galeria"
            data-cursor
            className="flex w-full items-center justify-center gap-2 rounded-full border border-white/25 px-8 py-4 font-display text-lg tracking-wider text-white backdrop-blur-sm transition hover:border-neon-cyan hover:text-neon-cyan sm:w-auto"
          >
            <ArrowRight className="h-5 w-5" />
            VER A GALERIA
          </a>
        </div>
      </motion.div>

      {/* ── scroll cue ── */}
      <div className="absolute bottom-8 right-6 z-10 flex flex-col items-center gap-2 text-zinc-400 sm:right-8">
        <span className="text-[9px] uppercase tracking-[0.4em]">Scroll</span>
        <div className="animate-bob">
          <ArrowDown className="h-5 w-5 text-neon-pink" />
        </div>
      </div>
    </section>
  );
}