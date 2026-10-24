import { ArrowUpRight, GithubLogo } from '@phosphor-icons/react';
import { FLAMES_KEY_ENTRIES } from '../data/content';

export function Colophon() {
  return (
    <footer className="border-t-2 border-[#151412] bg-[#EAE3D2]">
      <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h2 className="font-display text-lg font-black text-[#151412]">
              F-L-A-M-E-S modulo key (Main.c)
            </h2>
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {FLAMES_KEY_ENTRIES.map((item) => (
                <div
                  key={item.letter}
                  className="flex items-baseline gap-2.5 rounded-[2px] border border-[#151412]/25 bg-[#FAF7F0] px-3 py-2"
                >
                  <span className="font-display text-xl font-black text-[#C6281E]">
                    {item.letter}
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-xs font-bold text-[#151412]">{item.title}</p>
                    <p className="truncate text-[11px] text-[#575248]">{item.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 border-t border-[#151412]/20 pt-6 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            <div>
              <h2 className="font-display text-lg font-black text-[#151412]">Colophon</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#575248]">
                Freshman C machine problem ported to a client-side risograph press by Llenoxinn.
                Compile the original source with{' '}
                <code className="font-mono text-xs text-[#151412]">gcc Main.c -o main</code>.
              </p>
            </div>

            <a
              href="https://github.com/Llenoxinn/flames-and-genes"
              target="_blank"
              rel="noreferrer"
              className="pressable inline-flex min-h-10 w-fit items-center gap-2 rounded-[2px] border-[1.5px] border-[#151412] bg-[#FAF7F0] px-3.5 py-2 font-mono text-xs font-bold text-[#151412] hover:bg-[#151412] hover:text-[#FAF7F0]"
            >
              <GithubLogo size={15} weight="fill" aria-hidden="true" />
              <span>Llenoxinn/flames-and-genes</span>
              <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
