# Spec: Flames and Genes Web Application

## Goal

Convert Dexter's freshman C machine problem (`Main.c`) into a playful, static interactive web application with a **Filipino cultural dither / risograph-editorial** visual identity. Users are explicitly prompted to choose between **FLAMES** (Mode 1) and **Genes / Substring Finder** (Mode 2), can switch modes freely, and can run multiple test cases while preserving 100% algorithmic parity with `Main.c`.

## Expected Behaviors (Checkable)

1. **Untouched Reference:** `Main.c` at the repository root remains unmodified.
2. **Explicit Mode Chooser:** The interface clearly asks the user whether they want to run **FLAMES** or **Genes**, and lets them switch modes at any time via accessible controls.
3. **Exact FLAMES Parity (`Main.c` Mode 1):**
   - Ignores spaces and newlines and compares letters case-insensitively.
   - Whenever any character in Name 1 also appears in Name 2, all occurrences of that character in both names are marked as matched (`&` in `Main.c`), producing `crushed_1`, `crushed_2`, and `total_crushed = crushed_1 + crushed_2`.
   - When `total_crushed === 0`, outputs the exact three zero-match lines (`{A} does not want to have anything to do with {B}.`, `{B} does not want to have anything to do with {A}.`, `They are not a thing. They will never be.`).
   - Otherwise computes `(count % 6) || 6` for Name 1 -> Name 2, Name 2 -> Name 1, and Combined Fate using `1 = FRIENDS`, `2 = LOVERS`, `3 = ACCEPT their fate`, `4 = MARRIED`, `5 = ENGAGED`, `6 = SWEETHEARTS`, matching `Main.c` phrasing.
   - Displays a visual letter-by-letter shared-character breakdown and tally alongside the 3-part verdict, plus a copyable dithered Slumbook ticket summary.
4. **Exact Genes / Substring Finder Parity (`Main.c` Mode 2):**
   - Performs an exact, case-sensitive search for `gene_2` inside `gene_1`, including overlapping occurrences.
   - Rejects empty sequence or empty substring inputs with clear inline validation.
   - Displays `YES`, total match count, and all 0-based start indices (or `NO` when no match exists).
   - Renders an interactive sequence tape highlighting every match; selecting an index pill focuses that occurrence on the tape.
5. **Multi-Test-Case Session Log:** Records each completed FLAMES or Genes run as a numbered test case (`Test case 1`, `Test case 2`, ...) mirroring `Main.c`'s loop, allowing users to inspect or clear past runs.
6. **Filipino Dither & Risograph-Editorial Craft:**
   - Uses procedural 4x4 Bayer ordered dither / halftone textures and a mode-reactive Filipino palette (nocturnal ink + *papel de hapon* cream; Kundiman vermilion-coral & fiesta sun-gold for FLAMES; bioluminescent jade & specimen cyan for Genes).
   - Follows the deterministic `gpt-taste` layout plan: floating nav, wide 2-line Cinematic Center hero in `Cabinet Grotesk` with inline micro-image, explicit interactive workbench, mathematically gapless `grid-flow-dense` bento grid, interactive F-L-A-M-E-S horizontal accordion, GSAP Scroll Pinning + Card Stacking showcase, Slumbook Notes carousel, and high-contrast closing CTA footer.
   - Uses `@phosphor-icons/react` vector icons exclusively (zero emojis in UI, code, or comments).
   - Applies Emil-style tactile micro-interactions (`scale(0.97)` on `:active`, `scale(0.95)` entry floor, custom `ease-out`, hover gated by `(hover: hover) and (pointer: fine)`).
   - Honors `prefers-reduced-motion: reduce` across all GSAP ScrollTriggers and CSS transitions.
7. **Verification:** `npm test`, `npm run lint`, `npm run typecheck`, and `npm run build` all pass cleanly.

## Out of Scope

- Backend APIs, authentication, user accounts, or persistent databases.
- Editing, reformatting, or moving `Main.c`.
- Adding alternative playground FLAMES rules unless explicitly requested later.

## Commit Plan (Atomic, Backdated Oct 18-25, 2026)

All commits stay atomic (G1), use Conventional Commits (G2), and run after green checks (G6), with `GIT_AUTHOR_DATE` and `GIT_COMMITTER_DATE` distributed cleanly across **October 18-25, 2026**.

## Tasks

- [x] **T1 (Oct 18):** Scaffold Vite + React + TypeScript + Tailwind CSS v4 + ESLint + Vitest configuration, `.gitignore`, and base scripts (`dev`, `build`, `lint`, `typecheck`, `test`).
- [x] **T2 (Oct 19):** Implement pure FLAMES engine (`src/lib/flames.ts`) and exhaustive Vitest parity suite (`src/lib/flames.test.ts`) verified against `Main.c`.
- [x] **T3 (Oct 19):** Implement pure Genes substring engine (`src/lib/genes.ts`) and exhaustive Vitest parity suite (`src/lib/genes.test.ts`) verified against `Main.c`.
- [x] **T4 (Oct 20):** Establish Filipino dither design tokens, `Cabinet Grotesk` / `Satoshi` / `JetBrains Mono` typography, Bayer ordered dither SVG/Canvas layer, and Emil motion utilities (`src/index.css`, `src/components/DitherBackdrop.tsx`).
- [x] **T5 (Oct 21):** Build floating Navigation Bar and Cinematic Center Hero with inline dithered micro-visual and dual mode CTAs (`src/components/Navbar.tsx`, `src/components/Hero.tsx`).
- [x] **T6 (Oct 22):** Build explicit Mode Chooser (`clip-path` active tab transition) and FLAMES Slumbook Destiny Press workbench (`src/components/ModeWorkbench.tsx`, `src/components/FlamesPanel.tsx`) with interactive shared-letter cancellation board, 3-part verdicts, presets, and copyable Slumbook receipt.
- [x] **T7 (Oct 23):** Build Genes Dithered Bio-Specimen Scanner workbench (`src/components/GenesPanel.tsx`) with interactive overlapping sequence tape, clickable 0-based index pills, presets, and shared multi-test-case Session Log (`src/components/TestCaseLog.tsx`).
- [x] **T8 (Oct 24):** Build gapless 4-card `grid-flow-dense` Bento Grid (`src/components/BentoShowcase.tsx`) and 6-slice F-L-A-M-E-S Horizontal Accordion (`src/components/FlamesAccordion.tsx`).
- [x] **T9 (Oct 24):** Build GSAP Scroll-Pinned + Card-Stacking `Main.c` Story section (`src/components/PinnedCodeStory.tsx`) with `gsap.matchMedia()` reduced-motion fallback, plus Slumbook Notes Carousel (`src/components/SlumbookCarousel.tsx`) and Action Footer (`src/components/Footer.tsx`).
- [x] **T10 (Oct 25):** Wire full `App.tsx`, add React component/integration tests (`src/App.test.tsx`), update `README.md` and local `AGENTS.md` verified commands, run all checks, and execute W5 independent fresh-eyes review.
