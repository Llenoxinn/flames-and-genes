import { useRef, useState, type FormEvent } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { Check, Copy, Dna, MagnifyingGlass, WarningCircle } from '@phosphor-icons/react';
import { GENES_PRESETS } from '../data/content';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { formatGenesReport, type GenesResult } from '../lib/genes';
import { GenesTape } from './GenesTape';

gsap.registerPlugin(useGSAP);

interface GenesInputDeskProps {
  readonly mainSequence: string;
  readonly targetGene: string;
  readonly error?: string;
  readonly onChangeSequence: (value: string) => void;
  readonly onChangeTarget: (value: string) => void;
  readonly onSubmit: () => void;
  readonly onPickPreset: (mainSequence: string, targetGene: string) => void;
}

export function GenesInputDesk({
  mainSequence,
  targetGene,
  error,
  onChangeSequence,
  onChangeTarget,
  onSubmit,
  onPickPreset,
}: GenesInputDeskProps) {
  const handleFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit();
  };

  return (
    <form onSubmit={handleFormSubmit} noValidate className="space-y-4">
      <div className="space-y-3">
        <div className="space-y-1.5">
          <label
            htmlFor="genes-main-sequence"
            className="block font-mono text-xs font-bold text-[#151412]"
          >
            Main sequence (gene_1)
          </label>
          <input
            id="genes-main-sequence"
            name="mainSequence"
            type="text"
            value={mainSequence}
            onChange={(e) => onChangeSequence(e.target.value)}
            placeholder="ATGCGATGCGA"
            className="min-h-11 w-full rounded-[2px] border-[1.5px] border-[#151412] bg-[#FAF7F0] px-3.5 py-2.5 font-mono text-base font-medium text-[#151412] placeholder:text-[#575248]/60"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="genes-target-substring"
            className="block font-mono text-xs font-bold text-[#151412]"
          >
            Substring to find (gene_2)
          </label>
          <input
            id="genes-target-substring"
            name="targetGene"
            type="text"
            value={targetGene}
            onChange={(e) => onChangeTarget(e.target.value)}
            placeholder="ATG"
            className="min-h-11 w-full rounded-[2px] border-[1.5px] border-[#151412] bg-[#FAF7F0] px-3.5 py-2.5 font-mono text-base font-medium text-[#151412] placeholder:text-[#575248]/60"
          />
        </div>
      </div>

      {error && (
        <p
          role="alert"
          className="flex items-center gap-2 rounded-[2px] border-[1.5px] border-[#C6281E] bg-[#F8E4E1] px-3 py-2 text-sm font-semibold text-[#9B1C14]"
        >
          <WarningCircle size={17} weight="bold" aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}

      <button
        type="submit"
        className="print-btn inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-[2px] bg-[#0D6B4B] px-5 py-2.5 text-sm font-extrabold text-[#FAF7F0]"
      >
        <MagnifyingGlass size={17} weight="bold" aria-hidden="true" />
        <span>Scan Genes</span>
      </button>

      <div className="space-y-1.5 pt-1">
        <span className="block font-mono text-[11px] font-semibold text-[#575248]">
          Specimen presets (case-sensitive)
        </span>
        <div className="flex flex-wrap gap-1.5">
          {GENES_PRESETS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              title={preset.caption}
              onClick={() => onPickPreset(preset.mainSequence, preset.targetGene)}
              className="pressable min-h-9 rounded-[2px] border border-[#151412]/30 bg-[#FAF7F0] px-2.5 py-1 text-xs font-semibold text-[#151412] hover:border-[#0D6B4B] hover:bg-[#DFEEE7]"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>
    </form>
  );
}

interface GenesSpecimenSheetProps {
  readonly result: GenesResult;
  readonly runStamp: number;
  readonly focusedMatch: number | null;
  readonly onFocusMatch: (index: number | null) => void;
}

export function GenesSpecimenSheet({
  result,
  runStamp,
  focusedMatch,
  onFocusMatch,
}: GenesSpecimenSheetProps) {
  const [copied, setCopied] = useState(false);
  const stampRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !stampRef.current) return;
      gsap.fromTo(
        stampRef.current,
        { opacity: 0.7, scale: 0.95 },
        { opacity: 1, scale: 1, duration: 0.24, ease: 'power3.out' },
      );
    },
    { dependencies: [runStamp, reducedMotion] },
  );

  const handleCopyReport = async () => {
    const report = formatGenesReport(result);
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(report);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1800);
      } catch {
        setCopied(false);
      }
    }
  };

  return (
    <section
      aria-live="polite"
      className="sheet-enter microfiche-grid rounded-[2px] border-[1.5px] border-[#151412] p-5 shadow-[4px_4px_0_#151412] sm:p-7"
    >
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#151412]/25 pb-3">
          <div className="font-mono text-xs font-bold text-[#575248]">
            Bio-specimen readout (exact, case-sensitive)
          </div>
          {!result.error && (
            <button
              type="button"
              onClick={handleCopyReport}
              className="pressable inline-flex min-h-9 items-center gap-1.5 rounded-[2px] border border-[#151412] bg-[#F3EEE3] px-2.5 py-1 font-mono text-xs font-bold text-[#151412] hover:bg-[#151412] hover:text-[#FAF7F0]"
            >
              {copied ? (
                <>
                  <Check size={14} weight="bold" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy size={14} weight="bold" aria-hidden="true" />
                  <span>Copy readout</span>
                </>
              )}
            </button>
          )}
        </div>

        <div
          ref={stampRef}
          className={
            result.found
              ? 'flex flex-wrap items-center justify-between gap-4 rounded-[2px] border-2 border-[#0D6B4B] bg-[#DFEEE7]/95 p-4 sm:p-5'
              : 'dither-hatch flex flex-wrap items-center justify-between gap-4 rounded-[2px] border-2 border-[#151412] bg-[#EAE3D2] p-4 sm:p-5'
          }
        >
          <div>
            <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#0D6B4B]">
              <Dna size={16} weight="bold" aria-hidden="true" />
              <span>Match status</span>
            </div>
            {result.found ? (
              <p className="tabular-nums mt-1.5 font-mono text-sm font-semibold text-[#151412]">
                Found <strong className="text-[#0D6B4B]">{result.count}</strong>{' '}
                {result.count === 1 ? 'occurrence' : 'occurrences'} of{' '}
                <code className="rounded-[2px] bg-[#FAF7F0] px-1.5 py-0.5 text-[#0D6B4B]">
                  {result.targetGene}
                </code>
              </p>
            ) : (
              <p className="mt-1.5 font-mono text-sm text-[#575248]">
                {result.error
                  ? 'Awaiting valid sequence input.'
                  : 'No exact case-sensitive occurrence found.'}
              </p>
            )}
          </div>
          <span
            className={`font-display text-4xl font-black ${
              result.found ? 'text-[#0D6B4B]' : 'text-[#151412]'
            }`}
          >
            {result.status}
          </span>
        </div>

        {result.found && (
          <div className="space-y-2">
            <div className="flex items-center justify-between font-mono text-xs text-[#575248]">
              <span>0-based start indices (click to focus)</span>
              <button
                type="button"
                onClick={() => onFocusMatch(null)}
                className="pressable font-bold text-[#0D6B4B] underline-offset-2 hover:underline"
              >
                Show all
              </button>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {result.indices.map((startIdx, idx) => {
                const active = focusedMatch === idx;
                return (
                  <button
                    key={`idx-${startIdx}`}
                    type="button"
                    onClick={() => onFocusMatch(active ? null : idx)}
                    aria-pressed={active}
                    className={
                      active
                        ? 'pressable tabular-nums min-h-9 rounded-[2px] border-[1.5px] border-[#151412] bg-[#0D6B4B] px-3 py-1 font-mono text-xs font-extrabold text-[#FAF7F0]'
                        : 'pressable tabular-nums min-h-9 rounded-[2px] border border-[#0D6B4B] bg-[#FAF7F0] px-3 py-1 font-mono text-xs font-bold text-[#0D6B4B] hover:bg-[#DFEEE7]'
                    }
                  >
                    @{startIdx}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <GenesTape result={result} focusedMatchIndex={focusedMatch} />

        <pre className="overflow-x-auto rounded-[2px] border border-[#151412]/25 bg-[#F3EEE3] p-3.5 font-mono text-xs leading-relaxed text-[#151412]">
          {`--- RESULT ---\n${result.status}${
            result.found ? `\n${result.count}\n${result.indices.join(' ')}` : ''
          }`}
        </pre>
      </div>
    </section>
  );
}
