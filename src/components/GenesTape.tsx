import type { GenesResult } from '../lib/genes';

interface GenesTapeProps {
  readonly result: GenesResult;
  readonly focusedMatchIndex: number | null;
}

export function GenesTape({ result, focusedMatchIndex }: GenesTapeProps) {
  const focusedSpan =
    focusedMatchIndex !== null ? result.matches[focusedMatchIndex] ?? null : null;

  const chars = Array.from(result.mainSequence);

  return (
    <div className="dither-scanlines space-y-4 rounded-2xl border border-[#16E09B]/25 bg-[#0E1619]/92 p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F5EFE0]/12 pb-3">
        <div>
          <h4 className="font-display text-lg font-bold text-[#F5EFE0]">
            Sequence Tape Visualizer
          </h4>
          <p className="text-xs text-[#C2BBA8]">
            0-based indices matching Main.c. Cyan cells indicate overlapping substring hits.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] text-[#C2BBA8]">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-xs bg-[#16E09B]" aria-hidden="true" />
            Match
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-xs bg-[#38D9F5]" aria-hidden="true" />
            Overlap (2x+)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-xs border border-[#F5EFE0] bg-[#F5EFE0]/25" aria-hidden="true" />
            Focused
          </span>
        </div>
      </div>

      {chars.length === 0 ? (
        <p className="font-mono text-xs text-[#C2BBA8]">No sequence characters to display.</p>
      ) : (
        <div
          className="flex flex-wrap gap-1.5"
          role="list"
          aria-label="Sequence character tape"
        >
          {chars.map((char, idx) => {
            const depth = result.overlapDepth[idx] ?? 0;
            const inFocus =
              focusedSpan !== null && idx >= focusedSpan.start && idx < focusedSpan.end;

            let cellStyle =
              'border-[#F5EFE0]/15 bg-[#121820] text-[#C2BBA8]/80';
            if (depth >= 2) {
              cellStyle =
                'border-[#38D9F5] bg-[#38D9F5]/22 text-[#F5EFE0] shadow-[2px_2px_0_rgba(56,217,245,0.35)]';
            } else if (depth === 1) {
              cellStyle =
                'border-[#16E09B] bg-[#16E09B]/20 text-[#F5EFE0] shadow-[2px_2px_0_rgba(22,224,155,0.32)]';
            }

            if (inFocus) {
              cellStyle += ' ring-2 ring-[#F5EFE0] ring-offset-1 ring-offset-[#0E1619]';
            }

            return (
              <div
                key={`cell-${idx}`}
                role="listitem"
                className="flex flex-col items-center gap-1"
              >
                <span
                  className={`relative inline-flex h-10 min-w-9 items-center justify-center rounded-lg border px-2 font-mono text-sm font-bold ${cellStyle}`}
                >
                  {char === ' ' ? '\u00B7' : char}
                  {depth >= 2 && (
                    <span
                      aria-label={`overlap depth ${depth}`}
                      className="absolute -top-1.5 -right-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#38D9F5] px-1 font-mono text-[9px] font-black text-[#0E1017]"
                    >
                      {depth}x
                    </span>
                  )}
                </span>
                <span className="font-mono text-[10px] text-[#C2BBA8]/65">{idx}</span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
