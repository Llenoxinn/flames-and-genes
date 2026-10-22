import { useState, type FormEvent } from 'react';
import {
  ArrowsLeftRight,
  Check,
  Copy,
  Flame,
  HeartBreak,
  Sparkle,
} from '@phosphor-icons/react';
import { FLAMES_PRESETS } from '../data/content';
import {
  evaluateFlames,
  formatFlamesTicket,
  type FlamesResult,
} from '../lib/flames';
import { FlamesBreakdown } from './FlamesBreakdown';

interface FlamesPanelProps {
  readonly onRecordResult: (result: FlamesResult) => void;
}

export function FlamesPanel({ onRecordResult }: FlamesPanelProps) {
  const [firstName, setFirstName] = useState('Juan Dela Cruz');
  const [secondName, setSecondName] = useState('Maria Clara');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<FlamesResult>(() =>
    evaluateFlames('Juan Dela Cruz', 'Maria Clara'),
  );
  const [copied, setCopied] = useState(false);

  const runEvaluation = (nameA: string, nameB: string) => {
    const trimmedA = nameA.trim();
    const trimmedB = nameB.trim();
    if (!trimmedA || !trimmedB) {
      setError('Enter both names to compute FLAMES compatibility.');
      return;
    }
    setError(null);
    const next = evaluateFlames(trimmedA, trimmedB);
    setResult(next);
    setCopied(false);
    onRecordResult(next);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    runEvaluation(firstName, secondName);
  };

  const handleSwap = () => {
    setFirstName(secondName);
    setSecondName(firstName);
    if (firstName.trim() && secondName.trim()) {
      runEvaluation(secondName, firstName);
    }
  };

  const handleCopyTicket = async () => {
    const ticket = formatFlamesTicket(result);
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(ticket);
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
        className="riso-card-flames rounded-2xl p-6 sm:p-8"
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="font-mono text-xs font-bold tracking-widest text-[#F5B700] uppercase">
              Mode 1 -- Slumbook Destiny Press
            </p>
            <h3 className="font-display mt-1 text-2xl font-extrabold text-[#F5EFE0] sm:text-3xl">
              Check Two Names in FLAMES
            </h3>
          </div>
          <button
            type="button"
            onClick={handleSwap}
            className="pressable inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#F5EFE0]/25 bg-[#141621] px-3.5 py-2 text-xs font-semibold text-[#F5EFE0] hover:border-[#F5B700]"
          >
            <ArrowsLeftRight size={16} weight="bold" aria-hidden="true" />
            <span>Swap Names</span>
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="space-y-1.5">
            <label
              htmlFor="flames-first-name"
              className="block font-mono text-xs font-semibold tracking-wider text-[#F5EFE0] uppercase"
            >
              First Name
            </label>
            <input
              id="flames-first-name"
              name="firstName"
              type="text"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              placeholder="e.g. Juan Dela Cruz"
              className="min-h-12 w-full rounded-xl border border-[#F5EFE0]/25 bg-[#10121B] px-4 py-3 text-base text-[#F5EFE0] placeholder:text-[#C2BBA8]/45 focus:border-[#FF4D3D]"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="flames-second-name"
              className="block font-mono text-xs font-semibold tracking-wider text-[#F5EFE0] uppercase"
            >
              Second Name
            </label>
            <input
              id="flames-second-name"
              name="secondName"
              type="text"
              value={secondName}
              onChange={(e) => setSecondName(e.target.value)}
              placeholder="e.g. Maria Clara"
              className="min-h-12 w-full rounded-xl border border-[#F5EFE0]/25 bg-[#10121B] px-4 py-3 text-base text-[#F5EFE0] placeholder:text-[#C2BBA8]/45 focus:border-[#FF4D3D]"
            />
          </div>
        </div>

        {error && (
          <p
            role="alert"
            className="mt-4 rounded-xl border border-[#FF4D3D] bg-[#FF4D3D]/15 px-4 py-2.5 text-sm font-medium text-[#FFB4AC]"
          >
            {error}
          </p>
        )}

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs text-[#C2BBA8]">Presets:</span>
            {FLAMES_PRESETS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                title={preset.caption}
                onClick={() => {
                  setFirstName(preset.firstName);
                  setSecondName(preset.secondName);
                  runEvaluation(preset.firstName, preset.secondName);
                }}
                className="pressable min-h-9 rounded-full border border-[#F5EFE0]/20 bg-[#141621] px-3 py-1 text-xs font-medium text-[#F5EFE0] hover:border-[#F5B700] hover:text-[#F5B700]"
              >
                {preset.label}
              </button>
            ))}
          </div>

          <button
            type="submit"
            className="pressable inline-flex min-h-12 items-center gap-2 rounded-xl border-2 border-[#0E1017] bg-[#FF4D3D] px-6 py-3 text-sm font-extrabold text-[#0E1017] shadow-[3px_3px_0_#F5EFE0] hover:bg-[#FF6354]"
          >
            <Flame size={18} weight="fill" aria-hidden="true" />
            <span>Compute FLAMES</span>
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
              <span className="font-mono text-xs font-bold tracking-widest text-[#F5B700] uppercase">
                Main.c Verdict Ticket
              </span>
              <button
                type="button"
                onClick={handleCopyTicket}
                className="pressable inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-[#F5EFE0]/20 bg-[#12141E] px-2.5 py-1 font-mono text-xs font-semibold text-[#F5EFE0] hover:border-[#F5B700]"
              >
                {copied ? (
                  <>
                    <Check size={14} weight="bold" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={14} weight="bold" aria-hidden="true" />
                    <span>Copy Ticket</span>
                  </>
                )}
              </button>
            </div>

            {result.isZeroMatch ? (
              <div className="dither-checker rounded-xl border-2 border-[#FF4D3D]/60 bg-[#231419] p-5">
                <div className="flex items-center gap-2 text-[#FF7B6E]">
                  <HeartBreak size={22} weight="fill" aria-hidden="true" />
                  <span className="font-display text-xl font-black uppercase">
                    Zero Shared Letters
                  </span>
                </div>
                <p className="mt-2 font-mono text-xs text-[#C2BBA8]">
                  Walang tugma -- total_crushed == 0
                </p>
              </div>
            ) : (
              <div className="dither-banig rounded-xl border-2 border-[#F5B700] bg-[#FF4D3D]/18 p-5">
                <div className="flex items-center gap-2 text-[#F5B700]">
                  <Sparkle size={20} weight="fill" aria-hidden="true" />
                  <span className="font-mono text-xs font-bold tracking-wider uppercase">
                    Combined Fate (Bucket {result.combinedVerdict?.index})
                  </span>
                </div>
                <p className="font-display mt-2 text-3xl font-black tracking-tight text-[#F5EFE0] sm:text-4xl">
                  {result.combinedVerdict?.label}
                </p>
                <p className="mt-1.5 text-sm text-[#F5EFE0]/85">
                  {result.combinedVerdict?.tagalogNote}
                </p>
              </div>
            )}

            <ol className="space-y-2.5">
              {result.lines.map((line, index) => (
                <li
                  key={`${index}-${line}`}
                  className="rounded-xl border border-[#F5EFE0]/14 bg-[#11131C] px-4 py-3 text-sm leading-relaxed text-[#F5EFE0]"
                >
                  <span className="mr-2 font-mono text-xs font-bold text-[#F5B700]">
                    0{index + 1}.
                  </span>
                  {line}
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="lg:col-span-7">
          <FlamesBreakdown result={result} />
        </div>
      </div>
    </div>
  );
}
