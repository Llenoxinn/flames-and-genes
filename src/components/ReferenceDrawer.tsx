import { X } from '@phosphor-icons/react';
import { MAIN_C_EXCERPTS } from '../data/content';

interface ReferenceDrawerProps {
  readonly open: boolean;
  readonly onClose: () => void;
}

export function ReferenceDrawer({ open, onClose }: ReferenceDrawerProps) {
  if (!open) {
    return null;
  }

  return (
    <aside
      id="main-c-drawer"
      aria-label="Main.c algorithm reference"
      className="sheet-enter border-b-2 border-[#151412] bg-[#EAE3D2]"
    >
      <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex items-start justify-between gap-4 border-b border-[#151412]/25 pb-4">
          <div>
            <h2 className="font-display text-xl font-black text-[#151412]">
              Original freshman C rules (Main.c)
            </h2>
            <p className="mt-1 max-w-[65ch] text-sm text-[#575248]">
              Main.c stays untouched at the repo root. Every browser result follows these exact
              steps.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Main.c reference"
            className="pressable inline-flex h-10 w-10 items-center justify-center rounded-[2px] border-[1.5px] border-[#151412] bg-[#FAF7F0] text-[#151412] hover:bg-[#151412] hover:text-[#FAF7F0]"
          >
            <X size={18} weight="bold" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
          {MAIN_C_EXCERPTS.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between rounded-[2px] border-[1.5px] border-[#151412] bg-[#FAF7F0] p-4"
            >
              <div>
                <h3 className="font-display text-base font-extrabold text-[#151412]">
                  {item.heading}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#575248]">{item.summary}</p>
              </div>
              <pre className="mt-3 overflow-x-auto rounded-[2px] border border-[#151412]/20 bg-[#F3EEE3] p-3 font-mono text-[11px] leading-relaxed text-[#151412]">
                <code>{item.code}</code>
              </pre>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}
