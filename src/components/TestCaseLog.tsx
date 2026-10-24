import { ArrowCounterClockwise, Dna, Flame, Trash } from '@phosphor-icons/react';
import type { FlamesResult } from '../lib/flames';
import type { GenesResult } from '../lib/genes';

export type TestCaseEntry =
  | {
      readonly id: number;
      readonly mode: 'flames';
      readonly result: FlamesResult;
    }
  | {
      readonly id: number;
      readonly mode: 'genes';
      readonly result: GenesResult;
    };

interface TestCaseLogProps {
  readonly entries: readonly TestCaseEntry[];
  readonly onReplay: (entry: TestCaseEntry) => void;
  readonly onClear: () => void;
}

export function TestCaseLog({ entries, onReplay, onClear }: TestCaseLogProps) {
  if (entries.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="session-ledger-heading"
      className="border-t-2 border-[#151412] pt-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 id="session-ledger-heading" className="font-display text-xl font-black text-[#151412]">
            Test case ledger ({entries.length})
          </h2>
          <p className="text-xs text-[#575248]">
            Click any row to reload its inputs and switch modes.
          </p>
        </div>

        <button
          type="button"
          onClick={onClear}
          className="pressable inline-flex min-h-9 items-center gap-1.5 rounded-[2px] border border-[#151412] bg-[#FAF7F0] px-3 py-1 font-mono text-xs font-bold text-[#151412] hover:bg-[#151412] hover:text-[#FAF7F0]"
        >
          <Trash size={14} weight="bold" aria-hidden="true" />
          <span>Clear log</span>
        </button>
      </div>

      <ol className="mt-4 grid grid-cols-1 gap-2.5 md:grid-cols-2 lg:grid-cols-3">
        {entries.map((entry) => (
          <li key={entry.id}>
            <button
              type="button"
              onClick={() => onReplay(entry)}
              className="pressable group flex w-full items-start justify-between gap-3 rounded-[2px] border-[1.5px] border-[#151412] bg-[#FAF7F0] p-3.5 text-left hover:bg-[#EAE3D2]"
            >
              <div className="min-w-0 space-y-1">
                <div className="flex items-center gap-2">
                  <span className="tabular-nums font-mono text-xs font-bold text-[#575248]">
                    Test case {entry.id}
                  </span>
                  <span
                    className="inline-flex items-center gap-1 rounded-[2px] px-1.5 py-0.5 font-mono text-[10px] font-extrabold text-[#FAF7F0] uppercase"
                    style={{
                      backgroundColor: entry.mode === 'flames' ? '#C6281E' : '#0D6B4B',
                    }}
                  >
                    {entry.mode === 'flames' ? (
                      <Flame size={10} weight="fill" aria-hidden="true" />
                    ) : (
                      <Dna size={10} weight="bold" aria-hidden="true" />
                    )}
                    {entry.mode}
                  </span>
                </div>

                {entry.mode === 'flames' ? (
                  <>
                    <p className="truncate text-sm font-bold text-[#151412]">
                      {entry.result.firstName} + {entry.result.secondName}
                    </p>
                    <p className="truncate text-xs text-[#575248]">{entry.result.lines[2]}</p>
                  </>
                ) : (
                  <>
                    <p className="truncate font-mono text-sm font-bold text-[#151412]">
                      {entry.result.targetGene} in {entry.result.mainSequence}
                    </p>
                    <p className="truncate font-mono text-xs text-[#575248]">
                      {entry.result.status}
                      {entry.result.found
                        ? ` (${entry.result.count} @ ${entry.result.indices.join(' ')})`
                        : ' (no match)'}
                    </p>
                  </>
                )}
              </div>

              <ArrowCounterClockwise
                size={15}
                weight="bold"
                aria-hidden="true"
                className="mt-0.5 shrink-0 text-[#575248] group-hover:text-[#151412]"
              />
            </button>
          </li>
        ))}
      </ol>
    </section>
  );
}
