export interface GeneMatchSpan {
  readonly start: number;
  readonly end: number;
}

export interface GenesResult {
  readonly mainSequence: string;
  readonly targetGene: string;
  readonly found: boolean;
  readonly status: 'YES' | 'NO';
  readonly count: number;
  readonly indices: readonly number[];
  readonly matches: readonly GeneMatchSpan[];
  readonly overlapDepth: readonly number[];
  readonly error?: string;
}

function stripTrailingNewlines(input: string): string {
  return input.replace(/[\r\n]+$/, '');
}

export function getOverlapCoverage(
  sequenceLength: number,
  matches: readonly GeneMatchSpan[],
): number[] {
  const depth = new Array<number>(Math.max(0, sequenceLength)).fill(0);
  for (const match of matches) {
    const start = Math.max(0, match.start);
    const end = Math.min(sequenceLength, match.end);
    for (let i = start; i < end; i++) {
      depth[i] += 1;
    }
  }
  return depth;
}

export function findGeneOccurrences(
  rawMainSequence: string,
  rawTargetGene: string,
): GenesResult {
  const mainSequence = stripTrailingNewlines(rawMainSequence);
  const targetGene = stripTrailingNewlines(rawTargetGene);

  if (mainSequence.length === 0) {
    return {
      mainSequence,
      targetGene,
      found: false,
      status: 'NO',
      count: 0,
      indices: [],
      matches: [],
      overlapDepth: [],
      error: 'Enter a main genome or text sequence to scan.',
    };
  }

  if (targetGene.length === 0) {
    return {
      mainSequence,
      targetGene,
      found: false,
      status: 'NO',
      count: 0,
      indices: [],
      matches: [],
      overlapDepth: new Array<number>(mainSequence.length).fill(0),
      error: 'Enter a non-empty gene substring to search for.',
    };
  }

  const indices: number[] = [];
  const matches: GeneMatchSpan[] = [];
  const len1 = mainSequence.length;
  const len2 = targetGene.length;

  for (let i = 0; i <= len1 - len2; i++) {
    let matched = true;
    for (let j = 0; j < len2; j++) {
      if (mainSequence[i + j] !== targetGene[j]) {
        matched = false;
        break;
      }
    }
    if (matched) {
      indices.push(i);
      matches.push({ start: i, end: i + len2 });
    }
  }

  const found = indices.length > 0;
  return {
    mainSequence,
    targetGene,
    found,
    status: found ? 'YES' : 'NO',
    count: indices.length,
    indices,
    matches,
    overlapDepth: getOverlapCoverage(len1, matches),
  };
}

export function formatGenesReport(result: GenesResult): string {
  if (!result.found) {
    return `GENES SCANNER // ${result.targetGene} in ${result.mainSequence}\nNO`;
  }
  return [
    `GENES SCANNER // ${result.targetGene} in ${result.mainSequence}`,
    'YES',
    String(result.count),
    result.indices.join(' '),
  ].join('\n');
}
