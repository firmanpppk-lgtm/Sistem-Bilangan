import React, { useState } from 'react';
import { ToggleLeft, ToggleRight } from 'lucide-react';
import { SectionBanner } from './SectionBanner';
import { PracticeBox } from './PracticeBox';
import {
  PRACTICE_BANKS,
  baseToDecimalSteps,
  decimalToBaseSteps,
} from '../utils/conversions';

interface Section1Props {
  isCompleted: boolean;
  onMarkCompleted: () => void;
  onGoHome: () => void;
  onNextSection: () => void;
}

const BIT_WEIGHTS = [128, 64, 32, 16, 8, 4, 2, 1];
const BIT_POWERS = [7, 6, 5, 4, 3, 2, 1, 0];

export const Section1DecBin: React.FC<Section1Props> = ({
  isCompleted,
  onMarkCompleted,
  onGoHome,
  onNextSection,
}) => {
  const [mode, setMode] = useState<'decToBin' | 'binToDec'>('decToBin');
  const [decValue, setDecValue] = useState<number>(25);
  const [bits, setBits] = useState<number[]>([0, 0, 1, 0, 1, 1, 0, 0]);
  const [binTextInput, setBinTextInput] = useState<string>('101100');

  // Mode 1 calculations
  const decTrace = decimalToBaseSteps(decValue, 2);
  const decAs8Bit = decValue.toString(2).padStart(8, '0').split('');

  // Mode 2 calculations
  const cleanBinFromInput = binTextInput.replace(/[^01]/g, '').slice(0, 8);
  const binTrace = baseToDecimalSteps(cleanBinFromInput || '0', 2);

  const toggleBit = (idx: number) => {
    const updated = [...bits];
    updated[idx] = updated[idx] === 1 ? 0 : 1;
    setBits(updated);
    const trimmed = updated.join('').replace(/^0+(?=[01])/, '') || '0';
    setBinTextInput(trimmed);
  };

  const handleBinTextChange = (val: string) => {
    const filtered = val.replace(/[^01]/g, '').slice(0, 8);
    setBinTextInput(filtered);
    const padded = (filtered || '0').padStart(8, '0').split('').map(Number);
    setBits(padded);
  };

  return (
    <div className="space-y-8">
      <SectionBanner
        kicker="Bagian 01 · Logika Sirkuit &amp; Sakelar Transistor (Basis 10 ↔ Basis 2)"
        title="01. Konversi Desimal ke Biner dan Sebaliknya"
        description="Komputer menyimpan seluruh angka, teks, dan gambar dalam bentuk bit (0 berarti sakelar mati/OFF, 1 berarti sakelar menyala/ON). Eksplorasi dua arah konversi di laboratorium sakelar 8-bit berikut."
        isCompleted={isCompleted}
        onGoHome={onGoHome}
      />

      {/* Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Arah Konversi Bagian 1"
          className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'decToBin'}
            onClick={() => setMode('decToBin')}
            className={`rounded-md px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
              mode === 'decToBin'
                ? 'bg-white text-sky-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Desimal → Biner (Pembagian ÷ 2)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'binToDec'}
            onClick={() => setMode('binToDec')}
            className={`rounded-md px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
              mode === 'binToDec'
                ? 'bg-white text-sky-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Biner → Desimal (Sakelar Bobot 2ⁿ)
          </button>
        </div>
      </div>

      {/* Two-Zone Interactive Sandbox */}
      {mode === 'decToBin' ? (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Interactive Stage (Left 7 cols) */}
          <div className="lg:col-span-7 space-y-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  Langkah Pembagian Berulang Basis 2
                </h2>
                <p className="text-xs text-slate-500">
                  Bagi bilangan desimal dengan 2 terus-menerus, lalu baca sisa bagi
                  dari bawah ke atas.
                </p>
              </div>
              <div className="text-right">
                <span className="text-xs text-slate-500">Hasil Biner</span>
                <p className="font-mono text-2xl font-bold text-sky-700 tabular-nums">
                  {decTrace.result}
                  <sub className="text-xs text-slate-500 ml-0.5">2</sub>
                </p>
              </div>
            </div>

            {/* Division Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left font-mono text-sm tabular-nums border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-xs font-sans font-semibold text-slate-500">
                    <th className="py-2 pr-4">Langkah</th>
                    <th className="py-2 pr-4">Operasi Bagi 2</th>
                    <th className="py-2 pr-4">Hasil Bagi</th>
                    <th className="py-2 text-right">Sisa (Bit)</th>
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
                        {step.dividend} ÷ 2
                      </td>
                      <td className="py-2.5 pr-4 font-semibold text-slate-900">
                        {step.quotient}
                      </td>
                      <td className="py-2.5 text-right">
                        <span
                          className={`inline-block min-w-8 rounded px-2 py-0.5 text-center font-bold ${
                            step.remainder === 1
                              ? 'bg-sky-50 text-sky-700 border border-sky-200'
                              : 'bg-slate-100 text-slate-700 border border-slate-200'
                          }`}
                        >
                          {step.remainder}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Read bottom-up explanation */}
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-semibold text-slate-700">
                Susun Sisa Bagi dari Bawah ke Atas:
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-1.5 font-mono text-base font-bold tabular-nums">
                {[...decTrace.steps].reverse().map((s, idx) => (
                  <span
                    key={idx}
                    className={`rounded px-2.5 py-1 ${
                      s.remainder === 1
                        ? 'bg-sky-700 text-white'
                        : 'bg-white border border-slate-300 text-slate-700'
                    }`}
                  >
                    {s.remainder}
                  </span>
                ))}
                <span className="ml-2 text-sm font-sans font-medium text-slate-600">
                  = {decValue}
                  <sub>10</sub>
                </span>
              </div>
            </div>

            {/* 8-bit Transistor Switch Strip */}
            <div className="border-t border-slate-100 pt-4">
              <p className="text-xs font-semibold text-slate-700 mb-3">
                Representasi 8 Sakelar Transistor (1 Byte):
              </p>
              <div className="grid grid-cols-4 gap-2 sm:grid-cols-8">
                {decAs8Bit.map((bitChar, idx) => {
                  const isOn = bitChar === '1';
                  return (
                    <div
                      key={idx}
                      className={`rounded-lg border p-2 text-center ${
                        isOn
                          ? 'border-sky-300 bg-sky-50 text-sky-900'
                          : 'border-slate-200 bg-slate-50 text-slate-500'
                      }`}
                    >
                      <div className="font-mono text-[11px] tabular-nums">
                        2<sup>{BIT_POWERS[idx]}</sup> ({BIT_WEIGHTS[idx]})
                      </div>
                      <div className="mt-1 font-mono text-lg font-bold tabular-nums">
                        {bitChar}
                      </div>
                      <div className="text-[11px] font-medium">
                        {isOn ? 'ON' : 'OFF'}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Control Deck (Right 5 cols) */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5">
              <div>
                <label
                  htmlFor="dec-input-s1"
                  className="block text-sm font-bold text-slate-900"
                >
                  Atur Bilangan Desimal (0 – 255)
                </label>
                <p className="mt-0.5 text-xs text-slate-500">
                  Geser pengatur atau ketik angka desimal untuk melihat simulasi
                  pembagian dan sakelar bit.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <input
                  id="dec-input-s1"
                  type="number"
                  min={0}
                  max={255}
                  value={decValue}
                  onChange={(e) => {
                    const num = Number(e.target.value);
                    if (!Number.isNaN(num)) {
                      setDecValue(Math.max(0, Math.min(255, Math.floor(num))));
                    }
                  }}
                  className="w-28 rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 font-mono text-lg font-bold text-slate-900 tabular-nums focus:border-sky-600 focus:bg-white focus:outline-none"
                />
                <input
                  type="range"
                  min={0}
                  max={255}
                  value={decValue}
                  aria-label="Penggeser nilai desimal 0 sampai 255"
                  onChange={(e) => setDecValue(Number(e.target.value))}
                  className="w-full accent-sky-700 cursor-pointer"
                />
              </div>

              <div>
                <p className="text-xs font-medium text-slate-500 mb-2">
                  Contoh Uji Cepat:
                </p>
                <div className="flex flex-wrap gap-2">
                  {[13, 25, 42, 128, 255].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setDecValue(preset)}
                      className={`rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold tabular-nums transition-colors ${
                        decValue === preset
                          ? 'border-sky-600 bg-sky-50 text-sky-800'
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
                  Konsep Kunci STEM:
                </p>
                <p>
                  Setiap pembagian dengan 2 mengecek apakah angka bernilai ganjil
                  (sisa <span className="font-mono font-bold">1</span>) atau genap
                  (sisa <span className="font-mono font-bold">0</span>). Sisa
                  pertama adalah bit paling kanan (satuan / LSB).
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Interactive 8-bit Toggle Stage */}
          <div className="lg:col-span-7 space-y-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  Laboratorium Sakelar 8-Bit Interaktif
                </h2>
                <p className="text-xs text-slate-500">
                  Klik setiap tombol sakelar bit untuk mengubah nilai 0 (OFF) atau 1
                  (ON) dan lihat penjumlahan bobotnya.
                </p>
              </div>
              <div className="text-right">
                <span className="text-xs text-slate-500">Hasil Desimal</span>
                <p className="font-mono text-2xl font-bold text-emerald-700 tabular-nums">
                  {binTrace.total}
                  <sub className="text-xs text-slate-500 ml-0.5">10</sub>
                </p>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-2.5 sm:grid-cols-8">
              {bits.map((b, idx) => {
                const isOn = b === 1;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => toggleBit(idx)}
                    aria-pressed={isOn}
                    className={`flex flex-col items-center rounded-lg border p-2.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                      isOn
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                        : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    <span className="font-mono text-[11px] font-medium tabular-nums">
                      2<sup>{BIT_POWERS[idx]}</sup>
                    </span>
                    <span className="font-mono text-xs font-bold tabular-nums">
                      {BIT_WEIGHTS[idx]}
                    </span>
                    <span className="my-1.5">
                      {isOn ? (
                        <ToggleRight
                          className="h-5 w-5 text-emerald-700"
                          aria-hidden="true"
                        />
                      ) : (
                        <ToggleLeft
                          className="h-5 w-5 text-slate-400"
                          aria-hidden="true"
                        />
                      )}
                    </span>
                    <span className="font-mono text-base font-bold tabular-nums">
                      {b}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Positional Breakdown */}
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-semibold text-slate-700">
                Uraian Penjumlahan Bobot Posisi (2ⁿ):
              </p>
              <div className="mt-2.5 flex flex-wrap items-center gap-2 font-mono text-sm tabular-nums">
                {binTrace.terms.map((t, i) => (
                  <React.Fragment key={i}>
                    <span
                      className={`rounded border px-2 py-1 ${
                        t.digitValue === 1
                          ? 'border-emerald-300 bg-white text-emerald-800 font-semibold'
                          : 'border-slate-200 bg-slate-100 text-slate-500'
                      }`}
                    >
                      ({t.digit}×{t.weight})
                    </span>
                    {i < binTrace.terms.length - 1 && (
                      <span className="text-slate-400">+</span>
                    )}
                  </React.Fragment>
                ))}
                <span className="text-slate-500">=</span>
                <span className="rounded bg-emerald-700 px-2.5 py-1 font-bold text-white">
                  {binTrace.total}
                </span>
              </div>
            </div>
          </div>

          {/* Control Deck */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5">
              <div>
                <label
                  htmlFor="bin-input-s1"
                  className="block text-sm font-bold text-slate-900"
                >
                  Ketik Bilangan Biner (Maks. 8 Bit)
                </label>
                <p className="mt-0.5 text-xs text-slate-500">
                  Hanya menerima digit 0 dan 1.
                </p>
              </div>

              <input
                id="bin-input-s1"
                type="text"
                value={binTextInput}
                onChange={(e) => handleBinTextChange(e.target.value)}
                placeholder="Contoh: 101100"
                className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 font-mono text-lg font-bold tracking-widest text-slate-900 focus:border-sky-600 focus:bg-white focus:outline-none"
              />

              <div>
                <p className="text-xs font-medium text-slate-500 mb-2">
                  Contoh Uji Cepat:
                </p>
                <div className="flex flex-wrap gap-2">
                  {['1010', '11001', '101100', '11111111'].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => handleBinTextChange(preset)}
                      className={`rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold tabular-nums transition-colors ${
                        binTextInput === preset
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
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
                  Mengapa Bobot Berlipat Dua?
                </p>
                <p>
                  Setiap geser satu posisi ke kiri, nilai bobot dikalikan 2 (1, 2,
                  4, 8, 16, 32, 64, 128). Kamu cukup menjumlahkan bobot pada posisi
                  yang sakelarnya bernilai <span className="font-mono font-bold">1</span>.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Guided Practice */}
      <PracticeBox
        questions={PRACTICE_BANKS.section1}
        isCompleted={isCompleted}
        onMarkCompleted={onMarkCompleted}
        onGoHome={onGoHome}
        onNextSection={onNextSection}
        nextSectionLabel="Lanjut ke Bagian 02"
      />
    </div>
  );
};
