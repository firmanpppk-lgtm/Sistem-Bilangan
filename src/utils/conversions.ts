import {
  DivisionStep,
  NibbleGroup,
  PositionalTerm,
  PracticeQuestion,
  QuizQuestion,
  SectionMeta,
} from '../types';

export const SECTIONS_META: SectionMeta[] = [
  {
    id: 'section1',
    number: '01',
    title: 'Konversi Desimal ke Biner dan Sebaliknya',
    shortTitle: 'Desimal ↔ Biner',
    subtitle: 'Simulasi sakelar bit ON/OFF dan pembagian berulang basis 2.',
    stemContext: 'Logika Sirkuit & Sakelar Transistor (Basis 10 ↔ Basis 2)',
    bases: 'Basis 10 ↔ Basis 2',
  },
  {
    id: 'section2',
    number: '02',
    title: 'Konversi Desimal ke Oktal dan Sebaliknya',
    shortTitle: 'Desimal ↔ Oktal',
    subtitle: 'Pengelompokan 3-bit, pembagian berulang basis 8, dan bobot pangkat 8.',
    stemContext: 'Izin Berkas Sistem Operasi & Pengalamatan Oktal (Basis 10 ↔ Basis 8)',
    bases: 'Basis 10 ↔ Basis 8',
  },
  {
    id: 'section3',
    number: '03',
    title: 'Konversi Desimal ke Heksadesimal dan Sebaliknya',
    shortTitle: 'Desimal ↔ Heksadesimal',
    subtitle: 'Simulasi warna digital RGB (0–255), simbol A–F, dan pembagian basis 16.',
    stemContext: 'Kode Warna Web RGB & Alamat Memori Komputer (Basis 10 ↔ Basis 16)',
    bases: 'Basis 10 ↔ Basis 16',
  },
  {
    id: 'section4',
    number: '04',
    title: 'Konversi Biner ke Heksadesimal dan Sebaliknya',
    shortTitle: 'Biner ↔ Heksadesimal',
    subtitle: 'Jembatan cepat pengelompokan 4-bit (nibble) tanpa melewati desimal.',
    stemContext: 'Kompresi Notasi Bit Mikroprosesor 4-Bit (Basis 2 ↔ Basis 16)',
    bases: 'Basis 2 ↔ Basis 16',
  },
];

const HEX_DIGITS = '0123456789ABCDEF';

export function digitToSymbol(val: number): string {
  return HEX_DIGITS[val] ?? String(val);
}

export function symbolToDigit(ch: string): number {
  const idx = HEX_DIGITS.indexOf(ch.toUpperCase());
  return idx;
}

export function decimalToBaseSteps(
  value: number,
  base: 2 | 8 | 16
): { result: string; steps: DivisionStep[] } {
  const n = Math.max(0, Math.floor(value));
  if (n === 0) {
    return {
      result: '0',
      steps: [
        {
          dividend: 0,
          divisor: base,
          quotient: 0,
          remainder: 0,
          remainderSymbol: '0',
        },
      ],
    };
  }

  const steps: DivisionStep[] = [];
  let current = n;
  while (current > 0) {
    const quotient = Math.floor(current / base);
    const remainder = current % base;
    steps.push({
      dividend: current,
      divisor: base,
      quotient,
      remainder,
      remainderSymbol: digitToSymbol(remainder),
    });
    current = quotient;
  }

  const result = steps
    .map((s) => s.remainderSymbol)
    .reverse()
    .join('');

  return { result, steps };
}

export function baseToDecimalSteps(
  rawInput: string,
  base: 2 | 8 | 16
): { valid: boolean; total: number; terms: PositionalTerm[]; cleanInput: string } {
  const clean = rawInput.trim().toUpperCase().replace(/^0+(?=[0-9A-F])/, '') || '0';
  const validRegex =
    base === 2 ? /^[01]+$/ : base === 8 ? /^[0-7]+$/ : /^[0-9A-F]+$/;

  if (!validRegex.test(clean)) {
    return { valid: false, total: 0, terms: [], cleanInput: clean };
  }

  const chars = clean.split('');
  const len = chars.length;
  const terms: PositionalTerm[] = chars.map((ch, idx) => {
    const power = len - 1 - idx;
    const digitValue = symbolToDigit(ch);
    const weight = Math.pow(base, power);
    const product = digitValue * weight;
    return {
      digit: ch,
      digitValue,
      base,
      power,
      weight,
      product,
    };
  });

  const total = terms.reduce((acc, t) => acc + t.product, 0);
  return { valid: true, total, terms, cleanInput: clean };
}

