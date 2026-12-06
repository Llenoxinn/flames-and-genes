import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TerminalWindow } from '@phosphor-icons/react';
import { MP_STORY_CHAPTERS } from '../data/content';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const ACCENT_MAP = {
  flames: { border: '#FF4D3D', badgeBg: 'rgba(255, 77, 61, 0.2)', text: '#FF8C80' },
  gold: { border: '#F5B700', badgeBg: 'rgba(245, 183, 0, 0.2)', text: '#F5B700' },
  genes: { border: '#16E09B', badgeBg: 'rgba(22, 224, 155, 0.2)', text: '#16E09B' },
} as const;

export function PinnedCodeStory() {
  const containerRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference) and (min-width: 1024px)', () => {
        const cards = gsap.utils.toArray<HTMLElement>('.story-stack-card');

        ScrollTrigger.create({
          trigger: '.story-grid',
          start: 'top 16%',
          end: 'bottom bottom',
          pin: '.story-pin-column',
          pinSpacing: false,
        });

        cards.forEach((card, index) => {
          gsap.fromTo(
            card,
            { opacity: 0.72, scale: 0.95, y: 24 },
            {
              opacity: 1,
              scale: 1,
              y: 0,
              duration: 0.55,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 82%',
                end: 'top 42%',
                scrub: 0.4,
              },
            },
          );

          if (index < cards.length - 1) {
            gsap.to(card, {
              scale: 0.96,
              opacity: 0.85,
              scrollTrigger: {
                trigger: cards[index + 1],
                start: 'top 70%',
                end: 'top 30%',
                scrub: 0.4,
              },
            });
          }
        });
      });

      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set('.story-stack-card', { opacity: 1, scale: 1, y: 0 });
      });

      return () => mm.revert();
    },
    { scope: containerRef },
  );

  return (
    <section
      id="mp-story"
      ref={containerRef}
      aria-labelledby="story-heading"
      className="relative z-10 mx-auto w-full max-w-6xl scroll-mt-24 px-6 py-24 md:py-36"
    >
      <div className="story-grid grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="story-pin-column lg:col-span-5 lg:self-start">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#F5EFE0]/20 bg-[#141724] px-3.5 py-1.5 font-mono text-xs font-semibold text-[#F5B700]">
            <TerminalWindow size={15} weight="bold" aria-hidden="true" />
            <span>Freshman MP Architecture</span>
          </span>
          <h2
            id="story-heading"
            className="font-display mt-5 text-3xl font-black tracking-tight text-[#F5EFE0] sm:text-5xl"
          >
            From terminal prompts to tactile dither.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#C2BBA8]">
            Every visual flourish wraps the exact control flow from{' '}
            <code className="rounded bg-[#1B1F2E] px-1.5 py-0.5 font-mono text-sm text-[#F5EFE0]">
              Main.c
            </code>
            . As you scroll, each stacked card maps one block of the original C assignment to the
            live browser engine.
          </p>
        </div>

        <div className="space-y-8 lg:col-span-7">
          {MP_STORY_CHAPTERS.map((chapter, idx) => {
            const theme = ACCENT_MAP[chapter.accent];
            return (
              <article
                key={chapter.step}
                className="story-stack-card riso-card rounded-2xl p-6 sm:p-8 lg:sticky"
                style={{
                  top: `${6.5 + idx * 1.5}rem`,
                  borderColor: `${theme.border}66`,
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className="rounded-md px-2.5 py-1 font-mono text-xs font-extrabold"
                    style={{ backgroundColor: theme.badgeBg, color: theme.text }}
                  >
                    Chapter {chapter.step}
                  </span>
                  <span className="font-mono text-xs text-[#C2BBA8]">{chapter.subtitle}</span>
                </div>

                <h3 className="font-display mt-4 text-2xl font-extrabold text-[#F5EFE0] sm:text-3xl">
                  {chapter.title}
                </h3>

                <pre className="mt-4 overflow-x-auto rounded-xl border border-[#F5EFE0]/14 bg-[#0B0D14] p-4 font-mono text-xs leading-relaxed text-[#F5EFE0] sm:text-sm">
                  <code>{chapter.snippet}</code>
                </pre>

                <p className="mt-4 text-sm leading-relaxed text-[#C2BBA8] sm:text-base">
                  {chapter.body}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
