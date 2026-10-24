import { Code, Dna, Flame, GridFour } from '@phosphor-icons/react';

export function BentoShowcase() {
  return (
    <section
      aria-labelledby="bento-heading"
      className="relative z-10 mx-auto w-full max-w-6xl px-6 py-24 md:py-36"
    >
      <div className="mb-12 max-w-3xl">
        <h2
          id="bento-heading"
          className="font-display text-3xl font-black tracking-tight text-[#F5EFE0] sm:text-5xl"
        >
          Built with strict parity to the original 196-line freshman C code.
        </h2>
      </div>

      {/* Mathematically gapless 6-col grid: Row 1 (2 + 4 = 6), Row 2 (4 + 2 = 6) */}
      <div className="grid grid-flow-dense grid-cols-1 gap-5 md:grid-cols-6">
        <article className="riso-card hover-lift group relative overflow-hidden rounded-2xl p-6 md:col-span-2">
          <div className="dither-banig absolute inset-0 opacity-35 transition-transform duration-700 ease-out group-hover:scale-105" />
          <div className="relative z-10 flex h-full flex-col justify-between gap-6">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#FF4D3D]/50 bg-[#FF4D3D]/18 text-[#FF4D3D]">
              <Flame size={22} weight="fill" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-display text-2xl font-extrabold text-[#F5EFE0]">
                Three-Part Verdicts
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#C2BBA8]">
                Counts matched letters per name separately before combining them, printing what
                each person wants plus their shared fate.
              </p>
            </div>
          </div>
        </article>

        <article className="riso-card hover-lift group relative overflow-hidden rounded-2xl p-6 md:col-span-4">
          <div className="dither-dots absolute inset-0 opacity-40 transition-transform duration-700 ease-out group-hover:scale-105" />
          <div className="relative z-10 flex h-full flex-col justify-between gap-6">
            <div className="flex items-center justify-between gap-4">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#F5B700]/50 bg-[#F5B700]/18 text-[#F5B700]">
                <Code size={22} weight="bold" aria-hidden="true" />
              </span>
              <span className="rounded-full border border-[#F5EFE0]/20 bg-[#10121B] px-3 py-1 font-mono text-xs text-[#F5B700]">
                Main.c untouched at repo root
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <h3 className="font-display text-2xl font-extrabold text-[#F5EFE0]">
                  Filipino Classroom Twist
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#C2BBA8]">
                  Every remainder maps strictly to your freshman MP table: Friends, Lovers, Accept
                  their fate, Married, Engaged, and Sweethearts.
                </p>
              </div>
              <div className="rounded-xl border border-[#F5EFE0]/15 bg-[#0C0E15] p-4 font-mono text-xs leading-relaxed text-[#F5EFE0]">
                <div>1 -&gt; FRIENDS</div>
                <div>2 -&gt; LOVERS</div>
                <div className="text-[#F5B700]">3 -&gt; ACCEPT their fate</div>
                <div>4 -&gt; MARRIED</div>
                <div className="text-[#FF8C80]">5 -&gt; ENGAGED</div>
                <div className="text-[#16E09B]">6 -&gt; SWEETHEARTS</div>
              </div>
            </div>
          </div>
        </article>

        <article className="riso-card hover-lift group relative overflow-hidden rounded-2xl p-6 md:col-span-4">
          <div className="dither-scanlines absolute inset-0 opacity-50 transition-transform duration-700 ease-out group-hover:scale-105" />
          <div className="relative z-10 flex h-full flex-col justify-between gap-6">
            <div className="flex items-center justify-between gap-4">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#16E09B]/50 bg-[#16E09B]/18 text-[#16E09B]">
                <Dna size={22} weight="bold" aria-hidden="true" />
              </span>
              <span className="font-mono text-xs font-semibold text-[#38D9F5]">
                i = 0 .. len1 - len2
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <h3 className="font-display text-2xl font-extrabold text-[#F5EFE0]">
                  Overlap-Aware Gene Scanner
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#C2BBA8]">
                  Steps one character at a time with exact case sensitivity so repeating motifs
                  like <code className="text-[#38D9F5]">AA</code> inside{' '}
                  <code className="text-[#16E09B]">AAAAAA</code> surface all five 0-based starts.
                </p>
              </div>
              <div className="flex flex-col justify-center gap-2 rounded-xl border border-[#16E09B]/25 bg-[#0C1417] p-4 font-mono text-xs">
                <div className="text-[#C2BBA8]">AAAAAA / AA</div>
                <div className="text-lg font-black text-[#16E09B]">YES &bull; 5 hits</div>
                <div className="text-[#38D9F5]">indices: 0 1 2 3 4</div>
              </div>
            </div>
          </div>
        </article>

        <article className="riso-card hover-lift group relative overflow-hidden rounded-2xl p-6 md:col-span-2">
          <div className="dither-checker absolute inset-0 opacity-45 transition-transform duration-700 ease-out group-hover:scale-105" />
          <div className="relative z-10 flex h-full flex-col justify-between gap-6">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#38D9F5]/50 bg-[#38D9F5]/18 text-[#38D9F5]">
              <GridFour size={22} weight="fill" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-display text-2xl font-extrabold text-[#F5EFE0]">
                4x4 Bayer Dither
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#C2BBA8]">
                Zero heavy raster assets. Every halftone grain, weave, and backdrop tile is
                synthesized live in CSS and Canvas.
              </p>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
