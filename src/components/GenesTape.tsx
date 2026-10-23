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
    <div className="space-y-4 border-t border-[#151412]/20 pt-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-display text-base font-extrabold text-[#151412]">
          Sequence tape (0-based indices)
        </h3>
        <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] text-[#575248]">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-[1px] bg-[#0D6B4B]" aria-hidden="true" />
            Match
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              className="dither-hatch h-2.5 w-2.5 rounded-[1px] border border-[#151412] bg-[#DFEEE7]"
              aria-hidden="true"
            />
            Overlap (2x+)
          </span>
        </div>
      </div>

      {chars.length === 0 ? (
        <p className="font-mono text-xs text-[#575248]">No sequence characters to display.</p>
      ) : (
        <div className="flex flex-wrap gap-1.5" role="list" aria-label="Sequence character tape">
          {chars.map((char, idx) => {
            const depth = result.overlapDepth[idx] ?? 0;
            const inFocus =
              focusedSpan !== null && idx >= focusedSpan.start && idx < focusedSpan.end;

            let cellStyle = 'border-[#151412]/20 bg-[#FAF7F0] text-[#575248]';
            if (depth >= 2) {
              cellStyle = 'dither-hatch border-[#0D6B4B] bg-[#DFEEE7] text-[#151412]';
            } else if (depth === 1) {
              cellStyle = 'border-[#0D6B4B] bg-[#0D6B4B] text-[#FAF7F0]';
            }

            if (inFocus) {
              cellStyle += ' ring-2 ring-[#151412] ring-offset-1 ring-offset-[#FAF7F0]';
            }

            return (
              <div key={`cell-${idx}`} role="listitem" className="flex flex-col items-center gap-1">
                <span
                  className={`relative inline-flex h-9 min-w-8 items-center justify-center rounded-[2px] border-[1.5px] px-1.5 font-mono text-sm font-bold ${cellStyle}`}
                >
                  {char === ' ' ? '\u00B7' : char}
                  {depth >= 2 && (
                    <span
                      aria-label={`overlap depth ${depth}`}
                      className="tabular-nums absolute -top-1.5 -right-1.5 flex h-4 min-w-4 items-center justify-center rounded-[1px] bg-[#151412] px-1 font-mono text-[9px] font-black text-[#FAF7F0]"
                    >
                      {depth}x
                    </span>
                  )}
                </span>
                <span className="tabular-nums font-mono text-[10px] text-[#575248]">{idx}</span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
