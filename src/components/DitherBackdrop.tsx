import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export type AppMode = 'flames' | 'genes';

interface DitherBackdropProps {
  readonly mode: AppMode;
  readonly enabled: boolean;
}

const BAYER_4X4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
] as const;

const GRID_W = 144;
const GRID_H = 84;

export function DitherBackdrop({ mode, enabled }: DitherBackdropProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (!enabled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = GRID_W;
    canvas.height = GRID_H;

    let rafId = 0;
    let phase = 0;

    const palette =
      mode === 'flames'
        ? {
            bg: [14, 16, 23] as const,
            mid: [255, 77, 61] as const,
            hi: [245, 183, 0] as const,
          }
        : {
            bg: [14, 16, 23] as const,
            mid: [22, 224, 155] as const,
            hi: [56, 217, 245] as const,
          };

    const drawFrame = (t: number) => {
      const img = ctx.createImageData(GRID_W, GRID_H);
      const data = img.data;

      for (let y = 0; y < GRID_H; y++) {
        const ny = y / GRID_H;
        for (let x = 0; x < GRID_W; x++) {
          const nx = x / GRID_W;
          const wave1 = Math.sin(nx * 5.2 + t * 0.7) * Math.cos(ny * 4.4 - t * 0.45);
          const wave2 = Math.sin((nx + ny) * 6.5 - t * 0.55) * 0.5;
          const radial = 1 - Math.hypot(nx - 0.5, ny - 0.35) * 1.18;
          const lum = Math.max(0, Math.min(1, (wave1 * 0.25 + wave2 * 0.2 + radial * 0.72) * 0.52));

          const threshold = (BAYER_4X4[y & 3][x & 3] + 0.5) / 16;
          const idx = (y * GRID_W + x) * 4;

          if (lum > threshold * 0.85 + 0.28) {
            data[idx] = palette.hi[0];
            data[idx + 1] = palette.hi[1];
            data[idx + 2] = palette.hi[2];
            data[idx + 3] = 48;
          } else if (lum > threshold * 0.78 + 0.08) {
            data[idx] = palette.mid[0];
            data[idx + 1] = palette.mid[1];
            data[idx + 2] = palette.mid[2];
            data[idx + 3] = 42;
          } else {
            data[idx] = palette.bg[0];
            data[idx + 1] = palette.bg[1];
            data[idx + 2] = palette.bg[2];
            data[idx + 3] = 0;
          }
        }
      }

      ctx.putImageData(img, 0, 0);
    };

    drawFrame(0);

    if (reducedMotion) {
      return;
    }

    let lastTick = 0;
    const loop = (now: number) => {
      if (now - lastTick >= 95) {
        phase += 0.06;
        drawFrame(phase);
        lastTick = now;
      }
      rafId = window.requestAnimationFrame(loop);
    };

    rafId = window.requestAnimationFrame(loop);

    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [mode, enabled, reducedMotion]);

  if (!enabled) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <canvas
        ref={canvasRef}
        className="h-full w-full opacity-80"
        style={{ imageRendering: 'pixelated' }}
      />
      <div className="dither-dots absolute inset-0 opacity-45" />
    </div>
  );
}
