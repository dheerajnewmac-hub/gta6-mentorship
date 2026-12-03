import { useEffect, useRef } from 'react';

interface Ripple {
  x: number;
  y: number;
  startTime: number;
}

/**
 * Full-hero ambient atmosphere with 24 animated contour lines on desktop (30fps cap)
 * and 16 lightweight static contour lines on mobile or reduced-motion devices.
 */
export function FluidHeroBackdrop() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) {
      return undefined;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return undefined;
    }

    const mobileQuery = window.matchMedia('(max-width: 767px)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointer = { x: -1, y: -1, active: false };
    const ripples: Ripple[] = [];

    let animFrame = 0;
    let lastDraw = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;

    const getMode = () => {
      const isStatic = mobileQuery.matches || motionQuery.matches;
      const lineCount = mobileQuery.matches ? 16 : 24;
      return { isStatic, lineCount };
    };

    const drawLines = (timeMs: number) => {
      const { isStatic, lineCount } = getMode();
      canvas.dataset.state = isStatic
        ? mobileQuery.matches
          ? 'static-mobile'
          : 'reduced'
        : 'on';
      canvas.dataset.fpsCap = isStatic ? '0' : '30';
      canvas.dataset.lines = String(lineCount);

      ctx.clearRect(0, 0, width, height);
      if (width <= 0 || height <= 0) {
        return;
      }

      const cx = width * 0.82;
      const cy = height * 0.28;
      const maxRadius = Math.hypot(width, height) * 0.96;
      const t = timeMs * 0.00055;

      for (let i = 0; i < lineCount; i += 1) {
        const progress = (i + 1) / lineCount;
        const baseR = 64 + progress * maxRadius;
        const alpha = 0.095 + (1 - progress) * 0.14;
        const isAccentGold = i % 5 === 2;

        ctx.beginPath();
        ctx.strokeStyle = isAccentGold
          ? `rgba(245, 158, 11, ${(alpha * 0.78).toFixed(3)})`
          : `rgba(167, 139, 250, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 1.15;

        const segments = mobileQuery.matches ? 44 : 68;
        for (let s = 0; s <= segments; s += 1) {
          const angle = Math.PI * 0.48 + (s / segments) * (Math.PI * 1.15);
          const wave =
            Math.sin(angle * 3.2 + t + i * 0.24) * 14 +
            Math.cos(angle * 2.1 - t * 0.7 + i * 0.15) * 9;
          let r = baseR + wave;

          const px = cx + Math.cos(angle) * r;
          const py = cy + Math.sin(angle) * r * 0.72;

          if (pointer.active) {
            const dist = Math.hypot(px - pointer.x, py - pointer.y);
            if (dist < 180) {
              r += ((180 - dist) / 180) * 18;
            }
          }

          for (const rip of ripples) {
            const age = (timeMs - rip.startTime) * 0.001;
            const dRip = Math.hypot(px - rip.x, py - rip.y);
            const band = Math.exp(-Math.pow((dRip - age * 260) / 55, 2));
            r += band * Math.max(0, 1 - age * 0.8) * 16;
          }

          const fx = cx + Math.cos(angle) * r;
          const fy = cy + Math.sin(angle) * r * 0.72;
          if (s === 0) {
            ctx.moveTo(fx, fy);
          } else {
            ctx.lineTo(fx, fy);
          }
        }
        ctx.stroke();
      }
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawLines(performance.now());
    };

    const loop = (now: number) => {
      const { isStatic } = getMode();
      if (isStatic) {
        animFrame = 0;
        return;
      }
      if (now - lastDraw >= 33) {
        lastDraw = now;
        while (ripples.length > 0 && now - ripples[0].startTime > 1400) {
          ripples.shift();
        }
        drawLines(now);
      }
      animFrame = window.requestAnimationFrame(loop);
    };

    const syncLoop = () => {
      window.cancelAnimationFrame(animFrame);
      animFrame = 0;
      drawLines(performance.now());
      if (!getMode().isStatic) {
        animFrame = window.requestAnimationFrame(loop);
      }
    };

    const handleMove = (e: PointerEvent) => {
      if (getMode().isStatic) return;
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };

    const handleClick = (e: MouseEvent) => {
      if (getMode().isStatic) return;
      const rect = canvas.getBoundingClientRect();
      ripples.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        startTime: performance.now(),
      });
    };

    resize();
    syncLoop();

    const resizeObs = new ResizeObserver(resize);
    resizeObs.observe(container);
    mobileQuery.addEventListener('change', syncLoop);
    motionQuery.addEventListener('change', syncLoop);
    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('click', handleClick, { passive: true });

    return () => {
      window.cancelAnimationFrame(animFrame);
      resizeObs.disconnect();
      mobileQuery.removeEventListener('change', syncLoop);
      motionQuery.removeEventListener('change', syncLoop);
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('click', handleClick);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <div className="cosmic-grid-bg absolute inset-0 opacity-65" />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(60% 48% at 76% 18%, rgba(139, 92, 246, 0.2), transparent 72%), radial-gradient(46% 38% at 18% 12%, rgba(245, 158, 11, 0.14), transparent 70%)',
        }}
      />
      <canvas ref={canvasRef} data-testid="fluid-hero-canvas" className="h-full w-full" />
    </div>
  );
}
