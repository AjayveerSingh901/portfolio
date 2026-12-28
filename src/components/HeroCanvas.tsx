"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  phase: number;
}

export function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const mediaReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reducedMotion = mediaReduced.matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let time = 0;
    let isVisible = true;
    const pointer = { x: -9999, y: -9999, active: false };
    let particles: Particle[] = [];

    const createParticles = (w: number, h: number) => {
      const count = w < 640 ? 28 : w < 1024 ? 44 : 62;
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.22 - 0.04,
        size: Math.random() * 1.9 + 0.7,
        alpha: Math.random() * 0.55 + 0.2,
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createParticles(width, height);
    };

    const drawWaves = (t: number) => {
      const waveCount = width < 640 ? 7 : 11;
      const baseY = height * 0.58;
      const stepX = width < 640 ? 24 : 18;

      for (let i = 0; i < waveCount; i++) {
        const progress = i / Math.max(1, waveCount - 1);
        const offsetY = (i - waveCount / 2) * (width < 640 ? 26 : 30);
        const ampA = 20 + i * 3.8;
        const ampB = 10 + (waveCount - i) * 2.1;
        const speed = 0.00055 + i * 0.00008;
        const lineAlpha = 0.055 + Math.sin(progress * Math.PI) * 0.125;

        ctx.beginPath();
        for (let x = -20; x <= width + 20; x += stepX) {
          const nx = x / width;
          let y =
            baseY +
            offsetY +
            Math.sin(nx * 5.2 + t * speed * 1000 + i * 0.55) * ampA +
            Math.cos(nx * 9.1 - t * speed * 720 + i * 0.35) * ampB;

          // Subtle diagonal slope for topographic contour elegance
          y += (nx - 0.5) * -90;

          if (pointer.active) {
            const dx = x - pointer.x;
            const dy = y - pointer.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 220) {
              const pull = (1 - dist / 220) * 18;
              y += (dy >= 0 ? 1 : -1) * pull * 0.45;
            }
          }

          if (x === -20) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }

        const grad = ctx.createLinearGradient(0, 0, width, 0);
        grad.addColorStop(0, `rgba(96, 165, 250, ${lineAlpha * 0.35})`);
        grad.addColorStop(0.5, `rgba(147, 197, 253, ${lineAlpha * 1.15})`);
        grad.addColorStop(1, `rgba(96, 165, 250, ${lineAlpha * 0.55})`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = i === Math.floor(waveCount / 2) ? 1.35 : 0.95;
        ctx.stroke();
      }
    };

    const drawParticles = (t: number) => {
      const linkDist = width < 640 ? 90 : 125;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!reducedMotion) {
          p.x += p.vx;
          p.y += p.vy;

          if (pointer.active) {
            const dx = pointer.x - p.x;
            const dy = pointer.y - p.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 1 && dist < 170) {
              const force = (1 - dist / 170) * 0.012;
              p.x += dx * force;
              p.y += dy * force;
            }
          }

          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          if (p.y > height + 10) p.y = -10;
        }

        const twinkle = reducedMotion
          ? p.alpha
          : p.alpha * (0.65 + 0.35 * Math.sin(t * 2.1 + p.phase));

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(147, 197, 253, ${twinkle})`;
        ctx.fill();

        // Subtle connecting constellation lines
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < linkDist) {
            const lineOpacity = (1 - d / linkDist) * 0.14;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(96, 165, 250, ${lineOpacity})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      // Ambient drifting navy / cool sky-blue radial aura
      const auraX = width * 0.74 + Math.sin(time * 0.35) * 28;
      const auraY = height * 0.42 + Math.cos(time * 0.28) * 18;
      const aura = ctx.createRadialGradient(
        auraX,
        auraY,
        20,
        auraX,
        auraY,
        Math.max(width, height) * 0.48
      );
      aura.addColorStop(0, "rgba(96, 165, 250, 0.14)");
      aura.addColorStop(0.45, "rgba(37, 99, 235, 0.06)");
      aura.addColorStop(1, "rgba(11, 18, 32, 0)");
      ctx.fillStyle = aura;
      ctx.fillRect(0, 0, width, height);

      drawWaves(time);
      drawParticles(time);
    };

    const tick = () => {
      if (!isVisible) return;
      time += 0.016;
      drawFrame();
      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active =
        pointer.x >= 0 &&
        pointer.x <= rect.width &&
        pointer.y >= 0 &&
        pointer.y <= rect.height;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onVisibilityChange = () => {
      isVisible = !document.hidden;
      if (isVisible && !reducedMotion) {
        window.cancelAnimationFrame(rafId);
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onReducedChange = (e: MediaQueryListEvent) => {
      reducedMotion = e.matches;
      window.cancelAnimationFrame(rafId);
      drawFrame();
      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    resize();
    drawFrame();
    if (!reducedMotion) {
      rafId = window.requestAnimationFrame(tick);
    }

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onPointerLeave);
    document.addEventListener("visibilitychange", onVisibilityChange);
    mediaReduced.addEventListener("change", onReducedChange);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("mouseleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      mediaReduced.removeEventListener("change", onReducedChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
