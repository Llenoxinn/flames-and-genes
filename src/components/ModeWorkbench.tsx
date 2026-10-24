import { useState } from 'react';
import { Dna, Flame } from '@phosphor-icons/react';
import { evaluateFlames, type FlamesResult } from '../lib/flames';
import { findGeneOccurrences, type GenesResult } from '../lib/genes';
import { DitherPlate, type AppMode, type DitherMatrix } from './DitherPlate';
import { FlamesInputDesk, FlamesVerdictSheet } from './FlamesPanel';
import { GenesInputDesk, GenesSpecimenSheet } from './GenesPanel';
import { TestCaseLog, type TestCaseEntry } from './TestCaseLog';

interface ModeWorkbenchProps {
  readonly mode: AppMode;
  readonly matrix: DitherMatrix;
  readonly onSelectMode: (mode: AppMode) => void;
  readonly onChangeMatrix: (matrix: DitherMatrix) => void;
  readonly history: readonly TestCaseEntry[];
  readonly onRecordFlames: (result: FlamesResult) => void;
  readonly onRecordGenes: (result: GenesResult) => void;
  readonly onClearHistory: () => void;
}

const MOBILE_MATRICES: readonly { readonly id: DitherMatrix; readonly label: string }[] = [
  { id: 'bayer4', label: '4x4' },
  { id: 'bayer8', label: '8x8' },
  { id: 'halftone', label: 'Dots' },
];

