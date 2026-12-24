import { useEffect, useRef } from 'react';
import { emitSparkles } from './christmasData';

const SPARK_COLORS = ['#ffe396', '#ff5b5b', '#ffffff', '#63f5b2', '#89d6ff'];

export default function SnowMagicCanvas({ blizzard = false, burstTick = 0 }) {
  const canvasRef = useRef(null);
  const blizzardRef = useRef(blizzard);

  useEffect(() => {
    blizzardRef.current = blizzard;
  }, [blizzard]);

  useEffect(() => {
    if (!burstTick || typeof window === 'undefined') return;
    emitSparkles(window.innerWidth * 0.5, window.innerHeight * 0.42, 42);
  }, [burstTick]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let raf = 0;
    let width = 0;
    let height = 0;
    let paused = document.hidden;
    const pointer = { x: -9999, y: -9999, vx: 0, vy: 0, active: false };

    const flakes = [];
    const sparks = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const seedFlakes = () => {
      flakes.length = 0;
      const count = width < 700 ? 28 : 48;
      for (let i = 0; i < count; i += 1) {
        flakes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: 1.1 + Math.random() * 2.2,
          vy: 0.35 + Math.random() * 0.7,
          vx: (Math.random() - 0.5) * 0.25,
          phase: Math.random() * Math.PI * 2,
          alpha: 0.28 + Math.random() * 0.42,
          tint: '#ffffff',
        });
      }
    };

    const addSparks = (x, y, count = 16, speedScale = 1) => {
      if (sparks.length > 220) sparks.splice(0, sparks.length - 160);
      for (let i = 0; i < count; i += 1) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
        const speed = (1.6 + Math.random() * 4.2) * speedScale;
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.9,
          size: 2 + Math.random() * 3.4,
          life: 1,
          decay: 0.018 + Math.random() * 0.018,
          color: SPARK_COLORS[i % SPARK_COLORS.length],
          star: i % 2 === 0,
        });
      }
    };

    resize();
    seedFlakes();

    const onResize = () => {
      resize();
      seedFlakes();
    };
    const onVisibility = () => {
      paused = document.hidden;
    };
    const onPointerMove = (e) => {
      const dx = e.clientX - pointer.x;
      const dy = e.clientY - pointer.y;
      pointer.vx = Math.max(-18, Math.min(18, dx * 0.35));
      pointer.vy = Math.max(-18, Math.min(18, dy * 0.35));
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };
    const onPointerDown = (e) => {
      addSparks(e.clientX, e.clientY, 14, 0.95);
    };
    const onCustomSparkle = (e) => {
      const { x = width * 0.5, y = height * 0.5, count = 20 } = e.detail || {};
      addSparks(x, y, count, 1.15);
    };

    window.addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('toyshub-sparkle', onCustomSparkle);

    const drawStar = (x, y, r) => {
      ctx.beginPath();
      ctx.moveTo(x, y - r);
      ctx.lineTo(x + r * 0.32, y - r * 0.32);
      ctx.lineTo(x + r, y);
      ctx.lineTo(x + r * 0.32, y + r * 0.32);
      ctx.lineTo(x, y + r);
      ctx.lineTo(x - r * 0.32, y + r * 0.32);
      ctx.lineTo(x - r, y);
      ctx.lineTo(x - r * 0.32, y - r * 0.32);
      ctx.closePath();
      ctx.fill();
    };

    const tick = (now) => {
      if (!paused) {
        ctx.clearRect(0, 0, width, height);
        const speedMul = blizzardRef.current ? 2.45 : 1;
        const wind = blizzardRef.current ? 1.35 : 0.22;

        for (let i = 0; i < flakes.length; i += 1) {
          const f = flakes[i];
          f.phase += 0.018;

          if (pointer.active) {
            const dx = f.x - pointer.x;
            const dy = f.y - pointer.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < 15000 && distSq > 4) {
              const dist = Math.sqrt(distSq);
              const force = (1 - dist / 122) * 1.45;
              f.x += (dx / dist) * force * 2.2 + pointer.vx * 0.08;
              f.y += (dy / dist) * force * 1.6 + pointer.vy * 0.08;
            }
          }

          f.x += (Math.sin(f.phase) * 0.45 + f.vx + wind) * speedMul;
          f.y += f.vy * speedMul;

          if (f.y > height + 10) {
            f.y = -10;
            f.x = Math.random() * width;
          }
          if (f.x > width + 12) f.x = -10;
          if (f.x < -12) f.x = width + 10;

          ctx.globalAlpha = blizzardRef.current ? Math.min(1, f.alpha + 0.18) : f.alpha;
          ctx.fillStyle = f.tint;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r * (blizzardRef.current ? 1.15 : 1), 0, Math.PI * 2);
          ctx.fill();
        }

        for (let i = sparks.length - 1; i >= 0; i -= 1) {
          const s = sparks[i];
          s.x += s.vx;
          s.y += s.vy;
          s.vy += 0.09;
          s.vx *= 0.985;
          s.life -= s.decay;
          if (s.life <= 0) {
            sparks.splice(i, 1);
            continue;
          }
          ctx.globalAlpha = s.life;
          ctx.fillStyle = s.color;
          if (s.star) {
            drawStar(s.x, s.y, s.size * 1.35);
          } else {
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.size * 0.55, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.globalAlpha = 1;
        pointer.vx *= 0.85;
        pointer.vy *= 0.85;
      }
      void now;
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('toyshub-sparkle', onCustomSparkle);
    };
  }, []);

  return <canvas ref={canvasRef} className="th-snow-canvas" aria-hidden="true" />;
}
