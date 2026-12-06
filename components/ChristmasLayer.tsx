"use client";

import { useEffect, useRef } from "react";

type Star = {
  x: number;
  y: number;
  z: number;
  speed: number;
  sway: number;
  phase: number;
  size: number;
  hue: number;
  trail: number;
};

const GOLD = [
  { r: 201, g: 166, b: 107 },
  { r: 232, g: 201, b: 138 },
  { r: 212, g: 184, b: 150 },
  { r: 166, g: 124, b: 61 },
];

function makeStar(w: number, h: number, randomY = false): Star {
  const depth = 0.35 + Math.random() * 0.65;
  const c = GOLD[Math.floor(Math.random() * GOLD.length)];
  return {
    x: Math.random() * w,
    y: randomY ? Math.random() * h : -20 - Math.random() * h * 0.4,
    z: depth,
    speed: 18 + Math.random() * 42 * depth,
    sway: (Math.random() * 0.6 + 0.2) * (Math.random() < 0.5 ? -1 : 1),
    phase: Math.random() * Math.PI * 2,
    size: (0.7 + Math.random() * 2.2) * depth + 0.4,
    hue: (c.r + c.g + c.b) | 0,
    trail: 18 + Math.random() * 55 * depth,
  };
}

/**
 * Champagne falling-star field (ReactBits trails + Three.js particle loop).
 * Canvas 2D — no three.js dep. Honors prefers-reduced-motion.
 */
export default function ChristmasLayer() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let raf = 0;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let stars: Star[] = [];
    let shooting: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      life: number;
      max: number;
    } | null = null;
    let last = performance.now();
    let nextShoot = 2.5 + Math.random() * 5;
    let t = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = parent.clientWidth;
      h = parent.clientHeight;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(90, Math.max(36, (w * h) / 18000)));
      stars = Array.from({ length: count }, () => makeStar(w, h, true));
    };

    const starColor = (s: Star, alpha: number) => {
      const base = GOLD[Math.floor(Math.abs(s.hue) % GOLD.length)];
      return `rgba(${base.r},${base.g},${base.b},${alpha})`;
    };

    const drawStarPath = (x: number, y: number, r: number, rot: number) => {
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const rad = i % 2 === 0 ? r : r * 0.42;
        const a = rot + (i * Math.PI) / 5 - Math.PI / 2;
        const px = x + Math.cos(a) * rad;
        const py = y + Math.sin(a) * rad;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
    };

    const frame = (now: number) => {
      const dt = Math.min(0.048, (now - last) / 1000);
      last = now;
      t += dt;
      nextShoot -= dt;

      ctx.clearRect(0, 0, w, h);

      // soft ambient glows (Three.js-ish additive feel)
      ctx.globalCompositeOperation = "lighter";

      if (!reduce) {
        for (const s of stars) {
          s.y += s.speed * dt;
          s.x += Math.sin(t * 0.7 + s.phase) * s.sway * 12 * dt;
          if (s.y - s.trail > h + 20) {
            Object.assign(s, makeStar(w, h, false));
          }

          const twinkle = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(t * 2.4 + s.phase));
          const alpha = Math.min(0.95, (0.25 + 0.55 * s.z) * twinkle);

          // trail (ReactBits fading stars)
          const grad = ctx.createLinearGradient(
            s.x,
            s.y - s.trail * s.z,
            s.x,
            s.y
          );
          grad.addColorStop(0, "rgba(201,166,107,0)");
          grad.addColorStop(1, starColor(s, alpha * 0.55));
          ctx.strokeStyle = grad;
          ctx.lineWidth = Math.max(0.6, s.size * 0.55);
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(s.x, s.y - s.trail * s.z);
          ctx.lineTo(s.x, s.y);
          ctx.stroke();

          // star head + glow
          ctx.shadowColor = starColor(s, 0.9);
          ctx.shadowBlur = 8 + s.size * 4;
          ctx.fillStyle = starColor(s, alpha);
          drawStarPath(s.x, s.y, s.size * 2.1, t * 0.35 + s.phase);
          ctx.fill();
          ctx.shadowBlur = 0;

          // core
          ctx.fillStyle = `rgba(255,248,230,${alpha * 0.85})`;
          ctx.beginPath();
          ctx.arc(s.x, s.y, Math.max(0.4, s.size * 0.35), 0, Math.PI * 2);
          ctx.fill();
        }

        // occasional shooting star
        if (!shooting && nextShoot <= 0) {
          shooting = {
            x: Math.random() * w * 0.7,
            y: -10,
            vx: 90 + Math.random() * 120,
            vy: 70 + Math.random() * 90,
            life: 0,
            max: 0.7 + Math.random() * 0.4,
          };
          nextShoot = 4 + Math.random() * 8;
        }
        if (shooting) {
          shooting.life += dt;
          shooting.x += shooting.vx * dt;
          shooting.y += shooting.vy * dt;
          const p = shooting.life / shooting.max;
          const fade = p < 0.2 ? p / 0.2 : p > 0.7 ? (1 - p) / 0.3 : 1;
          const len = 70;
          const nx = shooting.vx;
          const ny = shooting.vy;
          const mag = Math.hypot(nx, ny) || 1;
          const g = ctx.createLinearGradient(
            shooting.x,
            shooting.y,
            shooting.x - (nx / mag) * len,
            shooting.y - (ny / mag) * len
          );
          g.addColorStop(0, `rgba(255,248,230,${0.95 * fade})`);
          g.addColorStop(0.35, `rgba(201,166,107,${0.55 * fade})`);
          g.addColorStop(1, "rgba(201,166,107,0)");
          ctx.strokeStyle = g;
          ctx.lineWidth = 1.6;
          ctx.lineCap = "round";
          ctx.shadowColor = "rgba(232,201,138,0.8)";
          ctx.shadowBlur = 10;
          ctx.beginPath();
          ctx.moveTo(shooting.x, shooting.y);
          ctx.lineTo(shooting.x - (nx / mag) * len, shooting.y - (ny / mag) * len);
          ctx.stroke();
          ctx.shadowBlur = 0;
          if (shooting.life >= shooting.max || shooting.y > h + 40) {
            shooting = null;
          }
        }
      } else {
        // reduced motion: static twinkling field
        for (const s of stars) {
          const alpha = 0.2 + 0.35 * s.z;
          ctx.fillStyle = starColor(s, alpha);
          drawStarPath(s.x, s.y, s.size * 1.6, s.phase);
          ctx.fill();
        }
      }

      ctx.globalCompositeOperation = "source-over";
      raf = requestAnimationFrame(frame);
    };

    resize();
    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);
    window.addEventListener("resize", resize);
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <>
      <div className="xmas-lights" aria-hidden="true" />
      <div className="xmas-starfield" aria-hidden="true">
        <canvas ref={canvasRef} className="block h-full w-full" />
      </div>
    </>
  );
}
