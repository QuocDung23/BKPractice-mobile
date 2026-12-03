# Show quiz pass status and result actions

Date: 2026-12-01
Spec: .docs/pm/specs/learning/quiz/spec.md (Approved)
Plan: .docs/pm/specs/learning/quiz/plan.md (Approved)

## What was done

- `src/components/quiz/quiz-result-view.tsx` — added a visible `PASSED` / `NOT PASSED` status using the server's `summary.passed` value.
- The result footer now shows only `Done` after a pass. A failed quiz shows `Back` and `Retry quiz`.

## Functions

### `QuizResultView` — `src/components/quiz/quiz-result-view.tsx`

- What it does: Renders the completed quiz result, score, XP, and answer review.
- Input: The `attemptId` route parameter and the result loaded by `useQuizResult`.
- Output: A result status and actions selected from the server's `summary.passed` value.
- Why it is written this way: The backend remains the source of truth for pass status; the UI does not infer passing from a local score threshold.

## Technologies used

| Technology | Where | Why |
| --- | --- | --- |
| React Native `View`, `Text`, `Pressable` | `quiz-result-view.tsx` | Uses the existing native result layout and controls. |
| Existing `SymbolView` and theme colors | `quiz-result-view.tsx` | Shows the pass state with platform-appropriate icons and the app's success/error colors. |

## Checks

- `npx tsc --noEmit`: passed
- `npm run lint`: passed
- `git diff --check`: passed

## Left undone

- End-to-end attempt testing remains for a QA account or disposable fixture, as recorded in the quiz checklist.
