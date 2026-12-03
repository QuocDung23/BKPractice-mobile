# Filter quizzes by difficulty

Date: 2026-12-01
Spec: .docs/pm/specs/learning/chapters/spec.md (Approved)
Plan: .docs/pm/specs/learning/chapters/plan.md

## What was done

- `src/components/chapters/chapter-detail-header.tsx` — kept one difficulty filter button visible on both the Problems and Quizzes tabs; its accessibility label follows the active tab.
- `src/components/chapters/chapter-activity-list.tsx` — shows the existing difficulty choices when the shared button is expanded and passes the selected difficulty to QuizList.
- `src/components/quiz/quiz-list.tsx` — filters chapter quizzes using difficulty already loaded from the quiz detail API. It keeps the list visible while the request is loading or fails; quizzes without a difficulty value cannot match a specific level and remain visible under `All`.

## Functions

### `ChapterDetailHeader` — `src/components/chapters/chapter-detail-header.tsx`

- What it does: Renders the chapter header, activity tabs, and the single difficulty filter button.
- Input: Chapter metadata, active tab, selected difficulty, filter visibility, and navigation/filter callbacks.
- Output: Chapter header UI with an accessible filter button on both tabs.
- Why it is written this way: The existing button and selection state are shared across both tabs.

### `ChapterActivityList` — `src/components/chapters/chapter-activity-list.tsx`

- What it does: Renders the shared difficulty choices and the selected chapter activity list.
- Input: Chapter, active tab, selected difficulty, filter visibility, quiz progress, and callbacks.
- Output: ProblemList or QuizList with the same selected difficulty.
- Why it is written this way: It reuses the current filter choices and selection rather than creating a second Quiz filter.

### `QuizList` — `src/components/quiz/quiz-list.tsx`

- What it does: Filters chapter quizzes by their loaded difficulty and renders matching cards.
- Input: Chapter quizzes, selected `ProblemFilter`, progress/difficulty request state, and retry callback.
- Output: Matching quiz cards or a no-matches message; cards remain visible while the request is loading or fails.
- Why it is written this way: Difficulty is already fetched for each real quiz ID; no guessed or demo difficulty is introduced.

## Technologies used

| Technology | Where | Why |
| --- | --- | --- |
| React Native `Pressable`, `View`, and `Text` | Chapter header and activity/quiz lists | Reuses existing cross-platform controls and styling. |
| TypeScript | Quiz filter prop and difficulty comparison | Keeps the selected filter aligned with the existing Problem filter type and API difficulty map. |

## Checks

- `npx tsc --noEmit`: passed.
- `npm run lint`: passed.
- `git diff --check`: passed.

## Left undone

- No simulator or end-to-end interaction run was performed; this UI change was checked with typecheck and lint only.
