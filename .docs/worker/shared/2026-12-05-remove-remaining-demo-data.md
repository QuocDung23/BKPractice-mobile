# Remove remaining demo data

Date: 2026-12-05
Spec: .docs/pm/specs/learning/courses/spec.md, .docs/pm/specs/learning/quiz/spec.md, .docs/pm/specs/learning/assignments/spec.md (Approved)
Plan: Corresponding learning feature plans.

## What was done

- Removed `src/lib/courses/demo-courses.ts`, `src/lib/quiz/demo-quiz.ts` and `src/lib/assignments/demo-assignments.ts`, and their barrel exports.
- Removed `src/hooks/assignments/use-assignment-data.ts` and its barrel; removed `useQuizData` and its export from `src/hooks/quiz`.
- `src/components/quiz/quiz-list-view.tsx` — shows unavailable for the general quiz lists and removes demo XP.
- `src/components/assignments/assignment-list-view.tsx` and `assignment-detail-view.tsx` — show unavailable until a confirmed source exists; retain session checks and a back action on detail.
- The user explicitly requested removal of all mock data despite the prior Quiz spec requiring its retention.

## Functions

### `QuizListView` — `src/components/quiz/quiz-list-view.tsx`

- What it does: Displays the quiz tabs and their unavailable state.
- Input: None; reads the current session.
- Output: Quiz list screen or sign-in redirect.
- Why it is written this way: No confirmed source exists for these lists or total XP.

### `AssignmentListView` — `src/components/assignments/assignment-list-view.tsx`

- What it does: Displays the unavailable assignment list state.
- Input: None; reads the current session.
- Output: Assignment list screen or sign-in redirect.
- Why it is written this way: No confirmed assignment list endpoint exists.

### `AssignmentDetailView` — `src/components/assignments/assignment-detail-view.tsx`

- What it does: Displays the unavailable assignment detail state with back navigation.
- Input: None; reads the current session.
- Output: Assignment detail screen or sign-in redirect.
- Why it is written this way: No confirmed assignment detail endpoint exists.

Removed `useQuizData` and `useAssignmentData` because their only sources were demo data.

## Technologies used

| Technology | Where | Why |
| --- | --- | --- |
| React Native, Expo Router and TypeScript | Quiz and assignment screens | Preserve session checks and navigation while showing unavailable data. |

## Checks

- `npx tsc --noEmit`: passed.
- `npm run lint`: passed.
- Searched `src/lib` and `src/hooks` for mock/demo terms: no matches.
- Device UI: not checked.

## Left undone

- Quiz and assignment lists need confirmed real data sources before they can display records.
