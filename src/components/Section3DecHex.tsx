import React, { useState } from 'react';
import { Palette } from 'lucide-react';
import { SectionBanner } from './SectionBanner';
import { PracticeBox } from './PracticeBox';
import {
  PRACTICE_BANKS,
  baseToDecimalSteps,
  decimalToBaseSteps,
} from '../utils/conversions';

interface Section3Props {
  isCompleted: boolean;
  onMarkCompleted: () => void;
  onGoHome: () => void;
  onNextSection: () => void;
}

const HEX_MAP = [
  { dec: 10, hex: 'A' },
  { dec: 11, hex: 'B' },
  { dec: 12, hex: 'C' },
  { dec: 13, hex: 'D' },
  { dec: 14, hex: 'E' },
  { dec: 15, hex: 'F' },
];

export const Section3DecHex: React.FC<Section3Props> = ({
  isCompleted,
  onMarkCompleted,
  onGoHome,
  onNextSection,
}) => {
  const [mode, setMode] = useState<'decToHex' | 'hexToDec'>('decToHex');
  const [decValue, setDecValue] = useState<number>(172);
  const [hexInput, setHexInput] = useState<string>('2A');

  // RGB STEM Mixer state
  const [red, setRed] = useState<number>(2);
  const [green, setGreen] = useState<number>(132);
  const [blue, setBlue] = useState<number>(199);

  const decTrace = decimalToBaseSteps(decValue, 16);
  const cleanHex =
    hexInput
      .toUpperCase()
      .replace(/[^0-9A-F]/g, '')
      .slice(0, 4) || '0';
  const hexTrace = baseToDecimalSteps(cleanHex, 16);

  const toHex2 = (n: number) => n.toString(16).toUpperCase().padStart(2, '0');
  const rgbHexCode = `#${toHex2(red)}${toHex2(green)}${toHex2(blue)}`;

  return (
    <div className="space-y-8">
      <SectionBanner
        kicker="Bagian 03 · Kode Warna Web &amp; Alamat Memori (Basis 10 ↔ Basis 16)"
        title="03. Konversi Desimal ke Heksadesimal dan Sebaliknya"
        description="Heksadesimal menggunakan 16 simbol: angka 0–9 dan huruf A–F (mewakili 10–15). Sistem ini dipakai secara luas untuk menulis kode warna digital (#RRGGBB) dan alamat memori komputer."
        isCompleted={isCompleted}
        onGoHome={onGoHome}
      />

      {/* Hex A-F Mapping Strip */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-bold text-slate-800">
            Kamus Simbol Huruf Basis 16:
          </span>
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs tabular-nums">
            {HEX_MAP.map((item) => (
              <span
                key={item.hex}
                className="rounded border border-slate-200 bg-slate-50 px-2.5 py-1 text-slate-800"
              >
                <span className="font-bold text-sky-700">{item.hex}</span> ={' '}
                {item.dec}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Arah Konversi Bagian 3"
          className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'decToHex'}
            onClick={() => setMode('decToHex')}
            className={`rounded-md px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
              mode === 'decToHex'
                ? 'bg-white text-sky-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Desimal → Heksadesimal (÷ 16)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'hexToDec'}
            onClick={() => setMode('hexToDec')}
            className={`rounded-md px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
              mode === 'hexToDec'
                ? 'bg-white text-sky-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Heksadesimal → Desimal (Bobot 16ⁿ)
          </button>
        </div>
      </div>

      {mode === 'decToHex' ? (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Interactive Stage */}
          <div className="lg:col-span-7 space-y-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  Langkah Pembagian Berulang Basis 16
                </h2>
                <p className="text-xs text-slate-500">
                  Bagi desimal dengan 16. Jika sisa bagi 10–15, ubah menjadi huruf
                  A–F sebelum disusun dari bawah ke atas.
                </p>
              </div>
              <div className="text-right">
                <span className="text-xs text-slate-500">Hasil Heksadesimal</span>
                <p className="font-mono text-2xl font-bold text-sky-700 tabular-nums">
                  {decTrace.result}
                  <sub className="text-xs text-slate-500 ml-0.5">16</sub>
                </p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left font-mono text-sm tabular-nums border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-xs font-sans font-semibold text-slate-500">
                    <th className="py-2 pr-4">Langkah</th>
                    <th className="py-2 pr-4">Operasi Bagi 16</th>
                    <th className="py-2 pr-4">Hasil Bagi</th>
                    <th className="py-2 pr-4">Sisa Angka</th>
                    <th className="py-2 text-right">Simbol Heksa</th>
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
                        {step.dividend} ÷ 16
                      </td>
                      <td className="py-2.5 pr-4 font-semibold text-slate-900">
                        {step.quotient}
                      </td>
                      <td className="py-2.5 pr-4 text-slate-600">
                        {step.remainder}
                      </td>
                      <td className="py-2.5 text-right">
                        <span className="inline-block min-w-8 rounded border border-sky-200 bg-sky-50 px-2 py-0.5 text-center font-bold text-sky-800">
                          {step.remainderSymbol}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-semibold text-slate-700">
                Susun Simbol dari Bawah ke Atas:
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-2 font-mono text-base font-bold tabular-nums">
                {[...decTrace.steps].reverse().map((s, idx) => (
                  <span
                    key={idx}
                    className="rounded bg-sky-700 px-3 py-1 text-white"
                  >
                    {s.remainderSymbol}
                  </span>
                ))}
                <span className="ml-2 text-sm font-sans font-medium text-slate-600">
                  (Heksadesimal) = {decValue}
                  <sub>10</sub>
                </span>
              </div>
            </div>
          </div>

          {/* Control Deck */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5">
              <div>
                <label
                  htmlFor="dec-input-s3"
                  className="block text-sm font-bold text-slate-900"
                >
                  Atur Bilangan Desimal (0 – 4095)
                </label>
                <p className="mt-0.5 text-xs text-slate-500">
                  Nilai 255 adalah batas maksimum 1 byte (FF₁₆).
                </p>
              </div>

              <div className="flex items-center gap-3">
                <input
                  id="dec-input-s3"
                  type="number"
                  min={0}
                  max={4095}
                  value={decValue}
                  onChange={(e) => {
                    const num = Number(e.target.value);
                    if (!Number.isNaN(num)) {
                      setDecValue(Math.max(0, Math.min(4095, Math.floor(num))));
                    }
                  }}
                  className="w-28 rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 font-mono text-lg font-bold text-slate-900 tabular-nums focus:border-sky-600 focus:bg-white focus:outline-none"
                />
                <input
                  type="range"
                  min={0}
                  max={4095}
                  value={decValue}
                  aria-label="Penggeser nilai desimal 0 sampai 4095"
                  onChange={(e) => setDecValue(Number(e.target.value))}
                  className="w-full accent-sky-700 cursor-pointer"
                />
              </div>

              <div>
                <p className="text-xs font-medium text-slate-500 mb-2">
                  Contoh Uji Cepat:
                </p>
                <div className="flex flex-wrap gap-2">
                  {[42, 172, 255, 1024, 2748].map((preset) => (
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
                  Mengapa Pakai Huruf A–F?
                </p>
                <p>
                  Setiap digit harus menempati tepat satu kolom tempat. Jika angka
                  10 sampai 15 ditulis dua angka, kolomnya akan bercampur dengan
                  kolom berikutnya. Huruf A–F menjaga agar nilai 10–15 tetap
                  berukuran satu digit tunggal!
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
                  Uraian Bobot Pangkat 16 (Heksadesimal → Desimal)
                </h2>
                <p className="text-xs text-slate-500">
                  Ubah huruf A–F ke angka 10–15, lalu kalikan dengan bobot 16ⁿ dari
                  kanan (1, 16, 256, 4096).
                </p>
              </div>
              <div className="text-right">
                <span className="text-xs text-slate-500">Hasil Desimal</span>
                <p className="font-mono text-2xl font-bold text-emerald-700 tabular-nums">
                  {hexTrace.total}
                  <sub className="text-xs text-slate-500 ml-0.5">10</sub>
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {hexTrace.terms.map((term, idx) => (
                <div
                  key={idx}
                  className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-center"
                >
                  <p className="text-xs text-slate-500">
                    16<sup>{term.power}</sup> ({term.weight})
                  </p>
                  <p className="mt-1 font-mono text-2xl font-bold text-sky-700 tabular-nums">
                    {term.digit}
                    {term.digitValue >= 10 && (
                      <span className="ml-1 text-xs font-normal text-slate-500">
                        ({term.digitValue})
                      </span>
                    )}
                  </p>
                  <p className="mt-1.5 font-mono text-xs text-slate-700 tabular-nums">
                    {term.digitValue} × {term.weight} ={' '}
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
                {hexTrace.terms.map((t, i) => (
                  <React.Fragment key={i}>
                    <span className="rounded border border-slate-200 bg-white px-2.5 py-1 text-slate-800">
                      {t.product}
                    </span>
                    {i < hexTrace.terms.length - 1 && (
                      <span className="text-slate-400">+</span>
                    )}
                  </React.Fragment>
                ))}
                <span className="text-slate-500">=</span>
                <span className="rounded bg-emerald-700 px-3 py-1 font-bold text-white">
                  {hexTrace.total}
                </span>
              </div>
            </div>
          </div>

          {/* Control Deck */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5">
              <div>
                <label
                  htmlFor="hex-input-s3"
                  className="block text-sm font-bold text-slate-900"
                >
                  Ketik Bilangan Heksadesimal (0–9, A–F)
                </label>
                <p className="mt-0.5 text-xs text-slate-500">
                  Masukkan maksimal 4 digit heksadesimal.
                </p>
              </div>

              <input
                id="hex-input-s3"
                type="text"
                value={hexInput}
                onChange={(e) =>
                  setHexInput(
                    e.target.value
                      .toUpperCase()
                      .replace(/[^0-9A-F]/g, '')
                      .slice(0, 4)
                  )
                }
                placeholder="Contoh: 2A"
                className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 font-mono text-lg font-bold tracking-widest uppercase text-slate-900 focus:border-sky-600 focus:bg-white focus:outline-none"
              />

              <div>
                <p className="text-xs font-medium text-slate-500 mb-2">
                  Contoh Uji Cepat:
                </p>
                <div className="flex flex-wrap gap-2">
                  {['2A', 'AC', 'FF', '1F4'].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setHexInput(preset)}
                      className={`rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold tabular-nums transition-colors ${
                        hexInput === preset
                          ? 'border-sky-600 bg-sky-50 text-sky-800'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* STEM Real-World Simulator: RGB Digital Color Mixer */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2.5">
            <Palette className="h-5 w-5 text-sky-700" aria-hidden="true" />
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Eksplorasi STEM: Penerjemah Warna Piksel RGB ke Kode Heksadesimal
              </h2>
              <p className="text-xs text-slate-500">
                Setiap piksel layar menggabungkan nilai desimal Merah (R), Hijau
                (G), dan Biru (B) dari 0–255 menjadi 6 digit kode heksadesimal.
              </p>
            </div>
          </div>
          <div className="font-mono text-lg font-bold text-slate-900 tabular-nums">
            {rgbHexCode}
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center">
          <div className="md:col-span-4">
            <div
              className="h-32 w-full rounded-xl border border-slate-200 shadow-inner flex items-end p-3"
              style={{ backgroundColor: rgbHexCode }}
            >
              <span className="rounded bg-white/90 px-2.5 py-1 font-mono text-xs font-bold text-slate-900 tabular-nums">
                rgb({red}, {green}, {blue}) → {rgbHexCode}
              </span>
            </div>
          </div>

          <div className="md:col-span-8 space-y-3.5">
            {[
              {
                label: 'Merah (R)',
                value: red,
                setter: setRed,
                hex: toHex2(red),
                accent: 'accent-rose-600',
              },
              {
                label: 'Hijau (G)',
                value: green,
                setter: setGreen,
                hex: toHex2(green),
                accent: 'accent-emerald-600',
              },
              {
                label: 'Biru (B)',
                value: blue,
                setter: setBlue,
                hex: toHex2(blue),
                accent: 'accent-sky-600',
              },
            ].map((ch) => (
              <div
                key={ch.label}
                className="grid grid-cols-12 items-center gap-3 text-sm"
              >
                <span className="col-span-3 font-medium text-slate-700">
                  {ch.label}
                </span>
                <input
                  type="range"
                  min={0}
                  max={255}
                  value={ch.value}
                  aria-label={`Intensitas ${ch.label}`}
                  onChange={(e) => ch.setter(Number(e.target.value))}
                  className={`col-span-5 cursor-pointer ${ch.accent}`}
                />
                <span className="col-span-2 text-right font-mono text-xs font-semibold text-slate-700 tabular-nums">
                  {ch.value}
                  <sub>10</sub>
                </span>
                <span className="col-span-2 text-right font-mono text-sm font-bold text-sky-700 tabular-nums">
                  {ch.hex}
                  <sub>16</sub>
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PracticeBox
        questions={PRACTICE_BANKS.section3}
        isCompleted={isCompleted}
        onMarkCompleted={onMarkCompleted}
        onGoHome={onGoHome}
        onNextSection={onNextSection}
        nextSectionLabel="Lanjut ke Bagian 04"
      />
    </div>
  );
};
