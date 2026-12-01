# Animate the difficulty filter

Date: 2026-12-01
Spec: .docs/pm/specs/learning/chapters/spec.md (Approved)
Plan: .docs/pm/specs/learning/chapters/plan.md

## What was done

- `src/components/chapters/chapter-activity-list.tsx` — added a 180 ms fade-and-slide-down entrance and a 160 ms fade-and-slide-up exit for the difficulty filter group. The filter group remains mounted conditionally, so it still follows the existing filter button state.

## Functions

### `ChapterActivityList` — `src/components/chapters/chapter-activity-list.tsx`

- What it does: Renders the chapter's difficulty choices and selected Problems or Quizzes list.
- Input: Chapter, selected tab and difficulty, filter visibility, quiz progress, and callbacks.
- Output: The filter group animates into and out of the layout when toggled.
- Why it is written this way: Reanimated entering/exiting presets provide the requested slide and fade without adding state or a dependency.

## Technologies used

| Technology | Where | Why |
| --- | --- | --- |
| React Native Reanimated 4.7.1 | `src/components/chapters/chapter-activity-list.tsx` | Uses `FadeInDown` and `FadeOutUp` for cross-platform mount/unmount animation; the builders are defined once at module scope. |

## Checks

- `npx tsc --noEmit`: passed.
- `npm run lint`: passed.
- `git diff --check`: passed.

## Left undone

- No simulator animation review was performed.
