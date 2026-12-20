# Changelog

All notable changes to this project will be documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the versioning
reflects package releases published to npm.

## [Unreleased]

## [4.18.0] - 2026-12-20

**Release Title:** Adapter Close-out and Wash Parity

Contract change type: additive

### Added

- `SpStack` and `SpGrid` accept `as="article"` and `as="aside"`, and `SpGrid`
  also accepts `as="nav"`, matching `SpStack`. A layout wrapper can now be the
  semantic landmark itself instead of needing an extra native element; the
  4.17.0 typed props had made `astro check` reject these in consumer sites
  (downstream request).
- The `examples/` app demonstrates every component. Of the 21 that had no
  example, a new Components page covers 20 (Avatar, Checkbox, Day, Divider, Fieldset,
  FooterChip, Icon, Link, NavItem, NavLinks, Pattern, Radio, Select,
  ShimmerText, Sidebar, SidebarToggle, Spinner, Tag, Textarea, ThemeSwitch),
  and the shared layout runs the last, `SpThemeScript`, in its head.
- Full `@phcdevworks/spectre-ui` 5.13.0 / `spectre-tokens` 4.20.0 parity:
  - `SpButton` forwards `flat`, which drops the resting shadow of a `primary`
    or `cta` button and keeps its focus ring.
  - `SpSection` forwards `background` (`plain` | `wash`); `wash` paints a soft
    action-tinted glow behind a hero or section band. The `SectionBackground`
    type is re-exported.
  - `SpSurface` accepts `gradient="wash"` and `SpIconBox` accepts
    `variant="brand"` through the upstream types.

### Security

- Overrides `css-what` to `^8.1.0` in the package and in `examples/`, clearing
  four moderate advisories (GHSA-4x64-245j-54h4, GHSA-2xp8-p559-r942,
  GHSA-9j36-46c5-8qff) that reach both through `astro` → `svgo` →
  `css-select`. Dev and example dependencies only; the published package is
  unaffected.

### Changed

- Peer ranges raised to `@phcdevworks/spectre-ui@^5.13.0` and
  `@phcdevworks/spectre-tokens@^4.20.0`. Consumers also pick up, with no
  adapter change: darker light-mode form borders and focus rings, readable
  dark-mode success and error fields, and, in `SpProse`, plain links underlined
  at rest and plain tables styled like `SpTable`.
- `eslint.config.ts` uses ESLint's `defineConfig` instead of the deprecated
  `tseslint.config`; the same rules apply.
- Removed unused `getButtonClasses` imports from three example pages.

- Brought the repo to the companywide repo standard (`REPO_STANDARD.md` in both
  HQ roots, 2026-12-15): standard `.editorconfig`, `.gitattributes`, and
  `.claude/settings.json`, Dependabot config, and issue templates; every agent
  guide carries the required sections; guides name Claude Code without a model
  ID. Retired issue templates `docs_request.md`; their standard replacements
  cover them.
- Google Antigravity replaces Google Jules as the bounded automated-maintenance
  agent (Bradley Potts, 2026-12-15), with the same scope and commit authority:
  `JULES.md` is now `ANTIGRAVITY.md`, and every agent guide names Antigravity.
- The `Publish to npm` workflow now matches the companywide copy (a
  15-minute timeout).
- The `examples/` app now depends on `astro ^7.5.1`, matching the package, and
  on TypeScript 6 (`npm:@typescript/typescript6`) like the package root, so
  `astro check` runs there again instead of refusing TypeScript 7.
- `spectre.manifest.json` now lists the `./icons` and `./icons/*` exports of
  `@phcdevworks/spectre-ui`, which `SpIcon` consumes.
- Claude Code now has read-only git access here, as companywide (Bradley
  Potts, 2026-12-12): it may read status, diffs, and history, and every
  mutating git command stays denied in the agent guides and
  `.claude/settings.json`. Codex still executes all commits and pushes.

## [4.17.0] - 2026-12-11

**Release Title:** Typed Components and Surface Parity

Contract change type: additive

### Added

- Consumers now get type-checked component props. The build emits a
  declaration for each component, `dist/components/<Name>.d.ts`, in Astro's
  own `(_props: Props) => any` shape, plus declarations for the shared
  helpers, and `dist/index.d.ts` re-exports the components from those
  instead of the `.astro` files that `astro check` treated as untyped from
  `node_modules`. Each component's props type is exported as
  `<Name>Props`, for example `SpStackProps`. `<SpStack gap="huge">` is now
  a build error instead of a runtime warning. Requested by a downstream
  integration.
- Full `@phcdevworks/spectre-ui` 5.12.0 / `spectre-tokens` 4.19.0 parity,
  matching `spectre-components` 1.28.0:
  - `SpStack` accepts `gap="xxs"` (2px) and `gap="xs"` (4px), for a title and
    its subtitle. Upstream types carry the new steps; no adapter change.
  - `SpContainer` forwards `align` (`center` | `start`); `start` keeps the max width but
    sits at the start edge, so a `maxWidth="prose"` column lines up with a
    hero above it.
  - `SpListGroup` forwards `inset` (`none`), which drops the items' inline
    padding so a list in a padded card lines up with the card's heading. It
    works with and without `flush`.
  - `SpSurface` forwards `gradient` (`action`), which paints the action surface
    gradient over the solid `surface` fallback. `SpText` accepts
    `variant="onGradientAction"`, its accessible text pairing, through the
    upstream types.
  - Re-exported `getCodeTokenClasses` with `CodeTokenRole` and
    `CodeTokenRecipeOptions`, plus the `ContainerAlign`, `ListGroupInset`, and
    `SurfaceGradient` types. The contract declares `code-token` as a utility
    family.

### Changed

- Peer ranges raised to `@phcdevworks/spectre-ui@^5.12.0` and
  `@phcdevworks/spectre-tokens@^4.19.0`. Consumers also pick up, with no
  adapter change: `h4`–`h6` headings at weight 700, Shiki and Astro code
  blocks highlighted on the `--sp-code-syntax-*` roles, pre-upgrade layout for
  `spectre-components` hosts, `.sp-container` in `@layer components` (spacing
  utilities now override it), and the upstream prose blockquote, autofill, and
  corner fade fixes.

## [4.16.0] - 2026-12-05

**Release Title:** Pattern, Shimmer, and Theme Controls

Contract change type: additive

### Added

- Full `@phcdevworks/spectre-ui` 5.11.0 parity:
  - `SpPattern` renders the decorative pattern layer: an `aria-hidden` element
    on `getPatternClasses` (`pattern`, `density`, `weight`, `opacity`), with
    `fade` through `getFadeClasses`, `shimmer` through
    `getShimmerClasses({ target: 'pattern' })`, and colour through `variant`
    (a text role, such as `actionRail`) or `color` (a palette hue). Upstream
    paints the tile with a CSS mask in `currentColor`, so there is no inline
    SVG and no per-instance id; any number can share a page. Requested by two
    downstream web integrations that hand-build a hero dot grid.
  - `SpShimmerText` renders text with the upstream text shimmer
    (`getShimmerClasses({ target: 'text' })`) on top of every `SpText`
    option. It stops for reduced motion and shows plain text in forced-colors
    mode. Requested by the same integrations for an error page status code.
  - `SpText` forwards `pretty`, `breakAnywhere`, and `gradient`; `family`
    (`heading`, `body`) and `variant="actionRail"` pass through the upstream
    types with no adapter change.
  - `SpProse` forwards `linkTone` (`action`), which paints plain links in the
    theme action colour.
  - Re-exported `getPatternClasses`, `getFadeClasses`, `getShimmerClasses`,
    and `getPrintClasses` as helpers, with the `PatternName`,
    `PatternDensity`, `PatternWeight`, `PatternOpacity`,
    `PatternRecipeOptions`, `Fade`, `FadeRecipeOptions`, `ShimmerTarget`,
    `ShimmerRecipeOptions`, `PrintRecipeOptions`, and `ProseLinkTone` types.
    The contract declares `pattern` stable and `fade`, `shimmer`, and `print`
    as utility families.
- `SpThemeSwitch`, an `SpSwitch` that sets `data-spectre-theme` on `<html>`,
  saves the choice in `localStorage` (`storageKey`, default `spectre-theme`),
  and follows the OS theme until the visitor chooses. It renders `hidden` until
  its script runs, relying on the `spectre-ui` 5.11.0 rule that makes
  `[hidden]` win over display utilities. `light` and `dark` slots hold icons.
  Switches on one page, and in other tabs, stay in step. `SpThemeScript` is the
  matching inline `<head>` snippet that applies a saved choice before first
  paint. Requested by two downstream web integrations that hand-roll both.
- A manual `Publish to npm` GitHub Actions workflow publishes a tagged release
  through npm Trusted Publishing (OIDC), so no npm token is stored. It refuses
  to publish a version without a `v<version>` tag or one already on npm.

### Changed

- Peer ranges raised to `@phcdevworks/spectre-ui@^5.11.0` and
  `@phcdevworks/spectre-tokens@^4.17.0`, for the decorative pattern layer and
  the `[hidden]` base rule. Consumers also pick up the upstream `text-wrap:
  pretty` base rule and accordion panels that print open, with no adapter
  change.

- `npm publish` now runs the full `npm run check` gate first through the
  `prepublishOnly` script (after `npm run clean`), instead of only the build.

## [4.15.0] - 2026-12-02

**Release Title:** Action Theme and Slot Parity

Contract change type: semantic change

### Added

