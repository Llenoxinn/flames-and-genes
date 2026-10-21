import { Code, Dna, Flame, GridFour } from '@phosphor-icons/react';
import type { AppMode, DitherMatrix } from './DitherPlate';

interface MastheadProps {
  readonly mode: AppMode;
  readonly matrix: DitherMatrix;
  readonly onChangeMatrix: (matrix: DitherMatrix) => void;
  readonly onToggleReference: () => void;
  readonly referenceOpen: boolean;
}

const MATRICES: readonly { readonly id: DitherMatrix; readonly label: string }[] = [
  { id: 'bayer4', label: '4x4' },
  { id: 'bayer8', label: '8x8' },
  { id: 'halftone', label: 'Dots' },
];

export function Masthead({
  mode,
  matrix,
  onChangeMatrix,
  onToggleReference,
  referenceOpen,
}: MastheadProps) {
  return (
    <header className="sticky top-0 z-30 border-b-2 border-[#151412] bg-[#F3EEE3]/95 backdrop-blur-xs">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="pressable inline-flex min-h-11 items-center gap-2.5 text-[#151412]"
        >
          <span
            className="flex h-8 w-8 items-center justify-center rounded-[2px] border-[1.5px] border-[#151412] text-[#FAF7F0]"
            style={{ backgroundColor: mode === 'flames' ? '#C6281E' : '#0D6B4B' }}
          >
            {mode === 'flames' ? (
              <Flame size={17} weight="fill" aria-hidden="true" />
            ) : (
              <Dna size={17} weight="bold" aria-hidden="true" />
            )}
          </span>
          <span className="font-display text-xl font-black tracking-tight">
            Flames &amp; Genes
          </span>
        </a>

        <div className="flex items-center gap-2 sm:gap-3">
          <div
            role="group"
            aria-label="Dither matrix"
            className="hidden items-center rounded-[2px] border-[1.5px] border-[#151412] bg-[#FAF7F0] p-0.5 sm:inline-flex"
          >
            <span className="inline-flex items-center gap-1 px-2 font-mono text-[11px] font-semibold text-[#575248]">
              <GridFour size={14} weight="bold" aria-hidden="true" />
              <span>Dither</span>
            </span>
            {MATRICES.map((item) => {
              const active = matrix === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onChangeMatrix(item.id)}
                  aria-pressed={active}
                  className={
                    active
                      ? 'pressable min-h-8 rounded-[1px] bg-[#151412] px-2.5 font-mono text-xs font-bold text-[#FAF7F0]'
                      : 'pressable min-h-8 rounded-[1px] px-2.5 font-mono text-xs font-semibold text-[#151412] hover:bg-[#EAE3D2]'
                  }
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onToggleReference}
            aria-expanded={referenceOpen}
            aria-controls="main-c-drawer"
            className="pressable inline-flex min-h-10 items-center gap-1.5 rounded-[2px] border-[1.5px] border-[#151412] bg-[#FAF7F0] px-3 py-1.5 font-mono text-xs font-bold text-[#151412] hover:bg-[#EAE3D2]"
          >
            <Code size={15} weight="bold" aria-hidden="true" />
            <span>Main.c</span>
          </button>
        </div>
      </div>
    </header>
  );
}
