import { FLAMES_OUTCOMES, type FlamesCharToken, type FlamesResult } from '../lib/flames';

interface FlamesBreakdownProps {
  readonly result: FlamesResult;
}

const WHEEL_KEYS = [1, 2, 3, 4, 5, 6] as const;

function TokenRow({
  label,
  count,
  tokens,
}: {
  readonly label: string;
  readonly count: number;
  readonly tokens: readonly FlamesCharToken[];
}) {
  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-xs font-semibold tracking-wider text-[#C2BBA8] uppercase">
          {label}
        </span>
        <span className="rounded-md border border-[#FF4D3D]/45 bg-[#FF4D3D]/15 px-2 py-0.5 font-mono text-xs font-bold text-[#FF8C80]">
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
                className="inline-flex h-10 w-4 items-center justify-center font-mono text-xs text-[#C2BBA8]/40"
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
                  ? 'dither-banig relative inline-flex h-10 min-w-9 items-center justify-center rounded-lg border-2 border-[#FF4D3D] bg-[#FF4D3D]/22 px-2 font-mono text-sm font-bold text-[#F5EFE0] shadow-[2px_2px_0_rgba(245,183,0,0.45)]'
                  : 'inline-flex h-10 min-w-9 items-center justify-center rounded-lg border border-[#F5EFE0]/15 bg-[#12141E] px-2 font-mono text-sm font-medium text-[#C2BBA8]/75'
              }
            >
              {token.char}
              {token.matched && (
                <span
                  aria-hidden="true"
                  className="absolute -top-1.5 -right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#F5B700] font-mono text-[9px] font-black text-[#0E1017]"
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
    <div className="space-y-6 rounded-2xl border border-[#F5EFE0]/18 bg-[#12141E]/90 p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F5EFE0]/12 pb-3">
        <div>
          <h3 className="font-display text-lg font-bold text-[#F5EFE0]">
            Shared-Letter Stamp Board
          </h3>
          <p className="text-xs text-[#C2BBA8]">
            Spaces ignored, case-insensitive. Every shared letter is stamped &amp; just like Main.c.
          </p>
        </div>
        <div className="rounded-lg border border-[#F5B700]/45 bg-[#F5B700]/12 px-3 py-1.5 font-mono text-xs font-bold text-[#F5B700]">
          {result.crushedFirst} + {result.crushedSecond} = {result.totalCrushed}
        </div>
      </div>

      <div className="space-y-4">
        <TokenRow
          label={`First Name (${result.firstName})`}
          count={result.crushedFirst}
          tokens={result.firstTokens}
        />
        <TokenRow
          label={`Second Name (${result.secondName})`}
          count={result.crushedSecond}
          tokens={result.secondTokens}
        />
      </div>

      {result.sharedLetters.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="font-mono text-xs text-[#C2BBA8]">Shared alphabet:</span>
          {result.sharedLetters.map((letter) => (
            <span
              key={letter}
              className="rounded-md border border-[#F5EFE0]/20 bg-[#1B1F2E] px-2 py-0.5 font-mono text-xs font-bold text-[#F5B700] uppercase"
            >
              {letter}
            </span>
          ))}
        </div>
      )}

      <div className="space-y-2 border-t border-[#F5EFE0]/12 pt-4">
        <div className="flex items-center justify-between font-mono text-xs text-[#C2BBA8]">
          <span>Modulo-6 Fate Track</span>
          <span>
            {result.isZeroMatch
              ? 'total = 0 (zero match)'
              : `${result.totalCrushed} % 6 -> ${result.combinedVerdict?.index} (${result.combinedVerdict?.label})`}
          </span>
        </div>

        <div className="grid grid-cols-6 gap-2">
          {WHEEL_KEYS.map((slot) => {
            const outcome = FLAMES_OUTCOMES[slot];
            const isCombined = result.combinedVerdict?.index === slot;
            return (
              <div
                key={outcome.letter}
                className={
                  isCombined
                    ? 'dither-banig flex flex-col items-center justify-center rounded-xl border-2 border-[#F5B700] bg-[#FF4D3D] py-2.5 text-[#0E1017] shadow-[3px_3px_0_#F5EFE0]'
                    : 'flex flex-col items-center justify-center rounded-xl border border-[#F5EFE0]/15 bg-[#181B27] py-2.5 text-[#C2BBA8]'
                }
              >
                <span className="font-display text-xl font-black leading-none">
                  {outcome.letter}
                </span>
                <span className="mt-1 font-mono text-[10px] font-bold tracking-tight uppercase">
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
