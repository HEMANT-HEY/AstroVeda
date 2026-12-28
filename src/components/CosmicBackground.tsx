"use client";

import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  speed: number;
  phase: number;
  tint: string;
}

export default function CosmicBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let animationId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let stars: Star[] = [];

    const tints = ["#F7F3FF", "#F5C76A", "#48D9E8", "#D9C7FF", "#FFFFFF"];

    const initStars = () => {
      const count = Math.min(180, Math.floor((width * height) / 8500));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.45 + 0.35,
        alpha: Math.random() * 0.65 + 0.2,
        speed: Math.random() * 0.008 + 0.003,
        phase: Math.random() * Math.PI * 2,
        tint: tints[Math.floor(Math.random() * tints.length)],
      }));
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initStars();
    };

    const renderFrame = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      for (const s of stars) {
        const twinkle = prefersReduced
          ? s.alpha
          : s.alpha * (0.55 + 0.45 * Math.sin(time * s.speed * 0.14 + s.phase));

        ctx.globalAlpha = twinkle;
        ctx.fillStyle = s.tint;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fill();

        if (s.radius > 1.35 && twinkle > 0.65) {
          ctx.globalAlpha = twinkle * 0.28;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.radius * 2.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.globalAlpha = 1;
      if (!prefersReduced) {
        animationId = window.requestAnimationFrame(renderFrame);
      }
    };

    resize();
    renderFrame(0);
    window.addEventListener("resize", resize);

    return () => {
      window.removeEventListener("resize", resize);
      if (animationId) window.cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#090B24]"
    >
      {/* Layered deep-space nebula gradients */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 55% at 15% 20%, rgba(113, 57, 168, 0.24) 0%, transparent 62%)," +
            "radial-gradient(ellipse 65% 50% at 85% 32%, rgba(37, 32, 91, 0.42) 0%, transparent 65%)," +
            "radial-gradient(ellipse 70% 45% at 50% 82%, rgba(72, 217, 232, 0.09) 0%, transparent 60%)," +
            "radial-gradient(ellipse 55% 45% at 75% 88%, rgba(245, 199, 106, 0.08) 0%, transparent 60%)," +
            "linear-gradient(180deg, #090B24 0%, #101535 45%, #0B0E2A 100%)",
        }}
      />

      {/* Twinkling starfield canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 opacity-85" />

      {/* Subtle sacred cosmic dust rays */}
      <div
        className="animate-aura-pulse absolute -top-40 left-1/2 h-[520px] w-[1100px] -translate-x-1/2 rounded-full opacity-20 blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(113, 57, 168, 0.55), rgba(37, 32, 91, 0.2) 55%, transparent 75%)",
        }}
      />
    </div>
  );
}
