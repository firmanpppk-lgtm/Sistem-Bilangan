import React, { useState } from 'react';
import { CheckCircle2, HelpCircle, AlertCircle, ArrowRight } from 'lucide-react';
import { PracticeQuestion } from '../types';
import { normalizeAnswer } from '../utils/conversions';

interface PracticeBoxProps {
  questions: PracticeQuestion[];
  isCompleted: boolean;
  onMarkCompleted: () => void;
  onGoHome: () => void;
  onNextSection?: () => void;
  nextSectionLabel?: string;
}

export const PracticeBox: React.FC<PracticeBoxProps> = ({
  questions,
  isCompleted,
  onMarkCompleted,
  onGoHome,
  onNextSection,
  nextSectionLabel,
}) => {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<
    Record<string, 'idle' | 'correct' | 'incorrect'>
  >({});
  const [showHint, setShowHint] = useState<Record<string, boolean>>({});

  const solvedCount = questions.filter((q) => status[q.id] === 'correct').length;

  const handleCheck = (q: PracticeQuestion) => {
    const userVal = normalizeAnswer(answers[q.id] ?? '', q.normalizeMode);
    const expected = normalizeAnswer(q.expectedAnswer, q.normalizeMode);
    const isCorrect = userVal !== '' && userVal === expected;

    const nextStatus: Record<string, 'idle' | 'correct' | 'incorrect'> = {
      ...status,
      [q.id]: isCorrect ? 'correct' : 'incorrect',
    };
    setStatus(nextStatus);

    const newSolved = questions.filter(
      (item) => nextStatus[item.id] === 'correct'
    ).length;
    if (newSolved === questions.length && !isCompleted) {
      onMarkCompleted();
    }
  };

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <h3 className="text-base font-bold text-slate-900">
            Uji Pemahaman Mandiri
          </h3>
          <p className="text-sm text-slate-600">
            Selesaikan 3 tantangan berikut untuk menuntaskan bagian ini (
            <span className="font-mono font-semibold tabular-nums text-slate-900">
              {solvedCount}/{questions.length}
            </span>{' '}
            benar).
          </p>
        </div>

        {isCompleted ? (
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700">
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            Bagian Selesai
          </span>
        ) : (
          <button
            type="button"
            onClick={onMarkCompleted}
            className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:border-slate-400 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
          >
            Tandai Selesai
          </button>
        )}
      </div>

      <div className="mt-5 space-y-5">
        {questions.map((q, idx) => {
          const qState = status[q.id] ?? 'idle';
          const hintOpen = !!showHint[q.id];
          return (
            <div
              key={q.id}
              className="border-b border-slate-100 pb-5 last:border-b-0 last:pb-0"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  {q.stemStory && (
                    <p className="text-xs font-medium text-sky-700">
                      Konteks STEM · Soal {idx + 1} — {q.stemStory}
                    </p>
                  )}
                  <p className="text-sm font-semibold text-slate-900">
                    {idx + 1}. {q.prompt}
                  </p>
                </div>
                {qState === 'correct' && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 shrink-0">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    Benar
                  </span>
                )}
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-2.5">
                <input
                  type="text"
                  value={answers[q.id] ?? ''}
                  onChange={(e) => {
                    setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }));
                    if (status[q.id] !== 'idle') {
                      setStatus((prev) => ({ ...prev, [q.id]: 'idle' }));
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleCheck(q);
                  }}
                  placeholder="Ketik jawaban..."
                  aria-label={`Jawaban soal ${idx + 1}`}
                  className="w-44 rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 font-mono text-sm font-semibold uppercase text-slate-900 focus:border-sky-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-600/20"
                />
                <button
                  type="button"
                  onClick={() => handleCheck(q)}
                  className="rounded-lg bg-sky-700 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
                >
                  Periksa
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setShowHint((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
                >
                  <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  {hintOpen ? 'Tutup Petunjuk' : 'Petunjuk'}
                </button>
              </div>

              {hintOpen && (
                <p className="mt-2.5 text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2">
                  <span className="font-semibold text-slate-800">Petunjuk:</span>{' '}
                  {q.hint}
                </p>
              )}

              {qState === 'correct' && (
                <div className="mt-2.5 flex items-start gap-2 rounded-lg border border-emerald-200 bg-emerald-50/70 px-3 py-2 text-xs text-emerald-900">
                  <CheckCircle2
                    className="h-4 w-4 text-emerald-700 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <span className="font-semibold">Tepat!</span> {q.explanation}
                  </div>
                </div>
              )}

              {qState === 'incorrect' && (
                <div className="mt-2.5 flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50/80 px-3 py-2 text-xs text-amber-900">
                  <AlertCircle
                    className="h-4 w-4 text-amber-700 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <span className="font-semibold">Belum tepat.</span> Periksa
                    kembali perhitunganmu atau gunakan fitur Petunjuk di atas.
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Action footer inside practice box */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
        <button
          type="button"
          onClick={onGoHome}
          className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
        >
          Kembali ke Beranda
        </button>

        <div className="flex flex-wrap items-center gap-2.5">
          {!isCompleted && (
            <button
              type="button"
              onClick={() => {
                onMarkCompleted();
                if (onNextSection) onNextSection();
                else onGoHome();
              }}
              className="rounded-lg border border-emerald-600 bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-800 hover:bg-emerald-100 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
            >
              Tandai Selesai &amp; Lanjut
            </button>
          )}

          {onNextSection && (
            <button
              type="button"
              onClick={onNextSection}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
            >
              <span>{nextSectionLabel ?? 'Bagian Berikutnya'}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
