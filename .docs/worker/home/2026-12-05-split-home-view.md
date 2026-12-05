# Split Home view

Date: 2026-12-05
Spec: .docs/pm/specs/learning/home/spec.md (Approved); .docs/pm/specs/learning/activity-sync/spec.md (Approved)
Plan: .docs/pm/specs/learning/home/plan.md; .docs/pm/specs/learning/activity-sync/plan.md

## What was done

- `src/components/home/home-view.tsx` — composes the extracted sections and shares the activity request with the header and heatmap.
- `src/components/home/home-header.tsx` — contains the profile greeting and activity streak.
- `src/components/home/home-courses.tsx` — contains the course list, loading states and navigation.
- `src/components/home/home-recommended-quiz.tsx`, `home-upcoming-assignment.tsx`, `home-achievement.tsx` — contain the existing unavailable-state cards.

## Functions

### `HomeView` — `src/components/home/home-view.tsx`

- What it does: Composes the Home sections and provides activity data to the header and heatmap.
- Input: None.
- Output: The Home screen.
- Why it is written this way: Keeps one activity request shared by both sections.

### `HomeHeader` — `src/components/home/home-header.tsx`

- What it does: Renders the greeting, profile and streak or activity status.
- Input: Activity request state and retry callback.
- Output: The Home header.
- Why it is written this way: Groups the existing header UI while preserving the shared activity request.

### `HomeCourses` — `src/components/home/home-courses.tsx`

- What it does: Renders prioritized courses, progress status and the courses link.
- Input: None; it reads the existing courses hook.
- Output: The Home course section.
- Why it is written this way: Keeps the course request and presentation together.

### `HomeRecommendedQuiz` — `src/components/home/home-recommended-quiz.tsx`

- What it does: Renders the existing unavailable recommendation.
- Input: None.
- Output: The recommendation card.
- Why it is written this way: Isolates one Home section without changing its behavior.

### `HomeUpcomingAssignment` — `src/components/home/home-upcoming-assignment.tsx`

- What it does: Renders the existing unavailable assignment.
- Input: None.
- Output: The assignment card.
- Why it is written this way: Isolates one Home section without changing its behavior.

### `HomeAchievement` — `src/components/home/home-achievement.tsx`

- What it does: Renders the existing unavailable achievement.
- Input: None.
- Output: The achievement card.
- Why it is written this way: Isolates one Home section without changing its behavior.

## Technologies used

| Technology | Where | Why |
| --- | --- | --- |
| React and TypeScript | Home components | Compose typed sections and retain existing hook behavior. |
| Expo and React Native | Home components | Preserve existing images, symbols, navigation and mobile UI. |

## Checks

- `npx tsc --noEmit`: passed.
- `npm run lint`: passed.
- Device UI: not checked.

## Left undone

- None.
