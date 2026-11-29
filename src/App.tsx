import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { DeveloperModal } from './components/DeveloperModal';
import { HomeView } from './components/HomeView';
import { Section1DecBin } from './components/Section1DecBin';
import { Section2DecOct } from './components/Section2DecOct';
import { Section3DecHex } from './components/Section3DecHex';
import { Section4BinHex } from './components/Section4BinHex';
import { ClosingView } from './components/ClosingView';
import { SectionId, ViewId } from './types';

const STORAGE_KEY = 'mpi-konversi-bilangan-progress-v1';

const INITIAL_PROGRESS: Record<SectionId, boolean> = {
  section1: false,
  section2: false,
  section3: false,
  section4: false,
};

function loadInitialProgress(): Record<SectionId, boolean> {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<Record<SectionId, boolean>>;
    return {
      section1: Boolean(parsed.section1),
      section2: Boolean(parsed.section2),
      section3: Boolean(parsed.section3),
      section4: Boolean(parsed.section4),
    };
  } catch {
    return INITIAL_PROGRESS;
  }
}

export default function App() {
  const [currentView, setCurrentView] = useState<ViewId>('home');
  const [completedSections, setCompletedSections] = useState<
    Record<SectionId, boolean>
  >(loadInitialProgress);
  const [isDeveloperModalOpen, setIsDeveloperModalOpen] =
    useState<boolean>(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(completedSections)
      );
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [completedSections]);

  const handleNavigate = (view: ViewId) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleMarkCompleted = (sectionId: SectionId) => {
    setCompletedSections((prev) => ({ ...prev, [sectionId]: true }));
  };

  const handleResetProgress = () => {
    setCompletedSections(INITIAL_PROGRESS);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Header
        currentView={currentView}
        completedSections={completedSections}
        onNavigate={handleNavigate}
        onOpenDeveloperInfo={() => setIsDeveloperModalOpen(true)}
      />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
        {currentView === 'home' && (
          <HomeView
            completedSections={completedSections}
            onNavigate={handleNavigate}
            onResetProgress={handleResetProgress}
          />
        )}

        {currentView === 'section1' && (
          <Section1DecBin
            isCompleted={completedSections.section1}
            onMarkCompleted={() => handleMarkCompleted('section1')}
            onGoHome={() => handleNavigate('home')}
            onNextSection={() => handleNavigate('section2')}
          />
        )}

        {currentView === 'section2' && (
          <Section2DecOct
            isCompleted={completedSections.section2}
            onMarkCompleted={() => handleMarkCompleted('section2')}
            onGoHome={() => handleNavigate('home')}
            onNextSection={() => handleNavigate('section3')}
          />
        )}

        {currentView === 'section3' && (
          <Section3DecHex
            isCompleted={completedSections.section3}
            onMarkCompleted={() => handleMarkCompleted('section3')}
            onGoHome={() => handleNavigate('home')}
            onNextSection={() => handleNavigate('section4')}
          />
        )}

        {currentView === 'section4' && (
          <Section4BinHex
            isCompleted={completedSections.section4}
            onMarkCompleted={() => handleMarkCompleted('section4')}
            onGoHome={() => handleNavigate('home')}
            onNextSection={() => handleNavigate('closing')}
          />
        )}

        {currentView === 'closing' && (
          <ClosingView
            completedSections={completedSections}
            onGoHome={() => handleNavigate('home')}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-5 text-xs text-slate-500 sm:px-6">
          <span>
            Konversi Bilangan · Media Pembelajaran Interaktif STEM Informatika SMP
          </span>
          <button
            type="button"
            onClick={() => setIsDeveloperModalOpen(true)}
            className="font-medium text-slate-600 hover:text-sky-700 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 rounded"
          >
            Firman Hidayat · SMPN 2 Rambipuji
          </button>
        </div>
      </footer>

      <DeveloperModal
        isOpen={isDeveloperModalOpen}
        onClose={() => setIsDeveloperModalOpen(false)}
      />
    </div>
  );
}
