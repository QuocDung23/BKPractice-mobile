# Home activity heatmap

Date: 2026-12-05
Spec: .docs/pm/specs/learning/activity-sync/spec.md (Approved)
Plan: .docs/pm/specs/learning/activity-sync/plan.md

## What was done

- `src/components/home/home-view.tsx`: replace the unavailable weekly progress card with the 30-day heatmap; retain server streak in the header and remove the duplicate small activity strip.
- `src/components/home/home-activity-heatmap.tsx`: show 30 days from the existing request, total activity, color legend and accessible date/count labels; retain loading and retry states.

## Functions

### `HomeView` - `src/components/home/home-view.tsx`
- What it does: renders Home with the activity heatmap in place of weekly progress.
- Input: no props; uses existing Home hooks.
- Output: Home screen.
- Why it is written this way: shares the existing authenticated activity request without duplicating the heatmap.

### `HomeActivityHeatmap` - `src/components/home/home-activity-heatmap.tsx`
- What it does: renders the last 30 days in seven columns with counts, colors and request status.
- Input: activity request state and retry action.
- Output: activity card.
- Why it is written this way: displays server data and distinguishes unavailable data from zero activity while supporting screen readers.

## Technologies used

| Technology | Where | Why |
| --- | --- | --- |
| React Native and Expo Symbols | Activity card | Native layout, accessibility, and existing icon system. |
| TypeScript | Activity card | Type the existing request and response. |

## Checks

- `npx tsc --noEmit`: pass.
- `npm run lint`: pass.
- Node assertion: 30-day selection, total, and 7/7/7/7/2 grouping: pass.

## Left undone

- Verify layout and screen-reader behavior on iOS and Android, and data against the live backend.
