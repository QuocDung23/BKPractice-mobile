# Distinguish and filter completed activities

Date: 2026-12-02
Spec: .docs/pm/specs/learning/chapters/spec.md (Approved)
Plan: .docs/pm/specs/learning/chapters/plan.md

## What was done

- `src/components/courses/course-detail-view.tsx` — passes the selected course's progress and retry action into the chapter view.
- `src/components/chapters/chapter-detail-view.tsx` — owns one shared activity filter and refreshes course and quiz progress when the chapter becomes active.
- `src/components/chapters/chapter-detail-header.tsx` — adds Done to the existing filter choices.
- `src/components/chapters/chapter-activity-list.tsx` — passes the shared completion filter and the relevant progress state to each activity list.
- `src/components/problems/problem-list.tsx` — uses a check icon for completed problems and filters by completed course progress items.
- `src/components/quiz/quiz-list.tsx` — filters quizzes by the server's completed state while preserving the existing difficulty filter.
- When progress is loading or unavailable, the Done filter waits for usable progress instead of treating unknown items as incomplete. Retry is available when supported.

## Functions

### `CourseDetailView` — `src/components/courses/course-detail-view.tsx`

- What it does: Resolves the selected course's progress from the existing course activity request and passes it to the chapter screen.
- Input: Course route ID and the course/progress requests.
- Output: Course detail or a chapter view with the course progress request and retry callback.
- Why it is written this way: It reuses the course progress already loaded by the parent rather than adding another progress endpoint.

### `ChapterDetailView` — `src/components/chapters/chapter-detail-view.tsx`

- What it does: Stores the selected activity filter and refreshes progress when the chapter view becomes active.
- Input: Chapter, course title, course progress request, retry callback, and back action.
- Output: The chapter header and the filtered activity list.
- Why it is written this way: One filter state applies consistently to both tabs, while progress refreshes after returning from an activity.

### `ChapterDetailHeader` — `src/components/chapters/chapter-detail-header.tsx`

- What it does: Renders Done beside the existing difficulty filters.
- Input: Current tab, selected difficulty, Done state, and callbacks.
- Output: An accessible Done filter choice and active styling on the filter control.
- Why it is written this way: It extends the existing filter tray instead of adding another control row.

### `ChapterActivityList` — `src/components/chapters/chapter-activity-list.tsx`

- What it does: Routes the shared Done selection and each module's progress to the active list.
- Input: Chapter, tab, filters, course progress, quiz progress, and retry callbacks.
- Output: A problem or quiz list using its existing completion source.
- Why it is written this way: Activity lists continue to own their card and empty-state rendering.

### `ProblemList` — `src/components/problems/problem-list.tsx`

- What it does: Shows a check icon for completed problems and filters chapter problems by completed course progress IDs and difficulty.
- Input: Chapter problems, selected difficulty, Done toggle, course progress request, and retry callback.
- Output: Matching cards, an empty state, or a progress loading/unavailable state.
- Why it is written this way: Completed IDs come from the existing course progress response; unavailable progress is never presented as incomplete.

### `QuizList` — `src/components/quiz/quiz-list.tsx`

- What it does: Filters quizzes to those whose loaded progress says `completed`.
- Input: Chapter quizzes, selected difficulty, Done toggle, quiz progress request, and retry callback.
- Output: Matching quiz cards or a loading/unavailable/empty state.
- Why it is written this way: Quiz completion remains tied to the existing per-quiz completion endpoint.

## Technologies used

| Technology | Where | Why |
| --- | --- | --- |
| React state | `chapter-detail-view.tsx` | Stores the local Done filter selection. |
| React Native `Pressable`, `Text`, and `View` | Chapter header and activity lists | Uses the existing cross-platform controls and styles. |
| Shared `LearningStatus` | `problem-list.tsx` | Renders progress loading/errors and retry behavior consistently with the rest of the app. |
| Existing course and quiz progress APIs | Course view and activity lists | Supplies completion state without adding dependencies or guessing status. |

## Checks

- `npx tsc --noEmit`: passed.
- `npm run lint`: passed.
- `git diff --check`: passed.

## Left undone

- No simulator or end-to-end interaction review was performed.
