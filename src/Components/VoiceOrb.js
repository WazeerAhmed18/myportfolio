"use client";
import { useEffect, useRef } from "react";

/**
 * A canvas "voice agent" visual: radial waveform bars that breathe like speech
 * and lean toward the pointer. Pauses off-screen / in background tabs, static for reduced motion.
 */
export default function VoiceOrb({ className = "" }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const BARS = 132;

    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    let running = false;
    let t = 0;
    let last = performance.now();
    let energy = 0.4;
    const pointer = { x: 0, y: 0, active: 0, target: 0, speed: 0 };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!running) draw(0);
    };

    const draw = (dt) => {
      t += dt;
      const cx = w / 2;
      const cy = h / 2;
      const R = Math.min(w, h) * 0.27;

      // Speech-like envelope: syllable bursts riding a slow phrase.
      const phrase = 0.55 + 0.45 * Math.sin(t * 0.7);
      const syllable = Math.max(0, Math.sin(t * 6.3) * Math.sin(t * 2.1 + 1));
      const targetEnergy = 0.22 + phrase * 0.35 + syllable * 0.35 + pointer.speed * 0.6;
      energy += (targetEnergy - energy) * Math.min(1, dt * 6);
      pointer.active += (pointer.target - pointer.active) * Math.min(1, dt * 4);
      pointer.speed *= 0.92;

      const pAngle = Math.atan2(pointer.y - cy, pointer.x - cx);

      ctx.clearRect(0, 0, w, h);

      // Orbit rings
      ctx.lineWidth = 1;
      ctx.strokeStyle = "rgba(237,234,227,0.08)";
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.75, 0, Math.PI * 2);
      ctx.stroke();

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(t * 0.12);
      ctx.setLineDash([2, 10]);
      ctx.strokeStyle = "rgba(237,234,227,0.18)";
      ctx.beginPath();
      ctx.arc(0, 0, R * 1.42, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      // orbiting node
      ctx.fillStyle = "#D4FF3A";
      ctx.beginPath();
      ctx.arc(R * 1.42, 0, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Core
      const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 0.95);
      glow.addColorStop(0, `rgba(212,255,58,${0.1 + energy * 0.1})`);
      glow.addColorStop(1, "rgba(212,255,58,0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 0.95, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = "rgba(237,234,227,0.22)";
      ctx.beginPath();
      ctx.arc(cx, cy, R * 0.9, 0, Math.PI * 2);
      ctx.stroke();

      // Waveform bars
      ctx.lineCap = "round";
      for (let i = 0; i < BARS; i++) {
        const a = (i / BARS) * Math.PI * 2;
        const n =
          Math.sin(a * 3 + t * 1.4) * 0.45 +
          Math.sin(a * 7 - t * 2.3) * 0.3 +
          Math.sin(a * 13 + t * 3.7) * 0.25;
        const facing = Math.pow(Math.max(0, Math.cos(a - pAngle)), 4) * pointer.active;
        const len = R * (0.04 + energy * 0.3 * (0.55 + 0.45 * n) + facing * 0.35);
        const r0 = R;
        const r1 = R + Math.max(2, len);
        const cos = Math.cos(a);
        const sin = Math.sin(a);
        const intensity = Math.min(1, 0.25 + len / (R * 0.4));
        ctx.strokeStyle =
          facing > 0.15 ? `rgba(212,255,58,${0.4 + facing * 0.6})` : `rgba(237,234,227,${0.18 + intensity * 0.55})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(cx + cos * r0, cy + sin * r0);
        ctx.lineTo(cx + cos * r1, cy + sin * r1);
        ctx.stroke();
      }

      // Inner equaliser
      const cols = 9;
      const gap = R * 0.075;
      const startX = cx - ((cols - 1) * gap) / 2;
      ctx.lineWidth = 3;
      for (let i = 0; i < cols; i++) {
        const mid = 1 - Math.abs(i - (cols - 1) / 2) / cols;
        const amp = (0.25 + energy * 0.75) * mid * (0.6 + 0.4 * Math.sin(t * 5 + i * 1.7));
        const hh = Math.max(3, R * 0.55 * amp);
        ctx.strokeStyle = i === (cols - 1) / 2 ? "#D4FF3A" : "rgba(237,234,227,0.85)";
        ctx.beginPath();
        ctx.moveTo(startX + i * gap, cy - hh / 2);
        ctx.lineTo(startX + i * gap, cy + hh / 2);
        ctx.stroke();
      }
    };

    const loop = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      draw(dt);
      raf = requestAnimationFrame(loop);
    };

    const start = () => {
      if (running || reduce) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const onPointer = (e) => {
      const rect = canvas.getBoundingClientRect();
      const nx = e.clientX - rect.left;
      const ny = e.clientY - rect.top;
      const dx = nx - pointer.x;
      const dy = ny - pointer.y;
      pointer.speed = Math.min(1, pointer.speed + Math.hypot(dx, dy) / 900);
      pointer.x = nx;
      pointer.y = ny;
      const dist = Math.hypot(nx - w / 2, ny - h / 2);
      pointer.target = Math.max(0, 1 - dist / (Math.max(w, h) * 0.9));
    };

    const io = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()));
    io.observe(canvas);
    const onVisibility = () => (document.hidden ? stop() : start());
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();
    if (reduce) draw(0.5);

    window.addEventListener("pointermove", onPointer, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onPointer);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} className={`block h-full w-full ${className}`} aria-hidden="true" />;
}
