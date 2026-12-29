"use client";

import { useEffect, useRef, useState } from "react";
import createGlobe from "cobe";
import { MapPin } from "lucide-react";
import { PROFILE } from "@/data/profile";

const INITIAL_PHI = ((270 - PROFILE.coordinates.lng) * Math.PI) / 180;

/**
 * Lightweight (~5KB) interactive draggable 3D dotted WebGL globe via cobe.
 * Glows in Deep Midnight Navy & Cool Sky Blue with a pinned marker on Noida, India.
 */
export function ContactGlobe() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerInteracting = useRef<number | null>(null);
  const pointerInteractionMovement = useRef(0);
  const phiRef = useRef(INITIAL_PHI);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let globe: ReturnType<typeof createGlobe> | null = null;
    const dpr = 2;
    let width = canvas.offsetWidth || 260;

    const onResize = () => {
      if (canvasRef.current) {
        width = canvasRef.current.offsetWidth || 260;
      }
    };
    window.addEventListener("resize", onResize);

    try {
      globe = createGlobe(canvas, {
        devicePixelRatio: dpr,
        width: width * dpr,
        height: width * dpr,
        phi: phiRef.current,
        theta: 0.25,
        dark: 1,
        diffuse: 1.8,
        scale: 1.0,
        mapSamples: 16000,
        mapBrightness: 7,
        baseColor: [0.16, 0.28, 0.48],
        markerColor: [0.38, 0.72, 1],
        glowColor: [0.24, 0.48, 0.88],
        markers: [
          {
            location: [PROFILE.coordinates.lat, PROFILE.coordinates.lng],
            size: 0.08,
          },
        ],
        onRender: (state) => {
          if (pointerInteracting.current === null && !reducedMotion) {
            phiRef.current += 0.0035;
          }
          state.phi = phiRef.current + pointerInteractionMovement.current;
          state.width = width * dpr;
          state.height = width * dpr;
        },
      });
    } catch {
      queueMicrotask(() => setWebglFailed(true));
    }

    return () => {
      window.removeEventListener("resize", onResize);
      globe?.destroy();
    };
  }, []);

  if (webglFailed) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#09101d]/80 p-8 text-center">
        <MapPin className="h-8 w-8 text-[#60a5fa]" aria-hidden="true" />
        <p className="mt-3 font-display text-base font-semibold text-[#f8fafc]">
          {PROFILE.location}
        </p>
        <p className="mt-1 font-mono text-xs text-[#94a3b8]">
          {PROFILE.coordinates.lat.toFixed(2)}° N,{" "}
          {PROFILE.coordinates.lng.toFixed(2)}° E
        </p>
      </div>
    );
  }

  return (
    <div className="relative flex flex-col items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#09101d]/65 px-4 pt-3 pb-3.5 backdrop-blur-sm">
      {/* Subtle sky-blue ambient halo behind the globe */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(96,165,250,0.20),transparent_62%)]"
      />

      <div className="relative aspect-square w-full max-w-[260px] cursor-grab active:cursor-grabbing sm:max-w-[276px]">
        <canvas
          ref={canvasRef}
          aria-label="Interactive 3D globe pinned to Noida, India"
          onPointerDown={(e) => {
            pointerInteracting.current =
              e.clientX - pointerInteractionMovement.current;
          }}
          onPointerUp={() => {
            pointerInteracting.current = null;
          }}
          onPointerOut={() => {
            pointerInteracting.current = null;
          }}
          onPointerMove={(e) => {
            if (pointerInteracting.current !== null) {
              const delta = e.clientX - pointerInteracting.current;
              pointerInteractionMovement.current = delta / 140;
            }
          }}
          className="h-full w-full touch-none mix-blend-screen"
        />
      </div>

      <div className="relative mt-0.5 flex items-center gap-2 font-mono text-[11px] text-[#94a3b8]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#60a5fa] shadow-[0_0_8px_#60a5fa]" />
        <span>Drag to rotate · {PROFILE.coordinates.label}</span>
      </div>
    </div>
  );
}