- Full `@phcdevworks/spectre-ui` 5.10.0 parity, matching spectre-components
  1.26.0:
  - `SpSwitch` `tone` (`default` | `action`) through `getSwitchClasses`;
    `action` paints the checked track in the theme action colour.
  - `SpNav` `linkTone` (`action`) through `getNavClasses`: link hover and the
    active link in the theme action colour.
  - `SpFooter` `linkTone` (`action`) through `getFooterClasses`: link and chip
    hovers in the theme action colour.
  - The other 5.10.0 action values pass through the upstream option types with
    no adapter change: `SpButton` `variant="actionOutline"` and
    `variant="actionGhost"`, `SpCard` and `SpFooter` `accentColor="action"`,
    `SpText` `variant="action"`, and `SpLink` `tone="action"`.
  - Re-exported the `SwitchTone`, `NavLinkTone`, and `FooterLinkTone` types.
- `SpSectionHead` accepts a `description` slot as an alias for intro text. It
  renders in the lead part before the default slot and `actions`, so content
  placed there no longer drops silently. Requested by a downstream integration.

### Changed

- Peer ranges raised to `@phcdevworks/spectre-ui@^5.10.0` and
  `@phcdevworks/spectre-tokens@^4.16.0`. Consumers pick up the upstream dark
  mode fixes (outlined secondary buttons, ghost and link buttons, neutral icon
  box and card rail), rendered footer and nav accent rails, and
  `appearance="system"` footers that follow the nearest `data-spectre-theme`
  with no adapter change.

## [4.14.0] - 2026-10-23

**Release Title:** Action Color and Icon Parity

Contract change type: semantic change

### Added

- Full `@phcdevworks/spectre-ui` 5.8.0 parity, matching spectre-components
  1.25.0:
  - `SpIcon` renders an inline SVG from the icon sets `spectre-ui` 5.8.0 ships
    at `@phcdevworks/spectre-ui/icons` (Lucide) and `/icons/mdi`,
    `/icons/brands`, `/icons/fa-solid`, `/icons/fa-regular`, and
    `/icons/fa-brands`. Pass the imported icon export as `icon`, so only the
    icons a page imports load and the SVG renders on the server. `size`
    (`xs`–`3xl`) goes through `getIconSizeClasses`; omitted, the glyph follows
    the font size. `label` sets `role="img"`; omitted, the icon is
    `aria-hidden`. `title` renders an SVG `<title>`. Output matches `<sp-icon>`
    for the same icon.
  - The `action` colour, so a child theme recolours these with
    `data-spectre-action` on `<html>`: `SpButton` `variant="action"`, `SpQuote`
    `accentColor="action"`, and `SpFooter` `surface="action"` pass through the
    upstream option types, and `SpStat` gains `unitTone` (`accent` | `action`).
  - `SpProse` `size` (`md` | `lg` | `xl`) through `getProseClasses({ size })`.
  - `SpIconBox` `iconSize` (`xs`–`3xl`) through
    `getIconBoxClasses({ iconSize })`.
  - `SpSidebarGroup` ends its summary in a chevron
    (`getSidebarGroupIconClasses`) that turns when the group opens, replaceable
    through the `icon` slot; a new `content` slot is wrapped in
    `getSidebarGroupContentClasses`; `hovered` and `focused` reach
    `getSidebarGroupSummaryClasses`.
  - `SpSidebarToggle` `hovered` and `focused` through `getSidebarToggleClasses`.
  - Re-exported `getSidebarGroupIconClasses`, `getSidebarGroupContentClasses`,
    and the `StatUnitTone`, `ProseSize`, `IconBoxIconSize`, and
    `SidebarInteractiveRecipeOptions` types.

### Changed

- Peer ranges raised to `@phcdevworks/spectre-ui@^5.8.0` and
  `@phcdevworks/spectre-tokens@^4.15.0`.
- `SpSidebarGroup` summaries now always render the disclosure chevron. A summary
  slot that drew its own chevron shows two; drop the local one or pass it
  through the `icon` slot.
- Through `spectre-ui` 5.8.0, component text no longer drops below 16px:
  `SpLabel`, `SpFieldset` legends, `SpInput` helper and error text, `SpTabs`,
  `SpTable`, `SpBreadcrumb`, `SpAccordion` panels, footer text, and `SpProse`
  captions render at 16px. Headings and display text shrink below 768px through
  the new mobile-first token sizes.

### Fixed

- CI failed at `npm ci` on older Node 22 matrix entries because the Astro
  toolchain needs Node `>=22.23.4`. The GitHub Actions minimum moves to 22.23.4,
  and Buildkite runs in a pinned `node:24` container instead of the agent's own
  Node. The published package's `engines` range is unchanged.

## [4.13.0] - 2026-10-17

**Release Title:** Recipe and Utility Parity

Contract change type: semantic change

### Added

- Full `@phcdevworks/spectre-ui` 5.7.0 recipe and utility parity. Every
  token-backed class family upstream now has an adapter path, so Astro consumers
  no longer need hand-written utility class names:
  - `SpLink` on `getLinkClasses`, with `tone` (`default` | `onInverse`),
    `decoration`, `underlineOffset`, and `current` (`aria-current="page"`).
  - `SpDivider` on `getDividerClasses`, rendering an `<hr>`.
  - `SpSurface` on `getSurfaceClasses`, with every `--sp-surface-*` role
    (`page`, `card`, `subtle`, `overlay`, `input`, `inverse`, `hero`), the
    `hover`, `selected`, and `active` states, and `as`.
  - The utility recipes are re-exported unchanged as helpers:
    `getSpacingClasses`, `getLayoutClasses`, `getColorClasses`,
    `getPaletteClasses`, `getBorderClasses`, `getShadowClasses`,
    `getOpacityClasses`, `getZIndexClasses`, `getIconSizeClasses`,
    `getAspectRatioClasses`, `getElevationClasses`, `getMotionClasses`, and
    `getChartColorClasses`, with all of their option and scale types.
  - `spectreThemeModes` and `spectreDensityModes`, typed `SpectreThemeMode` and
    `SpectreDensityMode`.
- `SpText` forwards `fontSize` (numeric `12`–`128` scale), `tracking`,
  `decoration`, `underlineOffset`, `tabularNums`, and `balance`, and its `size`
  takes `7xl`, `8xl`, and `9xl`.
- `SpGrid` `columns` takes responsive `{ base, md, lg }` values through the
  upstream option type. `GridColumnsOptions` and `GridResponsiveColumns` are
  re-exported.
- `astro-adapter.contract.json` gains a `componentFamilies.utilityFamilies`
  category for helper-only families. The upstream parity test accepts it as a
  declaration, fails if one of these families ships an Astro component, and the
  README contract check requires a **utility** row for each.

### Changed

- Peer ranges raised to `@phcdevworks/spectre-ui@^5.7.0` and
  `@phcdevworks/spectre-tokens@^4.14.0`.
- Through `spectre-ui` 5.6.0, the `SpText` `lg`–`6xl` sizes follow the
  Tailwind-aligned font scale, so each renders one step smaller than before
  (`lg` is 18px instead of 20px). Use the next size up to keep a previous size.
  Components that used those steps internally render unchanged.

## [4.12.0] - 2026-10-11

**Release Title:** Child Theme and Composition Parity

Contract change type: additive

### Added

- Reached parity with `@phcdevworks/spectre-components` 1.23.0 and full
  `@phcdevworks/spectre-ui` 5.5.0 recipe parity, for the child-theme options
  requested by `spectre-base` (2026-10-11):
  - `SpText` forwards `leading` (`none` | `tight` | `snug` | `normal` |
    `relaxed` | `loose`), and its `variant` takes the new `accent`,
    `onSurfaceAccent`, `onInverseBrand`, and `onInverseAccent` roles.
  - `SpButton` takes `variant="accentOutline"`.
  - `SpStepper` forwards `tone` (`brand` | `accent`) to every step. Without
    `tone` the step classes are unchanged.
  - Every component with an accent rail takes `accentColor="accent"` through the
    upstream option types.
  - `SpQuote` on `getQuoteClasses` and its text and attribution recipes, with
    `size`, `surface`, `accent`, `accentColor`, `align`, and `cite`. The default
    slot is the quote; the `avatar`, `name`, `role`, and `organization` slots
    build the `<figcaption>`, which renders only when one of them is populated.
  - `SpStat` on `getStatClasses` and its figure, unit, and label recipes, with
    `size`, `align`, and `surface`. The `unit` slot renders inside the figure
    and the `label` slot beneath it.
  - `SpSectionHead` on `getSectionHeadClasses`, with `layout` (`stacked` |
    `split`), `align`, and `as` (`div` | `header` | `hgroup`). The `eyebrow` and
    `title` slots fill the title part; the default and `actions` slots fill the
    lead part.
- Phase 17 HTML element coverage: `SpProse` forwards `accentMarkers` for accent
  list markers. Edit marks, description lists, captions, table footers,
  `<meter>`, underlines, proofing marks, syntax highlighting, and the prose flow
  spacing reach `SpProse` and `SpTable` content from the upstream base and prose
  styles with no adapter change.
- Re-exported the quote, stat, and section-head helpers and the
  `QuoteRecipeOptions`, `QuoteAttributionRecipeOptions`, `QuoteSize`,
  `QuoteSurface`, `QuoteAccent`, `QuoteAccentColor`, `QuoteAlign`,
  `StatRecipeOptions`, `StatSize`, `StatAlign`, `StatSurface`,
  `SectionHeadRecipeOptions`, `SectionHeadLayout`, `SectionHeadAlign`,
  `StepperStepTone`, and `TextLeading` types.

### Changed

- Raised the peer ranges to `@phcdevworks/spectre-ui` `^5.5.0` and
  `@phcdevworks/spectre-tokens` `^4.13.0`, which the new recipes and options
  require. `.sp-prose` block spacing now follows the upstream
  `layout.prose.flow` steps.

## [4.11.0] - 2026-10-05

**Release Title:** Skeleton and Logo Cloud Parity

Contract change type: additive

### Added