export function binaryToHexNibbleSteps(rawBinary: string): {
  valid: boolean;
  cleanBinary: string;
  paddedBinary: string;
  groups: NibbleGroup[];
  hexResult: string;
} {
  const clean = rawBinary.trim().replace(/\s+/g, '');
  if (!/^[01]+$/.test(clean)) {
    return {
      valid: false,
      cleanBinary: clean,
      paddedBinary: '',
      groups: [],
      hexResult: '',
    };
  }

  const remainderLen = clean.length % 4;
  const padCount = remainderLen === 0 ? 0 : 4 - remainderLen;
  const paddedBinary = '0'.repeat(padCount) + clean;

  const groups: NibbleGroup[] = [];
  for (let i = 0; i < paddedBinary.length; i += 4) {
    const chunk = paddedBinary.slice(i, i + 4);
    const dec = parseInt(chunk, 2);
    const hexDigit = digitToSymbol(dec);
    const origStart = i - padCount;
    const origBits =
      origStart < 0 ? clean.slice(0, 4 + origStart) : clean.slice(origStart, origStart + 4);
    groups.push({
      bits: origBits || chunk,
      paddedBits: chunk,
      decimalValue: dec,
      hexDigit,
    });
  }

  const rawHex = groups.map((g) => g.hexDigit).join('');
  const hexResult = rawHex.replace(/^0+(?=[0-9A-F])/, '') || '0';

  return {
    valid: true,
    cleanBinary: clean,
    paddedBinary,
    groups,
    hexResult,
  };
}

export function hexToBinaryNibbleSteps(rawHex: string): {
  valid: boolean;
  cleanHex: string;
  groups: NibbleGroup[];
  binaryResult: string;
  paddedBinaryResult: string;
} {
  const clean = rawHex.trim().toUpperCase().replace(/\s+/g, '');
  if (!/^[0-9A-F]+$/.test(clean)) {
    return {
      valid: false,
      cleanHex: clean,
      groups: [],
      binaryResult: '',
      paddedBinaryResult: '',
    };
  }

  const groups: NibbleGroup[] = clean.split('').map((ch) => {
    const dec = symbolToDigit(ch);
    const paddedBits = dec.toString(2).padStart(4, '0');
    return {
      bits: paddedBits,
      paddedBits,
      decimalValue: dec,
      hexDigit: ch,
    };
  });

  const paddedBinaryResult = groups.map((g) => g.paddedBits).join('');
  const binaryResult = paddedBinaryResult.replace(/^0+(?=[01])/, '') || '0';

  return {
    valid: true,
    cleanHex: clean,
    groups,
    binaryResult,
    paddedBinaryResult,
  };
}

export function normalizeAnswer(
  input: string,
  mode: PracticeQuestion['normalizeMode']
): string {
  const trimmed = input.trim().toUpperCase().replace(/\s+/g, '');
  if (!trimmed) return '';
  if (mode === 'binary') {
    return trimmed.replace(/^0+(?=[01])/, '') || '0';
  }
  if (mode === 'octal') {
    return trimmed.replace(/^0+(?=[0-7])/, '') || '0';
  }
  if (mode === 'hex') {
    return trimmed.replace(/^0+(?=[0-9A-F])/, '') || '0';
  }
  return trimmed.replace(/^0+(?=\d)/, '') || '0';
}

