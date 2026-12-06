import { useRef, useState, type FormEvent } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ArrowsLeftRight, Check, Copy, Flame, HeartBreak } from '@phosphor-icons/react';
import { FLAMES_PRESETS } from '../data/content';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { formatFlamesTicket, type FlamesResult } from '../lib/flames';
import { FlamesBreakdown } from './FlamesBreakdown';

gsap.registerPlugin(useGSAP);

interface FlamesInputDeskProps {
  readonly firstName: string;
  readonly secondName: string;
  readonly error: string | null;
  readonly onChangeFirst: (value: string) => void;
  readonly onChangeSecond: (value: string) => void;
  readonly onSubmit: () => void;
  readonly onSwap: () => void;
  readonly onPickPreset: (firstName: string, secondName: string) => void;
}

export function FlamesInputDesk({
  firstName,
  secondName,
  error,
  onChangeFirst,
  onChangeSecond,
  onSubmit,
  onSwap,
  onPickPreset,
}: FlamesInputDeskProps) {
  const handleFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit();
  };

  return (
    <form onSubmit={handleFormSubmit} noValidate className="space-y-4">
      <div className="space-y-3">
        <div className="space-y-1.5">
          <label htmlFor="flames-first-name" className="block font-mono text-xs font-bold text-[#151412]">
            First name
          </label>
          <input
            id="flames-first-name"
            name="firstName"
            type="text"
            value={firstName}
            onChange={(e) => onChangeFirst(e.target.value)}
            placeholder="Juan Dela Cruz"
            className="min-h-11 w-full rounded-[2px] border-[1.5px] border-[#151412] bg-[#FAF7F0] px-3.5 py-2.5 text-base font-medium text-[#151412] placeholder:text-[#575248]/60"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="flames-second-name" className="block font-mono text-xs font-bold text-[#151412]">
            Second name
          </label>
          <input
            id="flames-second-name"
            name="secondName"
            type="text"
            value={secondName}
            onChange={(e) => onChangeSecond(e.target.value)}
            placeholder="Maria Clara"
            className="min-h-11 w-full rounded-[2px] border-[1.5px] border-[#151412] bg-[#FAF7F0] px-3.5 py-2.5 text-base font-medium text-[#151412] placeholder:text-[#575248]/60"
          />
        </div>
      </div>

      {error && (
        <p
          role="alert"
          className="rounded-[2px] border-[1.5px] border-[#C6281E] bg-[#F8E4E1] px-3 py-2 text-sm font-semibold text-[#9B1C14]"
        >
          {error}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="submit"
          className="print-btn inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-[2px] bg-[#C6281E] px-5 py-2.5 text-sm font-extrabold text-[#FAF7F0]"
        >
          <Flame size={17} weight="fill" aria-hidden="true" />
          <span>Compute FLAMES</span>
        </button>

        <button
          type="button"
          onClick={onSwap}
          className="pressable inline-flex min-h-11 items-center gap-1.5 rounded-[2px] border-[1.5px] border-[#151412] bg-[#FAF7F0] px-3.5 py-2.5 text-xs font-bold text-[#151412] hover:bg-[#EAE3D2]"
        >
          <ArrowsLeftRight size={15} weight="bold" aria-hidden="true" />
          <span>Swap</span>
        </button>
      </div>

      <div className="space-y-1.5 pt-1">
        <span className="block font-mono text-[11px] font-semibold text-[#575248]">
          Quick pairs
        </span>
        <div className="flex flex-wrap gap-1.5">
          {FLAMES_PRESETS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              title={preset.caption}
              onClick={() => onPickPreset(preset.firstName, preset.secondName)}
              className="pressable min-h-9 rounded-[2px] border border-[#151412]/30 bg-[#FAF7F0] px-2.5 py-1 text-xs font-semibold text-[#151412] hover:border-[#C6281E] hover:bg-[#F8E4E1]"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>
    </form>
  );
}

interface FlamesVerdictSheetProps {
  readonly result: FlamesResult;
  readonly runStamp: number;
}

export function FlamesVerdictSheet({ result, runStamp }: FlamesVerdictSheetProps) {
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
    <section
      aria-live="polite"
      className="sheet-enter cattleya-ruled relative overflow-hidden rounded-[2px] border-[1.5px] border-[#151412] shadow-[4px_4px_0_#151412]"
    >
      {/* Classic Cattleya notebook red margin line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-5 w-[1.5px] bg-[#C6281E]/35 sm:left-7"
      />

      <div className="relative z-10 space-y-6 p-5 pl-9 sm:p-7 sm:pl-12">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#151412]/25 pb-3">
          <div className="font-mono text-xs font-bold text-[#575248]">
            Slumbook verdict ticket
          </div>
          <button
            type="button"
            onClick={handleCopyTicket}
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
                <span>Copy ticket</span>
              </>
            )}
          </button>
        </div>

        <div ref={stampRef}>
          {result.isZeroMatch ? (
            <div className="dither-hatch rounded-[2px] border-2 border-[#C6281E] bg-[#F8E4E1] p-4 sm:p-5">
              <div className="flex items-center gap-2 text-[#C6281E]">
                <HeartBreak size={22} weight="fill" aria-hidden="true" />
                <span className="font-display text-2xl font-black tracking-tight sm:text-3xl">
                  Zero shared letters
                </span>
              </div>
              <p className="mt-1 font-mono text-xs font-semibold text-[#575248]">
                total_crushed == 0 (walang tugma)
              </p>
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-[2px] border-2 border-[#C6281E] bg-[#F8E4E1]/90 p-4 sm:p-5">
              <div>
                <p className="font-mono text-xs font-bold text-[#C6281E]">
                  Combined fate (bucket {result.combinedVerdict?.index})
                </p>
                <p className="font-display mt-1 text-3xl font-black tracking-tight text-[#151412] sm:text-4xl">
                  {result.combinedVerdict?.label}
                </p>
                <p className="mt-1 text-sm text-[#575248]">
                  {result.combinedVerdict?.tagalogNote}
                </p>
              </div>
              <div className="flex h-16 w-16 items-center justify-center rounded-[2px] border-2 border-[#C6281E] bg-[#FAF7F0] font-display text-4xl font-black text-[#C6281E]">
                {result.combinedVerdict?.letter}
              </div>
            </div>
          )}
        </div>

        <ol className="space-y-2">
          {result.lines.map((line, index) => (
            <li
              key={`${index}-${line}`}
              className="flex items-baseline gap-2.5 border-b border-[#151412]/15 pb-2 text-sm font-medium text-[#151412] last:border-b-0 sm:text-base"
            >
              <span className="tabular-nums font-mono text-xs font-bold text-[#C6281E]">
                0{index + 1}.
              </span>
              <span>{line}</span>
            </li>
          ))}
        </ol>

        <div className="ticket-perf pt-1">
          <FlamesBreakdown result={result} />
        </div>
      </div>
    </section>
  );
}
