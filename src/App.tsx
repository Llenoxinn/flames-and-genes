import { useCallback, useState } from 'react';
import { Colophon } from './components/Colophon';
import type { AppMode, DitherMatrix } from './components/DitherPlate';
import { Masthead } from './components/Masthead';
import { ModeWorkbench } from './components/ModeWorkbench';
import { ReferenceDrawer } from './components/ReferenceDrawer';
import type { TestCaseEntry } from './components/TestCaseLog';
import type { FlamesResult } from './lib/flames';
import type { GenesResult } from './lib/genes';

export default function App() {
  const [mode, setMode] = useState<AppMode>('flames');
  const [matrix, setMatrix] = useState<DitherMatrix>('bayer4');
  const [referenceOpen, setReferenceOpen] = useState<boolean>(false);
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
      className="paper-grain flex min-h-[100dvh] w-full max-w-full flex-col text-[#151412] selection:bg-[#151412] selection:text-[#FAF7F0]"
    >
      <Masthead
        mode={mode}
        matrix={matrix}
        onChangeMatrix={setMatrix}
        onToggleReference={() => setReferenceOpen((open) => !open)}
        referenceOpen={referenceOpen}
      />

      <ReferenceDrawer open={referenceOpen} onClose={() => setReferenceOpen(false)} />

      <main className="w-full max-w-full flex-1 overflow-x-hidden">
        <ModeWorkbench
          mode={mode}
          matrix={matrix}
          onSelectMode={setMode}
          onChangeMatrix={setMatrix}
          history={history}
          onRecordFlames={handleRecordFlames}
          onRecordGenes={handleRecordGenes}
          onClearHistory={handleClearHistory}
        />
      </main>

      <Colophon />
    </div>
  );
}
