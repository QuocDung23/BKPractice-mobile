# Refine quiz result status hierarchy

Date: 2026-12-01
Spec: .docs/pm/specs/learning/quiz/spec.md (Approved)
Plan: .docs/pm/specs/learning/quiz/plan.md (Approved)

## What was done

- `src/components/quiz/quiz-result-view.tsx` — keeps the existing mint result header for a passed quiz and switches a failed result to the existing `hardBackground` theme color.
- Removed the difficulty label from the result header. The larger `PASSED` / `NOT PASSED` status now takes its place.
- Verified the failed state on iPhone 17 Simulator.

## Functions

### `QuizResultView` — `src/components/quiz/quiz-result-view.tsx`

- What it does: Renders a completed quiz result, score, XP, and answer review.
- Input: The attempt ID and result returned by `useQuizResult`.
- Output: A status-led result header, score details, review, and pass-dependent actions.
- Why it is written this way: The result uses the backend `passed` flag and existing brand status colors; the difficulty is already shown elsewhere and no longer competes with the outcome.

## Technologies used

| Technology | Where | Why |
| --- | --- | --- |
| React Native views and `SymbolView` | `quiz-result-view.tsx` | Updates the existing native header and status icon without adding dependencies. |
| Existing NativeWind theme tokens | `quiz-result-view.tsx` | Reuses `bg-splash`, `bg-hardBackground`, `text-successLabel`, and `text-hardLabel`. |

## Checks

- `npx tsc --noEmit`: passed
- `npm run lint`: passed
- `git diff --check`: passed
- iPhone 17 Simulator: failed result shows the red header and enlarged status, without difficulty.

## Left undone

- The passed visual state was not separately opened in the simulator; its header continues using the existing mint `bg-splash` style.
