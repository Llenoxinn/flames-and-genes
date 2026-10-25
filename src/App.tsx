import { useCallback, useState } from 'react';
import { BentoShowcase } from './components/BentoShowcase';
import { DitherBackdrop, type AppMode } from './components/DitherBackdrop';
import { FlamesAccordion } from './components/FlamesAccordion';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { ModeWorkbench } from './components/ModeWorkbench';
import { Navbar } from './components/Navbar';
import { PinnedCodeStory } from './components/PinnedCodeStory';
import { SlumbookCarousel } from './components/SlumbookCarousel';
import type { TestCaseEntry } from './components/TestCaseLog';
import type { FlamesResult } from './lib/flames';
import type { GenesResult } from './lib/genes';

export default function App() {
  const [mode, setMode] = useState<AppMode>('flames');
  const [ditherEnabled, setDitherEnabled] = useState<boolean>(true);
  const [history, setHistory] = useState<TestCaseEntry[]>([]);

  const handleRecordFlames = useCallback((result: FlamesResult) => {
    setHistory((prev) => [{ id: prev.length + 1, mode: 'flames', result }, ...prev]);
  }, []);

  const handleRecordGenes = useCallback((result: GenesResult) => {
    setHistory((prev) => [{ id: prev.length + 1, mode: 'genes', result }, ...prev]);
  }, []);

  const handleClearHistory = useCallback(() => {
    setHistory([]);
  }, []);

  return (
    <div
      data-mode={mode}
      className="relative min-h-screen w-full max-w-full bg-[#0E1017] text-[#F5EFE0] selection:bg-[#F5B700] selection:text-[#0E1017]"
    >
      <DitherBackdrop mode={mode} enabled={ditherEnabled} />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar
          mode={mode}
          ditherEnabled={ditherEnabled}
          onSelectMode={setMode}
          onToggleDither={() => setDitherEnabled((prev) => !prev)}
        />

        <main className="w-full max-w-full flex-1 overflow-x-hidden">
          <Hero activeMode={mode} onChooseMode={setMode} />

          <ModeWorkbench
            mode={mode}
            onSelectMode={setMode}
            history={history}
            onRecordFlames={handleRecordFlames}
            onRecordGenes={handleRecordGenes}
            onClearHistory={handleClearHistory}
          />

          <BentoShowcase />

          <FlamesAccordion />

          <PinnedCodeStory />

          <SlumbookCarousel />
        </main>

        <Footer onLaunchMode={setMode} />
      </div>
    </div>
  );
}