export const PRACTICE_BANKS: Record<string, PracticeQuestion[]> = {
  section1: [
    {
      id: 's1-q1',
      stemStory: 'Sensor suhu mikrokontroler mencatat nilai desimal 25.',
      prompt: 'Ubahlah bilangan desimal 25 menjadi bilangan biner!',
      hint: 'Bagi 25 dengan 2 berulang kali dan catat sisa baginya dari bawah ke atas (atau nyalakan sakelar bobot 16 + 8 + 1).',
      expectedAnswer: '11001',
      normalizeMode: 'binary',
      explanation: '25 = 16 + 8 + 1 = (1×2⁴) + (1×2³) + (0×2²) + (0×2¹) + (1×2⁰) = 11001₂.',
    },
    {
      id: 's1-q2',
      stemStory: 'Sebuah register 8-bit menerima sinyal biner 101100.',
      prompt: 'Ubahlah bilangan biner 101100 menjadi bilangan desimal!',
      hint: 'Kalikan tiap bit dengan bobot pangkat 2 dari kanan (1, 2, 4, 8, 16, 32) lalu jumlahkan yang bernilai 1.',
      expectedAnswer: '44',
      normalizeMode: 'numeric',
      explanation: '101100₂ = (1×32) + (0×16) + (1×8) + (1×4) + (0×2) + (0×1) = 32 + 8 + 4 = 44₁₀.',
    },
    {
      id: 's1-q3',
      stemStory: 'Kecerahan lampu LED pintar diatur pada level desimal 42.',
      prompt: 'Berapakah representasi biner dari desimal 42?',
      hint: '42 ÷ 2 = 21 sisa 0, 21 ÷ 2 = 10 sisa 1, lanjutkan hingga hasil bagi 0.',
      expectedAnswer: '101010',
      normalizeMode: 'binary',
      explanation: '42 = 32 + 8 + 2 = (1×2⁵) + (0×2⁴) + (1×2³) + (0×2²) + (1×2¹) + (0×2⁰) = 101010₂.',
    },
  ],
  section2: [
    {
      id: 's2-q1',
      stemStory: 'Sistem manajemen berkas mencatat kode desimal 83.',
      prompt: 'Ubahlah bilangan desimal 83 menjadi bilangan oktal (basis 8)!',
      hint: '83 ÷ 8 = 10 sisa 3, lalu 10 ÷ 8 = 1 sisa 2, dan 1 ÷ 8 = 0 sisa 1. Baca sisa dari bawah ke atas.',
      expectedAnswer: '123',
      normalizeMode: 'octal',
      explanation: '83 ÷ 8 = 10 sisa 3; 10 ÷ 8 = 1 sisa 2; 1 ÷ 8 = 0 sisa 1 → dibaca dari bawah: 123₈.',
    },
    {
      id: 's2-q2',
      stemStory: 'Izin akses folder pada server tertulis dalam kode oktal 75.',
      prompt: 'Ubahlah bilangan oktal 75₈ menjadi bilangan desimal!',
      hint: 'Digit pertama bernilai bobot 8¹ (8) dan digit kedua bernilai bobot 8⁰ (1).',
      expectedAnswer: '61',
      normalizeMode: 'numeric',
      explanation: '75₈ = (7 × 8¹) + (5 × 8⁰) = (7 × 8) + (5 × 1) = 56 + 5 = 61₁₀.',
    },
    {
      id: 's2-q3',
      stemStory: 'Sebuah perangkat menyimpan kapasitas blok desimal 64.',
      prompt: 'Ubahlah bilangan desimal 64 menjadi bilangan oktal!',
      hint: '64 = 1 × 8² + 0 × 8¹ + 0 × 8⁰.',
      expectedAnswer: '100',
      normalizeMode: 'octal',
      explanation: '64 ÷ 8 = 8 sisa 0; 8 ÷ 8 = 1 sisa 0; 1 ÷ 8 = 0 sisa 1 → hasilnya 100₈.',
    },
  ],
  section3: [
    {
      id: 's3-q1',
      stemStory: 'Desainer web ingin mengubah intensitas warna merah RGB bernilai desimal 255.',
      prompt: 'Ubahlah bilangan desimal 255 menjadi bilangan heksadesimal!',
      hint: '255 ÷ 16 = 15 sisa 15. Ingat bahwa angka 15 pada heksadesimal ditulis dengan huruf F.',
      expectedAnswer: 'FF',
      normalizeMode: 'hex',
      explanation: '255 ÷ 16 = 15 (sisa 15 = F), 15 ÷ 16 = 0 (sisa 15 = F) → hasilnya FF₁₆.',
    },
    {
      id: 's3-q2',
      stemStory: 'Alamat memori mikroprosesor menunjukkan kode heksadesimal 2A.',
      prompt: 'Ubahlah bilangan heksadesimal 2A₁₆ menjadi bilangan desimal!',
      hint: 'Ingat huruf A = 10. Hitung (2 × 16¹) + (10 × 16⁰).',
      expectedAnswer: '42',
      normalizeMode: 'numeric',
      explanation: '2A₁₆ = (2 × 16) + (10 × 1) = 32 + 10 = 42₁₀.',
    },
    {
      id: 's3-q3',
      stemStory: 'Kanal warna biru pada piksel layar bernilai desimal 172.',
      prompt: 'Ubahlah bilangan desimal 172 menjadi heksadesimal!',
      hint: '172 ÷ 16 = 10 sisa 12. Dalam heksadesimal, 10 = A dan 12 = C.',
      expectedAnswer: 'AC',
      normalizeMode: 'hex',
      explanation: '172 ÷ 16 = 10 sisa 12 (C); 10 ÷ 16 = 0 sisa 10 (A) → dibaca dari bawah: AC₁₆.',
    },
  ],
  section4: [
    {
      id: 's4-q1',
      stemStory: 'Paket data jaringan masuk dalam bentuk 8-bit biner: 11010110.',
      prompt: 'Ubahlah biner 11010110 menjadi heksadesimal menggunakan pengelompokan 4-bit!',
      hint: 'Pisahkan menjadi dua nibble: 1101 (13 = D) dan 0110 (6).',
      expectedAnswer: 'D6',
      normalizeMode: 'hex',
      explanation: '1101₂ = 8+4+1 = 13 (D), dan 0110₂ = 4+2 = 6 → digabung menjadi D6₁₆.',
    },
    {
      id: 's4-q2',
      stemStory: 'Kode warna perangkat keras tertulis dalam heksadesimal 3F.',
      prompt: 'Ubahlah heksadesimal 3F₁₆ menjadi bilangan biner (tanpa angka nol di depan tidak wajib, atau 8-bit penuh)!',
      hint: '3 = 0011 dan F (15) = 1111. Gabungkan kedua kelompok 4-bit tersebut.',
      expectedAnswer: '111111',
      normalizeMode: 'binary',
      explanation: '3₁₆ = 0011₂ dan F₁₆ = 1111₂ → digabung 00111111₂ (atau 111111₂).',
    },
    {
      id: 's4-q3',
      stemStory: 'Sensor kamera mengirim frame biner 10111100.',
      prompt: 'Ubahlah biner 10111100 menjadi heksadesimal!',
      hint: 'Kelompokkan menjadi 1011 dan 1100. 1011 = 11 (B), 1100 = 12 (C).',
      expectedAnswer: 'BC',
      normalizeMode: 'hex',
      explanation: '1011₂ = 8+2+1 = 11 (B) dan 1100₂ = 8+4 = 12 (C) → hasilnya BC₁₆.',
    },
  ],
};