- Reached parity with `@phcdevworks/spectre-components` 1.22.0 and full
  `@phcdevworks/spectre-ui` 5.4.0 recipe parity:
  - `SpSkeleton` on `getSkeletonClasses`, with `shape` (`text` | `rect` |
    `circle`) and `animated`. The placeholder renders `aria-hidden="true"`.
  - `SpLogoCloud` on `getLogoCloudClasses`, with `size`, `fill`, and `muted`,
    and the `SpLogoCloudItem` tile part on `getLogoCloudItemClasses`. Lit's
    `sp-logo-cloud` styles its direct children at runtime, so SSR markup uses
    the part component instead.
  - `SpFooter` forwards `appearance` (`dark` | `light` | `system`) and `surface`
    (`page` | `card` | `subtle` | `inverse` | `hero`).
  - `SpSection` forwards `hero` (`sm` | `md` | `lg`) and `attached`.
  - `SpText` forwards `weight` (`400`–`900`).
  - `SpNavItem` forwards `fullWidth` to `getDropdownClasses`, matching
    `sp-nav-item`; it previously leaked to the DOM as an attribute.
  - The `xl`, `2xl`, `3xl`, and `4xl` layout steps reach `SpSection`, `SpStack`,
    `SpGrid`, and `SpContainer` through the upstream option types.
- Re-exported `getSkeletonClasses`, `getLogoCloudClasses`,
  `getLogoCloudItemClasses`, and the `SkeletonRecipeOptions`, `SkeletonShape`,
  `LogoCloudRecipeOptions`, `LogoCloudSize`, `LogoCloudFill`,
  `FooterAppearance`, `FooterSurface`, and `TextWeight` types.

### Changed

- Raised the peer ranges to `@phcdevworks/spectre-ui` `^5.4.0` and
  `@phcdevworks/spectre-tokens` `^4.12.0`, which the new recipes and options
  require.

## [4.10.0] - 2026-09-27

**Release Title:** Complete Recipe and Composition Parity

Contract change type: additive

### Added

- Added Astro-native wrappers for the published Tabs/TabPanel,
  Accordion/AccordionItem, Breadcrumb, ListGroup/ListGroupItem, Offcanvas,
  Carousel, Table, Pagination, and Stepper recipe families. The wrappers keep
  state explicit and deterministic for SSR, use semantic native markup where
  available, and delegate every visual class to `@phcdevworks/spectre-ui`.
- Expanded `SpAlert` with the upstream `dismissible` contract, icon and dismiss
  slots, accessible dismiss labeling, the `brand` variant, and pass-through
  exports for `getAlertIconClasses` and `getAlertDismissClasses`.
- Re-exported every upstream helper and public recipe type needed to compose the
  new families outside the opinionated Astro wrappers.
- Reached full `@phcdevworks/spectre-ui@5.3.0` recipe parity with stable Astro
  wrappers for every remaining upstream family: `SpChoiceCard`, `SpDatepicker`
  (deterministic SSR month grid driven by ISO dates) and `SpDay`, `SpDisplay`,
  `SpHeading`, `SpLead`, `SpProse`, `SpExternalAuthButton`, `SpFileInput`,
  `SpInputGroup` and `SpInputGroupAddon`, `SpPopover`, `SpProgress`, `SpRange`,
  and `SpSwitch`.
- Re-exported the remaining upstream helpers and types:
  `getDropdownHeaderClasses`, `getDropdownDividerClasses`, every helper for the
  families above, and `CardPaddingSize`, `ContainerPadding`, `SectionSpacing`,
  `SectionGap`, `GridColStart`, `GridColStartOptions`, `GridTemplateOptions`,
  and `GridFixedTrackCountOptions`.
- Reached composition parity with `@phcdevworks/spectre-components` with Astro
  part components for the sub-parts it styles on marked children at runtime:
  `SpCardBleed`, `SpDropdownMenu`, `SpDropdownItem`, `SpDropdownHeader`,
  `SpDropdownDivider`, `SpFooterHeading`, `SpFooterText` (with `muted`),
  `SpFooterLinks`, `SpFooterDivider`, `SpNavLinks`, `SpSidebarGroup`,
  `SpSidebarHeader`, `SpTableRow`, `SpCarouselSlide`, and `SpCarouselIndicator`.
  Each part delegates to its upstream recipe and renders its classes during SSR.
  Client behavior such as focus traps and keyboard handling stays with
  spectre-components.
- Added `inventory` and `parity` pages to the examples app. They render every
  Phase 19 and Phase 20 family using Spectre layout components only, with no
  local styles.

### Fixed

- `SpBadge` now forwards `dot`, `SpContainer` forwards `padding`, `SpSection`
  forwards `spacing` and `gap`, and `SpGrid` forwards `colStart`. These options
  existed on the upstream recipe option types, but the wrappers dropped them
  into `...rest`, so they rendered as raw DOM attributes and applied no class.
- `SpNavItem` now forwards `active`, `disabled`, `hovered`, and `focused` to
  `getNavLinkClasses`. Active links get `aria-current="page"`. Disabled links
  drop their `href`, and disabled dropdown triggers become `disabled`.
- Fixed the 65 type errors that the new `astro check` step found in
  `src/components/*.astro`. Recipe options now go through `omitUndefined` to
  satisfy `exactOptionalPropertyTypes`. `role` and input `type` props use
  Astro's HTML attribute types. `SpTag` passes a typed `aria-pressed`. Rendered
  output is unchanged.
- Removed attributes passed to `<slot>` in `SpRating` and `SpTabs`. Astro
  ignores these, so output is unchanged. The README no longer claims the
  `SpRating` `star-icon` slot receives `isFilled`.

### Changed

- Raised the `@phcdevworks/spectre-ui` peer baseline to `^5.3.0` and the
  `@phcdevworks/spectre-tokens` peer baseline to `^4.11.0`.
- Every upstream recipe family is now declared stable in
  `astro-adapter.contract.json`; `notYetSupported` is empty.
- `tests/upstream-parity.test.ts` now fails when any upstream `get*Classes`
  helper is not re-exported or not declared in the contract. Family derivation
  also respects families the contract declares, so a hyphenated family such as
  `input-group` is no longer hidden behind the shorter `input` prefix.
- `npm run typecheck` now runs `astro check` after `tsc --noEmit`, so Astro
  component frontmatter and templates are type-checked in the gate
  (`@astrojs/check` added as a dev dependency).
- Made README family-table validation insensitive to Markdown column alignment
  and hardened existing tests against Astro's development source attributes.

## [4.9.0] - 2026-09-20

**Release Title:** Accent Rails and Viewport Dropdowns

Contract change type: additive

### Added

- `SpCard` now forwards `accent` and `accentColor` to `getCardClasses`, exposing
  the upstream card edge-accent rail (`@phcdevworks/spectre-ui` 5.1.0+) without
  local CSS or duplicated validation. Existing output is unchanged when both
  props are omitted.
- Closed a components-wide accent-rail parity gap against
  `@phcdevworks/spectre-ui` 5.1.0–5.2.0: `SpTestimonial`, `SpPricingCard`,
  `SpNav`, `SpFooter`, `SpModal`, `SpToast`, and `SpTooltip` now forward
  `accent`/`accentColor`; `SpBadge` forwards `accentRail`/`accentRailColor`
  (named distinctly upstream since `variant="accent"` already names badge's
  single-tone fill); and `SpNavItem`'s dropdown menu forwards
  `accent`/`accentColor`. Previously these props existed on the recipe option
  types but silently fell through to `...rest` and leaked onto the DOM as raw
  attributes instead of applying any class.
- `SpDropdown` and `SpNavItem` now forward the upstream `viewport` option
  (full-viewport-width dropdown menus, `@phcdevworks/spectre-ui` 5.2.0) to both
  the trigger wrapper and menu panel, alongside the existing `mega` pairing.
- Re-exported `getCardBleedClasses` (plus `CardBleedRecipeOptions`,
  `CardBleedEdge`, `CardBleedPaddingSize`) from `@phcdevworks/spectre-ui` 5.1.0
  for full-bleed child composition inside a padded `SpCard`.
- Re-exported the upstream accent edge and color types documented by each
  affected component.

### Changed

- Standardized the package summary against the approved PHCDevworks product
  description.
- Raised the `@phcdevworks/spectre-ui` peer baseline to `^5.2.0` and the
  `@phcdevworks/spectre-tokens` peer baseline to `^4.9.0`, matching the minimum
  upstream contracts required by the new recipe options.

## [4.8.0] - 2026-09-05

**Release Title:** Contract and Consumer Validation

Contract change type: semantic change

### Changed

- Upgraded the development and validation stack, including Astro 7.3.1, ESLint
  10.10.0, and Vitest 5.0.0, while preserving the existing consumer peer ranges.
  Local validation now exercises the latest compatible Spectre UI and token
  packages.
- CI now installs and builds the six-page example application against the
  locally built adapter on both supported Node matrix entries, catching
  integration failures beyond the package-level test suite.

### Fixed

- Hardened root-export validation to reject undeclared component, recipe, type,
  namespace, and wildcard re-exports. The public contract and README inventory
  now include the already-exported `GridAlign` and `StackGap` types.
- Restored ecosystem-manifest parity for `SpFooterChip`, `SpFooterLink`,
  `SpNavItem`, `SpSidebarLink`, and `SpText`, and added validation that prevents
  package exports and manifest exports from drifting again.
- Corrected the README component total from thirty to thirty-five.

## [4.7.0] - 2026-09-01

**Release Title:** Inverse Surface Recipe Alignment

Contract change type: additive

### Added

- Bumped `@phcdevworks/spectre-tokens` to `^4.7.0` and `@phcdevworks/spectre-ui`
  to `^5.0.0` (peer and dev ranges, plus the `examples/` app), picking up the
  new inverse-surface recipe surface those releases shipped. No adapter code
  changes were required — every affected component (`SpCard`, `SpBadge`,
  `SpButton`, `SpText`, `SpContainer`, `SpTestimonial`) already extends the
  upstream recipe option types and passes props straight through, so the new
  union members are available for free:
  - `SpCard`'s `padded` prop now also accepts `'sm'`/`'lg'` (in addition to
    `boolean`), from `getCardClasses`' new `component.card.padding` scale.
  - `SpBadge` and `SpButton` gained an `inverse` variant, from
    `getBadgeClasses`/`getButtonClasses`' new on-dark treatment.
  - `SpText` gained `onInverse`/`onInverseMuted` variants.
  - `SpContainer`'s `maxWidth` prop now also accepts `'wide'`.
  - `getSurfaceClasses`-backed markup can opt into `.sp-surface--inverse`.
