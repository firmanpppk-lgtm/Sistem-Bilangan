import React from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Circle,
  RotateCcw,
} from 'lucide-react';
import { SectionId, ViewId } from '../types';
import { SECTIONS_META } from '../utils/conversions';

interface HomeViewProps {
  completedSections: Record<SectionId, boolean>;
  onNavigate: (view: ViewId) => void;
  onResetProgress: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  completedSections,
  onNavigate,
  onResetProgress,
}) => {
  const completedCount = SECTIONS_META.filter(
    (s) => completedSections[s.id]
  ).length;
  const allCompleted = completedCount === SECTIONS_META.length;
  const progressPct = Math.round((completedCount / SECTIONS_META.length) * 100);

  const nextRecommended: SectionId =
    SECTIONS_META.find((s) => !completedSections[s.id])?.id ?? 'section1';

  return (
    <div className="space-y-10">
      {/* Hero Section: Two-column balanced split */}
      <section className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
          <div>
            <p className="text-xs font-medium text-sky-700">
              Informatika SMP · Media Pembelajaran Interaktif STEM
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl text-balance">
              Konversi Bilangan
            </h1>
            <p className="mt-4 text-base text-slate-600 leading-relaxed max-w-2xl">
              Manusia terbiasa menghitung dengan sepuluh jari (basis 10 / desimal),
              sedangkan prosesor komputer bekerja menggunakan jutaan sakelar listrik
              ON dan OFF (basis 2 / biner). Untuk meringkas deretan bit yang panjang,
              insinyur informatika memanfaatkan basis 8 (oktal) dan basis 16
              (heksadesimal).
            </p>

            <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-semibold text-slate-800">
                Masalah STEM yang Dipecahkan
              </p>
              <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                Bagaimana cara menerjemahkan nilai antar bilangan dasar yang berbeda
                (Desimal, Biner, Oktal, dan Heksadesimal) secara tepat sehingga data
                manusia dapat diproses perangkat digital?
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() =>
                onNavigate(allCompleted ? 'closing' : nextRecommended)
              }
              className="inline-flex items-center gap-2 rounded-lg bg-sky-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
            >
              <span>
                {allCompleted
                  ? 'Buka Penutup & Evaluasi Akhir'
                  : completedCount === 0
                  ? 'Mulai Bagian 01'
                  : `Lanjutkan Bagian ${
                      SECTIONS_META.find((s) => s.id === nextRecommended)?.number
                    }`}
              </span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            {completedCount > 0 && (
              <button
                type="button"
                onClick={onResetProgress}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Ulangi Progres</span>
              </button>
            )}
          </div>
        </div>

        {/* Right visual card: Schematic comparison of the 4 number systems for value 13 */}
        <div className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-900 p-6 sm:p-8 text-slate-100">
          <div>
            <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <span className="text-xs font-medium text-sky-300">
                Contoh Representasi Nilai Sama
              </span>
              <span className="font-mono text-xs text-slate-400 tabular-nums">
                Nilai = 13 satuan
              </span>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-3.5">
                <p className="text-xs text-slate-400">Desimal · Basis 10</p>
                <p className="mt-1 font-mono text-2xl font-bold text-white tabular-nums">
                  13<sub className="text-xs text-slate-400 ml-0.5">10</sub>
                </p>
                <p className="mt-1 text-xs text-slate-400">Digit 0–9</p>
              </div>

              <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-3.5">
                <p className="text-xs text-slate-400">Biner · Basis 2</p>
                <p className="mt-1 font-mono text-2xl font-bold text-sky-300 tabular-nums">
                  1101<sub className="text-xs text-slate-400 ml-0.5">2</sub>
                </p>
                <p className="mt-1 text-xs text-slate-400">Bit 0 dan 1</p>
              </div>

              <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-3.5">
                <p className="text-xs text-slate-400">Oktal · Basis 8</p>
                <p className="mt-1 font-mono text-2xl font-bold text-amber-300 tabular-nums">
                  15<sub className="text-xs text-slate-400 ml-0.5">8</sub>
                </p>
                <p className="mt-1 text-xs text-slate-400">Digit 0–7</p>
              </div>

              <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-3.5">
                <p className="text-xs text-slate-400">Heksadesimal · Basis 16</p>
                <p className="mt-1 font-mono text-2xl font-bold text-emerald-300 tabular-nums">
                  D<sub className="text-xs text-slate-400 ml-0.5">16</sub>
                </p>
                <p className="mt-1 text-xs text-slate-400">0–9 dan A–F</p>
              </div>
            </div>
          </div>

          {/* Learning Progress Meter */}
          <div className="mt-6 border-t border-slate-800 pt-4">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-slate-300">
                Progres Belajar Beruntun
              </span>
              <span className="font-mono font-semibold text-white tabular-nums">
                {completedCount} / {SECTIONS_META.length} Bagian ({progressPct}%)
              </span>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-800">
              <div
                className="h-full rounded-full bg-emerald-500 transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Menu 4 Bagian Beruntun */}
      <section aria-labelledby="menu-bagian-heading" className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2
              id="menu-bagian-heading"
              className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl"
            >
              Menu 4 Bagian Beruntun
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Pelajari setiap materi secara berurutan. Bagian yang telah tuntas akan
              otomatis mendapat tanda centang.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {SECTIONS_META.map((sec) => {
            const isDone = completedSections[sec.id];
            return (
              <div
                key={sec.id}
                className={`flex flex-col justify-between rounded-xl border p-5 sm:p-6 transition-colors ${
                  isDone
                    ? 'border-emerald-200 bg-white'
                    : 'border-slate-200 bg-white hover:border-sky-300'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-medium text-slate-500">
                      Bagian {sec.number} · {sec.bases}
                    </span>

                    {isDone ? (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                        <CheckCircle2
                          className="h-4 w-4 shrink-0"
                          aria-hidden="true"
                        />
                        <span>Selesai</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400">
                        <Circle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>Belum selesai</span>
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2.5 text-lg font-bold text-slate-900">
                    {sec.number}. {sec.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                    {sec.subtitle}
                  </p>
                  <p className="mt-3 text-xs text-slate-500">
                    Konteks STEM: {sec.stemContext}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                  <button
                    type="button"
                    onClick={() => onNavigate(sec.id)}
                    className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                      isDone
                        ? 'border border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                        : 'bg-slate-900 text-white hover:bg-sky-700'
                    }`}
                  >
                    <span>{isDone ? 'Pelajari Ulang' : 'Buka Bagian Ini'}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Penutup Standar Card */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 sm:p-7">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-sky-100 bg-sky-50 text-sky-700">
              <Award className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-medium text-sky-700">
                Penutup Standar · Rangkuman &amp; Evaluasi
              </p>
              <h2 className="mt-0.5 text-lg font-bold text-slate-900">
                Penutup Pembelajaran: Tabel Referensi &amp; Kuis Akhir STEM
              </h2>
              <p className="mt-1 text-sm text-slate-600 max-w-2xl">
                Setelah menyelesaikan keempat bagian beruntun, tinjau kembali peta
                konversi terpadu (0–15) dan kerjakan kuis evaluasi akhir untuk
                mengukur pemahamanmu.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('closing')}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 hover:bg-slate-50 hover:border-sky-400 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
          >
            <span>Buka Penutup</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
};
