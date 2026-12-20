# CLAUDE.md - Spectre UI Astro

## Verified TODO Completion Workflow

For every TODO item Claude Code completes, use this sequence in the same change:

1. Keep the item in `TODO.md` while implementation or verification is in
   progress.
2. Confirm every acceptance criterion is met and the repository's required tests
   and validation gate pass.
3. Only after verification passes, remove the completed item from `TODO.md`
   immediately; do not leave it active or checked off.
4. Update `CHANGELOG.md` under `[Unreleased]` as usual, update the applicable
   `ROADMAP.md` shipped/status table and phase text, and update every other
   affected status or dependency reference.

If implementation is incomplete or any required check fails, keep the TODO item
open and do not describe the work as shipped.

## Project Identity

**Package:** `@phcdevworks/spectre-ui-astro` **Layer:** L3b — Astro adapter
**Human owner:** Bradley Potts **Primary AI developer:** Claude Code

This file is the authoritative implementation guide for Claude Code operating in
this repository. Shared agent roles, package boundaries, validation rules, and
PR requirements live in `AGENTS.md`.

## Multi-Agent Team

Full roster, authority table, and PR requirements: [AGENTS.md](AGENTS.md).
Claude Code remains the lead implementation authority for Astro adapter source
changes and architecture. Resolve implementation conflicts by referencing this
file together with `AGENTS.md`, `src/index.ts`, `package.json`, and
`scripts/validate-package-contract.ts`.

## Git Access — Read-Only

**Claude Code has read-only git access in this repo, as part of a companywide
policy.** Claude Code must not run `git commit`, `git push`, `git tag`, or any other git command that changes the repository, its refs, its configuration, or a remote — here. This supersedes the prior
commit/push/tag grant described in this repo's `AGENTS.md`. OpenAI Codex now
executes all git operations for this repo; see `AGENTS.md` and `CODEX.md`.

When work is ready, Claude Code stops short of any mutating git command and hands off to
Codex (or Bradley Potts) with a summary of files changed and validation
performed (`npm run check`).

## The One Rule That Overrides Everything

This package is a thin Astro adapter over `@phcdevworks/spectre-ui` (L2)
recipes, which themselves consume `@phcdevworks/spectre-tokens` (L1). Never
duplicate token values, CSS, Tailwind helpers, or recipe/class-generation logic
here. Every visual decision must resolve to an upstream recipe function call —
if a styling need cannot be met by calling an existing `@phcdevworks/spectre-ui`
recipe, the fix belongs upstream, not in this repository.

## Implementation Workflow

```bash
npm install               # install dependencies
npm run build             # tsup + types + component copy + package contract validation
npm run typecheck         # tsc --noEmit + astro check
npm run lint              # eslint .
npm test                  # vitest run
npm run check             # full validation gate via ci:verify
npm run ci:verify         # lint + build + typecheck + test
```

Run `npm run check` before every handoff touching `src/`, `tests/`, `scripts/`,
package exports, examples, or docs.

## File Structure

