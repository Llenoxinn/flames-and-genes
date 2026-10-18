# Spec: Risograph Zine & 1-Bit Dither UI Redesign

## Goal

Replace the AI-template SaaS landing-page layout (dark hero, bento grid, horizontal accordion, scroll-pinned marketing copy, fake testimonial carousel) with an authentic, playful **Filipino risograph-zine and 1-bit dither interactive press** that opens directly into the FLAMES or Genes workbench above the fold while preserving 100% algorithmic parity with `Main.c`.

## Expected Behaviors (Checkable)

1. **Above-the-Fold Playable Spread:** Opens directly into the explicit mode chooser ("Pili ka: FLAMES or Genes?") and live workbench without scrolling past marketing sections.
2. **Light Risograph / Cattleya Paper Theme Lock:** Consistent warm newsprint ground (`#F3EEE3`) with crisp 1-bit black ink (`#151412`), sharp `2px` border-radius discipline, and one locked spot ink per mode (Kundiman Red `#C6281E` for FLAMES, Lab Viridian `#0D6B4B` for Genes), all meeting WCAG AA contrast.
3. **Interactive 1-Bit Dither Artwork Plate:** Real procedural 1-bit Canvas dither plate supporting selectable matrices (`Bayer 4x4`, `Bayer 8x8`, `Halftone`) rendering mode-specific Filipino flame/sunburst and DNA double-helix artwork (static under `prefers-reduced-motion: reduce`).
4. **Tactile Slumbook & Microfiche Output Sheets:**
   - FLAMES renders a perforated Cattleya slumbook ticket with ruled `&`-stamped letter rows, 6-slot modulo ledger, GSAP rubber-stamp reveal (reduced-motion gated), exact 3-line `Main.c` verdicts, and copyable ticket.
   - Genes renders a dot-matrix microfiche lab strip with 0-based coordinate ruler, overlap depth badges, clickable `@index` match focus, and exact `Main.c` terminal output.
5. **Replayable Test Case Ledger & `Main.c` Inspector Drawer:** Clicking a logged test case replays its mode and inputs; clicking `Main.c` in the masthead opens a clean side-by-side reference drawer showing the exact C rules.
6. **Zero AI-Slop Tells:** No em-dashes in UI copy, no emojis, no eyebrow spam, no fake testimonials, no unused marketing components.

## Tasks

- [x] **R1:** Write redesign spec and trim marketing bloat from `src/data/content.ts`.
- [x] **R2:** Implement warm Cattleya risograph paper theme, typography scale, and sharp `2px` print utilities in `src/index.css`.
- [x] **R3:** Build interactive 1-bit Canvas `DitherPlate` (`Bayer 4x4`, `Bayer 8x8`, `Halftone`).
- [x] **R4:** Build single-line editorial `Masthead` and `ReferenceDrawer` (`Main.c` algorithm inspector).
- [x] **R5:** Redesign `FlamesBreakdown`, `FlamesPanel`, `GenesTape`, and `GenesPanel` as tactile slumbook and microfiche print sheets.
- [x] **R6:** Redesign `ModeWorkbench` as an asymmetric 12-column zine spread with replayable `TestCaseLog` and compact `Colophon`.
- [x] **R7:** Wire `App.tsx`, delete unused SaaS marketing components, update `App.test.tsx`, verify all checks, and run W5 independent review.