- Documented `SpTestimonial`'s previously-undocumented `variant` prop and its
  new `'elevated'` default in the README (inline union, since upstream does not
  export a `TestimonialVariant` type name — unlike every other recipe family's
  variant type).
- `spectre-ui` 5.0.0's breaking recipe-default changes (boolean options no
  longer defaulting to `true` when omitted; `getTestimonialClasses()` defaulting
  `variant` to `'elevated'`) required no adapter changes: `SpCard`, `SpSpinner`,
  and `SpTestimonial` already forward `padded`/`loading`/`variant` unresolved,
  and this package's own README/tests never documented or asserted the old
  implicit defaults.

## [4.6.0] - 2026-08-21

**Release Title:** Astro Navigation Helpers and Layout Parity

Contract change type: additive

### Added

- Bumped `@phcdevworks/spectre-tokens` to `^4.5.0` and `@phcdevworks/spectre-ui`
  to `^4.3.0`, and caught up to the new recipe surface those releases shipped:
  - `SpGrid` — new `align` prop (`start`/`center`/`end`/`baseline`/`stretch`),
    surfacing `getGridClasses`' `align` option added in `spectre-ui` 4.2.0.
  - `SpStack` — new `gap` prop (`sm`/`md`/`lg`, default `md`), surfacing
    `getStackClasses`' `gap` option added in `spectre-ui` 4.3.0. Matches the
    parity work `@phcdevworks/spectre-components` shipped in `1.17.0` for the
    same two upstream options.
- New `SpFooterLink` and `SpFooterChip` components, backed by
  `getFooterLinkClasses`/`getFooterChipClasses`. Previously `SpFooter`'s README
  guidance had consumers hand-build `<a>`/`<span>` elements from the bare recipe
  helpers; these give the same interactive-element treatment `SpTag`/`SpBadge`
  already have (`active`/`disabled`/`hovered`/`focused`). Closes a
  component-surface gap versus `@phcdevworks/spectre-components`'s
  `sp-footer-link`/`sp-footer-chip` (shipped there in `1.16.0`).
- New `SpSidebarLink` component, backed by `getSidebarLinkClasses`, replacing
  the README's prior hand-built `<a>` guidance for `SpSidebar` nav groups.
  Closes a component-surface gap versus `@phcdevworks/spectre-components`'s
  `sp-sidebar-link` (shipped there in `1.16.0`).
- `GridAlign` and `StackGap` types are now re-exported from
  `src/recipes/index.ts` alongside the other `SpGrid`/`SpStack` option types —
  previously usable only through `GridRecipeOptions`/`StackRecipeOptions`, not
  by name.
- Declared the `prose` recipe family (`getProseClasses`, added in `spectre-ui`
  4.2.0) as `notYetSupported` in `astro-adapter.contract.json` and the README's
  Component Family Stability table — no adapter component exists for it yet, and
  `spectre-components` has no `sp-prose` equivalent either.

## [4.5.0] - 2026-08-19

**Release Title:** Explicit Grid Templates and Rating State Parity

Contract change type: additive

### Fixed

- `SpRating` now forwards `disabled` to `getRatingTextClasses` for the optional
  text label (the default slot), matching `getRatingStarsClasses` and
  `getRatingStarClasses`, which already received it. Previously the label
  rendered without `sp-rating-text--disabled` when the rating was disabled.
  Found auditing this adapter against `@phcdevworks/spectre-components`'s
  `sp-rating`, which already wired this option through.

### Added

- Added an `explicitTemplate` prop to `SpGrid`, forwarding to the
  `getGridClasses` `explicitTemplate` option added in
  `@phcdevworks/spectre-ui@4.1.0`: a named, finite set of asymmetric
  column-template shapes (`"edge-fluid-edge"`, `"label-fluid-fluid"`) for
  layouts `columns`/`span`/`leadingTracks`/`fixedTracks` cannot express.
  Mutually exclusive with those options, matching the upstream contract.
  Re-exported the `GridTemplate` and `GridExplicitTemplateOptions` types,
  unblocked by `@phcdevworks/spectre-ui@4.1.1` adding them to its own `recipes`
  barrel.
- Bumped the `@phcdevworks/spectre-tokens` peer dependency range to `^4.4.0` and
  `@phcdevworks/spectre-ui` to `^4.1.1`.

## [4.4.0] - 2026-08-09

**Release Title:** Production Layout and Compact Button Parity

Contract change type: additive

### Added

- Completed Grid v2 parity on `SpGrid`: added `columnGap`, `rowGap`, `offset`,
  `rowSpan`, `rowOffset`, `order`, `leadingTracks`, and `fixedTracks` props,
  forwarding to the matching `getGridClasses` options added in
  `@phcdevworks/spectre-ui@4.0.0`. `leadingTracks`/`fixedTracks` enable custom
  track sizing without hand-rolled `grid-template-columns`. Re-exported the
  `GridOffset`, `GridOffsetOptions`, `GridOrder`, `GridOrderOptions`,
  `GridLeadingWeight`, `GridLeadingWeightOptions`, `GridLeadingTracksOptions`,
  `GridFixedTrackCount`, and `GridFixedTracksOptions` types. Closes the Grid v2
  deferred sub-scope tracked in `ROADMAP.md`.
- Added a `mega` prop to `SpDropdown`, forwarding to the upstream
  `getDropdownClasses` `mega` option added in `@phcdevworks/spectre-ui@4.0.0`,
  for wide-menu panels anchored to the nearest positioned ancestor instead of
  the trigger.
- Added a `mega` prop to `SpNavItem` (dropdown mode), forwarding to both the
  `getDropdownClasses` wrapper and the `getDropdownMenuClasses` menu panel,
  matching upstream's paired `mega` contract.
- Re-exported the new Footer sub-recipe helpers — `getFooterHeadingClasses`,
  `getFooterTextClasses`, `getFooterMutedClasses`, `getFooterLinksClasses`,
  `getFooterLinkClasses`, `getFooterDividerClasses`, and `getFooterChipClasses`
  — and their `FooterLinkRecipeOptions` and `FooterChipRecipeOptions` types,
  added in `@phcdevworks/spectre-ui@4.0.0`. Consumer-driven footer content
  (headings, text, links, dividers, chips) follows the same re-export-only
  pattern as `SpNav`'s `getNavLinksClasses`/`getNavLinkClasses`; no new Astro
  components.
- Added a `compact` prop to `SpButton`, forwarding to the upstream
  `getButtonClasses` `compact` option added in `@phcdevworks/spectre-ui@4.0.0`.
  Shrinks the visible box below the minimum touch target while an invisible
  `::after` pseudo-element preserves the full accessible hit area, for dense
  secondary actions.

### Changed

- Bumped the `@phcdevworks/spectre-ui` peer dependency from `^3.2.0` to `^4.0.0`
  and the `@phcdevworks/spectre-tokens` peer dependency from `^4.1.0` to
  `^4.3.0`.

## [4.3.0] - 2026-08-05

**Release Title:** Phase 15 - Text Transform and Grid Span Parity

Contract change type: additive

### Added

- Added a `transform` prop to `SpText`, forwarding to the upstream
  `getTextClasses` `transform` option
  (`"none" | "uppercase" | "lowercase" | "capitalize"`) added in
  `@phcdevworks/spectre-ui@3.2.0`. Re-exported the `TextTransform` type.
- Added a `span` prop to `SpGrid` (Grid v2), forwarding to the upstream
  `getGridClasses` `span` option added in `@phcdevworks/spectre-ui@3.2.0`.
  Accepts a single column-span value (`1`-`12` or `full`) or a per-breakpoint
  `{ base, md, lg }` object. Re-exported the `GridSpan` and `GridSpanOptions`
  types. Closes the Grid v2 item tracked in `ROADMAP.md`.

### Changed

- Bumped the `@phcdevworks/spectre-tokens` peer dependency from `^4.0.0` to
  `^4.1.0` and `@phcdevworks/spectre-ui` from `^3.0.0` to `^3.2.0`.

## [4.2.0] - 2026-07-31

**Release Title:** No single roadmap phase - SpNavItem Component

Contract change type: additive

### Added

- Added `SpNavItem`, calling the upstream `getDropdownClasses`,
  `getDropdownMenuClasses`, and `getNavLinkClasses` recipes. Renders a plain
  `<a>` link by default, or a dropdown trigger `<button>` + menu panel when
  `dropdown` is set, matching the `sp-nav-item` component added to
  `@phcdevworks/spectre-components`. Open/close and interaction state stay
  consumer-driven, since this package ships no client-side JS.

## [4.1.0] - 2026-07-29

**Release Title:** Phase 13 - SpText Component

Contract change type: additive

### Added

- Added `SpText`, calling the upstream `getTextClasses` recipe. Accepts an `as`
  prop (`h1`–`h6`, `p`, `span`, defaulting to `p`) that swaps the rendered tag
  without changing the recipe call, so no separate `SpHeading` component is
  needed. Closes the `text` family gap tracked as "not yet supported" since
  4.0.0. Requested by `spectre-base`.

### Changed

- Aligned the example app with Astro 7.1 and TypeScript 7.

## [4.0.0] - 2026-07-26

**Release Title:** Phase 12 - Spectre v4/v3 Alignment

Contract change type: breaking

### Added

- Re-exported the new upstream `getTextClasses` typography recipe and its
  `TextFamily`, `TextRecipeOptions`, `TextSize`, and `TextVariant` types. The
  `text` family is recorded as not yet supported by an Astro component.

