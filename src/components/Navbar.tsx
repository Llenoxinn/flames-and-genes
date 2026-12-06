import { Dna, Flame, GridFour } from '@phosphor-icons/react';
import type { AppMode } from './DitherBackdrop';

interface NavbarProps {
  readonly mode: AppMode;
  readonly ditherEnabled: boolean;
  readonly onSelectMode: (mode: AppMode) => void;
  readonly onToggleDither: () => void;
}

export function Navbar({
  mode,
  ditherEnabled,
  onSelectMode,
  onToggleDither,
}: NavbarProps) {
  return (
    <header className="sticky top-4 z-40 mx-auto w-full max-w-6xl px-4 sm:px-6">
      <nav
        aria-label="Primary navigation"
        className="flex items-center justify-between gap-3 rounded-full border border-[#F5EFE0]/20 bg-[#12141E]/85 px-4 py-2.5 shadow-[4px_4px_0_rgba(245,239,224,0.12)] backdrop-blur-md"
      >
        <a
          href="#top"
          className="pressable flex min-h-11 items-center gap-2.5 rounded-full px-2 text-sm font-bold tracking-tight text-[#F5EFE0] sm:text-base"
        >
          <span
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#F5EFE0]/30"
            style={{
              backgroundColor: mode === 'flames' ? '#FF4D3D' : '#16E09B',
              color: '#0E1017',
            }}
          >
            {mode === 'flames' ? (
              <Flame size={18} weight="fill" aria-hidden="true" />
            ) : (
              <Dna size={18} weight="bold" aria-hidden="true" />
            )}
          </span>
          <span className="font-display text-lg font-extrabold tracking-tight">
            Flames &amp; Genes
          </span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          <a
            href="#workbench"
            className="pressable rounded-full px-3.5 py-2 text-sm font-medium text-[#C2BBA8] hover:text-[#F5EFE0]"
          >
            Workbench
          </a>
          <a
            href="#flames-lore"
            className="pressable rounded-full px-3.5 py-2 text-sm font-medium text-[#C2BBA8] hover:text-[#F5EFE0]"
          >
            F-L-A-M-E-S
          </a>
          <a
            href="#mp-story"
            className="pressable rounded-full px-3.5 py-2 text-sm font-medium text-[#C2BBA8] hover:text-[#F5EFE0]"
          >
            Main.c Story
          </a>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleDither}
            aria-pressed={ditherEnabled}
            title="Toggle ordered Bayer dither texture"
            className="pressable flex min-h-11 items-center gap-1.5 rounded-full border border-[#F5EFE0]/25 bg-[#1B1F2E] px-3 py-1.5 font-mono text-xs font-semibold text-[#F5EFE0] hover:border-[#F5EFE0]/50"
          >
            <GridFour size={16} weight={ditherEnabled ? 'fill' : 'regular'} aria-hidden="true" />
            <span className="hidden sm:inline">Dither {ditherEnabled ? 'ON' : 'OFF'}</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectMode(mode === 'flames' ? 'genes' : 'flames')}
            className="pressable flex min-h-11 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold tracking-wide uppercase sm:text-sm"
            style={{
              backgroundColor: mode === 'flames' ? '#16E09B' : '#FF4D3D',
              color: '#0E1017',
            }}
          >
            {mode === 'flames' ? (
              <>
                <Dna size={16} weight="bold" aria-hidden="true" />
                <span>Switch to Genes</span>
              </>
            ) : (
              <>
                <Flame size={16} weight="fill" aria-hidden="true" />
                <span>Switch to FLAMES</span>
              </>
            )}
          </button>
        </div>
      </nav>
    </header>
  );
}
