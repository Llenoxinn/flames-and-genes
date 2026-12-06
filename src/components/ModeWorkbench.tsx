import { Dna, Flame } from '@phosphor-icons/react';
import type { FlamesResult } from '../lib/flames';
import type { GenesResult } from '../lib/genes';
import type { AppMode } from './DitherBackdrop';
import { FlamesPanel } from './FlamesPanel';
import { GenesPanel } from './GenesPanel';
import { TestCaseLog, type TestCaseEntry } from './TestCaseLog';

interface ModeWorkbenchProps {
  readonly mode: AppMode;
  readonly onSelectMode: (mode: AppMode) => void;
  readonly history: readonly TestCaseEntry[];
  readonly onRecordFlames: (result: FlamesResult) => void;
  readonly onRecordGenes: (result: GenesResult) => void;
  readonly onClearHistory: () => void;
}

export function ModeWorkbench({
  mode,
  onSelectMode,
  history,
  onRecordFlames,
  onRecordGenes,
  onClearHistory,
}: ModeWorkbenchProps) {
  const isFlames = mode === 'flames';

  return (
    <section
      id="workbench"
      aria-labelledby="mode-chooser-heading"
      className="relative z-10 mx-auto w-full max-w-6xl scroll-mt-24 px-6 py-12 md:py-16"
    >
      <div className="mb-8 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-xs font-bold tracking-widest text-[#C2BBA8] uppercase">
            Select Mode (1 = FLAMES, 2 = Substring Finder)
          </p>
          <h2
            id="mode-chooser-heading"
            className="font-display mt-2 text-3xl font-black tracking-tight text-[#F5EFE0] sm:text-4xl"
          >
            Do you want to run FLAMES or Genes?
          </h2>
        </div>

        {/* Emil clip-path dual-layer tab switcher */}
        <div
          role="tablist"
          aria-label="Choose between FLAMES and Genes"
          className="relative inline-grid grid-cols-2 rounded-2xl border-2 border-[#F5EFE0]/25 bg-[#12141E] p-1.5 shadow-[4px_4px_0_rgba(245,239,224,0.12)]"
        >
          <button
            type="button"
            role="tab"
            id="tab-flames"
            aria-selected={isFlames}
            aria-controls="panel-flames"
            onClick={() => onSelectMode('flames')}
            className="pressable relative z-10 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-extrabold text-[#C2BBA8] hover:text-[#F5EFE0]"
          >
            <Flame size={18} weight="fill" aria-hidden="true" />
            <span>1. FLAMES</span>
          </button>
          <button
            type="button"
            role="tab"
            id="tab-genes"
            aria-selected={!isFlames}
            aria-controls="panel-genes"
            onClick={() => onSelectMode('genes')}
            className="pressable relative z-10 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-extrabold text-[#C2BBA8] hover:text-[#F5EFE0]"
          >
            <Dna size={18} weight="bold" aria-hidden="true" />
            <span>2. Genes</span>
          </button>

          {/* Clipped active overlay for crisp color transition */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-1.5 z-20 grid grid-cols-2 rounded-xl"
            style={{
              backgroundColor: isFlames ? '#FF4D3D' : '#16E09B',
              clipPath: isFlames ? 'inset(0 50% 0 0 round 10px)' : 'inset(0 0 0 50% round 10px)',
              transition:
                'clip-path 240ms var(--ease-out-quint), background-color 220ms ease',
            }}
          >
            <span className="inline-flex min-h-12 items-center justify-center gap-2 px-5 py-2.5 text-sm font-extrabold text-[#0E1017]">
              <Flame size={18} weight="fill" />
              <span>1. FLAMES</span>
            </span>
            <span className="inline-flex min-h-12 items-center justify-center gap-2 px-5 py-2.5 text-sm font-extrabold text-[#0E1017]">
              <Dna size={18} weight="bold" />
              <span>2. Genes</span>
            </span>
          </div>
        </div>
      </div>

      <div
        role="tabpanel"
        id={isFlames ? 'panel-flames' : 'panel-genes'}
        aria-labelledby={isFlames ? 'tab-flames' : 'tab-genes'}
      >
        {isFlames ? (
          <FlamesPanel onRecordResult={onRecordFlames} />
        ) : (
          <GenesPanel onRecordResult={onRecordGenes} />
        )}
      </div>

      <div className="mt-8">
        <TestCaseLog entries={history} onClear={onClearHistory} />
      </div>
    </section>
  );
}