### Changed

- Raised the required Spectre peer ranges to
  `@phcdevworks/spectre-tokens@^4.0.0` and `@phcdevworks/spectre-ui@^3.0.0`,
  aligning the adapter and example app with the new major upstream contracts.
- Removed stale Tailwind integration claims and the deleted
  `@phcdevworks/spectre-ui/tailwind` export from adapter metadata and
  documentation. Precompiled Spectre UI CSS and recipe helpers remain the
  supported styling contract.
- Refreshed the ESLint and Prettier development toolchain with synchronized
  lockfile metadata.

## [3.7.0] - 2026-07-21

**Release Title:** Phase 11 - TypeScript 7 Peer Support

Contract change type: additive

### Changed

- Widened the `typescript` peer dependency range to add TypeScript 7 support:
  `^5.9 || ^6.0` → `^5.0 || ^6.0 || ^7.0`. Internal tooling
  (ESLint/typescript-eslint) runs against TypeScript 6 via an
  `npm:@typescript/typescript6` alias since `typescript-eslint` does not yet
  support TypeScript 7's programmatic API; TypeScript 7's native compiler is
  available via the `@typescript/native` devDependency alias.
- Synchronized the adapter contract with the widened TypeScript peer range and
  added build-time validation for package version and peer-dependency parity.
- Raised the example app's Astro baseline to `^7.1.3`, matching the validated
  local toolchain and avoiding advisories affecting its prior resolved version.

## [3.6.0] - 2026-07-15

**Release Title:** Phase 11 - Nav Alignment and Upstream 2.9 Alignment

Contract change type: additive

### Added

- Added the `SpNav.align` option with `"start"`, `"center"`, and `"end"` values,
  forwarding alignment directly to the upstream `getNavClasses()` recipe without
  leaking the adapter prop to rendered markup.
- Re-exported the upstream `NavAlign` type for typed consumer composition.

### Changed

- Bumped the `@phcdevworks/spectre-ui` peer, contract, example, and local
  development ranges to `^2.9.0`, the first upstream release that provides the
  nav alignment recipe contract.

## [3.5.0] - 2026-07-14

**Release Title:** Phase 11 - Sidebar External Toggle and Upstream 2.8 Alignment

Contract change type: additive

### Added

- Added the `SpSidebarToggle` Astro component as both a root export and direct
  component entrypoint. Its required `for` prop targets an `SpSidebar` by id,
  allowing the toggle to be composed inside navigation or other page chrome.
- Added `SpSidebar.hideToggle` so consumers can suppress the built-in toggle
  when using an external `SpSidebarToggle`.
- Re-exported the upstream `getSidebarGroupClasses()` and
  `getSidebarGroupSummaryClasses()` helpers for consumer-composed collapsible
  sidebar navigation groups.

### Changed

- Bumped the `@phcdevworks/spectre-ui` peer, contract, example, and local
  development ranges to `^2.8.0`, adopting the complete upstream sidebar toggle
  styling and collapsible group recipe contract.
- Refreshed Astro and TypeScript ESLint development dependencies with
  synchronized lockfile metadata.

### Fixed

- Rebinds sidebar interaction after Astro client-side navigation so newly
  swapped sidebar shells and their external toggles remain interactive without
  accumulating stale toggle listeners.
- Removed the shared fallback shell id from id-less sidebars, preventing
  duplicate ids when multiple self-contained sidebars render on one page, and
  synchronized toggle `aria-expanded` state with the drawer state.

## [3.4.2] - 2026-07-14

**Release Title:** Phase 10 - Maintenance - Documentation and Tooling Alignment

Contract change type: N/A

### Changed

- Aligned the README's root-import and direct-component-entrypoint examples with
  the form components already published in the package contract, and refreshed
  maintainer documentation for the existing README and built-package validation
  coverage.
- Refined package and repository documentation and updated the declared npm
  package-manager version.
- Refreshed development tooling, including Astro, Spectre UI, the ecosystem
  manifest validator, linting, formatting, testing, and TypeScript execution
  dependencies. Published peer dependency ranges and runtime behavior are
  unchanged.

## [3.4.1] - 2026-07-02

**Release Title:** Phase 10 - Release Metadata and Tooling Patch

Contract change type: N/A

### Changed

- Prepared the package for the `3.4.1` patch release by refreshing release
  metadata and local tooling versions. Updated local development dependencies
  for Astro, Node types, and `@phcdevworks/spectre-ui`.
- Bumped `peerDependencies["@phcdevworks/spectre-ui"]` to `^2.7.1` so consumers
  install the same upstream patch floor this adapter release was validated
  against.
- Synchronized release-readiness documentation and ecosystem manifest exports
  with the already-published component surface.

## [3.4.0] - 2026-06-30

**Release Title:** Phase 10 - Select and Textarea State Forwarding

Contract change type: additive

### Changed

- **`SpSelect`/`SpTextarea` full recipe option forwarding**: Both components now
  destructure and forward `size`, `state`, `fullWidth`, `pill`, and `loading` to
  `getSelectClasses`/`getTextareaClasses`, in addition to the existing
  `disabled`/`focused`. Previously only `disabled`/`focused` reached the recipe
  call, silently dropping size/shape options and the new invalid/success/loading
  states shipped in `@phcdevworks/spectre-ui@2.7.0`. Both components also gained
  an explicit `aria-invalid` prop (defaulting to `"true"` when
  `state="invalid"`) and `aria-busy` (set when `loading`), matching `SpInput`'s
  accessibility pattern.
- Bumped `peerDependencies["@phcdevworks/spectre-ui"]` to `^2.7.0` and
  `peerDependencies["@phcdevworks/spectre-tokens"]` to `^3.3.1`, closing
  dependency drift against the current published `project-design` versions.
  `astro-adapter.contract.json` and `examples/package.json` updated to match.

## [3.3.0] - 2026-06-28

**Release Title:** Phase 10 - Form-Field Component Parity

Contract change type: additive

### Added

- **Form-field components**: Added `SpCheckbox`, `SpRadio`, `SpSelect`,
  `SpTextarea`, `SpFieldset`, and `SpLabel`, closing the Phase 10 parity gap
  against `spectre-components`. Each wraps its corresponding
  `@phcdevworks/spectre-ui@2.6.0` recipe (`getCheckboxClasses`,
  `getRadioClasses`, `getSelectClasses`, `getTextareaClasses`,
  `getFieldsetClasses`/`getFieldsetLegendClasses`, `getLabelClasses`) with no
  local styling or accessibility-id association logic - association between
  `SpLabel`'s `for` and a control's `id` is the consumer's responsibility, same
  as plain HTML. All six are exported from the root package, declared in
  `astro-adapter.contract.json` as `stable`, and covered by dedicated SSR tests
  plus `tests/rendering.test.ts` coverage.

### Changed

- Bumped `peerDependencies["@phcdevworks/spectre-ui"]` to `^2.6.0` and
  `peerDependencies["@phcdevworks/spectre-tokens"]` to `^3.2.0`, closing
  dependency drift against the current published `project-design` version.

## [3.2.0] - 2026-06-25

**Release Title:** Phase 9 - Sidebar Composition Parity

Contract change type: additive

### Changed

- Bumped `peerDependencies["@phcdevworks/spectre-ui"]` to `^2.5.0`.
- Re-exported `getSidebarHeaderClasses` and the `SidebarLinkLevel` type from
  `@phcdevworks/spectre-ui`, unblocking Phase 9 sidebar header and nested link
  indentation. Consumers compose section headers and indented child links
  directly in `SpSidebar`'s default slot using `getSidebarHeaderClasses()` and
  `getSidebarLinkClasses({ level: "child" })`, matching the existing
  consumer-composed pattern for `getSidebarLinkClasses`.

## [3.1.0] - 2026-06-24

**Release Title:** Phase 8 - App Shell Hardening

Contract change type: additive

### Changed

- Bumped `peerDependencies["@phcdevworks/spectre-ui"]` to `^2.4.0`.
- `SpSidebar` now applies `getSidebarToggleClasses()` to its toggle button
  instead of the hardcoded `sp-sidebar-toggle` string, fixing a z-index bug
  where the backdrop sat above the toggle button once the sidebar was open.
- `SpStack` gained an `align` prop (`"center" | "stretch"`) mapping to the
  upstream `getStackClasses({ align })` option, defaulting to `"center"` to
  match upstream's backward-compatible default.

## [3.0.0] - 2026-06-24

**Release Title:** Phase 8 - Astro 7 Alignment

Contract change type: breaking

### Changed

- Bumped the Astro host-framework peer dependency from `^6.1.3` to `^7.0.0`.
- Aligned local development and the example app with Astro `^7.0.2`.

## [2.10.0] - 2026-06-19

**Release Title:** Phase 7 - App Shell Layout

Contract change type: additive

### Added

- Added `SpSidebar` component. Renders as `<aside>` by default (also `"div"`,
  `"nav"`). Calls `getSidebarClasses`. The first adapter component to own
  interactive state: renders a wrapper with `data-sidebar-open="false"` (closed
  by default, SSR-safe), a hamburger toggle button, and a backdrop element
  (`getSidebarBackdropClasses`) that close the drawer on tap. Build sidebar
  links in the default slot using the re-exported `getSidebarLinkClasses`
  helper.
- Added `SpFooter` component. Renders as `<footer>` by default (also `"div"`,
  `"section"`). Supports `bordered` and `fullWidth`, mapped to
  `getFooterClasses`.
- Added `basis` prop to `SpStack`, mapped to `getStackClasses`. `"sidebar"`
  gives a flex child a fixed sidebar width.
- Added `maxWidth` prop to `SpContainer`, mapped to `getContainerClasses`.
  `"prose"` bounds content to a readable line length.
- Added `SpSidebar` and `SpFooter` to the adapter contract as stable families
  (Phase 7 - App Shell Layout).
