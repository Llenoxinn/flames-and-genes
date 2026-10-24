import type { FlamesLetter } from '../lib/flames';

export interface FlamesPreset {
  readonly label: string;
  readonly firstName: string;
  readonly secondName: string;
  readonly caption: string;
}

export interface GenesPreset {
  readonly label: string;
  readonly mainSequence: string;
  readonly targetGene: string;
  readonly caption: string;
}

export interface FlamesKeyEntry {
  readonly letter: FlamesLetter;
  readonly modulo: number;
  readonly title: string;
  readonly note: string;
}

export const FLAMES_PRESETS: readonly FlamesPreset[] = [
  {
    label: 'Juan & Maria',
    firstName: 'Juan Dela Cruz',
    secondName: 'Maria Clara',
    caption: 'Spaces ignored, 13 shared letters',
  },
  {
    label: 'Mina & Niko',
    firstName: 'Mina',
    secondName: 'Niko',
    caption: 'Balanced 2 + 2 match lands on MARRIED',
  },
  {
    label: 'Lakas & Sinta',
    firstName: 'Lakas',
    secondName: 'Sinta',
    caption: '3 + 2 shared count lands on ENGAGED',
  },
  {
    label: 'Bituin & Tala',
    firstName: 'Bituin',
    secondName: 'Tala',
    caption: 'Single shared T on each side lands on LOVERS',
  },
  {
    label: 'Zero Spark',
    firstName: 'ABC',
    secondName: 'XYZ',
    caption: 'Triggers the exact three-line zero-match verdict',
  },
];

export const GENES_PRESETS: readonly GenesPreset[] = [
  {
    label: 'Poly-A Overlap',
    mainSequence: 'AAAAAA',
    targetGene: 'AA',
    caption: '5 overlapping matches at indices 0 1 2 3 4',
  },
  {
    label: 'Start Codon',
    mainSequence: 'ATGCGATGCGA',
    targetGene: 'ATG',
    caption: 'Finds both ATG motifs at 0 and 5',
  },
  {
    label: 'Tandem Repeat',
    mainSequence: 'CAGCAGCAGTAGCAG',
    targetGene: 'CAGCAG',
    caption: 'Overlapping 6-base repeat at 0 and 3',
  },
  {
    label: 'Case Miss',
    mainSequence: 'GATTACA',
    targetGene: 'at',
    caption: 'Exact C comparison returns NO',
  },
];

export const FLAMES_KEY_ENTRIES: readonly FlamesKeyEntry[] = [
  { letter: 'F', modulo: 1, title: 'FRIENDS', note: 'Remainder 1' },
  { letter: 'L', modulo: 2, title: 'LOVERS', note: 'Remainder 2' },
  { letter: 'A', modulo: 3, title: 'ACCEPT', note: 'Remainder 3 (ACCEPT their fate)' },
  { letter: 'M', modulo: 4, title: 'MARRIED', note: 'Remainder 4' },
  { letter: 'E', modulo: 5, title: 'ENGAGED', note: 'Remainder 5 (schoolyard variant)' },
  { letter: 'S', modulo: 6, title: 'SWEETHEARTS', note: 'Remainder 0 remaps to 6' },
];

export const MAIN_C_EXCERPTS = [
  {
    id: 'mode-select',
    heading: 'Mode prompt loop',
    code: `printf("Select mode (1 = FLAMES, 2 = Substring Finder): ");
scanf("%d", &Dashin);`,
    summary: 'Asks which mode to run on every test case inside the outer loop.',
  },
  {
    id: 'flames-crush',
    heading: 'Shared-letter & stamping',
    code: `if (peekk == lowerplease_1) ftir_a[l] = '&';
total_crushed = crushed_1 + crushed_2;
out_it_out = total_crushed % 6;
if (out_it_out == 0) out_it_out = 6;`,
    summary:
      'Stamps all occurrences of every shared non-space letter in both names, then computes three modulo-6 verdicts.',
  },
  {
    id: 'genes-scan',
    heading: 'Overlapping substring scan',
    code: `for (int i = 0; i <= len1 - len2; i++) {
  if (akopaba) index[burn++] = i;
}`,
    summary:
      'Steps one character at a time with exact case sensitivity, recording every 0-based start offset.',
  },
] as const;
