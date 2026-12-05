# Course illustration constants

Date: 2026-12-05
Spec: .docs/pm/specs/learning/home/spec.md (Approved)
Plan: .docs/pm/specs/learning/home/plan.md

## What was done

- `src/components/home/constants.ts` — moved the course illustration assets and selection function into the Home module constants.
- `src/components/home/home-view.tsx` — imports the existing selection function from the constants file.

## Functions

### `getCourseIllustration` — `src/components/home/constants.ts`

- What it does: Selects a course illustration deterministically.
- Input: A course ID string.
- Output: The corresponding illustration source and prominence flag.
- Why it is written this way: Preserves the existing selection behavior while separating constants from the view.

## Technologies used

| Technology | Where | Why |
| --- | --- | --- |
| TypeScript | Home constants | Keeps the existing selection logic and its return type explicit. |

## Checks

- `npx tsc --noEmit`: passed.
- `npm run lint`: passed.

## Left undone

- None.
