"use client";

import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  size: number;
  opacity: number;
  isBlue: boolean;
  phase: number;
  speed: number;
}

export function StarField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let stars: Star[] = [];

    function resize() {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      buildStars();
    }

    function buildStars() {
      if (!canvas) return;
      const count = Math.floor((canvas.width * canvas.height) / 14000);
      stars = Array.from({ length: count }, () => {
        const isBlue = Math.random() < 0.12;
        return {
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: isBlue ? 1.5 + Math.random() * 1.5 : 0.5 + Math.random() * 1.2,
          opacity: isBlue ? 0.5 + Math.random() * 0.4 : 0.1 + Math.random() * 0.25,
          isBlue,
          phase: Math.random() * Math.PI * 2,
          speed: 0.3 + Math.random() * 0.7,
        };
      });
    }

    function draw(t: number) {
      if (!canvas || !ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const s of stars) {
        const breath = Math.sin(t * 0.001 * s.speed + s.phase);
        const alpha = s.opacity + breath * (s.isBlue ? 0.25 : 0.08);
        const scale = 1 + breath * (s.isBlue ? 0.5 : 0.2);
        const r = s.size * scale;

        ctx.save();
        ctx.globalAlpha = Math.max(0, alpha);

        if (s.isBlue) {
          // Glow
          const grd = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, r * 5);
          grd.addColorStop(0, "rgba(0,82,212,0.6)");
          grd.addColorStop(1, "rgba(0,82,212,0)");
          ctx.fillStyle = grd;
          ctx.beginPath();
          ctx.arc(s.x, s.y, r * 5, 0, Math.PI * 2);
          ctx.fill();
          // Core
          ctx.fillStyle = "#4d8fff";
        } else {
          ctx.fillStyle = "#ffffff";
        }

        ctx.beginPath();
        ctx.arc(s.x, s.y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      animId = requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener("resize", resize);
    animId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full"
      style={{ opacity: 0.9 }}
    />
  );
}