export const FINAL_QUIZ: QuizQuestion[] = [
  {
    id: 'fq-1',
    topic: 'Desimal ↔ Biner',
    question: 'Sebuah sakelar memori menyimpan angka desimal 19. Bagaimana penulisan bilangan tersebut dalam basis biner?',
    options: ['10011', '10101', '11001', '10010'],
    correctIndex: 0,
    explanation: '19 = 16 + 2 + 1 = (1×2⁴) + (0×2³) + (0×2²) + (1×2¹) + (1×2⁰) = 10011₂.',
  },
  {
    id: 'fq-2',
    topic: 'Desimal ↔ Oktal',
    question: 'Hasil konversi dari bilangan oktal 64₈ ke dalam sistem bilangan desimal adalah...',
    options: ['48', '52', '56', '60'],
    correctIndex: 1,
    explanation: '64₈ = (6 × 8¹) + (4 × 8⁰) = 48 + 4 = 52₁₀.',
  },
  {
    id: 'fq-3',
    topic: 'Desimal ↔ Heksadesimal',
    question: 'Bilangan desimal 186 jika dikonversi ke dalam bilangan heksadesimal (basis 16) menjadi...',
    options: ['B8', 'BA', 'AB', 'CA'],
    correctIndex: 1,
    explanation: '186 ÷ 16 = 11 sisa 10. Angka 11 = B dan 10 = A, sehingga hasilnya BA₁₆.',
  },
  {
    id: 'fq-4',
    topic: 'Biner ↔ Heksadesimal',
    question: 'Dengan mengelompokkan 4-bit (nibble), berapakah nilai heksadesimal dari biner 10101111₂?',
    options: ['AF', '9F', 'AE', 'BF'],
    correctIndex: 0,
    explanation: '1010₂ = 10 (A) dan 1111₂ = 15 (F), sehingga 10101111₂ = AF₁₆.',
  },
  {
    id: 'fq-5',
    topic: 'Biner ↔ Heksadesimal',
    question: 'Jika sebuah alamat memori tertulis C5₁₆, maka susunan 8-bit binernya yang tepat adalah...',
    options: ['11000101', '10110101', '11010101', '11001010'],
    correctIndex: 0,
    explanation: 'C (12) = 1100₂ dan 5 = 0101₂. Digabungkan menjadi 11000101₂.',
  },
];
