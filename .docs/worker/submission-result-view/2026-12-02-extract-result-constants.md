# Extract result view constants

Date: 2026-12-02
Spec: .docs/pm/specs/submission-result-view/spec.md (Approved)
Plan: .docs/pm/specs/submission-result-view/plan.md

## What was done

- `src/components/problems/constants.ts` — moved the result view props/state types, status presentation, highlighter theme/language list, and date/error/XP helpers out of the screen file.
- `src/components/problems/submission-result-view.tsx` — imports the moved definitions from the adjacent module; rendering behavior is unchanged.

## Functions

### `formatCreatedAt` — `src/components/problems/constants.ts`

- What it does: formats a submission timestamp for the result view.
- Input: an ISO date string.
- Output: a localized date and time string.
- Why it is written this way: keeps display formatting with the result view's shared constants and helpers.

### `formatExecutionLocation` — `src/components/problems/constants.ts`

- What it does: builds a line/column description for a backend diagnostic.
- Input: a validated Submission detail.
- Output: a location string or `null` when there is no line/column.
- Why it is written this way: preserves the existing diagnostic display logic while moving it out of the screen component file.

### `calculateProblemXp` — `src/components/problems/constants.ts`

- What it does: calculates the XP value for a terminal Submit result.
- Input: a validated Submission detail and optional Problem difficulty.
- Output: XP value or `null` when XP does not apply or difficulty is missing.
- Why it is written this way: preserves the existing XP rule in the extracted helper module.

### `SubmissionResultView` — `src/components/problems/submission-result-view.tsx`

- What it does: renders the read-only submission result screen.
- Input: submission ID and optional Problem difficulty.
- Output: the result screen with status, metrics, diagnostics, output when allowed, and source code.
- Why it is written this way: the component now imports its presentation constants and pure helpers from the requested adjacent file.

## Technologies used

| Technology | Where | Why |
| --- | --- | --- |
| TypeScript module imports | `constants.ts` and result view | Keep the requested module focused on result-view types, constants, and pure helpers without changing runtime behavior. |

## Checks

- `npx tsc --noEmit`: passed.
- `npm run lint`: passed.

## Left undone

- None.
