export type ViewId =
  | 'home'
  | 'section1'
  | 'section2'
  | 'section3'
  | 'section4'
  | 'closing';

export type SectionId = 'section1' | 'section2' | 'section3' | 'section4';

export interface SectionMeta {
  id: SectionId;
  number: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  stemContext: string;
  bases: string;
}

export interface DivisionStep {
  dividend: number;
  divisor: number;
  quotient: number;
  remainder: number;
  remainderSymbol: string;
}

export interface PositionalTerm {
  digit: string;
  digitValue: number;
  base: number;
  power: number;
  weight: number;
  product: number;
}

export interface NibbleGroup {
  bits: string;
  paddedBits: string;
  decimalValue: number;
  hexDigit: string;
}

export interface PracticeQuestion {
  id: string;
  prompt: string;
  hint: string;
  expectedAnswer: string;
  normalizeMode: 'numeric' | 'binary' | 'octal' | 'hex';
  explanation: string;
  stemStory?: string;
}

export interface QuizQuestion {
  id: string;
  topic: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}
