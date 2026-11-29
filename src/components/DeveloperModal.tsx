import React, { useEffect } from 'react';
import { GraduationCap, Info, X } from 'lucide-react';

interface DeveloperModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DeveloperModal: React.FC<DeveloperModalProps> = ({
  isOpen,
  onClose,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 px-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dev-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-sky-50 text-sky-700 border border-sky-100">
              <Info className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2
                id="dev-modal-title"
                className="text-base font-bold text-slate-900"
              >
                Info Pengembang
              </h2>
              <p className="text-xs text-slate-500">
                Media Pembelajaran Interaktif STEM
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup jendela info pengembang"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 space-y-4">
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white border border-slate-200 text-sky-700">
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-base font-semibold text-slate-900">
                  Firman Hidayat
                </p>
                <p className="text-sm text-slate-600">SMPN 2 Rambipuji</p>
              </div>
            </div>
          </div>

          <div className="space-y-1.5 text-sm text-slate-600 leading-relaxed">
            <p>
              <span className="font-medium text-slate-800">Judul MPI:</span>{' '}
              Konversi Bilangan (Biner, Oktal, Desimal, Heksadesimal)
            </p>
            <p>
              <span className="font-medium text-slate-800">Mata Pelajaran:</span>{' '}
              Informatika SMP — Pendekatan STEM
            </p>
            <p>
              <span className="font-medium text-slate-800">Fokus Masalah:</span>{' '}
              Mengonversi bilangan dasar yang berbeda secara sistematis dan visual.
            </p>
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};
