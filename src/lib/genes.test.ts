import { describe, expect, it } from 'vitest';
import { findGeneOccurrences, formatGenesReport, getOverlapCoverage } from './genes';

describe('Genes substring engine (Main.c parity)', () => {
  it('finds all overlapping 0-based matches like Main.c (AAAAAA / AA)', () => {
    const result = findGeneOccurrences('AAAAAA', 'AA');

    expect(result.found).toBe(true);
    expect(result.status).toBe('YES');
    expect(result.count).toBe(5);
    expect(result.indices).toEqual([0, 1, 2, 3, 4]);
    expect(result.overlapDepth).toEqual([1, 2, 2, 2, 2, 1]);
  });

  it('matches compiled Main.c output for ATGCGATGCGA / ATG', () => {
    const result = findGeneOccurrences('ATGCGATGCGA', 'ATG');

    expect(result.status).toBe('YES');
    expect(result.count).toBe(2);
    expect(result.indices).toEqual([0, 5]);
    expect(result.matches).toEqual([
      { start: 0, end: 3 },
      { start: 5, end: 8 },
    ]);
  });

  it('enforces exact case-sensitive matching (GATTACA / at -> NO)', () => {
    const result = findGeneOccurrences('GATTACA', 'at');

    expect(result.found).toBe(false);
    expect(result.status).toBe('NO');
    expect(result.count).toBe(0);
    expect(result.indices).toEqual([]);
  });

  it('returns NO when target gene is longer than main sequence', () => {
    const result = findGeneOccurrences('DNA', 'DNADNA');

    expect(result.found).toBe(false);
    expect(result.status).toBe('NO');
    expect(result.count).toBe(0);
    expect(result.indices).toEqual([]);
  });

  it('rejects empty main sequence or empty substring with validation error', () => {
    const emptySub = findGeneOccurrences('ATGC', '');
    expect(emptySub.found).toBe(false);
    expect(emptySub.error).toBeDefined();

    const emptyMain = findGeneOccurrences('', 'AT');
    expect(emptyMain.found).toBe(false);
    expect(emptyMain.error).toBeDefined();
  });

  it('strips trailing newlines and formats Main.c style report', () => {
    const result = findGeneOccurrences('ATGCGATGCGA\r\n', 'ATG\n');
    expect(result.indices).toEqual([0, 5]);
    expect(formatGenesReport(result)).toContain('YES\n2\n0 5');

    const miss = findGeneOccurrences('GATTACA', 'ZZZ');
    expect(formatGenesReport(miss)).toContain('\nNO');
  });

  it('computes overlap coverage safely for arbitrary spans', () => {
    expect(
      getOverlapCoverage(5, [
        { start: 0, end: 3 },
        { start: 2, end: 5 },
      ]),
    ).toEqual([1, 1, 2, 1, 1]);
  });
});
