import React, { useState } from 'react';
import { Grid } from 'lucide-react';
import { SectionBanner } from './SectionBanner';
import { PracticeBox } from './PracticeBox';
import {
  PRACTICE_BANKS,
  binaryToHexNibbleSteps,
  hexToBinaryNibbleSteps,
} from '../utils/conversions';

interface Section4Props {
  isCompleted: boolean;
  onMarkCompleted: () => void;
  onGoHome: () => void;
  onNextSection: () => void;
}

const NIBBLE_TABLE = Array.from({ length: 16 }, (_, i) => ({
  dec: i,
  bin: i.toString(2).padStart(4, '0'),
  hex: i.toString(16).toUpperCase(),
}));

export const Section4BinHex: React.FC<Section4Props> = ({
  isCompleted,
  onMarkCompleted,
  onGoHome,
  onNextSection,
}) => {
  const [mode, setMode] = useState<'binToHex' | 'hexToBin'>('binToHex');
  const [binInput, setBinInput] = useState<string>('11010110');
  const [hexInput, setHexInput] = useState<string>('3F');

  const cleanBin = binInput.replace(/[^01]/g, '').slice(0, 16) || '0';
  const binToHexTrace = binaryToHexNibbleSteps(cleanBin);

  const cleanHex =
    hexInput
      .toUpperCase()
      .replace(/[^0-9A-F]/g, '')
      .slice(0, 4) || '0';
  const hexToBinTrace = hexToBinaryNibbleSteps(cleanHex);

  return (
    <div className="space-y-8">
      <SectionBanner
        kicker="Bagian 04 · Kompresi Notasi Bit Mikroprosesor 4-Bit (Basis 2 ↔ Basis 16)"
        title="04. Konversi Biner ke Heksadesimal dan Sebaliknya"
        description="Karena 16 = 2⁴, setiap 1 digit heksadesimal tepat mewakili 4 bit biner (disebut 1 nibble). Kamu dapat mengonversi biner dan heksadesimal secara langsung tanpa perlu mengubahnya ke desimal terlebih dahulu."
        isCompleted={isCompleted}
        onGoHome={onGoHome}
      />

      {/* Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Arah Konversi Bagian 4"
          className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'binToHex'}
            onClick={() => setMode('binToHex')}
            className={`rounded-md px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
              mode === 'binToHex'
                ? 'bg-white text-sky-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Biner → Heksadesimal (Kelompok 4-Bit)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'hexToBin'}
            onClick={() => setMode('hexToBin')}
            className={`rounded-md px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
              mode === 'hexToBin'
                ? 'bg-white text-sky-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Heksadesimal → Biner (Pecah ke 4-Bit)
          </button>
        </div>
      </div>

      {mode === 'binToHex' ? (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Interactive Nibble Grouping Stage */}
          <div className="lg:col-span-7 space-y-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  Pemecah Nibble 4-Bit (Dari Kanan ke Kiri)
                </h2>
                <p className="text-xs text-slate-500">
                  Kelompokkan bit 4 demi 4 dari kanan. Jika grup paling kiri kurang
                  dari 4 bit, tambahkan angka 0 di depannya.
                </p>
              </div>
              <div className="text-right">
                <span className="text-xs text-slate-500">Hasil Heksadesimal</span>
                <p className="font-mono text-2xl font-bold text-sky-700 tabular-nums">
                  {binToHexTrace.hexResult}
                  <sub className="text-xs text-slate-500 ml-0.5">16</sub>
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {binToHexTrace.groups.map((grp, idx) => (
                <div
                  key={idx}
                  className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-center"
                >
                  <p className="text-xs font-medium text-slate-500">
                    Nibble {idx + 1}
                  </p>
                  <p className="mt-1.5 font-mono text-lg font-bold tracking-widest text-slate-900 tabular-nums">
                    {grp.paddedBits}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-slate-500 tabular-nums">
                    Bobot 8·4·2·1 = {grp.decimalValue}
                  </p>
                  <div className="mt-2.5 inline-block rounded bg-sky-700 px-3 py-1 font-mono text-lg font-bold text-white">
                    {grp.hexDigit}
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-semibold text-slate-700">
                Penggabungan Digit Heksadesimal:
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-2 font-mono text-base font-bold tabular-nums">
                {binToHexTrace.groups.map((g, i) => (
                  <span
                    key={i}
                    className="rounded border border-sky-200 bg-white px-2.5 py-1 text-sky-800"
                  >
                    {g.paddedBits} → {g.hexDigit}
                  </span>
                ))}
                <span className="ml-1 text-slate-500">=</span>
                <span className="rounded bg-sky-700 px-3 py-1 text-white">
                  {binToHexTrace.hexResult}
                  <sub className="text-xs ml-0.5">16</sub>
                </span>
              </div>
            </div>
          </div>

          {/* Control Deck */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5">
              <div>
                <label
                  htmlFor="bin-input-s4"
                  className="block text-sm font-bold text-slate-900"
                >
                  Ketik Deretan Biner (Maks. 16 Bit)
                </label>
                <p className="mt-0.5 text-xs text-slate-500">
                  Hanya menerima digit 0 dan 1.
                </p>
              </div>

              <input
                id="bin-input-s4"
                type="text"
                value={binInput}
                onChange={(e) =>
                  setBinInput(e.target.value.replace(/[^01]/g, '').slice(0, 16))
                }
                placeholder="Contoh: 11010110"
                className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 font-mono text-lg font-bold tracking-widest text-slate-900 focus:border-sky-600 focus:bg-white focus:outline-none"
              />

              <div>
                <p className="text-xs font-medium text-slate-500 mb-2">
                  Contoh Uji Cepat:
                </p>
                <div className="flex flex-wrap gap-2">
                  {['11010110', '10111100', '101011', '111100001010'].map(
                    (preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setBinInput(preset)}
                        className={`rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold tabular-nums transition-colors ${
                          binInput === preset
                            ? 'border-sky-600 bg-sky-50 text-sky-800'
                            : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        {preset}
                      </button>
                    )
                  )}
                </div>
              </div>

              <div className="border-t border-slate-100 pt-4 text-sm text-slate-600 leading-relaxed space-y-2">
                <p className="font-semibold text-slate-900">
                  Trik Cepat Bobot 8-4-2-1:
                </p>
                <p>
                  Pada tiap kelompok 4 bit, jumlahkan saja angka{' '}
                  <span className="font-mono font-semibold">8, 4, 2, 1</span> di
                  posisi yang bernilai <span className="font-mono font-bold">1</span>.
                  Misalnya <span className="font-mono font-semibold">1101</span>{' '}
                  berarti <span className="font-mono">8+4+0+1 = 13 (D)</span>.
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Interactive Hex-to-4-Bit Stage */}
          <div className="lg:col-span-7 space-y-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  Ekspansi Digit Heksadesimal ke Blok 4-Bit
                </h2>
                <p className="text-xs text-slate-500">
                  Setiap 1 simbol heksadesimal selalu diterjemahkan menjadi tepat 4
                  bit biner.
                </p>
              </div>
              <div className="text-right">
                <span className="text-xs text-slate-500">Hasil Biner</span>
                <p className="font-mono text-xl font-bold text-emerald-700 tabular-nums">
                  {hexToBinTrace.binaryResult}
                  <sub className="text-xs text-slate-500 ml-0.5">2</sub>
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {hexToBinTrace.groups.map((grp, idx) => (
                <div
                  key={idx}
                  className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-center"
                >
                  <p className="text-xs font-medium text-slate-500">
                    Digit ke-{idx + 1}
                  </p>
                  <div className="mt-1.5 inline-block rounded bg-slate-900 px-3 py-1 font-mono text-xl font-bold text-white">
                    {grp.hexDigit}
                  </div>
                  <p className="mt-1.5 text-xs text-slate-500">
                    Nilai = {grp.decimalValue}
                  </p>
                  <p className="mt-2 rounded border border-emerald-200 bg-emerald-50 py-1 font-mono text-base font-bold tracking-widest text-emerald-800 tabular-nums">
                    {grp.paddedBits}
                  </p>
                </div>
              ))}
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-1.5">
              <p className="text-xs font-semibold text-slate-700">
                Gabungan Biner Lengkap (4-bit per digit):
              </p>
              <p className="font-mono text-base font-bold tracking-wider text-slate-900 tabular-nums">
                {hexToBinTrace.groups.map((g) => g.paddedBits).join(' ')}
              </p>
              <p className="text-xs text-slate-500">
                Tanpa angka nol di paling depan:{' '}
                <span className="font-mono font-semibold text-emerald-800">
                  {hexToBinTrace.binaryResult}₂
                </span>
              </p>
            </div>
          </div>

          {/* Control Deck */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5">
              <div>
                <label
                  htmlFor="hex-input-s4"
                  className="block text-sm font-bold text-slate-900"
                >
                  Ketik Bilangan Heksadesimal (Maks. 4 Digit)
                </label>
                <p className="mt-0.5 text-xs text-slate-500">
                  Gunakan simbol 0–9 dan A–F.
                </p>
              </div>

              <input
                id="hex-input-s4"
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
                placeholder="Contoh: 3F"
                className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 font-mono text-lg font-bold tracking-widest uppercase text-slate-900 focus:border-sky-600 focus:bg-white focus:outline-none"
              />

              <div>
                <p className="text-xs font-medium text-slate-500 mb-2">
                  Contoh Uji Cepat:
                </p>
                <div className="flex flex-wrap gap-2">
                  {['3F', 'C5', 'A9', 'F0E'].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setHexInput(preset)}
                      className={`rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold tabular-nums transition-colors ${
                        hexInput === preset
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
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

      {/* Quick 4-bit Nibble Reference Matrix */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
          <Grid className="h-4 w-4 text-sky-700" aria-hidden="true" />
          <h3 className="text-sm font-bold text-slate-900">
            Tabel Referensi Cepat Nibble 4-Bit (0–F)
          </h3>
        </div>
        <div className="mt-4 grid grid-cols-4 gap-2 sm:grid-cols-8">
          {NIBBLE_TABLE.map((row) => (
            <div
              key={row.hex}
              className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 text-center font-mono tabular-nums"
            >
              <div className="text-sm font-bold text-sky-700">{row.hex}</div>
              <div className="text-xs font-semibold text-slate-800">
                {row.bin}
              </div>
              <div className="text-[11px] text-slate-500">{row.dec}₁₀</div>
            </div>
          ))}
        </div>
      </section>

      <PracticeBox
        questions={PRACTICE_BANKS.section4}
        isCompleted={isCompleted}
        onMarkCompleted={onMarkCompleted}
        onGoHome={onGoHome}
        onNextSection={onNextSection}
        nextSectionLabel="Buka Penutup &amp; Evaluasi"
      />
    </div>
  );
};
