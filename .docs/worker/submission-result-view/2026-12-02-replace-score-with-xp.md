# Replace score with XP

Date: 2026-12-02
Spec: .docs/pm/specs/submission-result-view/spec.md (Approved)
Plan: .docs/pm/specs/submission-result-view/plan.md

## What was done

- `src/components/problems/submission-result-view.tsx` — removed Judge score and Tests passed metrics. Displays XP for terminal Submit results according to the backend's difficulty award rule; Run and pending Submit results have no XP card.
- `src/components/problems/problem-detail-view.tsx` — passes the actual Problem difficulty with the submission ID when opening the result.
- `src/app/submission-result.tsx` — reads and validates the difficulty route context before passing it to the result view.
- `.docs/pm/specs/submission-result-view/spec.md` — recorded the XP display rule and that the current detail/status endpoints do not return `awarded_xp`.
- `.docs/pm/specs/submission-result-view/plan.md` and `tasks.md` — aligned the implementation plan and checklist with the updated result metrics.

## Functions

### `readProblemDifficulty` — `src/app/submission-result.tsx`

- What it does: accepts only the known Problem difficulty values from route params.
- Input: an Expo Router string param, repeated param, or missing value.
- Output: `ProblemDifficulty` or `undefined`.
- Why it is written this way: route context is untrusted string data and the result view only calculates XP for known values.

### `calculateProblemXp` — `src/components/problems/submission-result-view.tsx`

- What it does: returns the XP award for a terminal Submit result.
- Input: validated Submission detail and optional Problem difficulty.
- Output: 10/20/30 for an accepted Easy/Medium/Hard Submit, 0 for other terminal Submit results, or `null` for Run, pending Submit, or missing difficulty.
- Why it is written this way: it follows Learning's current XP rule and does not reuse Judge score as XP.

### `ProblemDetailView` — `src/components/problems/problem-detail-view.tsx`

- What it does: opens the latest submission result.
- Input: existing Problem detail state from the backend.
- Output: navigates with submission ID and the Problem's actual difficulty.
- Why it is written this way: result view needs the same real Problem difficulty that Learning uses to determine XP.

### `SubmissionResultRoute` — `src/app/submission-result.tsx`

- What it does: connects route params to the result view.
- Input: `submissionId` and optional `problemDifficulty` route params.
- Output: renders `SubmissionResultView` with validated params.
- Why it is written this way: the route stays thin and passes only recognized context into the screen.

## Technologies used

| Technology | Where | Why |
| --- | --- | --- |
| Expo Router | Result route and Problem detail navigation | Pass the submission ID and Problem difficulty context to the result screen. |
| Existing backend Problem detail and XP rule | Problem detail navigation and `calculateProblemXp` | Use the real difficulty and match Learning's award schedule: Easy 10, Medium 20, Hard 30. |
| React Native `View` and `Text` metrics | Submission result view | Render XP and remaining runtime/memory metrics in the existing layout. |

## Checks

- `npx tsc --noEmit`: passed.
- `npm run lint`: passed.

## Left undone

- Submission detail and Progress status APIs do not expose persisted `progress.awarded_xp`; the mobile view mirrors the current backend difficulty rule instead of reading that stored field directly.
