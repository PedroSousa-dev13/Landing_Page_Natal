"use client";

import { useEffect, useRef } from "react";

/* ─────────────────────────────────────────────────────────────
   Cursor personalizado.

   Os dois elementos são sempre renderizados — o efeito precisa das refs no
   primeiro render. Ficam fora do ecrã até serem activados, e em ponteiro
   grosso ou com prefers-reduced-motion nunca saem de lá (nem escondem o
   cursor nativo, porque a classe .cc só é posta quando activa).
   ───────────────────────────────────────────────────────────── */

const OFFSCREEN = "translate(-100px, -100px)";

export default function Cursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    document.documentElement.classList.add("cc");

    let mx = -100;
    let my = -100;
    let rx = -100;
    let ry = -100;
    let hover = false;
    let raf = 0;

    const loop = () => {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`;
      ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
      /* pára quando o anel alcança o rato — nada de rAF eterno em idle */
      raf = Math.abs(mx - rx) > 0.5 || Math.abs(my - ry) > 0.5 ? requestAnimationFrame(loop) : 0;
    };

    const kick = () => {
      if (!raf) raf = requestAnimationFrame(loop);
    };

    const onMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      const h = Boolean(e.target.closest?.("a, button, input, [data-cursor]"));
      if (h !== hover) {
        hover = h;
        ring.style.width = hover ? "56px" : "34px";
        ring.style.height = hover ? "56px" : "34px";
        ring.style.borderColor = hover ? "rgba(255,209,102,.9)" : "rgba(41,231,255,.7)";
      }
      kick();
    };

    const onLeave = () => {
      mx = -100;
      my = -100;
      kick();
    };

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);
    kick();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.documentElement.classList.remove("cc");
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[200] h-[7px] w-[7px] rounded-full bg-neon-pink shadow-[0_0_12px_rgba(255,46,136,.9)]"
        style={{ transform: OFFSCREEN }}
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[199] h-[34px] w-[34px] rounded-full border border-neon-cyan/70 transition-[width,height,border-color] duration-200"
        style={{ transform: OFFSCREEN }}
      />
    </>
  );
}