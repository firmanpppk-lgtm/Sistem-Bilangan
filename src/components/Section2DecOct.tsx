import React, { useState } from 'react';
import { Shield } from 'lucide-react';
import { SectionBanner } from './SectionBanner';
import { PracticeBox } from './PracticeBox';
import {
  PRACTICE_BANKS,
  baseToDecimalSteps,
  decimalToBaseSteps,
} from '../utils/conversions';

interface Section2Props {
  isCompleted: boolean;
  onMarkCompleted: () => void;
  onGoHome: () => void;
  onNextSection: () => void;
}

function describeUnixPermission(digit: number): string {
  const r = (digit & 4) !== 0 ? 'Baca (R)' : '';
  const w = (digit & 2) !== 0 ? 'Tulis (W)' : '';
  const x = (digit & 1) !== 0 ? 'Jalankan (X)' : '';
  const active = [r, w, x].filter(Boolean);
  return active.length > 0 ? active.join(' + ') : 'Tidak ada izin';
}

export const Section2DecOct: React.FC<Section2Props> = ({
  isCompleted,
  onMarkCompleted,
  onGoHome,
  onNextSection,
}) => {
  const [mode, setMode] = useState<'decToOct' | 'octToDec'>('decToOct');
  const [decValue, setDecValue] = useState<number>(83);
  const [octInput, setOctInput] = useState<string>('123');

  const decTrace = decimalToBaseSteps(decValue, 8);
  const cleanOct = octInput.replace(/[^0-7]/g, '').slice(0, 4) || '0';
  const octTrace = baseToDecimalSteps(cleanOct, 8);

  const padded3Oct = cleanOct.padStart(3, '0').slice(-3);

  return (
    <div className="space-y-8">
      <SectionBanner
        kicker="Bagian 02 · Pengelompokan Basis 8 &amp; Izin Berkas Sistem Operasi (Basis 10 ↔ Basis 8)"
        title="02. Konversi Desimal ke Oktal dan Sebaliknya"
        description="Sistem bilangan oktal menggunakan 8 simbol angka (0 sampai 7). Dalam dunia komputasi, angka oktal sering dipakai untuk meringkas kode izin akses berkas sistem operasi."
        isCompleted={isCompleted}
        onGoHome={onGoHome}
      />

      {/* Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Arah Konversi Bagian 2"
          className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'decToOct'}
            onClick={() => setMode('decToOct')}
            className={`rounded-md px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
              mode === 'decToOct'
                ? 'bg-white text-sky-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Desimal → Oktal (Pembagian ÷ 8)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'octToDec'}
            onClick={() => setMode('octToDec')}
            className={`rounded-md px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
              mode === 'octToDec'
                ? 'bg-white text-sky-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Oktal → Desimal (Bobot Pangkat 8ⁿ)
          </button>
        </div>
      </div>

      {mode === 'decToOct' ? (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Interactive Stage */}
          <div className="lg:col-span-7 space-y-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  Langkah Pembagian Berulang Basis 8
                </h2>
                <p className="text-xs text-slate-500">
                  Bagi bilangan desimal dengan 8 hingga hasil bagi mencapai 0, lalu
                  susun sisa bagi dari bawah ke atas.
                </p>
              </div>
              <div className="text-right">
                <span className="text-xs text-slate-500">Hasil Oktal</span>
                <p className="font-mono text-2xl font-bold text-amber-700 tabular-nums">
                  {decTrace.result}
                  <sub className="text-xs text-slate-500 ml-0.5">8</sub>
                </p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left font-mono text-sm tabular-nums border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-xs font-sans font-semibold text-slate-500">
                    <th className="py-2 pr-4">Langkah</th>
                    <th className="py-2 pr-4">Operasi Bagi 8</th>
                    <th className="py-2 pr-4">Hasil Bagi</th>
                    <th className="py-2 text-right">Sisa (Digit 0–7)</th>
                  </tr>
                </thead>
                <tbody>
                  {decTrace.steps.map((step, i) => (
                    <tr
                      key={`${step.dividend}-${i}`}
                      className="border-b border-slate-100 last:border-b-0"
                    >
                      <td className="py-2.5 pr-4 text-xs font-sans text-slate-500">
                        Ke-{i + 1}
                      </td>
                      <td className="py-2.5 pr-4 text-slate-800">
                        {step.dividend} ÷ 8
                      </td>
                      <td className="py-2.5 pr-4 font-semibold text-slate-900">
                        {step.quotient}
                      </td>
                      <td className="py-2.5 text-right">
                        <span className="inline-block min-w-8 rounded border border-amber-200 bg-amber-50 px-2 py-0.5 text-center font-bold text-amber-800">
                          {step.remainder}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Bottom-up assembly */}
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-semibold text-slate-700">
                Susun Sisa Bagi dari Bawah ke Atas:
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-2 font-mono text-base font-bold tabular-nums">
                {[...decTrace.steps].reverse().map((s, idx) => (
                  <span
                    key={idx}
                    className="rounded bg-amber-600 px-3 py-1 text-white"
                  >
                    {s.remainder}
                  </span>
                ))}
                <span className="ml-2 text-sm font-sans font-medium text-slate-600">
                  (Oktal) = {decValue}
                  <sub>10</sub>
                </span>
              </div>
            </div>

            {/* Grouping by powers of 8 */}
            <div className="border-t border-slate-100 pt-4">
              <p className="text-xs font-semibold text-slate-700 mb-3">
                Visualisasi Pengelompokan Paket 8:
              </p>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: 'Kelompok 64-an (8²)', val: Math.floor(decValue / 64) },
                  {
                    label: 'Kelompok 8-an (8¹)',
                    val: Math.floor((decValue % 64) / 8),
                  },
                  { label: 'Satuan Sisa (8⁰)', val: decValue % 8 },
                ].map((box) => (
                  <div
                    key={box.label}
                    className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-center"
                  >
                    <p className="text-xs text-slate-500">{box.label}</p>
                    <p className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums">
                      {box.val}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Control Deck */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5">
              <div>
                <label
                  htmlFor="dec-input-s2"
                  className="block text-sm font-bold text-slate-900"
                >
                  Atur Bilangan Desimal (0 – 511)
                </label>
                <p className="mt-0.5 text-xs text-slate-500">
                  Batas 511 setara dengan 777₈ (3 digit oktal maksimal).
                </p>
              </div>

              <div className="flex items-center gap-3">
                <input
                  id="dec-input-s2"
                  type="number"
                  min={0}
                  max={511}
                  value={decValue}
                  onChange={(e) => {
                    const num = Number(e.target.value);
                    if (!Number.isNaN(num)) {
                      setDecValue(Math.max(0, Math.min(511, Math.floor(num))));
                    }
                  }}
                  className="w-28 rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 font-mono text-lg font-bold text-slate-900 tabular-nums focus:border-sky-600 focus:bg-white focus:outline-none"
                />
                <input
                  type="range"
                  min={0}
                  max={511}
                  value={decValue}
                  aria-label="Penggeser nilai desimal 0 sampai 511"
                  onChange={(e) => setDecValue(Number(e.target.value))}
                  className="w-full accent-amber-600 cursor-pointer"
                />
              </div>

              <div>
                <p className="text-xs font-medium text-slate-500 mb-2">
                  Contoh Uji Cepat:
                </p>
                <div className="flex flex-wrap gap-2">
                  {[13, 64, 83, 150, 511].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setDecValue(preset)}
                      className={`rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold tabular-nums transition-colors ${
                        decValue === preset
                          ? 'border-amber-600 bg-amber-50 text-amber-900'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>

              <div className="border-t border-slate-100 pt-4 text-sm text-slate-600 leading-relaxed space-y-2">
                <p className="font-semibold text-slate-900">
                  Ingat Batas Simbol Oktal!
                </p>
                <p>
                  Bilangan oktal hanya memiliki digit{' '}
                  <span className="font-mono font-bold">0, 1, 2, 3, 4, 5, 6, 7</span>.
                  Angka <span className="font-mono font-bold">8</span> dan{' '}
                  <span className="font-mono font-bold">9</span> tidak pernah ada
                  pada sistem oktal!
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Interactive Positional Stage */}
          <div className="lg:col-span-7 space-y-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  Uraian Bobot Pangkat 8 (Oktal → Desimal)
                </h2>
                <p className="text-xs text-slate-500">
                  Kalikan tiap digit oktal dengan bobot 8ⁿ dari kanan (1, 8, 64,
                  512).
                </p>
              </div>
              <div className="text-right">
                <span className="text-xs text-slate-500">Hasil Desimal</span>
                <p className="font-mono text-2xl font-bold text-emerald-700 tabular-nums">
                  {octTrace.total}
                  <sub className="text-xs text-slate-500 ml-0.5">10</sub>
                </p>
              </div>
            </div>

            {/* Positional Cards */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {octTrace.terms.map((term, idx) => (
                <div
                  key={idx}
                  className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-center"
                >
                  <p className="text-xs text-slate-500">
                    Posisi 8<sup>{term.power}</sup> (Bobot {term.weight})
                  </p>
                  <p className="mt-1.5 font-mono text-2xl font-bold text-amber-700 tabular-nums">
                    {term.digit}
                  </p>
                  <p className="mt-1.5 font-mono text-xs text-slate-700 tabular-nums">
                    {term.digit} × {term.weight} ={' '}
                    <span className="font-bold text-slate-900">
                      {term.product}
                    </span>
                  </p>
                </div>
              ))}
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-semibold text-slate-700">
                Total Penjumlahan Desimal:
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-2 font-mono text-sm font-semibold tabular-nums">
                {octTrace.terms.map((t, i) => (
                  <React.Fragment key={i}>
                    <span className="rounded border border-slate-200 bg-white px-2.5 py-1 text-slate-800">
                      {t.product}
                    </span>
                    {i < octTrace.terms.length - 1 && (
                      <span className="text-slate-400">+</span>
                    )}
                  </React.Fragment>
                ))}
                <span className="text-slate-500">=</span>
                <span className="rounded bg-emerald-700 px-3 py-1 font-bold text-white">
                  {octTrace.total}
                </span>
              </div>
            </div>

            {/* STEM Application: Unix chmod permissions */}
            <div className="border-t border-slate-100 pt-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-800 mb-3">
                <Shield className="h-4 w-4 text-sky-700" aria-hidden="true" />
                <span>
                  Aplikasi STEM: Simulasi Kode Izin Berkas Server (chmod{' '}
                  <span className="font-mono">{padded3Oct}</span>)
                </span>
              </div>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {[
                  { role: 'Pemilik (Owner)', digit: Number(padded3Oct[0]) },
                  { role: 'Grup (Group)', digit: Number(padded3Oct[1]) },
                  { role: 'Publik (Others)', digit: Number(padded3Oct[2]) },
                ].map((item) => (
                  <div
                    key={item.role}
                    className="rounded-lg border border-slate-200 bg-white p-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-slate-500">
                        {item.role}
                      </span>
                      <span className="font-mono text-sm font-bold text-amber-700">
                        {item.digit}
                      </span>
                    </div>
                    <p className="mt-1 text-xs font-medium text-slate-800">
                      {describeUnixPermission(item.digit)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Control Deck */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5">
              <div>
                <label
                  htmlFor="oct-input-s2"
                  className="block text-sm font-bold text-slate-900"
                >
                  Ketik Bilangan Oktal (Digit 0–7)
                </label>
                <p className="mt-0.5 text-xs text-slate-500">
                  Masukkan maksimal 4 digit oktal (0 sampai 7777).
                </p>
              </div>

              <input
                id="oct-input-s2"
                type="text"
                value={octInput}
                onChange={(e) =>
                  setOctInput(e.target.value.replace(/[^0-7]/g, '').slice(0, 4))
                }
                placeholder="Contoh: 755"
                className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 font-mono text-lg font-bold tracking-widest text-slate-900 focus:border-sky-600 focus:bg-white focus:outline-none"
              />

              <div>
                <p className="text-xs font-medium text-slate-500 mb-2">
                  Contoh Uji Cepat:
                </p>
                <div className="flex flex-wrap gap-2">
                  {['75', '123', '644', '755'].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setOctInput(preset)}
                      className={`rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold tabular-nums transition-colors ${
                        octInput === preset
                          ? 'border-amber-600 bg-amber-50 text-amber-900'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>

              <div className="border-t border-slate-100 pt-4 text-sm text-slate-600 leading-relaxed space-y-2">
                <p className="font-semibold text-slate-900">
                  Mengapa Basis 8 Berguna?
                </p>
                <p>
                  Satu digit oktal tepat mewakili 3 bit biner (misal{' '}
                  <span className="font-mono font-semibold">7₈ = 111₂</span>). Ini
                  membuat kode izin Baca-Tulis-Jalankan pada server bisa ditulis
                  singkat dengan 3 angka oktal seperti{' '}
                  <span className="font-mono font-semibold">755</span>.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      <PracticeBox
        questions={PRACTICE_BANKS.section2}
        isCompleted={isCompleted}
        onMarkCompleted={onMarkCompleted}
        onGoHome={onGoHome}
        onNextSection={onNextSection}
        nextSectionLabel="Lanjut ke Bagian 03"
      />
    </div>
  );
};
