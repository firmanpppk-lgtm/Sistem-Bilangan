import React from 'react';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';

interface SectionBannerProps {
  kicker: string;
  title: string;
  description: string;
  isCompleted?: boolean;
  onGoHome: () => void;
}

export const SectionBanner: React.FC<SectionBannerProps> = ({
  kicker,
  title,
  description,
  isCompleted,
  onGoHome,
}) => {
  return (
    <div className="border-b border-slate-200 pb-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onGoHome}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Kembali ke Beranda</span>
        </button>

        {typeof isCompleted === 'boolean' && (
          <div
            className={`inline-flex items-center gap-1.5 text-sm font-semibold ${
              isCompleted ? 'text-emerald-700' : 'text-slate-500'
            }`}
          >
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{isCompleted ? 'Bagian Selesai' : 'Sedang Dipelajari'}</span>
          </div>
        )}
      </div>

      <div className="mt-5 max-w-3xl">
        <p className="text-xs font-medium text-sky-700">{kicker}</p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl text-balance">
          {title}
        </h1>
        <p className="mt-2 text-sm text-slate-600 sm:text-base leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
};
