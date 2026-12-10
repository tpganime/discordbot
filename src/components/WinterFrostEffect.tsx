import React, { useEffect, useRef, useState } from 'react';
import { Snowflake } from 'lucide-react';

interface Flake {
  x: number;
  y: number;
  r: number;
  speedY: number;
  speedX: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  opacity: number;
  crystal: boolean;
  angle: number;
  spin: number;
}

const STORAGE_KEY = 'fusion_winter_frost';

/**
 * Renders the winter snowfall canvas, perimeter freezing-frost vignette,
 * icy top rime edge, and an accessible pause/enable control.
 */
export const WinterFrostEffect: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [enabled, setEnabled] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'off') return false;
      if (saved === 'on') return true;
    } catch (_) {}
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return false;
    }
    return true;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches);
      try {
        if (!localStorage.getItem(STORAGE_KEY)) {
          setEnabled(!e.matches);
        }
      } catch (_) {}
    };
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (enabled) {
      root.setAttribute('data-winter-frost', 'active');
    } else if (reducedMotion) {
      root.setAttribute('data-winter-frost', 'static');
    } else {
      root.removeAttribute('data-winter-frost');
    }
    return () => {
      root.removeAttribute('data-winter-frost');
    };
  }, [enabled, reducedMotion]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (!enabled) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }

    let width = window.innerWidth;
    let height = window.innerHeight;
    let rafId = 0;
    let lastTime = performance.now();

    const makeFlake = (randomY: boolean): Flake => {
      const crystal = Math.random() < 0.2;
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -12,
        r: crystal ? 2.6 + Math.random() * 2.4 : 0.9 + Math.random() * 2.5,
        speedY: crystal ? 26 + Math.random() * 24 : 18 + Math.random() * 34,
        speedX: (Math.random() - 0.5) * 12,
        swayAmp: 8 + Math.random() * 18,
        swayFreq: 0.4 + Math.random() * 0.9,
        phase: Math.random() * Math.PI * 2,
        opacity: crystal ? 0.45 + Math.random() * 0.4 : 0.25 + Math.random() * 0.55,
        crystal,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.7,
      };
    };

    const targetCount = () => (width < 768 ? 36 : 78);
    let flakes: Flake[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const desired = targetCount();
      if (flakes.length === 0) {
        flakes = Array.from({ length: desired }, () => makeFlake(true));
      } else if (flakes.length < desired) {
        while (flakes.length < desired) flakes.push(makeFlake(true));
      } else if (flakes.length > desired) {
        flakes.length = desired;
      }
    };

    const drawCrystal = (f: Flake) => {
      ctx.save();
      ctx.translate(f.x, f.y);
      ctx.rotate(f.angle);
      ctx.strokeStyle = `rgba(224, 242, 254, ${f.opacity})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let i = 0; i < 3; i++) {
        const a = (i * Math.PI) / 3;
        const dx = Math.cos(a) * f.r;
        const dy = Math.sin(a) * f.r;
        ctx.moveTo(-dx, -dy);
        ctx.lineTo(dx, dy);
      }
      ctx.stroke();
      ctx.restore();
    };

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!document.hidden) {
        ctx.clearRect(0, 0, width, height);
        const t = now * 0.001;

        for (let i = 0; i < flakes.length; i++) {
          const f = flakes[i];
          f.y += f.speedY * dt;
          f.x += (f.speedX + Math.sin(t * f.swayFreq + f.phase) * f.swayAmp * 0.45) * dt;
          f.angle += f.spin * dt;

          if (f.y > height + 14) {
            flakes[i] = makeFlake(false);
            continue;
          }
          if (f.x > width + 14) f.x = -14;
          else if (f.x < -14) f.x = width + 14;

          if (f.crystal) {
            drawCrystal(f);
          } else {
            ctx.fillStyle = `rgba(240, 249, 255, ${f.opacity})`;
            ctx.beginPath();
            ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    const onVisibility = () => {
      lastTime = performance.now();
    };
    document.addEventListener('visibilitychange', onVisibility);
    let cancelled = false;
    let idleId = 0;
    const startLoop = () => {
      if (cancelled) return;
      resize();
      window.addEventListener('resize', resize, { passive: true });
      lastTime = performance.now();
      rafId = requestAnimationFrame(tick);
    };
    const ric = (window as unknown as { requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number }).requestIdleCallback;
    if (ric) {
      idleId = ric(startLoop, { timeout: 300 });
    } else {
      idleId = window.setTimeout(startLoop, 80);
    }

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      const cic = (window as unknown as { cancelIdleCallback?: (id: number) => void }).cancelIdleCallback;
      if (ric && cic) cic(idleId);
      else clearTimeout(idleId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [enabled]);

  const toggleFrost = () => {
    const next = !enabled;
    setEnabled(next);
    try {
      localStorage.setItem(STORAGE_KEY, next ? 'on' : 'off');
    } catch (_) {}
  };

  return (
    <>
      {/* Freezing perimeter frost vignette & icy rim */}
      {(enabled || reducedMotion) && (
        <div className="winter-frost-vignette" aria-hidden="true">
          <div className="winter-icicle-rime" />
        </div>
      )}

      {/* Drifting snowfall overlay */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="winter-snow-canvas"
        style={{ opacity: enabled ? 1 : 0 }}
      />

      {/* Keyboard-accessible snow & frost control (WCAG 2.2.2 Pause, Stop, Hide) */}
      <button
        type="button"
        onClick={toggleFrost}
        aria-label={enabled ? 'Pause snow and freezing effect' : 'Enable snow and freezing effect'}
        title={enabled ? 'Pause Snow & Frost' : 'Enable Snow & Frost'}
        className="winter-frost-toggle interactive"
      >
        <Snowflake className={`w-3.5 h-3.5 ${enabled ? 'text-sky-300' : 'text-white/50'}`} />
        <span>{enabled ? 'Pause snow' : 'Play snow'}</span>
      </button>
    </>
  );
};
