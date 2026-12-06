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
  colorIdx: number;
  trail: number;
};

const GOLD = ["#C9A66B", "#E8C98A", "#D4B896", "#A67C3D"];

/** Pre-rendered glow sprite — avoids per-frame shadowBlur (the jank source). */
function makeGlow(): HTMLCanvasElement {
  const s = 64;
  const c = document.createElement("canvas");
  c.width = s;
  c.height = s;
  const g = c.getContext("2d");
  if (!g) return c;
  const grad = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  grad.addColorStop(0, "rgba(255,248,230,0.95)");
  grad.addColorStop(0.25, "rgba(232,201,138,0.55)");
  grad.addColorStop(0.55, "rgba(201,166,107,0.18)");
  grad.addColorStop(1, "rgba(201,166,107,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, s, s);
  return c;
}

function makeStar(w: number, h: number, randomY = false): Star {
  const depth = 0.35 + Math.random() * 0.65;
  return {
    x: Math.random() * w,
    y: randomY ? Math.random() * h : -20 - Math.random() * h * 0.4,
    z: depth,
    speed: 18 + Math.random() * 42 * depth,
    sway: (Math.random() * 0.6 + 0.2) * (Math.random() < 0.5 ? -1 : 1),
    phase: Math.random() * Math.PI * 2,
    size: (0.7 + Math.random() * 2.2) * depth + 0.4,
    colorIdx: (Math.random() * GOLD.length) | 0,
    trail: 18 + Math.random() * 55 * depth,
  };
}

/**
 * Champagne falling-star field — viewport-fixed, sprite glow, no shadowBlur.
 * Pauses off-tab; honors prefers-reduced-motion.
 */
export default function ChristmasLayer() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reduce =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const glow = makeGlow();
    let raf = 0;
    let w = 0;
    let h = 0;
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
    let nextShoot = 3 + Math.random() * 6;
    let t = 0;
    let visible = true;
    let drawnStatic = false;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      // Cap DPR — 2x on a full viewport is a big fill-rate hit
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = parent.clientWidth || window.innerWidth;
      h = parent.clientHeight || window.innerHeight;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // Fewer stars; scale with area but hard-capped
      const count = Math.round(Math.min(48, Math.max(22, (w * h) / 40000)));
      stars = Array.from({ length: count }, () => makeStar(w, h, true));
      drawnStatic = false;
    };

    const frame = (now: number) => {
      if (!visible || document.hidden) {
        last = now;
        raf = requestAnimationFrame(frame);
        return;
      }

      const dt = Math.min(0.048, (now - last) / 1000);
      last = now;
      t += dt;
      nextShoot -= dt;

      if (reduce && drawnStatic) {
        raf = requestAnimationFrame(frame);
        return;
      }

      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "source-over";

      for (const s of stars) {
        if (!reduce) {
          s.y += s.speed * dt;
          s.x += Math.sin(t * 0.7 + s.phase) * s.sway * 12 * dt;
          if (s.y - s.trail > h + 20) {
            Object.assign(s, makeStar(w, h, false));
          }
        }

        const twinkle = reduce
          ? 0.7
          : 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(t * 2.4 + s.phase));
        const alpha = Math.min(0.95, (0.25 + 0.55 * s.z) * twinkle);

        // trail — solid stroke, no per-frame gradient
        const trailLen = s.trail * s.z;
        ctx.strokeStyle = `rgba(201,166,107,${(alpha * 0.35).toFixed(3)})`;
        ctx.lineWidth = Math.max(0.6, s.size * 0.5);
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(s.x, s.y - trailLen);
        ctx.lineTo(s.x, s.y);
        ctx.stroke();

        // glow sprite (one drawImage — cheap)
        const gr = s.size * 5 + 6;
        ctx.globalAlpha = alpha * 0.7;
        ctx.drawImage(glow, s.x - gr, s.y - gr, gr * 2, gr * 2);
        ctx.globalAlpha = 1;

        // star head
        ctx.fillStyle = GOLD[s.colorIdx];
        const r = s.size * 2.1;
        const rot = t * 0.35 + s.phase;
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
          const rad = i % 2 === 0 ? r : r * 0.42;
          const a = rot + (i * Math.PI) / 5 - Math.PI / 2;
          const px = s.x + Math.cos(a) * rad;
          const py = s.y + Math.sin(a) * rad;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();

        // core
        ctx.fillStyle = `rgba(255,248,230,${(alpha * 0.85).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, Math.max(0.4, s.size * 0.35), 0, Math.PI * 2);
        ctx.fill();
      }

      // occasional shooting star (one at a time)
      if (!reduce) {
        if (!shooting && nextShoot <= 0) {
          shooting = {
            x: Math.random() * w * 0.7,
            y: -10,
            vx: 90 + Math.random() * 120,
            vy: 70 + Math.random() * 90,
            life: 0,
            max: 0.7 + Math.random() * 0.4,
          };
          nextShoot = 5 + Math.random() * 9;
        }
        if (shooting) {
          shooting.life += dt;
          shooting.x += shooting.vx * dt;
          shooting.y += shooting.vy * dt;
          const p = shooting.life / shooting.max;
          const fade = p < 0.2 ? p / 0.2 : p > 0.7 ? (1 - p) / 0.3 : 1;
          const len = 70;
          const mag = Math.hypot(shooting.vx, shooting.vy) || 1;
          const ex = shooting.x - (shooting.vx / mag) * len;
          const ey = shooting.y - (shooting.vy / mag) * len;
          // solid trail line + glow head — no gradient/shadow
          ctx.strokeStyle = `rgba(201,166,107,${(0.55 * fade).toFixed(3)})`;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(shooting.x, shooting.y);
          ctx.lineTo(ex, ey);
          ctx.stroke();
          ctx.globalAlpha = fade;
          ctx.drawImage(glow, shooting.x - 18, shooting.y - 18, 36, 36);
          ctx.globalAlpha = 1;
          if (shooting.life >= shooting.max || shooting.y > h + 40) {
            shooting = null;
          }
        }
      }

      if (reduce) drawnStatic = true;
      raf = requestAnimationFrame(frame);
    };

    resize();
    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);
    window.addEventListener("resize", resize);

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0 }
    );
    io.observe(canvas);

    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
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
