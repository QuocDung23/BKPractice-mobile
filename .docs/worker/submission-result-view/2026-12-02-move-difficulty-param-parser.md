# Move Problem difficulty parser out of the route

Date: 2026-12-02
Spec: .docs/pm/specs/submission-result-view/spec.md (Approved)
Plan: .docs/pm/specs/submission-result-view/plan.md

## What was done

- `src/domain/submissions/submission-detail.ts` — moved `readProblemDifficulty` from the Expo Router route into the submissions domain module.
- `src/domain/submissions/index.ts` — exported the parser through the domain barrel for route use.
- `src/app/submission-result.tsx` — removed the route-local helper and imports it from the domain barrel; route behavior is unchanged.

## Functions

### `readProblemDifficulty` — `src/domain/submissions/submission-detail.ts`

- What it does: accepts only a known Problem difficulty from an optional route parameter.
- Input: `string | string[] | undefined`.
- Output: `ProblemDifficulty` or `undefined`.
- Why it is written this way: the route remains a thin parameter-to-component adapter, while invalid or repeated query params continue to be rejected.

## Technologies used

| Technology | Where | Why |
| --- | --- | --- |
| TypeScript module export | submissions domain and route | Reuses the existing domain barrel without adding a dependency or changing runtime behavior. |

## Checks

- `npx tsc --noEmit`: passed.
- `npm run lint`: passed.

## Left undone

- None.
