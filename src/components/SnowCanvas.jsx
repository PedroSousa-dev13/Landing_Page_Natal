"use client";

import { useEffect, useRef } from "react";

export default function SnowCanvas({ density = 1, z = 30 }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    let w = 0;
    let h = 0;
    let flakes = [];
    let raf = 0;
    let wind = 0;
    let running = true;
    const mouse = { x: -9999, y: -9999 };
    /* limites a 2x: acima disso o custo sobe e a diferença não se vê */
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const rand = (a, b) => a + Math.random() * (b - a);

    const init = () => {
      const count = Math.round(Math.min((w * h) / 6500, 260) * density);
      flakes = Array.from({ length: count }, () => ({
        x: rand(0, w),
        y: rand(0, h),
        r: rand(0.7, 3.1),
        s: rand(0.25, 1.3),
        d: rand(0, Math.PI * 2),
        o: rand(0.25, 0.9),
      }));
    };

    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      init();
    };

    const frame = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#ffffff";
      for (const f of flakes) {
        f.d += 0.012;
        f.x += Math.sin(f.d) * 0.7 + wind;
        f.y += f.s;

        const dx = f.x - mouse.x;
        const dy = f.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 110) {
          f.x += (dx / dist) * 1.6;
          f.y += (dy / dist) * 1.1;
        }

        if (f.y > h + 8) {
          f.y = -8;
          f.x = rand(0, w);
        }
        if (f.x > w + 8) f.x = -8;
        if (f.x < -8) f.x = w + 8;

        ctx.globalAlpha = f.o;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      wind *= 0.96;
      raf = running ? requestAnimationFrame(frame) : 0;
    };

    const start = () => {
      if (running) return;
      running = true;
      frame();
    };

    /* poupa bateria: a neve não anima em tabs de fundo nem com a janela
       minimizada, e não consome CPU a desenhar nada */
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const onVisibility = () => {
      if (document.hidden) stop();
      else start();
    };

    const onMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      wind = (e.clientX / Math.max(w, 1) - 0.5) * 1.4;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove);
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pagehide", stop);
    resize();
    frame();

    return () => {
      stop();
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pagehide", stop);
    };
  }, [density]);

  return <canvas ref={ref} className="pointer-events-none fixed inset-0 h-full w-full" style={{ zIndex: z }} aria-hidden="true" />;
}