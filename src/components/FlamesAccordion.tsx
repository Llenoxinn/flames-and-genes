import { useState } from 'react';
import { FLAMES_ACCORDION_ITEMS } from '../data/content';

const PATTERN_CLASS: Record<(typeof FLAMES_ACCORDION_ITEMS)[number]['ditherPattern'], string> = {
  dots: 'dither-dots',
  cross: 'dither-checker',
  diag: 'dither-banig',
  weave: 'dither-banig',
  grid: 'dither-dots',
  bars: 'dither-scanlines',
};

export function FlamesAccordion() {
  const [activeLetter, setActiveLetter] = useState<string>('L');

  return (
    <section
      id="flames-lore"
      aria-labelledby="accordion-heading"
      className="relative z-10 mx-auto w-full max-w-6xl scroll-mt-24 px-6 py-24 md:py-36"
    >
      <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <h2
            id="accordion-heading"
            className="font-display text-3xl font-black tracking-tight text-[#F5EFE0] sm:text-5xl"
          >
            Six Filipino slumbook fates, mapped by modulo six.
          </h2>
        </div>
        <p className="max-w-sm text-sm text-[#C2BBA8]">
          Hover, focus, or click any vertical slice to expand its exact Main.c rule and schoolyard
          meaning.
        </p>
      </div>

      <div className="flex flex-col gap-3 md:h-[360px] md:flex-row">
        {FLAMES_ACCORDION_ITEMS.map((item) => {
          const isOpen = activeLetter === item.letter;
          return (
            <button
              key={item.letter}
              type="button"
              onMouseEnter={() => setActiveLetter(item.letter)}
              onFocus={() => setActiveLetter(item.letter)}
              onClick={() => setActiveLetter(item.letter)}
              aria-expanded={isOpen}
              className="pressable relative flex min-h-24 flex-col justify-between overflow-hidden rounded-2xl border-2 p-5 text-left md:min-h-0"
              style={{
                flexGrow: isOpen ? 3.2 : 1,
                flexBasis: 0,
                borderColor: isOpen ? item.accentHex : 'rgba(245, 239, 224, 0.18)',
                backgroundColor: isOpen ? '#181C2B' : '#12141E',
                boxShadow: isOpen ? `5px 5px 0 ${item.accentHex}55` : 'none',
                transition:
                  'flex-grow 360ms var(--ease-out-quint), border-color 220ms ease, background-color 220ms ease, box-shadow 220ms ease',
              }}
            >
              <div
                aria-hidden="true"
                className={`${PATTERN_CLASS[item.ditherPattern]} pointer-events-none absolute inset-0 opacity-35`}
              />

              <div className="relative z-10 flex items-center justify-between gap-3">
                <span
                  className="font-display text-4xl font-black leading-none md:text-5xl"
                  style={{ color: isOpen ? item.accentHex : '#F5EFE0' }}
                >
                  {item.letter}
                </span>
                <span className="rounded-md border border-[#F5EFE0]/20 bg-[#0E1017]/80 px-2 py-0.5 font-mono text-xs font-bold text-[#C2BBA8]">
                  mod {item.modulo}
                </span>
              </div>

              <div className="relative z-10 mt-4">
                <p className="font-display text-xl font-extrabold tracking-tight text-[#F5EFE0]">
                  {item.title}
                </p>
                {isOpen && (
                  <div className="panel-enter mt-2 space-y-2">
                    <p
                      className="font-mono text-xs font-bold uppercase"
                      style={{ color: item.accentHex }}
                    >
                      {item.tagalogSubtitle}
                    </p>
                    <p className="max-w-md text-sm leading-relaxed text-[#C2BBA8]">
                      {item.description}
                    </p>
                  </div>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