- Bumped `peerDependencies["@phcdevworks/spectre-ui"]` to `^2.3.0` and
  `peerDependencies["@phcdevworks/spectre-tokens"]` to `^3.1.0` to cover the
  Stack/Container option additions and Sidebar/Footer recipes.

## [2.9.0] - 2026-06-18

**Release Title:** Phase 6 - Grid Component

Contract change type: additive

### Added

- Added `SpGrid` component. Renders as `<div>` by default (also `"section"`,
  `"ul"`, `"ol"`). Supports `columns` (`1 | 2 | 3 | 4 | 6 | 12`) and `gap`
  (`"sm" | "md" | "lg"`) mapped directly to `getGridClasses`.
- Added `SpGrid` to the adapter contract as a stable family (Phase 6 - Grid
  Component v1).
- Bumped `peerDependencies["@phcdevworks/spectre-ui"]` to `^2.2.0` to cover the
  grid recipe.

## [2.8.0] - 2026-06-17

**Release Title:** Phase 5 - Layout Component Expansion

Contract change type: additive

### Added

- Added `SpContainer` component. Renders as `<div>` by default (also
  `"section"`, `"main"`, `"article"`, `"aside"`). Calls `getContainerClasses`.
- Added `SpStack` component. Renders as `<div>` by default (also `"section"`,
  `"ul"`, `"ol"`, `"nav"`). Supports `direction` (`"vertical"` | `"horizontal"`)
  mapped to `getStackClasses`.
- Added `SpSection` component. Renders as `<section>` by default (also `"div"`,
  `"article"`, `"aside"`, `"main"`). Calls `getSectionClasses`.
- Added `SpContainer`, `SpStack`, and `SpSection` to the adapter contract as
  stable families (Phase 5 - Layout Components).
- Bumped `peerDependencies["@phcdevworks/spectre-tokens"]` to `^3.0.0` and
  `peerDependencies["@phcdevworks/spectre-ui"]` to `^2.1.0` to cover the layout
  recipes.

## [2.7.0] - 2026-06-10

**Release Title:** Phase 4 - Component Expansion

Contract change type: additive

### Added

- Added `SpNav` component. Renders as `<nav>` by default (also `"div"`,
  `"header"`, `"section"`). Supports `bordered`, `sticky`, and `fullWidth`.
- Added `SpToast` component. Renders `role="status"`, `aria-live="polite"`, and
  `aria-atomic="true"` by default. Supports `variant`, `dismissed`, and
  `fullWidth`. A named `icon` slot is wrapped in `getToastIconClasses` styling
  when used.
- Added `SpTooltip` component. Renders `role="tooltip"` by default. Supports
  `placement` and `visible`.
- Added `SpDropdown` component. Renders the dropdown container. Supports
  `fullWidth`.
- Added `SpModal` component. Renders an overlay (`getModalOverlayClasses`)
  wrapping the modal element (`getModalClasses`) with `role="dialog"` and
  `aria-modal="true"`. Supports `open` and `fullWidth`.
- Re-exported `getNavLinksClasses`, `getNavLinkClasses`, `getToastIconClasses`,
  `getDropdownMenuClasses`, `getDropdownItemClasses`, and their option/variant
  types for building nav links, toast icons, and dropdown menus/items in
  component slots.
- Added `SpNav`, `SpToast`, `SpTooltip`, `SpDropdown`, and `SpModal` to the
  adapter contract as stable families (Phase 4).
- Bumped `peerDependencies["@phcdevworks/spectre-tokens"]` to `^2.9.0` and
  `peerDependencies["@phcdevworks/spectre-ui"]` to `^1.9.0`.

## [2.6.0] - 2026-06-07

**Release Title:** Phase 3 - Component Completion and Ecosystem Manifest

Contract change type: additive

### Added

- Added `SpSpinner` component. Renders as `<div role="status">` with a default
  `aria-label` of `"Loading"`. Supports `variant`, `size`, `disabled`, and
  `loading` props. `loading` implies disabled state and sets `aria-busy="true"`.
- Added `SpTag` component with polymorphic `as` prop (`"span"` default, also
  `"div"`, `"li"`, `"a"`, `"button"`). Supports `variant`, `size`,
  `dismissible`, `selected` (with `aria-pressed`), `interactive`, `fullWidth`,
  `disabled`, and `loading`. Follows the same interactive/ARIA guard pattern as
  `SpAlert`.
- Exported `SpinnerVariant` type from the package root and recipes barrel.
- Added `SpSpinner` and `SpTag` to the adapter contract as stable families.
- Added `@phcdevworks/spectre-manifest` as a devDependency.
  `spectre.manifest.json` at the repo root declares this package's ecosystem
  role, layer, exports, and allowed dependency targets. `check:ecosystem`
  validates it in the check pipeline.

### Fixed

- `SpAlert` now supports polymorphic rendering as `<a>` or `<button>` tags,
  automatically infers its interactive state from the tag, and implements proper
  accessibility guarding (role assignment and href suppression).

## [2.5.0] - 2026-06-03

**Release Title:** Phase 3 - Contract Hardening and Accessibility Parity

Contract change type: additive

### Fixed

- `SpBadge`, `SpButton`, `SpCard`, `SpIconBox`, `SpPricingCard`, `SpRating`, and
  `SpTestimonial` now pass through explicit `id` and `aria-describedby`
  attributes, improving deterministic accessible associations for SSR output.
- `SpInput` now uses upstream recipe helpers for its wrapper, label, helper
  text, and error message parts instead of local class strings, keeping the
  adapter thin and aligned with `@phcdevworks/spectre-ui`.
- `SpInput` now treats `state="loading"` as functionally equivalent to
  `loading={true}` and `state="disabled"` as functionally equivalent to
  `disabled={true}`, including disabled styling and ARIA behavior.
- `SpInput` now forwards disabled and loading state into the upstream input
  recipe so rendered classes match the functional input state.
- `SpTestimonial` now forwards `variant` to the upstream testimonial recipe
  without leaking the prop to rendered markup.

### Added

- Added `fullWidth` prop support for `SpIconBox`, forwarding the state to the
  upstream icon box recipe without leaking adapter-only props to rendered
  markup.
- Added `astro-adapter.contract.json` as the machine-readable adapter contract
  for root exports, component entrypoints, peer dependency expectations, stable
  component families, and thin-adapter invariants.
- `tests/upstream-parity.test.ts` - derives upstream component families from
  `@phcdevworks/spectre-ui` recipe exports and cross-references them against
  `astro-adapter.contract.json`. CI fails if upstream adds a recipe family not
  declared in `stable`, `provisional`, or `notYetSupported`, or if a stable
  family has no corresponding `.astro` component.
- `tests/smoke.test.ts` - exercises the built `dist/` artifacts directly:
  verifies `dist/index.js` component and helper exports, upstream pass-through
  identity, component entrypoint files in `dist/components/`, and
  `dist/index.d.ts` declarations.
- `scripts/validate-readme-contract.ts` - fails the build if any
  contract-declared component is missing a `### SpName` section in `README.md`,
  or if the CSS import guidance, peer dependency reference, recipe helpers
  section, or component family stability table entries drift from the manifest.
- `scripts/propose-version.ts` - proposes a release version from changelog
  classifications and dependency/package state.
- `astro-adapter.contract.json` `componentFamilies.notYetSupported` populated
  with `alert`, `avatar`, `spinner`, and `tag` - the four upstream recipe
  families available in `@phcdevworks/spectre-ui` ^1.7.0 that are not yet bound
  by this adapter.
- `examples/README.md` updated to document example app purpose, boundary rules
  (not a contract authority, stable components only, no local styling), and
  setup instructions.
- README component family stability table now lists the four `notYetSupported`
  families so consumers can see what is planned.
- `validate-package-contract.ts` now validates root exports and recipe
  helpers/types against `astro-adapter.contract.json`, so CI fails if
  `src/index.ts` or `src/recipes/index.ts` drift from the declared public
  surface.
- `validate-package-contract.ts` now validates component entrypoints
  bidirectionally against `astro-adapter.contract.json`, so CI fails if
  `package.json` exports and the contract manifest diverge.
- `validate-package-contract.ts` now enforces thin-adapter invariants by
  rejecting `<style>` blocks and CSS custom property definitions in
  `src/components/*.astro`, protecting against local CSS ownership drift.
- Added regression coverage for the new `id`, `aria-describedby`, `fullWidth`,
  testimonial variant, and `SpInput` state/recipe behavior.

### Changed

- Updated the peer dependency contract for `@phcdevworks/spectre-tokens` to
  `^2.6.0`, while refreshing local development against
  `@phcdevworks/spectre-tokens` `^2.7.0`, `@phcdevworks/spectre-ui` `^1.7.0`,
  Astro `6.4.3`, Vitest `4.1.8`, TypeScript-ESLint `8.60.1`, and npm `11.16.0`.
- README now documents component family stability directly from the adapter
  contract, including stable Astro families and upstream families that are not
  yet supported.
- `CONTRIBUTING.md` now includes a contract coverage map tying public adapter
  surfaces to their enforcing tests or validation scripts.
- `examples/README.md`, `ROADMAP.md`, and `TODO.md` were refreshed around the
  adapter contract boundary, example-app authority, and remaining follow-up
  priorities.
- `src/recipes/index.ts` now re-exports the upstream input sub-part recipe
  helpers used by `SpInput`.

## [2.4.0] - 2026-05-22

**Release Title:** Phase 3 - Interactive State Inference and Adapter Readiness

Contract change type: additive

### Fixed

- `SpBadge`, `SpIconBox`, `SpPricingCard`, `SpRating`, and `SpTestimonial` now
  automatically infer interactive state when rendered as `a` or `button` tags,
  so callers no longer need to pass `interactive` explicitly for native
  interactive elements.
- Tightened `disabled` attribute handling in `SpButton` so it aligns with the
  shared polymorphic interactive attribute contract.

