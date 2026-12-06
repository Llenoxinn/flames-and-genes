import { Dna, Flame, Trash } from '@phosphor-icons/react';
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
  readonly onClear: () => void;
}

export function TestCaseLog({ entries, onClear }: TestCaseLogProps) {
  if (entries.length === 0) {
    return null;
  }

  return (
    <div className="riso-card rounded-2xl p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F5EFE0]/12 pb-3">
        <div>
          <h4 className="font-display text-lg font-bold text-[#F5EFE0]">
            Session Test Cases ({entries.length})
          </h4>
          <p className="text-xs text-[#C2BBA8]">
            Mirrors the multi-test-case loop in Main.c so you can compare FLAMES and Genes runs.
          </p>
        </div>
        <button
          type="button"
          onClick={onClear}
          className="pressable inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[#F5EFE0]/20 bg-[#12141E] px-3 py-1.5 font-mono text-xs font-semibold text-[#C2BBA8] hover:border-[#FF4D3D] hover:text-[#F5EFE0]"
        >
          <Trash size={14} weight="bold" aria-hidden="true" />
          <span>Clear Log</span>
        </button>
      </div>

      <ol className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
        {entries.map((entry) => (
          <li
            key={entry.id}
            className="flex items-start justify-between gap-3 rounded-xl border border-[#F5EFE0]/14 bg-[#10121B] p-4"
          >
            <div className="min-w-0 space-y-1">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold text-[#C2BBA8]">
                  Test case {entry.id}
                </span>
                <span
                  className="inline-flex items-center gap-1 rounded-md px-2 py-0.5 font-mono text-[10px] font-extrabold uppercase"
                  style={{
                    backgroundColor:
                      entry.mode === 'flames'
                        ? 'rgba(255, 77, 61, 0.2)'
                        : 'rgba(22, 224, 155, 0.2)',
                    color: entry.mode === 'flames' ? '#FF8C80' : '#16E09B',
                  }}
                >
                  {entry.mode === 'flames' ? (
                    <Flame size={11} weight="fill" aria-hidden="true" />
                  ) : (
                    <Dna size={11} weight="bold" aria-hidden="true" />
                  )}
                  {entry.mode}
                </span>
              </div>

              {entry.mode === 'flames' ? (
                <>
                  <p className="truncate text-sm font-semibold text-[#F5EFE0]">
                    {entry.result.firstName} + {entry.result.secondName}
                  </p>
                  <p className="text-xs text-[#C2BBA8]">
                    {entry.result.lines[2]}
                  </p>
                </>
              ) : (
                <>
                  <p className="truncate font-mono text-sm font-semibold text-[#F5EFE0]">
                    {entry.result.targetGene} in {entry.result.mainSequence}
                  </p>
                  <p className="font-mono text-xs text-[#C2BBA8]">
                    {entry.result.status}
                    {entry.result.found
                      ? ` -- ${entry.result.count} hit(s) @ [${entry.result.indices.join(', ')}]`
                      : ' -- no match'}
                  </p>
                </>
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