```text
src/
  components/
    SpAccordion.astro
    SpAccordionItem.astro
    SpAlert.astro
    SpAvatar.astro
    SpBadge.astro
    SpBreadcrumb.astro
    SpButton.astro
    SpCard.astro
    SpCardBleed.astro
    SpCarousel.astro
    SpCarouselIndicator.astro
    SpCarouselSlide.astro
    SpCheckbox.astro
    SpChoiceCard.astro
    SpContainer.astro
    SpDatepicker.astro
    SpDay.astro
    SpDisplay.astro
    SpDivider.astro
    SpDropdown.astro
    SpDropdownDivider.astro
    SpDropdownHeader.astro
    SpDropdownItem.astro
    SpDropdownMenu.astro
    SpExternalAuthButton.astro
    SpFieldset.astro
    SpFileInput.astro
    SpFooter.astro
    SpFooterChip.astro
    SpFooterDivider.astro
    SpFooterHeading.astro
    SpFooterLink.astro
    SpFooterLinks.astro
    SpFooterText.astro
    SpGrid.astro
    SpHeading.astro
    SpIcon.astro
    SpIconBox.astro
    SpInput.astro
    SpInputGroup.astro
    SpInputGroupAddon.astro
    SpLabel.astro
    SpLead.astro
    SpLink.astro
    SpListGroup.astro
    SpListGroupItem.astro
    SpLogoCloud.astro
    SpLogoCloudItem.astro
    SpModal.astro
    SpNav.astro
    SpNavItem.astro
    SpNavLinks.astro
    SpOffcanvas.astro
    SpPagination.astro
    SpPattern.astro
    SpPopover.astro
    SpPricingCard.astro
    SpProgress.astro
    SpProse.astro
    SpQuote.astro
    SpRadio.astro
    SpRange.astro
    SpRating.astro
    SpSection.astro
    SpSectionHead.astro
    SpSelect.astro
    SpShimmerText.astro
    SpSidebar.astro
    SpSidebarGroup.astro
    SpSidebarHeader.astro
    SpSidebarLink.astro
    SpSidebarToggle.astro
    SpSkeleton.astro
    SpSpinner.astro
    SpStack.astro
    SpStat.astro
    SpStepper.astro
    SpSurface.astro
    SpSwitch.astro
    SpTabPanel.astro
    SpTable.astro
    SpTableRow.astro
    SpTabs.astro
    SpTag.astro
    SpTestimonial.astro
    SpText.astro
    SpTextarea.astro
    SpThemeScript.astro
    SpThemeSwitch.astro
    SpToast.astro
    SpTooltip.astro
    sp-icon.shared.ts
    sp-input.shared.ts
    sp-interactive.shared.ts
    sp-recipe-options.shared.ts
  recipes/
    index.ts
  index.ts

tests/
  exports.test.ts
  rendering.test.ts
  docs-examples.test.ts
  upstream-parity.test.ts
  smoke.test.ts
  sp-*.test.ts

scripts/
  copy-components.ts
  validate-package-contract.ts
  validate-readme-contract.ts
  propose-version.ts

examples/
dist/
```

## Edit Permissions

Follow the shared edit-permission table in `AGENTS.md`. For Claude Code, the
important operational rule is that `src/index.ts`, `package.json` exports,
`src/components/*.astro`, `src/recipes/index.ts`, `tests/`, `examples/`,
`spectre.manifest.json`, `astro-adapter.contract.json`, and
`scripts/validate-package-contract.ts` are contract-facing surfaces. Keep them
synchronized whenever adapter behavior changes.

## Key Scripts Reference

| Script                    | What it validates                                                                                   |
| ------------------------- | --------------------------------------------------------------------------------------------------- |
| `npm run build`           | tsup bundle, type declarations, component copy, package contract, README contract                   |
| `npm run lint`            | ESLint across the package                                                                           |
| `npm run typecheck`       | `tsc --noEmit`, then `astro check` over the Astro components                                        |
| `npm test`                | Vitest suite (exports, rendering, component, docs-examples, upstream-parity, smoke)                 |
| `npm run ci:verify`       | lint -> build -> typecheck -> test                                                                  |
| `npm run check:ecosystem` | `spectre.manifest.json` validity and ecosystem dependency check via `@phcdevworks/spectre-manifest` |
| `npm run check`           | `ci:verify` + `check:ecosystem` — the full validation gate                                          |
| `npm run release:propose` | proposes the next version based on `CHANGELOG.md [Unreleased]` classification                       |

## Component Patterns

Every interactive Astro component follows the established adapter pattern:

1. Import recipe functions and types from `@phcdevworks/spectre-ui`.
2. Import shared adapter helpers such as `resolveInteractiveAttrs` when needed.
3. Declare local element unions and prop interfaces that extend upstream recipe
   options.
4. Use `[key: string]: unknown` for pass-through attributes.
5. Destructure recipe and adapter props explicitly, then capture `...rest`.
6. Resolve disabled and loading state before rendering.
7. Call the upstream recipe function to get classes.
8. Render deterministic Astro markup with ARIA attributes and spread `...rest`
   last.

`SpInput` differs because it renders a wrapper, optional label, input, helper
text, and error text. When `label`, `helperText`, or `errorMessage` is present,
`SpInput` requires an explicit `id` so SSR output remains deterministic.

## Shared Utilities

