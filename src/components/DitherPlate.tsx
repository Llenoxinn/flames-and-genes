import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export type AppMode = 'flames' | 'genes';
export type DitherMatrix = 'bayer4' | 'bayer8' | 'halftone';

interface DitherPlateProps {
  readonly mode: AppMode;
  readonly matrix: DitherMatrix;
}

const BAYER_4X4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
] as const;

const BAYER_8X8 = [
  [0, 32, 8, 40, 2, 34, 10, 42],
  [48, 16, 56, 24, 50, 18, 58, 26],
  [12, 44, 4, 36, 14, 46, 6, 38],
  [60, 28, 52, 20, 62, 30, 54, 22],
  [3, 35, 11, 43, 1, 33, 9, 41],
  [51, 19, 59, 27, 49, 17, 57, 25],
  [15, 47, 7, 39, 13, 45, 5, 37],
  [63, 31, 55, 23, 61, 29, 53, 21],
] as const;

const WIDTH = 160;
const HEIGHT = 92;

function getThreshold(matrix: DitherMatrix, x: number, y: number): number {
  if (matrix === 'bayer4') {
    return (BAYER_4X4[y & 3][x & 3] + 0.5) / 16;
  }
  if (matrix === 'bayer8') {
    return (BAYER_8X8[y & 7][x & 7] + 0.5) / 64;
  }
  // 4x4 clustered dot halftone screen
  const cx = ((x % 4) - 1.5) / 2.2;
  const cy = ((y % 4) - 1.5) / 2.2;
  return Math.min(0.98, Math.hypot(cx, cy));
}

function sampleFlamesField(nx: number, ny: number, phase: number): { ink: number; spot: number } {
  // Filipino 8-ray sun + stylized heart/flame silhouette
  const dx = (nx - 0.5) * 1.65;
  const dy = (ny - 0.54) * 1.1;
  const dist = Math.hypot(dx, dy);
  const angle = Math.atan2(dy, dx) + phase * 0.28;

  // 8 primary sun rays radiating behind center
  const rays = Math.pow(Math.max(0, Math.cos(angle * 4)), 6) * Math.max(0, 1 - dist * 0.92);

  // Stylized teardrop flame / heart in foreground
  const fx = dx * 1.45;
  const fy = -dy * 1.55 - 0.08;
  const heartEq = Math.pow(fx * fx + fy * fy - 0.36, 3) - fx * fx * Math.pow(fy, 3);
  const insideFlame = heartEq < 0 ? 0.92 : 0;
  const flameGlow = Math.exp(-Math.abs(heartEq) * 4.5) * 0.55;

  const spot = Math.min(1, insideFlame + flameGlow * 0.65);
  const ink = Math.min(1, rays * 0.78 + (dist > 0.72 ? (dist - 0.72) * 0.65 : 0));
  return { ink, spot };
}

function sampleGenesField(nx: number, ny: number, phase: number): { ink: number; spot: number } {
  // Horizontal double-helix ribbon with base-pair rungs
  const t = nx * Math.PI * 3.4 + phase * 0.95;
  const strandA = 0.5 + Math.sin(t) * 0.28;
  const strandB = 0.5 - Math.sin(t) * 0.28;
  const depthA = Math.cos(t);

  const distA = Math.abs(ny - strandA);
  const distB = Math.abs(ny - strandB);

  const ribbonA = Math.max(0, 1 - distA * 10.5) * (0.65 + 0.35 * depthA);
  const ribbonB = Math.max(0, 1 - distB * 10.5) * (0.65 - 0.35 * depthA);

  // Vertical base-pair rungs between strands
  const inBand = ny >= Math.min(strandA, strandB) && ny <= Math.max(strandA, strandB);
  const rungWave = Math.pow(Math.max(0, Math.cos(t * 2.5)), 10);
  const rung = inBand ? rungWave * 0.82 : 0;

  // Subtle top/bottom microfiche coordinate ticks
  const borderTicks = ny < 0.08 || ny > 0.92 ? (Math.sin(nx * Math.PI * 32) > 0.7 ? 0.55 : 0) : 0;

  const spot = Math.min(1, ribbonA + rung * 0.55);
  const ink = Math.min(1, ribbonB + rung * 0.6 + borderTicks);
  return { ink, spot };
}

export function DitherPlate({ mode, matrix }: DitherPlateProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = WIDTH;
    canvas.height = HEIGHT;

    const paper = [250, 247, 240] as const;
    const inkColor = [21, 20, 18] as const;
    const spotColor =
      mode === 'flames' ? ([198, 40, 30] as const) : ([13, 107, 75] as const);

    let rafId = 0;
    let phase = 0;

    const renderFrame = (t: number) => {
      const img = ctx.createImageData(WIDTH, HEIGHT);
      const data = img.data;

      for (let y = 0; y < HEIGHT; y++) {
        const ny = y / HEIGHT;
        for (let x = 0; x < WIDTH; x++) {
          const nx = x / WIDTH;
          const threshold = getThreshold(matrix, x, y);
          const sample =
            mode === 'flames'
              ? sampleFlamesField(nx, ny, t)
              : sampleGenesField(nx, ny, t);

          const idx = (y * WIDTH + x) * 4;
          if (sample.spot > threshold && sample.spot >= sample.ink * 0.9) {
            data[idx] = spotColor[0];
            data[idx + 1] = spotColor[1];
            data[idx + 2] = spotColor[2];
            data[idx + 3] = 255;
          } else if (sample.ink > threshold) {
            data[idx] = inkColor[0];
            data[idx + 1] = inkColor[1];
            data[idx + 2] = inkColor[2];
            data[idx + 3] = 255;
          } else {
            data[idx] = paper[0];
            data[idx + 1] = paper[1];
            data[idx + 2] = paper[2];
            data[idx + 3] = 255;
          }
        }
      }

      ctx.putImageData(img, 0, 0);
    };

    renderFrame(0);

    if (reducedMotion) {
      return;
    }

    let last = 0;
    const tick = (now: number) => {
      if (now - last >= 90) {
        phase += 0.08;
        renderFrame(phase);
        last = now;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [mode, matrix, reducedMotion]);

  return (
    <figure className="overflow-hidden rounded-[2px] border-[1.5px] border-[#151412] bg-[#FAF7F0]">
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={
          mode === 'flames'
            ? 'One-bit dithered Filipino sun and flame artwork'
            : 'One-bit dithered double helix DNA specimen artwork'
        }
        className="block h-36 w-full sm:h-40"
        style={{ imageRendering: 'pixelated' }}
      />
      <figcaption className="flex items-center justify-between border-t border-[#151412]/25 bg-[#EAE3D2] px-3 py-1.5 font-mono text-[11px] text-[#575248]">
        <span>{mode === 'flames' ? 'Plate A / Slumbook Flame' : 'Plate B / Helix Scan'}</span>
        <span>
          {matrix === 'bayer4'
            ? 'Bayer 4x4'
            : matrix === 'bayer8'
              ? 'Bayer 8x8'
              : 'Halftone Dots'}
        </span>
      </figcaption>
    </figure>
  );
}
