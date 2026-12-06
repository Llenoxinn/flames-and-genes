import { useState } from 'react';
import { ArrowLeft, ArrowRight, Quotes } from '@phosphor-icons/react';
import { SLUMBOOK_NOTES } from '../data/content';

export function SlumbookCarousel() {
  const [index, setIndex] = useState(0);
  const current = SLUMBOOK_NOTES[index];

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + SLUMBOOK_NOTES.length) % SLUMBOOK_NOTES.length);
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % SLUMBOOK_NOTES.length);
  };

  return (
    <section
      aria-labelledby="notes-carousel-heading"
      className="relative z-10 mx-auto w-full max-w-6xl px-6 py-20 md:py-32"
    >
      <div className="riso-card relative overflow-hidden rounded-3xl p-8 sm:p-12">
        <div className="dither-dots pointer-events-none absolute inset-0 opacity-30" />

        <div className="relative z-10 grid grid-cols-1 items-center gap-8 md:grid-cols-12">
          <div className="flex items-center gap-3 md:col-span-4">
            {SLUMBOOK_NOTES.map((note, idx) => {
              const active = idx === index;
              return (
                <button
                  key={note.id}
                  type="button"
                  onClick={() => setIndex(idx)}
                  aria-label={`View note from ${note.author}`}
                  aria-pressed={active}
                  className="pressable dither-banig flex h-16 w-16 items-center justify-center rounded-2xl border-2 font-display text-lg font-black text-[#0E1017] sm:h-20 sm:w-20"
                  style={{
                    backgroundColor: note.accentHex,
                    borderColor: active ? '#F5EFE0' : '#0E1017',
                    opacity: active ? 1 : 0.45,
                    transform: active ? 'scale(1)' : 'scale(0.92)',
                  }}
                >
                  {note.modeTag === 'FLAMES' ? 'F' : 'G'}
                </button>
              );
            })}
          </div>

          <div className="space-y-5 md:col-span-8">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <Quotes size={24} weight="fill" style={{ color: current.accentHex }} aria-hidden="true" />
                <h2
                  id="notes-carousel-heading"
                  className="font-mono text-xs font-bold tracking-widest text-[#C2BBA8] uppercase"
                >
                  Slumbook Margin Notes
                </h2>
              </div>
              <span
                className="rounded-md px-2.5 py-1 font-mono text-xs font-extrabold text-[#0E1017]"
                style={{ backgroundColor: current.accentHex }}
              >
                {current.verdict}
              </span>
            </div>

            <blockquote
              key={current.id}
              className="panel-enter font-display text-2xl font-bold leading-snug text-[#F5EFE0] sm:text-3xl"
            >
              &ldquo;{current.quote}&rdquo;
            </blockquote>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#F5EFE0]/14 pt-4">
              <div>
                <p className="font-semibold text-[#F5EFE0]">{current.author}</p>
                <p className="font-mono text-xs text-[#C2BBA8]">{current.section}</p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous note"
                  className="pressable flex h-11 w-11 items-center justify-center rounded-full border border-[#F5EFE0]/25 bg-[#12141E] text-[#F5EFE0] hover:border-[#F5B700]"
                >
                  <ArrowLeft size={18} weight="bold" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next note"
                  className="pressable flex h-11 w-11 items-center justify-center rounded-full border border-[#F5EFE0]/25 bg-[#12141E] text-[#F5EFE0] hover:border-[#F5B700]"
                >
                  <ArrowRight size={18} weight="bold" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
