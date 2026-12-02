# Consolidate submission types

Date: 2026-12-02
Spec: .docs/pm/specs/submission-result-view/spec.md (Approved)
Plan: .docs/pm/specs/submission-result-view/plan.md

## What was done

- `src/domain/submissions/submission-detail.ts` — consolidated the result view props, copy state/result, and status presentation types into the existing submission domain type module.
- `src/domain/submissions/submission-types.ts` — removed the extra type file.
- `src/domain/submissions/index.ts` — exports the consolidated types from `submission-detail.ts`.

## Functions

- No functions were added or changed; this was a type organization change.

## Technologies used

| Technology | Where | Why |
| --- | --- | --- |
| TypeScript type-only imports/exports | Submission domain model and barrel | Keep the submission types together in the existing domain module without adding runtime code. |

## Checks

- `npx tsc --noEmit`: passed.
- `npm run lint`: passed.

## Left undone

- None.
