# Remove unused problem demo

Date: 2026-12-05
Spec: .docs/pm/specs/learning/problems/spec.md (Approved)
Plan: .docs/pm/specs/learning/problems/plan.md

## What was done

- `src/lib/problems/demo-problems.ts` — removed unused problem demo data.
- `src/hooks/problems/use-problem-data.ts` — removed unused demo-backed hooks.
- `src/hooks/problems/index.ts` — removed the unused demo hook export.

## Functions

- Removed `useProblemData` and `useFilteredProblems`; neither had a screen caller. Published problem hooks continue to use the repository.

## Technologies used

| Technology | Where | Why |
| --- | --- | --- |
| TypeScript | Problems hooks | Preserve typed API-backed problem requests. |

## Checks

- `npx tsc --noEmit`: passed.
- `npm run lint`: passed.
- Searched `src/lib` and callers for remaining demo data.

## Left undone

- Quiz and assignments still use demo data; the approved Quiz spec requires retaining it, and the Assignments API remains unconfirmed. Courses demo data is referenced by both.