### Added

- Added regression tests for interactive state inference across all affected
  components (`SpBadge`, `SpIconBox`, `SpPricingCard`, `SpRating`,
  `SpTestimonial`).

### Changed

- Synchronized components and re-exports with the latest upstream contracts from
  `@phcdevworks/spectre-ui` v1.5.0 and `@phcdevworks/spectre-tokens` v2.5.0.
- Clarified AI guidance and README layer language so this package is documented
  as the Astro adapter layer downstream of `@phcdevworks/spectre-ui`, while
  `@phcdevworks/spectre-components` owns framework-agnostic Lit web components.
- Added root Copilot support guidance to match the Spectre AI instruction
  structure used by `@phcdevworks/spectre-tokens`.
- Corrected README automation wording so Jules' bounded maintenance commit
  authority matches `JULES.md`.
- Refreshed README project badges and quick links so npm, CI, license, Node,
  code of conduct, changelog, roadmap, and security references are current.
- Updated shared agent guidance to reference the root Copilot support file.
- Updated devDependencies and `packageManager` field to reflect the current
  local development environment.

## [2.3.0] - 2026-05-05

**Release Title:** Phase 2 - Slot Hygiene and Upstream Recipe Alignment

Contract change type: additive

### Added

- Added `fullHeight` prop support for `SpPricingCard` and `SpTestimonial`,
  forwarding the state to the upstream recipe contract without leaking
  adapter-only props to rendered markup.
- Added `pill` prop support for `SpIconBox`, keeping the Astro wrapper aligned
  with upstream icon box recipe options.
- Added regression coverage for `SpButton`, `SpIconBox`, `SpPricingCard`, and
  `SpTestimonial` covering interactive tabindex behavior, recipe prop
  forwarding, slot wrapper rendering, and DOM prop leakage prevention.

### Changed

- Improved `SpPricingCard` SSR output by rendering badge, price, and description
  wrapper elements only when their corresponding slots are provided.
- Improved `SpTestimonial` SSR output by conditionally rendering quote, author,
  author info, author name, and author title wrappers based on populated slots.
- Forwarded interactive state into shared attribute resolution for `SpButton`
  and `SpIconBox` so non-native interactive elements receive consistent tabindex
  guarding.
- Consolidated recipe re-exports through a single upstream
  `@phcdevworks/spectre-ui` export block while preserving the public adapter
  recipe surface.
- Updated the package to `2.3.0`, aligned the published peer and local
  development contract around `@phcdevworks/spectre-ui` `^1.5.0`, refreshed
  local development against Astro `6.2.2`, ESLint `10.3.0`, and
  TypeScript-ESLint `8.59.1`, and updated the example app dependencies and Node
  engine range to match the adapter contract.

## [2.2.0] - 2026-04-25

**Release Title:** Phase 2 - Interactive State Parity and Shared Attribute
Guarding

Contract change type: additive

### Added

- Added `active` prop support for `SpInput`, forwarding the state to the
  upstream input recipe without leaking adapter-only props to rendered markup.
- Added interactive, hovered, focused, and active state forwarding for
  `SpPricingCard`, `SpRating`, and `SpTestimonial`, keeping Astro output aligned
  with the upstream `@phcdevworks/spectre-ui` recipe contract.
- Added shared interactive attribute resolution for component wrappers so
  disabled links, non-native interactive elements, default button types, and
  fallback tabindex behavior are handled consistently.

### Changed

- Improved `SpBadge`, `SpButton`, `SpCard`, `SpIconBox`, `SpPricingCard`,
  `SpRating`, and `SpTestimonial` accessibility behavior by centralizing `href`,
  `type`, and `tabindex` guarding while preserving native button and anchor
  semantics.
- Improved `SpPricingCard`, `SpRating`, and `SpTestimonial` SSR output by
  applying `role="button"` only when interactive non-native elements need it.
- Consolidated component regression tests into stable per-component test files
  covering recipe state forwarding, attribute leakage prevention, disabled
  behavior, role handling, and tabindex guarding.
- Updated the package to `2.2.0`, aligned the published peer contract around
  `@phcdevworks/spectre-ui` `^1.3.0`, refreshed local development against
  `@phcdevworks/spectre-ui` `^1.4.0`, Astro `6.1.9`, Vitest `4.1.5`, and
  TypeScript-ESLint `8.59.0`, and kept example dependencies honest for the
  upstream UI package and Astro host framework.
- Included `.ts` shared component helper files in the component copy step so
  published Astro component entrypoints can resolve their adapter helper
  modules.
- Declared an explicit empty `dependencies` object to keep runtime dependency
  classification intentional and adapter boundaries visible.

## [2.1.0] - 2026-04-18

**Release Title:** Phase 2 - Accessibility Parity and Upstream Alignment

Contract change type: additive

### Added

- Added `size` prop support for `SpRating`.
- Added regression coverage for `SpBadge`, `SpButton`, `SpCard`, `SpInput`,
  `SpPricingCard`, and `SpTestimonial` accessibility and prop-forwarding
  behavior.
- Added `ROADMAP.md` and `TODO.md` to track adapter contract parity, packaging
  validation, and follow-on Astro adapter priorities.

### Changed

- Improved prop forwarding and attribute guarding for `SpBadge`, `SpButton`, and
  `SpInput` so state props such as `active`, `focused`, and `hovered` reach
  upstream recipes without leaking invalid DOM attributes.
- Improved disabled and loading accessibility behavior for `SpCard`,
  `SpPricingCard`, and `SpTestimonial`, aligning non-native interactive tabindex
  handling with library standards while preserving native button behavior.
- Updated the `@phcdevworks/spectre-ui` peer dependency to `^1.2.0` and
  refreshed local development tooling and lockfile coverage around
  `@phcdevworks/spectre-ui` `^1.3.0`, Astro `6.1.7`, TypeScript `6.0.3`,
  Prettier `3.8.3`, TypeScript-ESLint `8.58.2`, and ESLint `10.2.1`.

## [2.0.3] - 2026-04-11

**Release Title:** Phase 2 - Accessibility Hardening and Release Workflow
Cleanup

Contract change type: additive

### Added

- Added loading support and improved accessibility behavior for SpPricingCard,
  and added loading, hovered, and focused states to SpCard.
- Added stronger accessibility and prop-forwarding support across SpBadge,
  SpButton, SpIconBox, SpRating, and SpTestimonial, including tabindex,
  aria-label, and tighter attribute guarding where appropriate.
- Added package export validation, copied-component validation, and expanded SSR
  coverage for SpPricingCard, SpRating, and standalone SpInput rendering.

### Changed

- Declared Astro as a peer dependency and aligned the adapter around the Astro
  6.1.x toolchain.
- Refined CI and release automation with a Buildkite pipeline, updated GitHub
  Actions workflow configuration, npm-based example installs, and example
  lockfile handling changes.
- Updated development tooling and dependencies, including TypeScript 6.0.2,
  Vitest 4.1.4, Prettier 3.8.2, and current ESLint and Node type packages.
- Removed Node.js runtime validation and devDependency alignment checks while
  tightening package contract enforcement and adapter guidance.

## [2.0.2] - 2026-04-05

**Release Title:** Phase 2 - Loading Support and Adapter Guardrails

Contract change type: additive

### Added

- Added `loading` prop support across `SpBadge`, `SpIconBox`, `SpRating`,
  `SpTestimonial`, and `SpInput`.
- Added `aria-label` and `tabindex` support to `SpCard` for improved
  accessibility control.
- Added Vitest coverage, canonical package/repository name checks, and a GitHub
  Actions CI workflow.

### Changed

- Declared `@phcdevworks/spectre-ui` as a peer dependency and removed the local
  CSS export to keep the adapter strictly downstream of upstream styling.
- Required an explicit `id` for `SpInput` SSR usage to avoid unstable generated
  identifiers.
- Clarified Astro adapter guardrails and package rules in repo guidance and test
  coverage.
- Updated the expected `@phcdevworks/spectre-ui` peer version to `^1.1.2` for
  the `2.0.2` release line.

## [2.0.1] - 2026-03-29

**Release Title:** Phase 2 - Polymorphism Expansion Across Astro Components

Contract change type: additive

### Added

- Expanded polymorphic rendering and attribute guarding support for `SpButton`,
  `SpPricingCard`, `SpInput`, `SpTestimonial`, `SpRating`, and `SpBadge`.
- Added explicit `disabled` and `aria-disabled` handling for `SpInput`.

### Changed

- Simplified and refreshed the examples scaffold, README, AGENTS guidance, and
  general repository documentation.
- Updated editor, formatting, and repository tooling configuration for the Astro
  adapter workspace.
- Updated `@phcdevworks/spectre-ui` to `^1.1.1`.

## [2.0.0] - 2026-03-22

**Release Title:** Phase 2 - Astro 6 and Node 22 Alignment

Contract change type: breaking

### Changed

- Bumped the package to `2.0.0` and aligned the adapter with Astro `^6.0.8`.
- Raised the Node.js engine requirement to `>=22.0.0`.
- Updated `@phcdevworks/spectre-ui` to `^1.1.0`.
- Refreshed the lockfile and supporting toolchain dependencies for the v2
  release baseline, including Astro and Shiki-related packages.

## [1.1.0] - 2026-03-22

**Release Title:** Phase 1 - Component Parity and Polymorphic Refinement

Contract change type: additive

### Added

- **Component States**: Implemented `disabled` props across `SpCard`, `SpBadge`,
  `SpIconBox`, and `SpPricingCard` components, syncing with Spectre UI v1.1.0
  logic.
- **Pill Variant**: Added `pill` prop support for `SpInput` component.
- **Polymorphic Refinement**: Improved `disabled` and `aria-disabled` attribute
  handling for polymorphic components.

### Changed

