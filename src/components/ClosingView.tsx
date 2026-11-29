import React, { useState } from 'react';
import { Award, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { SectionBanner } from './SectionBanner';
import { FINAL_QUIZ, SECTIONS_META } from '../utils/conversions';
import { SectionId } from '../types';

interface ClosingViewProps {
  completedSections: Record<SectionId, boolean>;
  onGoHome: () => void;
}

const UNIFIED_TABLE = Array.from({ length: 16 }, (_, i) => ({
  dec: i.toString(10),
  bin: i.toString(2).padStart(4, '0'),
  oct: i.toString(8),
  hex: i.toString(16).toUpperCase(),
}));

export const ClosingView: React.FC<ClosingViewProps> = ({
  completedSections,
  onGoHome,
}) => {
  const [selectedOptions, setSelectedOptions] = useState<
    Record<string, number>
  >({});
  const [submitted, setSubmitted] = useState<boolean>(false);

  const completedCount = SECTIONS_META.filter(
    (s) => completedSections[s.id]
  ).length;

  const correctCount = FINAL_QUIZ.filter(
    (q) => selectedOptions[q.id] === q.correctIndex
  ).length;
  const score = Math.round((correctCount / FINAL_QUIZ.length) * 100);
  const allAnswered = FINAL_QUIZ.every(
    (q) => typeof selectedOptions[q.id] === 'number'
  );

  const handleResetQuiz = () => {
    setSelectedOptions({});
    setSubmitted(false);
  };

  return (
    <div className="space-y-8">
      <SectionBanner
        kicker="Penutup Standar · Rangkuman Konsep, Evaluasi Akhir &amp; Refleksi"
        title="Penutup Pembelajaran: Konversi Bilangan"
        description="Selamat telah mempelajari sistem bilangan Desimal, Biner, Oktal, dan Heksadesimal. Tinjau tabel rangkuman di bawah ini lalu uji penguasaanmu pada Evaluasi Akhir."
        onGoHome={onGoHome}
      />

      {/* Ringkasan Progres & Peta Konsep */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4">
          <h2 className="text-base font-bold text-slate-900">
            Ringkasan Prinsip Konversi
          </h2>
          <ul className="space-y-3 text-sm text-slate-600 leading-relaxed">
            <li className="border-b border-slate-100 pb-2.5">
              <span className="font-semibold text-slate-900">
                Desimal → Basis Lain (2, 8, 16):
              </span>{' '}
              Lakukan pembagian berulang dengan angka basis tujuan, lalu baca sisa
              bagi dari bawah ke atas.
            </li>
            <li className="border-b border-slate-100 pb-2.5">
              <span className="font-semibold text-slate-900">
                Basis Lain → Desimal:
              </span>{' '}
              Kalikan setiap digit dengan bobot pangkat basisnya (2ⁿ, 8ⁿ, atau
              16ⁿ) dari kanan ke kiri lalu jumlahkan.
            </li>
            <li>
              <span className="font-semibold text-slate-900">
                Biner ↔ Heksadesimal:
              </span>{' '}
              Kelompokkan 4 bit biner (nibble) dari kanan ke kiri karena 2⁴ = 16.
            </li>
          </ul>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm">
            <span className="text-xs text-slate-500">Status Bagian Belajar</span>
            <p className="mt-1 font-semibold text-slate-900 tabular-nums">
              {completedCount} dari {SECTIONS_META.length} bagian telah ditandai
              selesai.
            </p>
          </div>
        </div>

        {/* Unified Reference Table 0-15 */}
        <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
          <h2 className="text-base font-bold text-slate-900">
            Tabel Referensi Terpadu (0 – 15)
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Perbandingan nilai yang sama pada keempat sistem bilangan.
          </p>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {[UNIFIED_TABLE.slice(0, 8), UNIFIED_TABLE.slice(8, 16)].map(
              (chunk, chunkIdx) => (
                <div key={chunkIdx} className="overflow-x-auto">
                  <table className="w-full text-center font-mono text-xs tabular-nums border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50 font-sans font-semibold text-slate-600">
                        <th className="py-2 px-2">Des (10)</th>
                        <th className="py-2 px-2">Bin (2)</th>
                        <th className="py-2 px-2">Okt (8)</th>
                        <th className="py-2 px-2">Hek (16)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {chunk.map((row) => (
                        <tr
                          key={row.dec}
                          className="border-b border-slate-100 last:border-b-0"
                        >
                          <td className="py-1.5 px-2 font-semibold text-slate-900">
                            {row.dec}
                          </td>
                          <td className="py-1.5 px-2 text-sky-700">{row.bin}</td>
                          <td className="py-1.5 px-2 text-amber-700">{row.oct}</td>
                          <td className="py-1.5 px-2 font-bold text-emerald-700">
                            {row.hex}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* Final Evaluation Quiz */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2.5">
            <Award className="h-5 w-5 text-sky-700" aria-hidden="true" />
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Evaluasi Akhir Pemahaman
              </h2>
              <p className="text-xs text-slate-500">
                Jawab seluruh 5 pertanyaan berikut untuk memperoleh skor dan
                pembahasan.
              </p>
            </div>
          </div>

          {submitted && (
            <div className="text-right">
              <span className="text-xs text-slate-500">Skor Akhir</span>
              <p className="font-mono text-2xl font-bold text-sky-700 tabular-nums">
                {score} / 100
              </p>
            </div>
          )}
        </div>

        <div className="mt-5 space-y-6">
          {FINAL_QUIZ.map((q, idx) => {
            const chosen = selectedOptions[q.id];
            const isCorrect = chosen === q.correctIndex;
            return (
              <div
                key={q.id}
                className="border-b border-slate-100 pb-5 last:border-b-0 last:pb-0"
              >
                <p className="text-xs font-medium text-sky-700">{q.topic}</p>
                <p className="mt-1 text-sm font-semibold text-slate-900">
                  {idx + 1}. {q.question}
                </p>

                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
                  {q.options.map((opt, optIdx) => {
                    const isSelected = chosen === optIdx;
                    const isAnswer = q.correctIndex === optIdx;

                    let btnStyle =
                      'border-slate-200 bg-slate-50 text-slate-800 hover:border-sky-300';
                    if (!submitted && isSelected) {
                      btnStyle =
                        'border-sky-600 bg-sky-50 text-sky-900 font-semibold';
                    } else if (submitted && isAnswer) {
                      btnStyle =
                        'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold';
                    } else if (submitted && isSelected && !isAnswer) {
                      btnStyle =
                        'border-rose-400 bg-rose-50 text-rose-900 font-semibold';
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        disabled={submitted}
                        onClick={() =>
                          setSelectedOptions((prev) => ({
                            ...prev,
                            [q.id]: optIdx,
                          }))
                        }
                        className={`rounded-lg border px-3.5 py-2.5 text-left font-mono text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${btnStyle}`}
                      >
                        <span className="font-sans text-xs text-slate-500 mr-2">
                          {String.fromCharCode(65 + optIdx)}.
                        </span>
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {submitted && (
                  <div
                    className={`mt-3 flex items-start gap-2 rounded-lg border px-3 py-2 text-xs ${
                      isCorrect
                        ? 'border-emerald-200 bg-emerald-50/70 text-emerald-900'
                        : 'border-rose-200 bg-rose-50/70 text-rose-900'
                    }`}
                  >
                    {isCorrect ? (
                      <CheckCircle2
                        className="h-4 w-4 text-emerald-700 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    ) : (
                      <XCircle
                        className="h-4 w-4 text-rose-700 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    )}
                    <div>
                      <span className="font-semibold">
                        {isCorrect
                          ? 'Benar!'
                          : `Belum tepat (Jawaban benar: ${q.options[q.correctIndex]}).`}
                      </span>{' '}
                      {q.explanation}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
          <button
            type="button"
            onClick={onGoHome}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
          >
            Kembali ke Beranda
          </button>

          <div className="flex flex-wrap items-center gap-3">
            {submitted ? (
              <button
                type="button"
                onClick={handleResetQuiz}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Ulangi Kuis</span>
              </button>
            ) : (
              <button
                type="button"
                disabled={!allAnswered}
                onClick={() => setSubmitted(true)}
                className="rounded-lg bg-sky-700 px-5 py-2 text-sm font-semibold text-white hover:bg-sky-800 disabled:cursor-not-allowed disabled:bg-slate-300 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
              >
                Periksa Skor Akhir
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Refleksi & Penutup Standar */}
      <section className="rounded-xl border border-slate-200 bg-slate-900 p-6 sm:p-7 text-slate-100">
        <h2 className="text-lg font-bold text-white">Refleksi &amp; Penutup</h2>
        <p className="mt-2 text-sm text-slate-300 leading-relaxed max-w-3xl">
          Kemampuan mengonversi bilangan antar basis yang berbeda membantumu
          memahami cara kerja komputer di balik layar—dari sinyal listrik 0 dan 1
          hingga kode warna piksel dan alamat memori. Terus berlatih memecahkan
          masalah informatika dengan berpikir komputasional!
        </p>
        <div className="mt-5">
          <button
            type="button"
            onClick={onGoHome}
            className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            Kembali ke Beranda
          </button>
        </div>
      </section>
    </div>
  );
};
