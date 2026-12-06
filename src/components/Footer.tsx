import { ArrowUpRight, Dna, Flame, GithubLogo } from '@phosphor-icons/react';
import type { AppMode } from './DitherBackdrop';

interface FooterProps {
  readonly onLaunchMode: (mode: AppMode) => void;
}

export function Footer({ onLaunchMode }: FooterProps) {
  const jumpToMode = (mode: AppMode) => {
    onLaunchMode(mode);
    const el = document.getElementById('workbench');
    if (el && typeof el.scrollIntoView === 'function') {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="relative z-10 border-t border-[#F5EFE0]/15 bg-[#0B0D14]/95">
      <div className="mx-auto w-full max-w-6xl px-6 py-24 md:py-32">
        <div className="dither-banig riso-card rounded-3xl p-8 text-center sm:p-14">
          <h2 className="font-display mx-auto max-w-4xl text-3xl font-black tracking-tight text-[#F5EFE0] sm:text-5xl">
            Ready for another test case?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-[#C2BBA8]">
            Jump straight back into the workbench for one more round of Filipino FLAMES or an
            overlapping genome scan.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => jumpToMode('flames')}
              className="pressable inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-[#0E1017] bg-[#FF4D3D] px-6 py-3 text-sm font-extrabold text-[#0E1017] shadow-[4px_4px_0_#F5EFE0] hover:bg-[#FF6354]"
            >
              <Flame size={18} weight="fill" aria-hidden="true" />
              <span>Run FLAMES Again</span>
            </button>
            <button
              type="button"
              onClick={() => jumpToMode('genes')}
              className="pressable inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-[#0E1017] bg-[#16E09B] px-6 py-3 text-sm font-extrabold text-[#0E1017] shadow-[4px_4px_0_#F5EFE0] hover:bg-[#2EECA9]"
            >
              <Dna size={18} weight="bold" aria-hidden="true" />
              <span>Scan Another Gene</span>
            </button>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#F5EFE0]/12 pt-8 text-sm text-[#C2BBA8] sm:flex-row">
          <p>
            Flames &amp; Genes -- Freshman C machine problem (
            <code className="font-mono text-[#F5EFE0]">Main.c</code>) converted for the web by
            Llenoxinn.
          </p>

          <a
            href="https://github.com/Llenoxinn/flames-and-genes"
            target="_blank"
            rel="noreferrer"
            className="pressable inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[#F5EFE0]/20 bg-[#141724] px-4 py-2 font-mono text-xs font-semibold text-[#F5EFE0] hover:border-[#F5B700]"
          >
            <GithubLogo size={16} weight="fill" aria-hidden="true" />
            <span>Llenoxinn/flames-and-genes</span>
            <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