- **Dependencies**: Updated `@phcdevworks/spectre-ui` to `^1.1.0`.
- **Maintenance**: Synchronized project configurations and linting rules with
  the Spectre suite.

## [1.0.0] - 2026-03-17

**Release Title:** Phase 1 - Stable Astro Release

Contract change type: breaking

### Added

- Promoted all Spectre UI components for Astro to v1.0.0 stable release.
- Added `SpPricingCard`, `SpRating`, and `SpTestimonial` components to the
  marketing example.
- Centralized example app navigation to `BaseLayout` to follow DRY principles.
- Cleaned up example documentation code for better readability and structure.

## [0.1.1] - 2026-01-04

**Release Title:** Phase 0 - Badge Expansion and Example Coverage

Contract change type: additive

### Added

- Added server configuration to Astro config for Docker container compatibility.
- Added validation for SpBadge variant and size props.
- Added SpBadge and SpIconBox components.
- Added example pages for buttons, forms, marketing, and primitives.

### Changed

- Updated `@phcdevworks/spectre-ui` to v0.4.0.
- Updated `@phcdevworks/spectre-ui` to v0.2.2.
- Updated `@phcdevworks/spectre-ui` to v0.2.1.
- Updated `@emnapi/runtime` dependency.
- Refactored components to use spectre-ui package exports.
- Refactored class handling in SpBadge and SpIconBox.
- Refactored to use Spectre UI CSS from spectreStyles.
- Updated BaseLayout to use improved Spectre UI CSS import.
- Updated Astro example build and dependencies.
- Updated Astro config and types references.
- Revised documentation and guidelines for clarity.

## [0.1.0] - 2025-12-16

**Release Title:** Phase 0 - Export Cleanup and Accessibility Improvements

Contract change type: additive

### Added

- Added CODE_OF_CONDUCT and SECURITY policies.
- Added `iconOnly` prop to SpButton for icon-only button support.
- Added Astro example build output and types.
- Exported all types from types module.

### Changed

- Refactored exports for improved clarity and structure.
- Refactored CSS entrypoint export and naming with new `SPECTRE_UI_CSS`
  constant.
- Refactored recipes and types structure for better organization.
- Refactored Spectre CSS export to new styles module.
- Renamed exported types with `Sp` prefix for consistency.
- Updated BaseLayout to use `SPECTRE_UI_CSS` import.
- Updated Astro module declaration in env.d.ts.
- Updated SpButton to improve link handling and disabled anchor behavior.
- Updated card padding default.

### Improved

- Improved SpInput accessibility.
- Improved accessibility in components.

## [0.0.3] - 2025-12-08

**Release Title:** Phase 0 - Example App Refresh

Contract change type: additive

### Added

- Enhanced example app with homepage design showcasing components, features
  grid, and contact form.
- Added comprehensive component demos in example app.
- Integrated Astro v5 type declarations.

### Changed

- Updated README with improved structure, component documentation, and Spectre
  Suite alignment.
- Simplified CSS imports to use single `index.css` bundle from Spectre UI.
- Refactored CHANGELOG formatting and link references.
- Refactored components to simplify props and improve type clarity.
- Updated SpButton, SpCard, and SpInput to use cleaner prop handling and Astro
  best practices.
- Simplified CSS imports to use direct Spectre UI paths instead of
  SPECTRE_CSS_PATHS.
- Restructured example app: moved from `examples/basic/` to `examples/` root and
  removed unused documentation files.
- Updated type definitions to extend HTML element interfaces more cleanly.
- Refactored component files to remove unnecessary wrappers and improve
  readability.
- Updated `@phcdevworks/spectre-ui` to v0.0.5.
- Updated `@phcdevworks/spectre-ui` to v0.0.3.
- Updated Astro to v5.16.4.
- Updated peer dependencies to support Astro ^4.0.0 || ^5.0.0.

### Fixed

- Fixed CSS imports in BaseLayout to use Astro frontmatter imports instead of
  link tags.
- Removed custom body background and text colors for better theme compatibility.

## [0.0.2] - 2025-11-30

**Release Title:** Phase 0 - Typed Astro Foundations

Contract change type: additive

### Added

- Added Astro component files (SpButton, SpCard, SpInput) with proper type
  imports from `@phcdevworks/spectre-ui`.
- Enhanced type definitions with improved imports and re-exports.

### Changed

- Updated dependency from npm package to GitHub source:
  `@phcdevworks/spectre-ui` now points to `github:phcdevworks/spectre-ui`.
- Refactored SpButton component to use improved type safety with discriminated
  union props based on `as` prop.
- Improved SpButton class handling with better disabled/loading state
  management.
- Refactored SpButton to use conditional JSX rendering instead of computed props
  objects.
- Updated package.json exports structure and added `typesVersions` for better
  TypeScript module resolution.
- Synchronized button, card, and input variants/states with upstream
  `@phcdevworks/spectre-ui` enums.

## [0.0.1] - 2025-11-28

**Release Title:** Phase 0 - Initial Astro Adapter Release

Contract change type: additive

### Added

- Initial Spectre UI Astro integration package with three core components:
  SpButton, SpCard, and SpInput.
- TypeScript type definitions for Button, Card, and Input components with
  comprehensive prop interfaces.
- Build configuration with tsup for bundling and type generation.
- Package configuration with proper exports, dependencies, and npm metadata.
- Repository infrastructure including LICENSE, README, and configuration files.
- Dev container configuration for Node.js and TypeScript development.
- VS Code workspace configuration file.
- Component features: SpButton (variants, sizes, polymorphic rendering), SpCard
  (variants, semantic HTML), SpInput (states, auto-IDs, validation).
- Full TypeScript support with exported types for all component props.
- SSR-safe, framework-agnostic pure Astro components.
- Integration with `@phcdevworks/spectre-ui` for all styling (no style
  duplication).

[unreleased]:
  https://github.com/phcdevworks/spectre-ui-astro/compare/v3.7.0...HEAD
[3.7.0]: https://github.com/phcdevworks/spectre-ui-astro/compare/v3.6.0...v3.7.0
[3.6.0]: https://github.com/phcdevworks/spectre-ui-astro/compare/v3.5.0...v3.6.0
[3.5.0]: https://github.com/phcdevworks/spectre-ui-astro/compare/v3.4.2...v3.5.0
[3.4.2]: https://github.com/phcdevworks/spectre-ui-astro/compare/v3.4.1...v3.4.2
[3.4.1]: https://github.com/phcdevworks/spectre-ui-astro/compare/v3.4.0...v3.4.1
[3.4.0]: https://github.com/phcdevworks/spectre-ui-astro/compare/v3.3.0...v3.4.0
[3.3.0]: https://github.com/phcdevworks/spectre-ui-astro/compare/v3.2.0...v3.3.0
[3.2.0]: https://github.com/phcdevworks/spectre-ui-astro/compare/v3.1.0...v3.2.0
[3.1.0]: https://github.com/phcdevworks/spectre-ui-astro/compare/v3.0.0...v3.1.0
[3.0.0]:
  https://github.com/phcdevworks/spectre-ui-astro/compare/v2.10.0...v3.0.0
[2.10.0]:
  https://github.com/phcdevworks/spectre-ui-astro/compare/v2.9.0...v2.10.0
[2.9.0]: https://github.com/phcdevworks/spectre-ui-astro/compare/v2.8.0...v2.9.0
[2.8.0]: https://github.com/phcdevworks/spectre-ui-astro/compare/v2.7.0...v2.8.0
[2.7.0]: https://github.com/phcdevworks/spectre-ui-astro/compare/v2.6.0...v2.7.0
[2.6.0]: https://github.com/phcdevworks/spectre-ui-astro/compare/v2.5.0...v2.6.0
[2.5.0]: https://github.com/phcdevworks/spectre-ui-astro/compare/v2.4.0...v2.5.0
[2.4.0]: https://github.com/phcdevworks/spectre-ui-astro/compare/v2.3.0...v2.4.0
[2.3.0]: https://github.com/phcdevworks/spectre-ui-astro/compare/v2.2.0...v2.3.0
[2.2.0]: https://github.com/phcdevworks/spectre-ui-astro/compare/v2.1.0...v2.2.0
[2.1.0]: https://github.com/phcdevworks/spectre-ui-astro/compare/v2.0.0...v2.1.0
[2.0.0]: https://github.com/phcdevworks/spectre-ui-astro/compare/v1.7.0...v2.0.0
[1.7.0]: https://github.com/phcdevworks/spectre-ui-astro/compare/v1.6.0...v1.7.0
[1.6.0]: https://github.com/phcdevworks/spectre-ui-astro/compare/v1.5.0...v1.6.0
[1.5.0]: https://github.com/phcdevworks/spectre-ui-astro/compare/v1.4.0...v1.5.0
[1.4.0]: https://github.com/phcdevworks/spectre-ui-astro/compare/v1.3.0...v1.4.0
[1.3.0]: https://github.com/phcdevworks/spectre-ui-astro/compare/v1.2.0...v1.3.0
[1.2.0]: https://github.com/phcdevworks/spectre-ui-astro/compare/v1.1.1...v1.2.0
[1.1.1]: https://github.com/phcdevworks/spectre-ui-astro/compare/v1.1.0...v1.1.1
[1.1.0]: https://github.com/phcdevworks/spectre-ui-astro/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/phcdevworks/spectre-ui-astro/compare/v0.5.0...v1.0.0
[0.5.0]: https://github.com/phcdevworks/spectre-ui-astro/compare/v0.4.0...v0.5.0
[0.4.0]: https://github.com/phcdevworks/spectre-ui-astro/compare/v0.3.0...v0.4.0
[0.3.0]: https://github.com/phcdevworks/spectre-ui-astro/compare/v0.0.2...v0.3.0
[0.0.2]: https://github.com/phcdevworks/spectre-ui-astro/compare/v0.0.1...v0.0.2
[0.0.1]: https://github.com/phcdevworks/spectre-ui-astro/tree/v0.0.1
