"use client";

import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  r: number;
  alpha: number;
  speed: number;
  phase: number;
  tint: string;
}

interface Meteor {
  x: number;
  y: number;
  len: number;
  speed: number;
  alpha: number;
  active: boolean;
}

/**
 * Lightweight 60fps Canvas 2D twinkling starfield shared across
 * Achievements, Contact, and Footer for a seamless deep-space transition.
 */
export function StarfieldCanvas() {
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
    let isVisible = true;
    let t = 0;
    let stars: Star[] = [];
    const meteor: Meteor = { x: 0, y: 0, len: 90, speed: 6, alpha: 0, active: false };
    let meteorCooldown = 260;

    const palette = ["#F8FAFC", "#E2E8F0", "#BAE6FD", "#93C5FD", "#60A5FA"];

    const seedStars = (w: number, h: number) => {
      const area = w * h;
      const count = Math.min(180, Math.max(60, Math.floor(area / 12000)));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.45 + 0.35,
        alpha: Math.random() * 0.65 + 0.2,
        speed: Math.random() * 0.14 + 0.03,
        phase: Math.random() * Math.PI * 2,
        tint: palette[Math.floor(Math.random() * palette.length)],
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
      seedStars(width, height);
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (const s of stars) {
        if (!reducedMotion) {
          s.y -= s.speed;
          if (s.y < -4) {
            s.y = height + 4;
            s.x = Math.random() * width;
          }
        }

        const twinkle = reducedMotion
          ? s.alpha
          : s.alpha * (0.55 + 0.45 * Math.sin(t * 1.7 + s.phase));

        ctx.globalAlpha = twinkle;
        ctx.fillStyle = s.tint;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Occasional delicate cool sky-blue shooting star
      if (!reducedMotion) {
        if (!meteor.active) {
          meteorCooldown -= 1;
          if (meteorCooldown <= 0) {
            meteor.active = true;
            meteor.x = Math.random() * width * 0.7;
            meteor.y = Math.random() * height * 0.45;
            meteor.len = 80 + Math.random() * 60;
            meteor.speed = 6.5 + Math.random() * 3;
            meteor.alpha = 0.75;
            meteorCooldown = 340 + Math.floor(Math.random() * 240);
          }
        } else {
          const grad = ctx.createLinearGradient(
            meteor.x,
            meteor.y,
            meteor.x - meteor.len,
            meteor.y - meteor.len * 0.42
          );
          grad.addColorStop(0, `rgba(186, 230, 253, ${meteor.alpha})`);
          grad.addColorStop(0.5, `rgba(96, 165, 250, ${meteor.alpha * 0.45})`);
          grad.addColorStop(1, "rgba(96, 165, 250, 0)");

          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.4;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(meteor.x, meteor.y);
          ctx.lineTo(meteor.x - meteor.len, meteor.y - meteor.len * 0.42);
          ctx.stroke();

          meteor.x += meteor.speed;
          meteor.y += meteor.speed * 0.42;
          meteor.alpha -= 0.014;
          if (meteor.alpha <= 0 || meteor.x > width + meteor.len) {
            meteor.active = false;
          }
        }
      }
    };

    const tick = () => {
      if (!isVisible) return;
      t += 0.016;
      draw();
      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onVisibility = () => {
      isVisible = !document.hidden;
      if (isVisible && !reducedMotion) {
        window.cancelAnimationFrame(rafId);
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onReducedChange = (e: MediaQueryListEvent) => {
      reducedMotion = e.matches;
      window.cancelAnimationFrame(rafId);
      draw();
      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    resize();
    draw();
    if (!reducedMotion) {
      rafId = window.requestAnimationFrame(tick);
    }

    const observer = new ResizeObserver(resize);
    if (canvas.parentElement) observer.observe(canvas.parentElement);

    document.addEventListener("visibilitychange", onVisibility);
    mediaReduced.addEventListener("change", onReducedChange);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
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
