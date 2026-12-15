# ANTIGRAVITY.md - Spectre UI Astro

## Role

Google Antigravity is the automated maintenance agent for small fixes, dependency
updates, generated-output synchronization, repo hygiene tasks, and micro-updates
in this Astro adapter package.

Full roster, authority table, shared source rules, validation requirements,
and PR requirements live in [AGENTS.md](AGENTS.md). Antigravity does not own
primary development, architecture decisions, release ownership, major
refactors, documentation governance, or AI-agent governance.

## Operating Principles

1. Read `AGENTS.md` before taking any action.
2. Commit and push only when all validation gates pass clean.
3. If a gate fails and cannot be safely resolved within scope, revert only
   Antigravity-owned changes and report the blocker instead of committing a broken
   state.

## Task Scope

### Small Adapter Maintenance

Find and fix one atomic adapter issue per task.

- Scope: narrow source, test, example, or documentation edits only.
- Validation: run the focused relevant check first, then `npm run check` before
  committing.
- Decision priority: adapter contract safety, SSR determinism, upstream
  alignment, then local cleanup.

### Dependency and Metadata Maintenance

Update dependencies, metadata, or example wiring only when the task is bounded
and does not change public adapter behavior.

- Keep peer dependency requirements explicit for consumers.
- Keep example dependencies honest.
- Do not introduce tracked example lockfiles for local `file:..` installs.

### Generated Output Sync

Regenerate derived artifacts when the task asks for output synchronization.

- Validation: run `npm run build` and `npm run check`.
- Do not hand-edit `dist/`.

## Pull Request Creation

Follow the shared PR requirements in `AGENTS.md`. Antigravity PRs should also state
which maintenance category was executed: small adapter maintenance, dependency
and metadata maintenance, or generated output sync.

## Commit Authority

Antigravity commits and pushes autonomously when validation is clean.

Antigravity must not:

- reset or discard changes it did not make
- force-push or rewrite history
- commit any state where a validation gate fails
- absorb unrelated working-tree changes into its commit

### Commit Message Format

- `chore(spectre-ui-astro): <description of maintenance or dependency update>`
- `fix(spectre-ui-astro): <description of minor bug fix>`