`sp-interactive.shared.ts` exposes `resolveInteractiveAttrs`, which resolves
button type, href suppression, and tab index behavior for polymorphic
interactive components.

`sp-input.shared.ts` exposes `resolveSpInputAccessibility`, which enforces the
explicit `id` requirement and returns stable helper and error associations.

`sp-icon.shared.ts` exposes `resolveSpIconGlyph`, which turns any
`@phcdevworks/spectre-ui/icons` export (Lucide, MDI, Font Awesome, Simple
Icons) into an escaped SVG viewBox and body for `SpIcon`. It mirrors the
spectre-components `sp-icon` normalization; keep the two in step.

## Adding a New Component

1. Add the `.astro` file under `src/components/`.
2. Export it from `src/index.ts`.
3. Add the component entrypoint to `package.json` exports.
4. Re-export upstream recipe helpers and types from `src/recipes/index.ts` when
   the upstream package exposes them.
5. Add focused tests under `tests/`.
6. Add SSR rendering coverage in `tests/rendering.test.ts`.
7. Update examples if consumer usage changes.
8. Update `README.md` and `CHANGELOG.md [Unreleased]` for public behavior.
9. Run `npm run check`.

## Testing Strategy

- `exports.test.ts` guards package surface, export parity, and peer dependency
  expectations.
- `rendering.test.ts` verifies SSR rendering through `AstroContainer`.
- `sp-*.test.ts` files cover component-specific prop, slot, ARIA, disabled, and
  DOM leakage behavior.
- `docs-examples.test.ts` keeps README guidance and examples aligned with the
  adapter contract.
- `upstream-parity.test.ts` guards upstream UI family parity — fails if
  `@phcdevworks/spectre-ui` adds a recipe family not declared in the contract.
- `smoke.test.ts` guards built-package artifacts — verifies `dist/` exports,
  component entrypoints, and upstream helper pass-through after build.

## Code Standards

- Strict TypeScript and ESM only.
- `[key: string]: unknown` for pass-through prop index signatures.
- No comments unless the reason is non-obvious.
- Adapter-consumed props must not leak to the DOM.
- Keep framework-specific helper logic narrow and reusable only when the
  existing component pattern supports it.

## Release Procedure

Claude Code implements features and fixes with a `CHANGELOG.md [Unreleased]`
entry classified per change. Cutting the release itself — version bump,
changelog versioning, `v<version>` tag, and GitHub Release — is Codex's job; see
`CODEX.md` "Release Review Checklist" for the full procedure. `npm publish`
stays with Bradley Potts regardless of who prepares the release.

## What This Package Does Not Own

Shared ownership boundaries live in `AGENTS.md`. This package must not own
design token values or semantics (`@phcdevworks/spectre-tokens`), core CSS,
Tailwind preset/theme generation, or shared class recipe logic
(`@phcdevworks/spectre-ui`), or framework-agnostic Lit web component behavior
(`@phcdevworks/spectre-components`). If a need cannot be met by calling an
existing upstream recipe, escalate upstream rather than adding local styling
logic here.

## Gotchas

- `dist/` is fully regenerated by `npm run build`; never hand-edit it.
- `SpInput` requires an explicit `id` whenever `label`, `helperText`, or
  `errorMessage` is set — `resolveSpInputAccessibility` enforces this for
  deterministic SSR associations.
- `tests/upstream-parity.test.ts` fails if `@phcdevworks/spectre-ui` adds a new
  recipe family that is not yet declared in `astro-adapter.contract.json` — this
  is the earliest signal that a new component phase may be needed.
- `examples/` consumes this package via a local `file:..` dependency; do not add
  a tracked example `package-lock.json` or rely on `npm ci` for it.

## Roadmap Priorities

Phases 1 through 30 are released (current version `4.18.0`; see `package.json`
and `CHANGELOG.md`). Phase 28 delivered full `spectre-ui@5.12.0` parity and
type-checked component props for package consumers. Phases 29 (close-out) and 30
delivered full `spectre-ui@5.13.0` parity. New family or contract work
opens only after its upstream recipe or typed contract is published. Check
`ROADMAP.md` and `TODO.md` for exact scope before starting work.
