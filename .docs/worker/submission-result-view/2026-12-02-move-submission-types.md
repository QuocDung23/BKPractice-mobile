# Move submission types to domain

Date: 2026-12-02
Spec: .docs/pm/specs/submission-result-view/spec.md (Approved)
Plan: .docs/pm/specs/submission-result-view/plan.md

## What was done

- `src/domain/submissions/submission-types.ts` — added a dedicated type module for result view props, copy state/result, and status presentation.
- `src/domain/submissions/index.ts` — exported the new types through the submissions domain barrel.
- `src/components/problems/constants.ts` — removed local type declarations and imports the status presentation type from the domain.
- `src/components/problems/submission-result-view.tsx` — imports the screen prop and copy state types from the submissions domain.

## Functions

- No functions were added or changed; this was a type-only relocation.

## Technologies used

| Technology | Where | Why |
| --- | --- | --- |
| TypeScript type-only imports/exports | `src/domain/submissions/submission-types.ts`, domain barrel, and result view | Keep submission-related type declarations in the dedicated submissions type module without adding runtime code. |

## Checks

- `npx tsc --noEmit`: passed.
- `npm run lint`: passed.

## Left undone

- None.
