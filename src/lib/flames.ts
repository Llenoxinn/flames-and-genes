export type FlamesLetter = 'F' | 'L' | 'A' | 'M' | 'E' | 'S';

export interface FlamesOutcome {
  readonly index: 1 | 2 | 3 | 4 | 5 | 6;
  readonly letter: FlamesLetter;
  readonly label: string;
  readonly phrase: string;
  readonly combinedSentence: string;
  readonly tagalogNote: string;
}

export interface FlamesCharToken {
  readonly char: string;
  readonly normalized: string;
  readonly ignored: boolean;
  readonly matched: boolean;
}

export interface FlamesResult {
  readonly firstName: string;
  readonly secondName: string;
  readonly firstTokens: readonly FlamesCharToken[];
  readonly secondTokens: readonly FlamesCharToken[];
  readonly sharedLetters: readonly string[];
  readonly crushedFirst: number;
  readonly crushedSecond: number;
  readonly totalCrushed: number;
  readonly isZeroMatch: boolean;
  readonly firstVerdict: FlamesOutcome | null;
  readonly secondVerdict: FlamesOutcome | null;
  readonly combinedVerdict: FlamesOutcome | null;
  readonly lines: readonly [string, string, string];
}

export const FLAMES_OUTCOMES: Readonly<Record<1 | 2 | 3 | 4 | 5 | 6, FlamesOutcome>> = {
  1: {
    index: 1,
    letter: 'F',
    label: 'FRIENDS',
    phrase: 'FRIENDS',
    combinedSentence: 'They will end up as FRIENDS.',
    tagalogNote: 'Tropa muna, sabay sa canteen at review.',
  },
  2: {
    index: 2,
    letter: 'L',
    label: 'LOVERS',
    phrase: 'LOVERS',
    combinedSentence: 'They will end up as LOVERS.',
    tagalogNote: 'May kilig sa back page ng notebook.',
  },
  3: {
    index: 3,
    letter: 'A',
    label: 'ACCEPT',
    phrase: 'ACCEPT their fate',
    combinedSentence: 'They will ACCEPT their fate, whatever it is.',
    tagalogNote: 'Bahala na si tadhana -- tanggap nang buo.',
  },
  4: {
    index: 4,
    letter: 'M',
    label: 'MARRIED',
    phrase: 'MARRIED',
    combinedSentence: 'They will end up as a MARRIED couple.',
    tagalogNote: 'Simbahan agad, handa na ang catering.',
  },
  5: {
    index: 5,
    letter: 'E',
    label: 'ENGAGED',
    phrase: 'ENGAGED',
    combinedSentence: 'They will be ENGAGED.',
    tagalogNote: 'May singsing na sa slumbook prophecy.',
  },
  6: {
    index: 6,
    letter: 'S',
    label: 'SWEETHEARTS',
    phrase: 'SWEETHEARTS',
    combinedSentence: 'They will end up as SWEETHEARTS.',
    tagalogNote: 'Classic campus sweethearts hanggang graduation.',
  },
};

export function mapCountToFlames(count: number): FlamesOutcome {
  if (!Number.isInteger(count) || count <= 0) {
    throw new RangeError('FLAMES count must be a positive integer.');
  }
  const mod = count % 6;
  const bucket = (mod === 0 ? 6 : mod) as 1 | 2 | 3 | 4 | 5 | 6;
  return FLAMES_OUTCOMES[bucket];
}

function stripTrailingNewlines(input: string): string {
  return input.replace(/[\r\n]+$/, '');
}

function isIgnoredChar(char: string): boolean {
  return char === ' ' || char === '\n' || char === '\r';
}

export function evaluateFlames(rawFirstName: string, rawSecondName: string): FlamesResult {
  const firstName = stripTrailingNewlines(rawFirstName);
  const secondName = stripTrailingNewlines(rawSecondName);

  const secondCharSet = new Set<string>();
  for (const ch of secondName) {
    if (!isIgnoredChar(ch)) {
      secondCharSet.add(ch.toLowerCase());
    }
  }

  const matchedSet = new Set<string>();
  const sharedLetters: string[] = [];

  for (const ch of firstName) {
    if (isIgnoredChar(ch)) continue;
    const lower = ch.toLowerCase();
    if (secondCharSet.has(lower) && !matchedSet.has(lower)) {
      matchedSet.add(lower);
      sharedLetters.push(lower);
    }
  }

  const firstTokens: FlamesCharToken[] = Array.from(firstName).map((char) => {
    const ignored = isIgnoredChar(char);
    const normalized = char.toLowerCase();
    const matched = !ignored && matchedSet.has(normalized);
    return { char, normalized, ignored, matched };
  });

  const secondTokens: FlamesCharToken[] = Array.from(secondName).map((char) => {
    const ignored = isIgnoredChar(char);
    const normalized = char.toLowerCase();
    const matched = !ignored && matchedSet.has(normalized);
    return { char, normalized, ignored, matched };
  });

  const crushedFirst = firstTokens.reduce((sum, token) => sum + (token.matched ? 1 : 0), 0);
  const crushedSecond = secondTokens.reduce((sum, token) => sum + (token.matched ? 1 : 0), 0);
  const totalCrushed = crushedFirst + crushedSecond;

  if (totalCrushed === 0) {
    return {
      firstName,
      secondName,
      firstTokens,
      secondTokens,
      sharedLetters,
      crushedFirst,
      crushedSecond,
      totalCrushed,
      isZeroMatch: true,
      firstVerdict: null,
      secondVerdict: null,
      combinedVerdict: null,
      lines: [
        `${firstName} does not want to have anything to do with ${secondName}.`,
        `${secondName} does not want to have anything to do with ${firstName}.`,
        'They are not a thing. They will never be.',
      ],
    };
  }

  const firstVerdict = mapCountToFlames(crushedFirst);
  const secondVerdict = mapCountToFlames(crushedSecond);
  const combinedVerdict = mapCountToFlames(totalCrushed);

  return {
    firstName,
    secondName,
    firstTokens,
    secondTokens,
    sharedLetters,
    crushedFirst,
    crushedSecond,
    totalCrushed,
    isZeroMatch: false,
    firstVerdict,
    secondVerdict,
    combinedVerdict,
    lines: [
      `${firstName} wants to be ${firstVerdict.phrase} with ${secondName}.`,
      `${secondName} wants to be ${secondVerdict.phrase} with ${firstName}.`,
      combinedVerdict.combinedSentence,
    ],
  };
}

export function formatFlamesTicket(result: FlamesResult): string {
  const header = `FLAMES SLUMBOOK VERDICT // ${result.firstName} + ${result.secondName}`;
  const tally = `Shared counts: ${result.crushedFirst} + ${result.crushedSecond} = ${result.totalCrushed}`;
  return [header, tally, ...result.lines].join('\n');
}
