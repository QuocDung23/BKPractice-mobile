# Align activity heatmap by week

Date: 2026-12-05
Spec: .docs/pm/specs/learning/activity-sync/spec.md (Approved)
Plan: .docs/pm/specs/learning/activity-sync/plan.md

## What was done

- `src/components/home/home-activity-heatmap.tsx`: render 30 activity days in weekly columns with seven rows, aligning calendar weekdays without converting the server's dates to device timezone.

## Functions

### `HomeActivityHeatmap` - `src/components/home/home-activity-heatmap.tsx`
- What it does: displays activity counts in seven-row calendar columns.
- Input: existing activity request state and retry action.
- Output: heatmap and request status.
- Why it is written this way: keeps dates in chronological order and aligns weekdays like a GitHub contribution graph.

## Technologies used

| Technology | Where | Why |
| --- | --- | --- |
| React Native | Activity card | Render responsive columns and accessible daily counts. |
| JavaScript Date | Activity card | Find weekday from the server calendar date using UTC. |

## Checks

- `npx tsc --noEmit`: pass.
- `npm run lint`: pass.
- Node assertion: 30 days remain ordered and each column has seven rows for all starting weekdays.

## Left undone

- iOS and Android visual and screen-reader checks were not run.
