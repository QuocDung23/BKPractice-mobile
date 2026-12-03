# Swap activity tabs for the difficulty filter

Date: 2026-12-01
Spec: .docs/pm/specs/learning/chapters/spec.md (Approved)
Plan: .docs/pm/specs/learning/chapters/plan.md

## What was done

- `src/components/chapters/chapter-detail-header.tsx` — renders the difficulty choices in the same row as the Problems and Quizzes tabs, replacing those tabs while the filter is open. The filter icon stays available to switch back. The two row states use directional slide-and-fade transitions.
- `src/components/chapters/chapter-activity-list.tsx` — removed the difficulty choices from the content area so no filter controls appear below the tab row.
- `src/components/chapters/chapter-detail-view.tsx` — sends the shared difficulty selection callback to the header and keeps the activity list focused on content rendering.

## Functions

### `ChapterDetailHeader` — `src/components/chapters/chapter-detail-header.tsx`

- What it does: Renders either the activity tabs or difficulty filter buttons in one row beside the filter icon.
- Input: Chapter metadata, active tab, selected difficulty, filter visibility, and navigation/filter callbacks.
- Output: The tabs and filter buttons take turns occupying the same row; each state slides and fades in/out.
- Why it is written this way: The filter stays in the header and the existing single filter control remains the way back to the tabs.

### `ChapterActivityList` — `src/components/chapters/chapter-activity-list.tsx`

- What it does: Renders the active Problem or Quiz list.
- Input: Chapter, active tab, selected difficulty, and quiz progress.
- Output: Chapter activities filtered with the shared difficulty selection.
- Why it is written this way: Filter controls now belong to the header, leaving this component responsible for the content below it.

### `ChapterDetailView` — `src/components/chapters/chapter-detail-view.tsx`

- What it does: Owns active tab and filter state for the chapter screen.
- Input: Chapter, course title, and back callback.
- Output: Passes the shared state and callbacks to the header and activity list.
- Why it is written this way: The same selected difficulty continues to apply to either activity tab.

## Technologies used

| Technology | Where | Why |
| --- | --- | --- |
| React Native Reanimated 4.7.1 | `src/components/chapters/chapter-detail-header.tsx` | Uses the installed entering/exiting presets for the horizontal tab/filter swap. |

## Checks

- `npx tsc --noEmit`: passed.
- `npm run lint`: passed.
- `git diff --check`: passed.

## Left undone

- No simulator animation review was performed.
