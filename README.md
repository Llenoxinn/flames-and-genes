# Flames & Genes

A freshman C machine problem (`Main.c`) turned into a playful, static interactive web application with a Filipino cultural dither and risograph-editorial design. Users explicitly choose between **FLAMES** and **Genes (Substring Finder)** and can run multiple test cases right in the browser, while preserving 100% algorithmic parity with `Main.c`.

## Modes

1. **FLAMES (Slumbook Destiny Press):** Compares two names case-insensitively while ignoring spaces, stamps all shared letters (`&` in `Main.c`), and outputs the three-part verdict (Name 1 -> Name 2, Name 2 -> Name 1, and Combined Fate) using the original mapping: `FRIENDS`, `LOVERS`, `ACCEPT their fate`, `MARRIED`, `ENGAGED`, `SWEETHEARTS` (plus the three-line zero-match verdict).
2. **Genes (Bio-Specimen Substring Scanner):** Scans a main sequence for all exact, case-sensitive overlapping occurrences of a target gene substring, displaying `YES`, match count, 0-based start indices, and an interactive sequence tape (or `NO` when absent).

## Web App

### Prerequisites

- Node.js 20+ and npm

### Commands

```bash
npm install
npm run dev
```

### Verification

```bash
npm test
npm run lint
npm run typecheck
npm run build
```

## Original C Reference (`Main.c`)

`Main.c` at the repository root is preserved untouched as the original freshman machine problem artifact.

```bash
gcc Main.c -o main
./main
```
