import { describe, expect, it } from 'vitest';
import { evaluateFlames, formatFlamesTicket, mapCountToFlames } from './flames';

describe('FLAMES engine (Main.c parity)', () => {
  it('matches compiled Main.c output for Juan Dela Cruz and Maria Clara (spaces + mixed case)', () => {
    const result = evaluateFlames('Juan Dela Cruz', 'Maria Clara');

    expect(result.isZeroMatch).toBe(false);
    expect(result.crushedFirst).toBe(5);
    expect(result.crushedSecond).toBe(8);
    expect(result.totalCrushed).toBe(13);
    expect(result.lines).toEqual([
      'Juan Dela Cruz wants to be ENGAGED with Maria Clara.',
      'Maria Clara wants to be LOVERS with Juan Dela Cruz.',
      'They will end up as FRIENDS.',
    ]);
  });

  it('matches compiled Main.c output for zero shared letters', () => {
    const result = evaluateFlames('ABC', 'XYZ');

    expect(result.isZeroMatch).toBe(true);
    expect(result.totalCrushed).toBe(0);
    expect(result.firstVerdict).toBeNull();
    expect(result.secondVerdict).toBeNull();
    expect(result.combinedVerdict).toBeNull();
    expect(result.lines).toEqual([
      'ABC does not want to have anything to do with XYZ.',
      'XYZ does not want to have anything to do with ABC.',
      'They are not a thing. They will never be.',
    ]);
  });

  it('matches compiled Main.c output across all six combined verdicts', () => {
    // FRIENDS (1)
    expect(evaluateFlames('Dexter', 'Andrea').lines).toEqual([
      'Dexter wants to be MARRIED with Andrea.',
      'Andrea wants to be ACCEPT their fate with Dexter.',
      'They will end up as FRIENDS.',
    ]);

    // LOVERS (2)
    expect(evaluateFlames('Bituin', 'Tala').lines).toEqual([
      'Bituin wants to be FRIENDS with Tala.',
      'Tala wants to be FRIENDS with Bituin.',
      'They will end up as LOVERS.',
    ]);

    // ACCEPT (3)
    expect(evaluateFlames('Alonzo', 'Zola').lines).toEqual([
      'Alonzo wants to be ENGAGED with Zola.',
      'Zola wants to be MARRIED with Alonzo.',
      'They will ACCEPT their fate, whatever it is.',
    ]);

    // MARRIED (4)
    expect(evaluateFlames('Mina', 'Niko').lines).toEqual([
      'Mina wants to be LOVERS with Niko.',
      'Niko wants to be LOVERS with Mina.',
      'They will end up as a MARRIED couple.',
    ]);

    // ENGAGED (5)
    expect(evaluateFlames('Lakas', 'Sinta').lines).toEqual([
      'Lakas wants to be ACCEPT their fate with Sinta.',
      'Sinta wants to be LOVERS with Lakas.',
      'They will be ENGAGED.',
    ]);

    // SWEETHEARTS (6 / modulo 0 -> 6)
    expect(evaluateFlames('abcdef', 'abcdef').lines).toEqual([
      'abcdef wants to be SWEETHEARTS with abcdef.',
      'abcdef wants to be SWEETHEARTS with abcdef.',
      'They will end up as SWEETHEARTS.',
    ]);
  });

  it('ignores spaces and trailing newlines while preserving original display names', () => {
    const result = evaluateFlames('Ana\n', 'Anna\r\n');
    expect(result.firstName).toBe('Ana');
    expect(result.secondName).toBe('Anna');
    expect(result.crushedFirst).toBe(3);
    expect(result.crushedSecond).toBe(4);
    expect(result.lines).toEqual([
      'Ana wants to be ACCEPT their fate with Anna.',
      'Anna wants to be MARRIED with Ana.',
      'They will end up as FRIENDS.',
    ]);
  });

  it('wraps modulo 6 correctly (6 and 12 both map to SWEETHEARTS)', () => {
    expect(mapCountToFlames(6).letter).toBe('S');
    expect(mapCountToFlames(12).letter).toBe('S');
    expect(mapCountToFlames(7).letter).toBe('F');
    expect(() => mapCountToFlames(0)).toThrow(RangeError);
  });

  it('formats a readable slumbook receipt ticket', () => {
    const result = evaluateFlames('Mina', 'Niko');
    const ticket = formatFlamesTicket(result);
    expect(ticket).toContain('Mina + Niko');
    expect(ticket).toContain('Shared counts: 2 + 2 = 4');
    expect(ticket).toContain('They will end up as a MARRIED couple.');
  });
});
