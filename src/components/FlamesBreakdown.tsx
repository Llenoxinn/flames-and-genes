import { FLAMES_OUTCOMES, type FlamesCharToken, type FlamesResult } from '../lib/flames';

interface FlamesBreakdownProps {
  readonly result: FlamesResult;
}

const WHEEL_KEYS = [1, 2, 3, 4, 5, 6] as const;

function StampRow({
  label,
  count,
  tokens,
}: {
  readonly label: string;
  readonly count: number;
  readonly tokens: readonly FlamesCharToken[];
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-xs font-bold text-[#151412]">{label}</span>
        <span className="tabular-nums rounded-[2px] border border-[#C6281E] bg-[#F8E4E1] px-2 py-0.5 font-mono text-[11px] font-bold text-[#C6281E]">
          {count} matched (&amp;)
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5" role="list" aria-label={`${label} letter breakdown`}>
        {tokens.map((token, idx) => {
          if (token.ignored) {
            return (
              <span
                key={`${label}-space-${idx}`}
                role="listitem"
                aria-label="space"
                className="inline-flex h-9 w-3.5 items-center justify-center font-mono text-xs text-[#575248]/50"
              >
                &middot;
              </span>
            );
          }

          return (
            <span
              key={`${label}-${idx}-${token.char}`}
              role="listitem"
              className={
                token.matched
                  ? 'dither-hatch relative inline-flex h-9 min-w-8 items-center justify-center rounded-[2px] border-[1.5px] border-[#C6281E] bg-[#F8E4E1] px-1.5 font-mono text-sm font-bold text-[#151412]'
                  : 'inline-flex h-9 min-w-8 items-center justify-center rounded-[2px] border border-[#151412]/20 bg-[#FAF7F0] px-1.5 font-mono text-sm font-medium text-[#575248]'
              }
            >
              {token.char}
              {token.matched && (
                <span
                  aria-hidden="true"
                  className="absolute -top-1.5 -right-1.5 flex h-4 w-4 items-center justify-center rounded-[1px] bg-[#C6281E] font-mono text-[9px] font-black text-[#FAF7F0]"
                >
                  &amp;
                </span>
              )}
            </span>
          );
        })}
      </div>
    </div>
  );
}

export function FlamesBreakdown({ result }: FlamesBreakdownProps) {
  return (
    <div className="space-y-5 border-t border-[#151412]/20 pt-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-display text-base font-extrabold text-[#151412]">
          Shared-letter cancellation
        </h3>
        <span className="tabular-nums font-mono text-xs font-bold text-[#575248]">
          {result.crushedFirst} + {result.crushedSecond} = {result.totalCrushed}
        </span>
      </div>

      <div className="space-y-4">
        <StampRow
          label={`First (${result.firstName})`}
          count={result.crushedFirst}
          tokens={result.firstTokens}
        />
        <StampRow
          label={`Second (${result.secondName})`}
          count={result.crushedSecond}
          tokens={result.secondTokens}
        />
      </div>

      <div className="space-y-2 border-t border-[#151412]/15 pt-4">
        <div className="flex items-center justify-between font-mono text-[11px] text-[#575248]">
          <span>Modulo-6 fate track</span>
          <span className="tabular-nums">
            {result.isZeroMatch
              ? 'total = 0'
              : `${result.totalCrushed} % 6 -> ${result.combinedVerdict?.index} (${result.combinedVerdict?.label})`}
          </span>
        </div>

        <div className="grid grid-cols-6 gap-1.5">
          {WHEEL_KEYS.map((slot) => {
            const outcome = FLAMES_OUTCOMES[slot];
            const isCombined = result.combinedVerdict?.index === slot;
            return (
              <div
                key={outcome.letter}
                className={
                  isCombined
                    ? 'flex flex-col items-center justify-center rounded-[2px] border-[1.5px] border-[#151412] bg-[#C6281E] py-2 text-[#FAF7F0] shadow-[2px_2px_0_#151412]'
                    : 'flex flex-col items-center justify-center rounded-[2px] border border-[#151412]/20 bg-[#F3EEE3] py-2 text-[#575248]'
                }
              >
                <span className="font-display text-lg font-black leading-none">
                  {outcome.letter}
                </span>
                <span className="tabular-nums mt-0.5 font-mono text-[10px] font-bold">
                  {outcome.index}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
