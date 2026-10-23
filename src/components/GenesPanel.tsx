import { useState, type FormEvent } from 'react';
import { Check, Copy, Dna, MagnifyingGlass, WarningCircle } from '@phosphor-icons/react';
import { GENES_PRESETS } from '../data/content';
import {
  findGeneOccurrences,
  formatGenesReport,
  type GenesResult,
} from '../lib/genes';
import { GenesTape } from './GenesTape';

interface GenesPanelProps {
  readonly onRecordResult: (result: GenesResult) => void;
}

export function GenesPanel({ onRecordResult }: GenesPanelProps) {
  const [mainSequence, setMainSequence] = useState('ATGCGATGCGA');
  const [targetGene, setTargetGene] = useState('ATG');
  const [result, setResult] = useState<GenesResult>(() =>
    findGeneOccurrences('ATGCGATGCGA', 'ATG'),
  );
  const [focusedMatch, setFocusedMatch] = useState<number | null>(0);
  const [copied, setCopied] = useState(false);

  const runScan = (seq: string, sub: string) => {
    const next = findGeneOccurrences(seq, sub);
    setResult(next);
    setFocusedMatch(next.found ? 0 : null);
    setCopied(false);
    if (!next.error) {
      onRecordResult(next);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    runScan(mainSequence, targetGene);
  };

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
    <div className="panel-enter space-y-6">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="riso-card-genes rounded-2xl p-6 sm:p-8"
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="font-mono text-xs font-bold tracking-widest text-[#38D9F5] uppercase">
              Mode 2 -- Bio-Specimen Substring Scanner
            </p>
            <h3 className="font-display mt-1 text-2xl font-extrabold text-[#F5EFE0] sm:text-3xl">
              Scan for Exact Overlapping Genes
            </h3>
          </div>
          <span className="rounded-full border border-[#16E09B]/35 bg-[#16E09B]/10 px-3 py-1 font-mono text-xs font-semibold text-[#16E09B]">
            Case-Sensitive &bull; 0-Indexed
          </span>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-12">
          <div className="space-y-1.5 md:col-span-8">
            <label
              htmlFor="genes-main-sequence"
              className="block font-mono text-xs font-semibold tracking-wider text-[#F5EFE0] uppercase"
            >
              Main Sequence (gene_1)
            </label>
            <input
              id="genes-main-sequence"
              name="mainSequence"
              type="text"
              value={mainSequence}
              onChange={(e) => setMainSequence(e.target.value)}
              placeholder="e.g. ATGCGATGCGA"
              className="min-h-12 w-full rounded-xl border border-[#F5EFE0]/25 bg-[#0C1216] px-4 py-3 font-mono text-base text-[#F5EFE0] placeholder:text-[#C2BBA8]/45 focus:border-[#16E09B]"
            />
          </div>

          <div className="space-y-1.5 md:col-span-4">
            <label
              htmlFor="genes-target-substring"
              className="block font-mono text-xs font-semibold tracking-wider text-[#F5EFE0] uppercase"
            >
              Substring to Find (gene_2)
            </label>
            <input
              id="genes-target-substring"
              name="targetGene"
              type="text"
              value={targetGene}
              onChange={(e) => setTargetGene(e.target.value)}
              placeholder="e.g. ATG"
              className="min-h-12 w-full rounded-xl border border-[#F5EFE0]/25 bg-[#0C1216] px-4 py-3 font-mono text-base text-[#F5EFE0] placeholder:text-[#C2BBA8]/45 focus:border-[#16E09B]"
            />
          </div>
        </div>

        {result.error && (
          <p
            role="alert"
            className="mt-4 flex items-center gap-2 rounded-xl border border-[#FF4D3D] bg-[#FF4D3D]/15 px-4 py-2.5 text-sm font-medium text-[#FFB4AC]"
          >
            <WarningCircle size={18} weight="bold" aria-hidden="true" />
            <span>{result.error}</span>
          </p>
        )}

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs text-[#C2BBA8]">Specimens:</span>
            {GENES_PRESETS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                title={preset.caption}
                onClick={() => {
                  setMainSequence(preset.mainSequence);
                  setTargetGene(preset.targetGene);
                  runScan(preset.mainSequence, preset.targetGene);
                }}
                className="pressable min-h-9 rounded-full border border-[#F5EFE0]/20 bg-[#0D161A] px-3 py-1 text-xs font-medium text-[#F5EFE0] hover:border-[#16E09B] hover:text-[#16E09B]"
              >
                {preset.label}
              </button>
            ))}
          </div>

          <button
            type="submit"
            className="pressable inline-flex min-h-12 items-center gap-2 rounded-xl border-2 border-[#0E1017] bg-[#16E09B] px-6 py-3 text-sm font-extrabold text-[#0E1017] shadow-[3px_3px_0_#F5EFE0] hover:bg-[#2EECA9]"
          >
            <MagnifyingGlass size={18} weight="bold" aria-hidden="true" />
            <span>Scan Genes</span>
          </button>
        </div>
      </form>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div
          aria-live="polite"
          className="riso-card flex flex-col justify-between rounded-2xl p-6 lg:col-span-5"
        >
          <div className="space-y-5">
            <div className="flex items-center justify-between gap-2 border-b border-[#F5EFE0]/12 pb-3">
              <span className="font-mono text-xs font-bold tracking-widest text-[#38D9F5] uppercase">
                Main.c Lab Readout
              </span>
              {!result.error && (
                <button
                  type="button"
                  onClick={handleCopyReport}
                  className="pressable inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-[#F5EFE0]/20 bg-[#12141E] px-2.5 py-1 font-mono text-xs font-semibold text-[#F5EFE0] hover:border-[#16E09B]"
                >
                  {copied ? (
                    <>
                      <Check size={14} weight="bold" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={14} weight="bold" aria-hidden="true" />
                      <span>Copy Readout</span>
                    </>
                  )}
                </button>
              )}
            </div>

            <div
              className={
                result.found
                  ? 'dither-scanlines rounded-xl border-2 border-[#16E09B] bg-[#16E09B]/14 p-5'
                  : 'dither-checker rounded-xl border-2 border-[#F5EFE0]/25 bg-[#191B26] p-5'
              }
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Dna
                    size={20}
                    weight="bold"
                    className={result.found ? 'text-[#16E09B]' : 'text-[#C2BBA8]'}
                    aria-hidden="true"
                  />
                  <span className="font-mono text-xs font-bold tracking-wider text-[#C2BBA8] uppercase">
                    Match Status
                  </span>
                </div>
                <span
                  className={`font-display text-3xl font-black ${
                    result.found ? 'text-[#16E09B]' : 'text-[#F5EFE0]'
                  }`}
                >
                  {result.status}
                </span>
              </div>

              {result.found ? (
                <p className="mt-2 font-mono text-sm text-[#F5EFE0]">
                  Found <strong className="text-[#38D9F5]">{result.count}</strong>{' '}
                  {result.count === 1 ? 'occurrence' : 'occurrences'} of{' '}
                  <code className="rounded bg-[#0E1017] px-1.5 py-0.5 text-[#16E09B]">
                    {result.targetGene}
                  </code>
                </p>
              ) : (
                <p className="mt-2 font-mono text-sm text-[#C2BBA8]">
                  {result.error
                    ? 'Awaiting valid input sequence.'
                    : 'No exact case-sensitive occurrence found.'}
                </p>
              )}
            </div>

            {result.found && (
              <div className="space-y-2.5">
                <div className="flex items-center justify-between font-mono text-xs text-[#C2BBA8]">
                  <span>0-Based Start Indices (click to focus)</span>
                  <button
                    type="button"
                    onClick={() => setFocusedMatch(null)}
                    className="pressable text-[#38D9F5] underline-offset-2 hover:underline"
                  >
                    Show All
                  </button>
                </div>

                <div className="flex flex-wrap gap-2">
                  {result.indices.map((startIdx, idx) => {
                    const active = focusedMatch === idx;
                    return (
                      <button
                        key={`idx-${startIdx}`}
                        type="button"
                        onClick={() => setFocusedMatch(active ? null : idx)}
                        aria-pressed={active}
                        className={
                          active
                            ? 'pressable min-h-10 rounded-lg border-2 border-[#F5EFE0] bg-[#16E09B] px-3 py-1.5 font-mono text-sm font-black text-[#0E1017]'
                            : 'pressable min-h-10 rounded-lg border border-[#16E09B]/35 bg-[#0F181C] px-3 py-1.5 font-mono text-sm font-bold text-[#16E09B] hover:border-[#38D9F5]'
                        }
                      >
                        @{startIdx}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <pre className="mt-5 overflow-x-auto rounded-xl border border-[#F5EFE0]/12 bg-[#0B0D14] p-3.5 font-mono text-xs leading-relaxed text-[#C2BBA8]">
            {`--- RESULT ---\n${result.status}${
              result.found
                ? `\n${result.count}\n${result.indices.join(' ')}`
                : ''
            }`}
          </pre>
        </div>

        <div className="lg:col-span-7">
          <GenesTape result={result} focusedMatchIndex={focusedMatch} />
        </div>
      </div>
    </div>
  );
}
