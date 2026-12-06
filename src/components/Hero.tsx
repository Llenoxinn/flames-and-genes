import { ArrowDownRight, Dna, Flame } from '@phosphor-icons/react';
import type { AppMode } from './DitherBackdrop';

interface HeroProps {
  readonly activeMode: AppMode;
  readonly onChooseMode: (mode: AppMode) => void;
}

export function Hero({ activeMode, onChooseMode }: HeroProps) {
  const handleSelect = (mode: AppMode) => {
    onChooseMode(mode);
    const target = document.getElementById('workbench');
    if (target && typeof target.scrollIntoView === 'function') {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="top"
      className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center px-6 pt-24 pb-24 text-center md:pt-32 md:pb-32"
    >
      <div className="relative w-full max-w-6xl">
        <h1
          className="font-display mx-auto w-full max-w-6xl font-black tracking-[-0.03em] text-[#F5EFE0]"
          style={{
            fontSize: 'clamp(2.65rem, 5.4vw, 5.25rem)',
            lineHeight: 1.03,
          }}
        >
          Schoolyard{' '}
          <span
            aria-hidden="true"
            className="dither-banig mx-1.5 inline-flex h-[0.78em] w-[1.85em] items-center justify-center rounded-full border-2 border-[#F5EFE0]/45 align-middle shadow-[3px_3px_0_rgba(255,77,61,0.45)]"
            style={{
              background:
                'linear-gradient(120deg, #FF4D3D 0%, #F5B700 50%, #16E09B 100%)',
            }}
          >
            <span className="h-3 w-3 rounded-full bg-[#0E1017] ring-2 ring-[#F5EFE0]" />
          </span>{' '}
          FLAMES meets
          <br />
          overlapping Genes.
        </h1>

        <p className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-[#C2BBA8] sm:text-lg md:text-xl">
          A freshman C machine problem reimagined as a Filipino dithered press and
          bio-specimen scanner. Pick your mode below to test a crush or hunt every
          overlapping gene offset.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => handleSelect('flames')}
            aria-pressed={activeMode === 'flames'}
            className="pressable inline-flex min-h-13 items-center gap-2.5 rounded-full border-2 border-[#0E1017] bg-[#FF4D3D] px-7 py-3.5 text-base font-extrabold text-[#0E1017] shadow-[4px_4px_0_#F5EFE0] hover:bg-[#FF6354]"
          >
            <Flame size={20} weight="fill" aria-hidden="true" />
            <span>Play FLAMES</span>
            <ArrowDownRight size={18} weight="bold" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => handleSelect('genes')}
            aria-pressed={activeMode === 'genes'}
            className="pressable inline-flex min-h-13 items-center gap-2.5 rounded-full border-2 border-[#0E1017] bg-[#16E09B] px-7 py-3.5 text-base font-extrabold text-[#0E1017] shadow-[4px_4px_0_#F5EFE0] hover:bg-[#2EECA9]"
          >
            <Dna size={20} weight="bold" aria-hidden="true" />
            <span>Scan Genes</span>
            <ArrowDownRight size={18} weight="bold" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
