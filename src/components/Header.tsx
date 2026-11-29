import React from 'react';
import { Check, Info } from 'lucide-react';
import { SectionId, ViewId } from '../types';
import { SECTIONS_META } from '../utils/conversions';

interface HeaderProps {
  currentView: ViewId;
  completedSections: Record<SectionId, boolean>;
  onNavigate: (view: ViewId) => void;
  onOpenDeveloperInfo: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  completedSections,
  onNavigate,
  onOpenDeveloperInfo,
}) => {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3 sm:px-6">
        {/* Zone 1: Single-element Brand Title */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="text-left text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 hover:text-sky-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 rounded"
        >
          Konversi Bilangan
        </button>

        {/* Zone 2: Clean single-line nav links */}
        <nav
          aria-label="Navigasi Utama"
          className="hidden lg:flex items-center gap-5 text-sm font-medium text-slate-600"
        >
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className={`whitespace-nowrap shrink-0 pb-0.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 rounded ${
              currentView === 'home'
                ? 'text-sky-700 font-semibold border-b-2 border-sky-600'
                : 'hover:text-slate-900'
            }`}
          >
            Beranda
          </button>

          {SECTIONS_META.map((sec) => {
            const isActive = currentView === sec.id;
            const isDone = completedSections[sec.id];
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => onNavigate(sec.id)}
                className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 pb-0.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 rounded ${
                  isActive
                    ? 'text-sky-700 font-semibold border-b-2 border-sky-600'
                    : 'hover:text-slate-900'
                }`}
              >
                <span>
                  {sec.number}. {sec.shortTitle}
                </span>
                {isDone && (
                  <Check
                    className="h-3.5 w-3.5 text-emerald-600 shrink-0"
                    aria-label="Selesai"
                  />
                )}
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => onNavigate('closing')}
            className={`whitespace-nowrap shrink-0 pb-0.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 rounded ${
              currentView === 'closing'
                ? 'text-sky-700 font-semibold border-b-2 border-sky-600'
                : 'hover:text-slate-900'
            }`}
          >
            Penutup
          </button>
        </nav>

        {/* Zone 3: Small 'i' developer info icon at top-right */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenDeveloperInfo}
            aria-label="Info Pengembang"
            title="Info Pengembang"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-700 hover:bg-sky-50 hover:border-sky-300 hover:text-sky-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
          >
            <Info className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
};
