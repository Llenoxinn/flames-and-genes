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

export interface FlamesAccordionItem {
  readonly letter: FlamesLetter;
  readonly modulo: number;
  readonly title: string;
  readonly tagalogSubtitle: string;
  readonly description: string;
  readonly accentHex: string;
  readonly ditherPattern: 'cross' | 'diag' | 'grid' | 'weave' | 'dots' | 'bars';
}

export interface SlumbookNote {
  readonly id: string;
  readonly author: string;
  readonly section: string;
  readonly quote: string;
  readonly modeTag: 'FLAMES' | 'GENES';
  readonly verdict: string;
  readonly accentHex: string;
}

export const FLAMES_PRESETS: readonly FlamesPreset[] = [
  {
    label: 'Juan & Maria',
    firstName: 'Juan Dela Cruz',
    secondName: 'Maria Clara',
    caption: 'Classic Pinoy duo -- spaces ignored, 13 shared letters',
  },
  {
    label: 'Mina & Niko',
    firstName: 'Mina',
    secondName: 'Niko',
    caption: 'Balanced 2 + 2 match -- straight to MARRIED',
  },
  {
    label: 'Lakas & Sinta',
    firstName: 'Lakas',
    secondName: 'Sinta',
    caption: '3 + 2 shared count -- ENGAGED verdict',
  },
  {
    label: 'Bituin & Tala',
    firstName: 'Bituin',
    secondName: 'Tala',
    caption: 'Single shared T on each side -- LOVERS',
  },
  {
    label: 'Zero Spark',
    firstName: 'ABC',
    secondName: 'XYZ',
    caption: 'Triggers the exact three-line zero-match roast',
  },
];

export const GENES_PRESETS: readonly GenesPreset[] = [
  {
    label: 'Overlapping Poly-A',
    mainSequence: 'AAAAAA',
    targetGene: 'AA',
    caption: '5 overlapping matches at indices 0 1 2 3 4',
  },
  {
    label: 'Start Codon Scan',
    mainSequence: 'ATGCGATGCGA',
    targetGene: 'ATG',
    caption: 'Finds both ATG motifs at 0 and 5',
  },
  {
    label: 'Tandem Repeat',
    mainSequence: 'CAGCAGCAGTAGCAG',
    targetGene: 'CAGCAG',
    caption: 'Overlapping 6-base repeat at indices 0 and 3',
  },
  {
    label: 'Case-Sensitive Check',
    mainSequence: 'GATTACA',
    targetGene: 'at',
    caption: 'Exact C char comparison returns NO',
  },
];

export const FLAMES_ACCORDION_ITEMS: readonly FlamesAccordionItem[] = [
  {
    letter: 'F',
    modulo: 1,
    title: 'FRIENDS',
    tagalogSubtitle: 'Tropa hanggang finals',
    description:
      'Remainder 1 in Main.c. Shared notes in the back of a Cattleya filler, jeepney rides after lab, and zero awkwardness.',
    accentHex: '#F5B700',
    ditherPattern: 'dots',
  },
  {
    letter: 'L',
    modulo: 2,
    title: 'LOVERS',
    tagalogSubtitle: 'Kilig sa likod ng klase',
    description:
      'Remainder 2. The classic classroom rumor mill result -- scribbled in red ballpen before the professor notices.',
    accentHex: '#FF4D3D',
    ditherPattern: 'cross',
  },
  {
    letter: 'A',
    modulo: 3,
    title: 'ACCEPT',
    tagalogSubtitle: 'Tanggap ang tadhana',
    description:
      'Remainder 3. Unlike generic web calculators that use Affection, this freshman MP prints ACCEPT their fate, whatever it is.',
    accentHex: '#F28B30',
    ditherPattern: 'diag',
  },
  {
    letter: 'M',
    modulo: 4,
    title: 'MARRIED',
    tagalogSubtitle: 'Diretso simbahan',
    description:
      'Remainder 4. The entire row erupts when the shared letter count lands cleanly on four.',
    accentHex: '#FF6B8B',
    ditherPattern: 'weave',
  },
  {
    letter: 'E',
    modulo: 5,
    title: 'ENGAGED',
    tagalogSubtitle: 'May pangako na',
    description:
      'Remainder 5. Another signature Philippine schoolyard twist in Main.c: E stands for ENGAGED instead of Enemies.',
    accentHex: '#C792EA',
    ditherPattern: 'grid',
  },
  {
    letter: 'S',
    modulo: 6,
    title: 'SWEETHEARTS',
    tagalogSubtitle: 'Campus sweethearts',
    description:
      'Remainder 0 remaps to 6 (`if (out_it_out == 0) out_it_out = 6`). Every multiple of six seals a SWEETHEARTS ending.',
    accentHex: '#16E09B',
    ditherPattern: 'bars',
  },
];

export const SLUMBOOK_NOTES: readonly SlumbookNote[] = [
  {
    id: 'note-1',
    author: 'Cattleya Page 14',
    section: 'CS Freshman Lab',
    quote:
      'Before this became a dithered web press, it lived in 196 lines of raw C with variables named crushed_1, foundyah, and akopaba.',
    modeTag: 'FLAMES',
    verdict: 'HONOR CODE VERIFIED',
    accentHex: '#FF4D3D',
  },
  {
    id: 'note-2',
    author: 'Recess Bench Archive',
    section: 'Filipino Palaro Lore',
    quote:
      'Crossing out shared letters with friends between quizzes is a rite of passage -- here every & mark from Main.c lights up live.',
    modeTag: 'FLAMES',
    verdict: 'TOTAL CRUSHED % 6',
    accentHex: '#F5B700',
  },
  {
    id: 'note-3',
    author: 'Bio-Informatics Drill',
    section: 'Machine Problem Part 2',
    quote:
      'Standard search helpers skip overlapping hits. Main.c steps i++ one base at a time so AAAAAA finds AA five distinct times.',
    modeTag: 'GENES',
    verdict: 'OVERLAP SAFE',
    accentHex: '#16E09B',
  },
];

export const MP_STORY_CHAPTERS = [
  {
    step: '01',
    title: 'One Loop, Two Worlds',
    subtitle: 'Explicit mode prompt from Main.c',
    snippet: `printf("Select mode (1 = FLAMES, 2 = Substring Finder): ");
scanf("%d", &Dashin);`,
    body: 'Every session starts by asking which mode you want to run, just like the freshman terminal loop. Every test case you run stays logged so you can bounce freely between FLAMES and Genes.',
    accent: 'flames' as const,
  },
  {
    step: '02',
    title: 'Shared-Letter Crushing & Modulo Six',
    subtitle: 'Not the generic cross-out variant',
    snippet: `if (peekk == lowerplease_1) ftir_a[l] = '&';
out_it_out = total_crushed % 6;
if (out_it_out == 0) out_it_out = 6;`,
    body: 'Each matching letter stamps all its occurrences across both names. Counting those stamps produces three verdicts: what Name 1 wants, what Name 2 wants, and their combined fate.',
    accent: 'gold' as const,
  },
  {
    step: '03',
    title: 'Overlapping Gene Window Scan',
    subtitle: 'Zero-based exact substring positions',
    snippet: `for (int i = 0; i <= len1 - len2; i++) {
  if (akopaba) index[burn++] = i;
}`,
    body: 'The genome scanner checks every single offset with exact case sensitivity, exposing overlapping repeats and printing YES with the count and indices -- or a crisp NO.',
    accent: 'genes' as const,
  },
] as const;