export function ModeWorkbench({
  mode,
  matrix,
  onSelectMode,
  onChangeMatrix,
  history,
  onRecordFlames,
  onRecordGenes,
  onClearHistory,
}: ModeWorkbenchProps) {
  const [firstName, setFirstName] = useState('Juan Dela Cruz');
  const [secondName, setSecondName] = useState('Maria Clara');
  const [flamesError, setFlamesError] = useState<string | null>(null);
  const [flamesResult, setFlamesResult] = useState<FlamesResult>(() =>
    evaluateFlames('Juan Dela Cruz', 'Maria Clara'),
  );
  const [flamesRunStamp, setFlamesRunStamp] = useState(0);

  const [mainSequence, setMainSequence] = useState('ATGCGATGCGA');
  const [targetGene, setTargetGene] = useState('ATG');
  const [genesResult, setGenesResult] = useState<GenesResult>(() =>
    findGeneOccurrences('ATGCGATGCGA', 'ATG'),
  );
  const [focusedMatch, setFocusedMatch] = useState<number | null>(0);
  const [genesRunStamp, setGenesRunStamp] = useState(0);

  const isFlames = mode === 'flames';

  const runFlames = (nameA: string, nameB: string, record: boolean) => {
    const trimmedA = nameA.trim();
    const trimmedB = nameB.trim();
    if (!trimmedA || !trimmedB) {
      setFlamesError('Enter both names to compute FLAMES.');
      return;
    }
    setFlamesError(null);
    const next = evaluateFlames(trimmedA, trimmedB);
    setFlamesResult(next);
    setFlamesRunStamp((n) => n + 1);
    if (record) {
      onRecordFlames(next);
    }
  };

  const runGenes = (seq: string, sub: string, record: boolean) => {
    const next = findGeneOccurrences(seq, sub);
    setGenesResult(next);
    setFocusedMatch(next.found ? 0 : null);
    setGenesRunStamp((n) => n + 1);
    if (record && !next.error) {
      onRecordGenes(next);
    }
  };

  const handleReplay = (entry: TestCaseEntry) => {
    if (entry.mode === 'flames') {
      onSelectMode('flames');
      setFirstName(entry.result.firstName);
      setSecondName(entry.result.secondName);
      setFlamesError(null);
      setFlamesResult(entry.result);
      setFlamesRunStamp((n) => n + 1);
    } else {
      onSelectMode('genes');
      setMainSequence(entry.result.mainSequence);
      setTargetGene(entry.result.targetGene);
      setGenesResult(entry.result);
      setFocusedMatch(entry.result.found ? 0 : null);
      setGenesRunStamp((n) => n + 1);
    }
  };

  return (
    <section
      id="top"
      aria-labelledby="mode-chooser-heading"
      className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8"
    >
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left 5 columns: Explicit mode chooser, live 1-bit dither plate, input press */}
        <div className="space-y-6 lg:col-span-5">
          <div className="space-y-2.5">
            <h1
              id="mode-chooser-heading"
              className="font-display text-4xl font-black tracking-[-0.03em] text-[#151412] sm:text-5xl"
              style={{ lineHeight: 1.02 }}
            >
              Pili ka: FLAMES or Genes?
            </h1>
            <p className="max-w-[48ch] text-sm leading-relaxed text-[#575248] sm:text-base">
              Pick a mode from the original freshman C assignment. Compute schoolyard FLAMES
              verdicts or scan overlapping 0-based gene indices.
            </p>
          </div>

          <DitherPlate mode={mode} matrix={matrix} />

          {/* Compact mobile dither switcher */}
          <div
            role="group"
            aria-label="Mobile dither matrix"
            className="flex items-center justify-between rounded-[2px] border border-[#151412]/30 bg-[#FAF7F0] p-1 sm:hidden"
          >
            <span className="px-2 font-mono text-[11px] font-bold text-[#575248]">
              Dither matrix
            </span>
            <div className="flex gap-1">
              {MOBILE_MATRICES.map((item) => {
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
                        : 'pressable min-h-8 rounded-[1px] px-2.5 font-mono text-xs font-semibold text-[#151412]'
                    }
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Notebook divider tabs with Emil clip-path ink sweep */}
          <div
            role="tablist"
            aria-label="Choose between FLAMES and Genes"
            className="relative grid grid-cols-2 rounded-[2px] border-[1.5px] border-[#151412] bg-[#FAF7F0] p-1"
          >
            <button
              type="button"
              role="tab"
              id="tab-flames"
              aria-selected={isFlames}
              aria-controls="panel-flames"
              onClick={() => onSelectMode('flames')}
              className="pressable relative z-10 inline-flex min-h-11 items-center justify-center gap-2 rounded-[1px] px-4 py-2 text-sm font-extrabold text-[#151412]"
            >
              <Flame size={17} weight="fill" aria-hidden="true" />
              <span>1. FLAMES</span>
            </button>
            <button
              type="button"
              role="tab"
              id="tab-genes"
              aria-selected={!isFlames}
              aria-controls="panel-genes"
              onClick={() => onSelectMode('genes')}
              className="pressable relative z-10 inline-flex min-h-11 items-center justify-center gap-2 rounded-[1px] px-4 py-2 text-sm font-extrabold text-[#151412]"
            >
              <Dna size={17} weight="bold" aria-hidden="true" />
              <span>2. Genes</span>
            </button>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-1 z-20 grid grid-cols-2 rounded-[1px]"
              style={{
                backgroundColor: isFlames ? '#C6281E' : '#0D6B4B',
                clipPath: isFlames ? 'inset(0 50% 0 0)' : 'inset(0 0 0 50%)',
                transition:
                  'clip-path 220ms var(--ease-out-quint), background-color 180ms ease',
              }}
            >
              <span className="inline-flex min-h-11 items-center justify-center gap-2 px-4 py-2 text-sm font-extrabold text-[#FAF7F0]">
                <Flame size={17} weight="fill" />
                <span>1. FLAMES</span>
              </span>
              <span className="inline-flex min-h-11 items-center justify-center gap-2 px-4 py-2 text-sm font-extrabold text-[#FAF7F0]">
                <Dna size={17} weight="bold" />
                <span>2. Genes</span>
              </span>
            </div>
          </div>

          <div className="border-t border-[#151412]/20 pt-5">
            {isFlames ? (
              <FlamesInputDesk
                firstName={firstName}
                secondName={secondName}
                error={flamesError}
                onChangeFirst={setFirstName}
                onChangeSecond={setSecondName}
                onSubmit={() => runFlames(firstName, secondName, true)}
                onSwap={() => {
                  setFirstName(secondName);
                  setSecondName(firstName);
                  if (firstName.trim() && secondName.trim()) {
                    runFlames(secondName, firstName, true);
                  }
                }}
                onPickPreset={(a, b) => {
                  setFirstName(a);
                  setSecondName(b);
                  runFlames(a, b, true);
                }}
              />
            ) : (
              <GenesInputDesk
                mainSequence={mainSequence}
                targetGene={targetGene}
                error={genesResult.error}
                onChangeSequence={setMainSequence}
                onChangeTarget={setTargetGene}
                onSubmit={() => runGenes(mainSequence, targetGene, true)}
                onPickPreset={(seq, sub) => {
                  setMainSequence(seq);
                  setTargetGene(sub);
                  runGenes(seq, sub, true);
                }}
              />
            )}
          </div>
        </div>

        {/* Right 7 columns: Printed Slumbook / Microfiche output sheet */}
        <div
          role="tabpanel"
          id={isFlames ? 'panel-flames' : 'panel-genes'}
          aria-labelledby={isFlames ? 'tab-flames' : 'tab-genes'}
          className="lg:col-span-7"
        >
          {isFlames ? (
            <FlamesVerdictSheet result={flamesResult} runStamp={flamesRunStamp} />
          ) : (
            <GenesSpecimenSheet
              result={genesResult}
              runStamp={genesRunStamp}
              focusedMatch={focusedMatch}
              onFocusMatch={setFocusedMatch}
            />
          )}
        </div>
      </div>

      <div className="mt-10">
        <TestCaseLog entries={history} onReplay={handleReplay} onClear={onClearHistory} />
      </div>
    </section>
  );
}
